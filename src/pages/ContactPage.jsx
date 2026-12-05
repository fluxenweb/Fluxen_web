import Contact from '../components/Contact';
import { site } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import { Block, Facts, PageHeader } from './PageParts';

const handle = (url) => `@${url.replace(/\/+$/, '').split('/').pop().split('?')[0]}`;

/** /contact: every way to reach the studio, then the brief form. */
export default function ContactPage() {
  const { t } = useLocale();
  const p = t.pages.contact;
  const external = { target: '_blank', rel: 'noreferrer noopener' };
  const others = site.socials.filter((s) => s.label !== 'Telegram');

  return (
    <>
      <PageHeader title={p.title} lede={p.lede} />
      <Block id="channels-title" title={p.channelsTitle}>
        <Facts
          rows={[
            [
              p.email,
              <a href={`mailto:${site.email}`}>{site.email}</a>,
              <span>
                {p.response}. {p.emailAlt}
                <a href={`mailto:${site.emailAlt}`}>{site.emailAlt}</a>
              </span>,
            ],
            [
              p.telegram,
              <a href={site.telegram} {...external}>
                {handle(site.telegram)}
              </a>,
            ],
            [
              p.phone,
              <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>,
              <span>
                Telegram:{' '}
                <a href={site.phoneTelegram} {...external}>
                  {handle(site.phoneTelegram)}
                </a>
              </span>,
            ],
            [
              p.socials,
              <span>
                {others.map((s, i) => (
                  <span key={s.label}>
                    {i > 0 && ' · '}
                    <a href={s.href} {...external}>
                      {s.label}
                    </a>
                  </span>
                ))}
              </span>,
            ],
          ]}
        />
      </Block>
      <Contact />
    </>
  );
}
