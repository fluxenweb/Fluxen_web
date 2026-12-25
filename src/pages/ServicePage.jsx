import Process from '../components/Process';
import Contact from '../components/Contact';
import { offers } from '../data/offers';
import { plans } from '../data/pricing';
import { projects } from '../data/projects';
import { useLocale } from '../i18n/LocaleContext';
import { useLocalHref, useRoute } from '../RouteContext';
import { Actions, Block, Facts, MoreLink, NumberedList, PageHeader, Questions, Related } from './PageParts';
import styles from './Page.module.css';

/** /services/<slug>: one service — price and timeline, who it's for, what's included, examples and questions. */
export default function ServicePage() {
  const { t } = useLocale();
  const route = useRoute();
  const offer = offers.find((o) => o.id === route.offer);
  const plan = plans.find((p) => p.id === offer.plan);
  const s = t.pages.service;
  const item = s.items[offer.id];
  const c = t.pages.common;
  const href = useLocalHref();
  const price = `${c.from} ${plan.price} ${c.currency}`;
  const work = t.pages.portfolio.items;
  const cover = projects.find((p) => p.id === item.examples[0]?.id);

  return (
    <>
      <PageHeader title={item.title} lede={item.lede}>
        <Actions type={offer.type} />
      </PageHeader>

      <Block id="facts-title" title={item.name}>
        <Facts
          rows={[
            [c.price, price],
            [c.timeline, item.timeline],
            [c.format, c.formatValue, c.formatNote],
          ]}
        />
      </Block>

      <Block id="for-whom-title" title={s.forWhom}>
        <NumberedList items={item.forWhom} />
      </Block>

      <Block id="includes-title" title={s.includes}>
        <NumberedList items={item.includes} />
      </Block>

      <Block id="price-title" title={item.priceTitle}>
        <Facts rows={[[c.price, price, t.pricing.note], ...item.priceFactors]} />
        <MoreLink href={href('/pricing')}>{s.links.pricing}</MoreLink>
      </Block>

      {cover && (
        <Block id="examples-title" title={s.examples}>
          <img
            className={styles.shot}
            src={cover.image}
            alt={work[cover.id].alt}
            width={cover.width || 1200}
            height={cover.height || 750}
            loading="lazy"
            decoding="async"
          />
          <Facts rows={item.examples.map((example) => [work[example.id].name, example.text])} />
          <MoreLink href={href('/portfolio')}>{s.links.portfolio}</MoreLink>
        </Block>
      )}

      <Process />

      <Block id="questions-title" title={s.questions}>
        <Questions items={item.questions} />
      </Block>

      <Related
        links={[
          { href: href('/faq'), label: s.links.faq },
          { href: href('/services'), label: s.links.services },
        ]}
      />
      <Contact />
    </>
  );
}
