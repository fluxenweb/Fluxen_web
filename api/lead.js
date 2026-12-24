/* global process */
/**
 * POST /api/lead: the contact form's request (Vercel serverless function).
 *
 * Delivers the request to every channel that is configured in the Vercel project's
 * environment variables (none of them live in the repository):
 *   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  a bot message to the studio's chat or group
 *   RESEND_API_KEY + LEAD_EMAIL_FROM       an email via Resend; LEAD_EMAIL_FROM is an address
 *                                          on a domain verified in Resend, e.g.
 *                                          "FluxenWeb <site@fluxenweb.org>"
 *   LEAD_EMAIL_TO (optional)               where the email goes; default info@fluxenweb.org
 *
 * 200 when at least one channel took the request; 502 when none did (or none is set up),
 * and the form then falls back to opening the visitor's mail app. When only some channels
 * fail, a working one also gets a note about it, so a broken channel does not go unnoticed.
 */

const TYPES = {
  website: 'Сайт',
  landing: 'Лендинг',
  ecommerce: 'Интернет-магазин',
  mobile: 'Мобильное приложение',
  app: 'CRM / веб-приложение',
  motion: 'Интерактив и моушн',
  other: 'Другое',
};
const BUDGETS = { s: 'До 5 млн сум', m: '5–10 млн сум', l: '10–20 млн сум', xl: 'От 20 млн сум', unsure: 'Пока не знаю' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 3000; // a person takes longer than this to fill the form
const LIMIT = 5; // requests per address per window
const WINDOW_MS = 10 * 60 * 1000;
const SEND_TIMEOUT_MS = 5000; // per channel; the form itself gives up after 15 s
const recent = new Map(); // best effort: per warm instance only

const clip = (value, max) => String(value ?? '').trim().slice(0, max);

/** A phone number or a Telegram username or link. A +998 number must be complete. Same rule in Contact.jsx. */
function isReach(value) {
  const digits = value.replace(/\D/g, '');
  if (/^\+\s*998/.test(value)) return digits.length >= 12;
  return digits.length >= 9 || /[a-z]\w{3,}/i.test(value);
}

function tooMany(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((at) => now - at < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > LIMIT;
}

export function parseLead(body) {
  const lead = {
    name: clip(body.name, 100),
    reach: clip(body.reach, 100),
    email: clip(body.email, 200),
    company: clip(body.company, 150),
    type: clip(body.type, 20),
    budget: clip(body.budget, 20),
    message: clip(body.message, 1200),
    lang: body.lang === 'en' ? 'en' : 'ru',
    page: clip(body.page, 200),
    source: clip(body.source, 200),
  };
  const valid =
    lead.name.length >= 2 &&
    Boolean(lead.reach || lead.email) && // one contact is enough
    (!lead.reach || isReach(lead.reach)) &&
    (!lead.email || EMAIL.test(lead.email)) &&
    Object.hasOwn(TYPES, lead.type) &&
    (!lead.budget || Object.hasOwn(BUDGETS, lead.budget)) &&
    lead.message.length >= 20 &&
    body.consent === true;
  return valid ? lead : null;
}

export function formatLead(lead) {
  return [
    `Новая заявка с сайта (${lead.lang.toUpperCase()})`,
    '',
    `Имя: ${lead.name}`,
    ...(lead.reach ? [`Телефон или Telegram: ${lead.reach}`] : []),
    ...(lead.email ? [`Email: ${lead.email}`] : []),
    ...(lead.company ? [`Компания: ${lead.company}`] : []),
    `Тип проекта: ${TYPES[lead.type]}`,
    ...(lead.budget ? [`Бюджет: ${BUDGETS[lead.budget]}`] : []),
    '',
    lead.message,
    '',
    ...(lead.page ? [`Страница: ${lead.page}`] : []),
    ...(lead.source ? [`Источник: ${lead.source}`] : []),
    'Согласие на обработку данных: да',
  ].join('\n');
}

async function post(url, payload, headers = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(String(res.status));
}

/** The channels that are set up. `send` takes { subject, text, replyTo? }. */
function getChannels(env) {
  const channels = [];
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    channels.push({
      name: 'telegram',
      send: ({ text }) =>
        post(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          chat_id: env.TELEGRAM_CHAT_ID,
          text,
          disable_web_page_preview: true,
        }),
    });
  }
  if (env.RESEND_API_KEY && env.LEAD_EMAIL_FROM) {
    channels.push({
      name: 'email',
      send: ({ subject, text, replyTo }) =>
        post(
          'https://api.resend.com/emails',
          {
            from: env.LEAD_EMAIL_FROM,
            to: [env.LEAD_EMAIL_TO || 'info@fluxenweb.org'],
            ...(replyTo && { reply_to: replyTo }),
            subject,
            text,
          },
          { Authorization: `Bearer ${env.RESEND_API_KEY}` },
        ),
    });
  }
  return channels;
}

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false });

  // Bots: a filled hidden field or an instant submit. Answer as if it worked, but leave a log line.
  const botSign = body.trap ? 'hidden field filled' : Number(body.elapsed) < MIN_FILL_MS ? 'sent too fast' : '';
  if (botSign) {
    console.warn(`lead: dropped as a bot (${botSign})`);
    return res.status(200).json({ ok: true });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return res.status(429).json({ ok: false });

  const lead = parseLead(body);
  if (!lead) return res.status(400).json({ ok: false });

  const message = {
    subject: `Заявка с сайта: ${TYPES[lead.type]} — ${lead.name}`,
    text: formatLead(lead),
    replyTo: lead.email,
  };
  const channels = getChannels(env);
  const results = await Promise.allSettled(channels.map((channel) => channel.send(message)));
  const failed = results.flatMap((r, i) => (r.status === 'rejected' ? [`${channels[i].name} ${r.reason?.message}`] : []));
  const working = channels.find((_, i) => results[i].status === 'fulfilled');
  failed.forEach((reason) => console.error('lead:', reason));

  if (working && failed.length) {
    const note = {
      subject: 'Сайт: не работает один из каналов заявок',
      text: `Последняя заявка с сайта не дошла в канал: ${failed.join(', ')}. Проверьте ключи в Vercel (docs/form-setup.md).`,
    };
    await working.send(note).catch((error) => console.error('lead: note', error?.message));
  }
  return res.status(working ? 200 : 502).json({ ok: Boolean(working) });
}
