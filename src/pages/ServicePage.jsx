import Process from '../components/Process';
import Contact from '../components/Contact';
import { offers } from '../data/offers';
import { plans } from '../data/pricing';
import { useLocale } from '../i18n/LocaleContext';
import { useRoute } from '../RouteContext';
import { Actions, Block, Facts, NumberedList, PageHeader, Related } from './PageParts';

/** /services/<slug>: one service — who it's for, what's included, price and timeline. */
export default function ServicePage() {
  const { t } = useLocale();
  const route = useRoute();
  const offer = offers.find((o) => o.id === route.offer);
  const plan = plans.find((p) => p.id === offer.plan);
  const s = t.pages.service;
  const item = s.items[offer.id];
  const c = t.pages.common;

  return (
    <>
      <PageHeader
        crumbs={[{ href: '/services', label: c.services }, { label: item.name }]}
        title={item.title}
        lede={item.lede}
      >
        <Actions type={offer.type} />
      </PageHeader>

      <Block id="facts-title" title={item.name}>
        <Facts
          rows={[
            [c.price, `${c.from} ${plan.price} ${c.currency}`, t.pricing.note],
            [c.timeline, item.timeline],
            [c.format, c.formatValue],
          ]}
        />
      </Block>

      <Block id="for-whom-title" title={s.forWhom}>
        <NumberedList items={item.forWhom} />
      </Block>

      <Block id="includes-title" title={s.includes}>
        <NumberedList items={item.includes} />
      </Block>

      <Process />

      <Related
        links={[
          { href: '/pricing', label: s.links.pricing },
          { href: '/faq', label: s.links.faq },
          { href: '/services', label: s.links.services },
        ]}
      />
      <Contact />
    </>
  );
}
