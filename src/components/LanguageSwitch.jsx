import { LOCALES, useLocale } from '../i18n/LocaleContext';
import styles from './LanguageSwitch.module.css';

const NAMES = { en: 'English', ru: 'Русский' };
const ORDER = ['en', 'ru']; // visual order stays EN | RU

/** Links to the same page in each language (/faq ↔ /en/faq). */
export default function LanguageSwitch({ className = '' }) {
  const { locale, hrefFor, t } = useLocale();
  const codes = ORDER.filter((code) => LOCALES.includes(code));
  return (
    <div className={`${styles.switch} ${className}`.trim()} role="group" aria-label={t.nav.lang}>
      {codes.map((code) => (
        <a
          key={code}
          href={hrefFor(code)}
          hrefLang={code}
          lang={code}
          className={`${styles.option} mono`}
          aria-current={locale === code ? 'true' : undefined}
          aria-label={`${code.toUpperCase()} — ${NAMES[code]}`}
          onClick={(event) => {
            if (code === locale) return event.preventDefault();
            // Keep the reader's place: same section anchor on the other language's page.
            if (window.location.hash) event.currentTarget.href = `${hrefFor(code)}${window.location.hash}`;
          }}
        >
          {code}
        </a>
      ))}
      <span className={styles.thumb} data-pos={codes.indexOf(locale)} aria-hidden="true" />
    </div>
  );
}
