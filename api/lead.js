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
 * and the form then falls back to opening the visitor's mail app.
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
const recent = new Map(); // best effort: per warm instance only

const clip = (value, max) => String(value ?? '').trim().slice(0, max);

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
    email: clip(body.email, 200),
    company: clip(body.company, 150),
    type: clip(body.type, 20),
    budget: clip(body.budget, 20),
    message: clip(body.message, 1200),
    lang: body.lang === 'en' ? 'en' : 'ru',
    page: clip(body.page, 200),
  };
  const valid =
    lead.name.length >= 2 &&
    EMAIL.test(lead.email) &&
    lead.type in TYPES &&
    (!lead.budget || lead.budget in BUDGETS) &&
    lead.message.length >= 20 &&
    body.consent === true;
  return valid ? lead : null;
}

export function formatLead(lead) {
  return [
    `Новая заявка с сайта (${lead.lang.toUpperCase()})`,
    '',
    `Имя: ${lead.name}`,
    `Email: ${lead.email}`,
    ...(lead.company ? [`Компания: ${lead.company}`] : []),
    `Тип проекта: ${TYPES[lead.type]}`,
    ...(lead.budget ? [`Бюджет: ${BUDGETS[lead.budget]}`] : []),
    '',
    lead.message,
    '',
    ...(lead.page ? [`Страница: ${lead.page}`] : []),
    'Согласие на обработку данных: да',
  ].join('\n');
}

async function toTelegram(text, env) {
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }),
  });
  if (!res.ok) throw new Error(`telegram ${res.status}`);
}

async function toEmail(lead, text, env) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_EMAIL_FROM,
      to: [env.LEAD_EMAIL_TO || 'info@fluxenweb.org'],
      reply_to: lead.email,
      subject: `Заявка с сайта: ${TYPES[lead.type]} — ${lead.name}`,
      text,
    }),
  });
  if (!res.ok) throw new Error(`email ${res.status}`);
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

  // Bots: a filled hidden field or an instant submit. Answer as if it worked.
  if (body.website || Number(body.elapsed) < MIN_FILL_MS) return res.status(200).json({ ok: true });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return res.status(429).json({ ok: false });

  const lead = parseLead(body);
  if (!lead) return res.status(400).json({ ok: false });

  const text = formatLead(lead);
  const jobs = [];
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) jobs.push(toTelegram(text, env));
  if (env.RESEND_API_KEY && env.LEAD_EMAIL_FROM) jobs.push(toEmail(lead, text, env));

  const results = await Promise.allSettled(jobs);
  results.filter((r) => r.status === 'rejected').forEach((r) => console.error('lead:', r.reason?.message));
  const delivered = results.filter((r) => r.status === 'fulfilled').length;
  return res.status(delivered ? 200 : 502).json({ ok: delivered > 0 });
}
