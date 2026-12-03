import { ArrowUpRight } from 'lucide-react';
import Services from '../components/Services';
import Process from '../components/Process';
import Contact from '../components/Contact';
import Reveal from '../components/Reveal';
import { offers } from '../data/offers';
import { plans } from '../data/pricing';
import { useLocale } from '../i18n/LocaleContext';
import { useLocalHref } from '../RouteContext';
import { Actions, PageHeader, Related } from './PageParts';
import page from './Page.module.css';
import rows from '../components/Pricing.module.css';

/** One service with its starting price, linking to its own page. Same look as the pricing rows. */
function OfferRow({ offer, index }) {
  const { t } = useLocale();
  const c = t.pages.common;
  const plan = plans.find((p) => p.id === offer.plan);
  const copy = t.pricing.plans[offer.plan];
  const href = useLocalHref();

  return (
    <Reveal as="li" className={rows.row} threshold={0.25}>
      <span className="rule" style={{ '--i': index }} />
      <div className={rows.inner}>
        <span className={`${rows.num} mono`}>{plan.index}</span>
        <div className={rows.info}>
          <h3 className={rows.title}>{copy.title}</h3>
          <p className={rows.text}>{copy.text}</p>
        </div>
        <p className={rows.price}>
          <span className={rows.priceVisual}>
            <span className={`${rows.from} mono`}>{c.from}</span>
            <span className={rows.amount}>{plan.price}</span>
            <span className={`${rows.currency} mono`}>{c.currency}</span>
          </span>
        </p>
        <a href={href(`/services/${offer.slug}`)} className={rows.go}>
          <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
          <span className="visually-hidden">
            {c.more}: {copy.title}
          </span>
        </a>
      </div>
    </Reveal>
  );
}

export default function ServicesPage() {
  const { t } = useLocale();
  const p = t.pages.services;
  const href = useLocalHref();

  return (
    <>
      <PageHeader title={p.title} lede={p.lede}>
        <Actions />
      </PageHeader>

      <section className="shell" aria-labelledby="offers-title">
        <h2 id="offers-title" className={`${page.blockTitle}`} style={{ marginBottom: 'clamp(24px, 3vw, 40px)' }}>
          {p.listTitle}
        </h2>
        <ul className={rows.list}>
          {offers.map((offer, i) => (
            <OfferRow key={offer.id} offer={offer} index={i} />
          ))}
        </ul>
      </section>

      <Services />
      <Process />
      <Related
        links={[
          { href: href('/pricing'), label: t.pages.service.links.pricing },
          { href: href('/faq'), label: t.pages.service.links.faq },
        ]}
      />
      <Contact />
    </>
  );
}
