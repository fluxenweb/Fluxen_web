import { ArrowUpRight, Send } from 'lucide-react';
import Reveal from '../components/Reveal';
import { site } from '../config/site';
import { BRIEF_EVENT } from '../data/pricing';
import { useLocale } from '../i18n/LocaleContext';
import { useLocalHref, useRoute } from '../RouteContext';
import { getCrumbs } from '../routes';
import styles from './Page.module.css';
import buttons from '../components/Pricing.module.css';

/** Pre-select a project type in the contact form further down the page. */
const requestBrief = (type) => window.dispatchEvent(new CustomEvent(BRIEF_EVENT, { detail: { type } }));

/**
 * Masked rising lines, like the section headings on the home page. Each line
 * ends with a space so the heading reads as words, not "LineOneLineTwo"
 * (except after a hyphenated break such as "интернет-").
 */
function TitleLines({ lines }) {
  return lines.map((text, i) => (
    <span className="line" key={`${text}-${i}`}>
      <span className="line__inner" style={{ '--i': i }}>
        {text}
        {text.endsWith('-') ? '' : ' '}
      </span>
    </span>
  ));
}

/** Breadcrumbs (from routes.getCrumbs), the page's single H1 and its lede. */
export function PageHeader({ title, lede, children }) {
  const { t } = useLocale();
  const all = getCrumbs(t, useRoute());

  return (
    <Reveal as="header" className={`${styles.header} shell`}>
      <nav aria-label={t.pages.common.breadcrumbs} className={`${styles.crumbs} mono rise`}>
        <ol>
          {all.map((crumb, i) =>
            i < all.length - 1 ? (
              <li key={crumb.label}>
                <a href={crumb.href}>{crumb.label}</a>
              </li>
            ) : (
              <li key={crumb.label}>
                <span aria-current="page">{crumb.label}</span>
              </li>
            ),
          )}
        </ol>
      </nav>
      <h1 className={`${styles.title} display-sm`}>
        <TitleLines lines={title} />
      </h1>
      {lede && (
        <p className={`${styles.lede} rise`} style={{ '--i': 2 }}>
          {lede}
        </p>
      )}
      {children && (
        <div className={`${styles.headerActions} rise`} style={{ '--i': 3 }}>
          {children}
        </div>
      )}
    </Reveal>
  );
}

/** "Discuss a project" (scrolls to the brief form) + Telegram, styled like the pricing section. */
export function Actions({ type }) {
  const { t } = useLocale();
  const c = t.pages.common;
  return (
    <div className={buttons.actions}>
      <a href="#contact" className={buttons.cta} onClick={type ? () => requestBrief(type) : undefined}>
        {c.discuss}
        <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>
      <a href={site.telegram} className={buttons.telegram} target="_blank" rel="noreferrer noopener">
        <Send size={16} strokeWidth={1.5} aria-hidden="true" />
        {c.telegram}
        <span className="visually-hidden">{t.footer.newTab}</span>
      </a>
    </div>
  );
}

/** A content band: heading on the left, body on the right. */
export function Block({ id, title, children }) {
  return (
    <Reveal as="section" className={`${styles.block} shell`} aria-labelledby={id} threshold={0.1}>
      <h2 id={id} className={`${styles.blockTitle} rise`}>
        {title}
      </h2>
      <div className={`${styles.blockBody} rise`} style={{ '--i': 1 }}>
        {children}
      </div>
    </Reveal>
  );
}

/** Numbered list with hairlines. */
export function NumberedList({ items }) {
  return (
    <ol className={styles.list}>
      {items.map((item, i) => (
        <li key={item}>
          <span className="mono">{String(i + 1).padStart(2, '0')}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** Key / value rows. `rows`: [[key, value, note?]]. */
export function Facts({ rows }) {
  return (
    <dl className={styles.facts}>
      {rows.map(([key, value, note]) => (
        <div key={key} className={styles.fact}>
          <dt className="mono">{key}</dt>
          <dd className={styles.factValue}>
            {value}
            {note && <p className={styles.factNote}>{note}</p>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Text link with an arrow. */
export function MoreLink({ href, children }) {
  return (
    <a href={href} className={styles.more}>
      {children}
      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}

/** Questions and answers inside a Block. `items`: [{ q, a, link? }]. */
export function Questions({ items }) {
  const href = useLocalHref();
  return (
    <ul className={styles.questions}>
      {items.map((item) => (
        <li key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
          {item.link && <MoreLink href={href(item.link.href)}>{item.link.label}</MoreLink>}
        </li>
      ))}
    </ul>
  );
}

/** Row of related links at the end of a page. */
export function Related({ links, title }) {
  const { t } = useLocale();
  return (
    <Block id="related-title" title={title ?? t.pages.common.related}>
      <div className={styles.related}>
        {links.map((link) => (
          <MoreLink key={link.href} href={link.href}>
            {link.label}
          </MoreLink>
        ))}
      </div>
    </Block>
  );
}
