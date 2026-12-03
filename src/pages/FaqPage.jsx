import Contact from '../components/Contact';
import Reveal from '../components/Reveal';
import { useLocale } from '../i18n/LocaleContext';
import { useLocalHref } from '../RouteContext';
import { MoreLink, PageHeader } from './PageParts';
import styles from './Page.module.css';

/** /faq: every answer stays in the HTML (no accordion), so crawlers and AI assistants read it whole. */
export default function FaqPage() {
  const { t } = useLocale();
  const p = t.pages.faq;
  const href = useLocalHref();

  return (
    <>
      <PageHeader title={p.title} lede={p.lede} />
      <section className="shell" aria-label={p.kicker}>
        <ol className={styles.faq}>
          {p.items.map((item, i) => (
            <Reveal as="li" key={item.q} className={styles.qa} threshold={0.15}>
              <span className={`${styles.qaNum} mono rise`}>{String(i + 1).padStart(2, '0')}</span>
              <h2 className={`${styles.question} rise`}>{item.q}</h2>
              <div className={`${styles.answer} rise`} style={{ '--i': 1 }}>
                <p>{item.a}</p>
                {item.link && <MoreLink href={href(item.link.href)}>{item.link.label}</MoreLink>}
              </div>
            </Reveal>
          ))}
        </ol>
      </section>
      <Contact />
    </>
  );
}
