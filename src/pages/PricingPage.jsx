import Pricing from '../components/Pricing';
import Contact from '../components/Contact';
import { useLocale } from '../i18n/LocaleContext';
import { Block, Facts, PageHeader, Related } from './PageParts';

/** /pricing: the price list from the home page plus what drives the cost. */
export default function PricingPage() {
  const { t } = useLocale();
  const p = t.pages.pricing;

  return (
    <>
      <PageHeader crumbs={[{ label: p.kicker }]} title={p.title} lede={p.lede} />
      <Pricing />
      <Block id="factors-title" title={p.factorsTitle}>
        <Facts rows={p.factors} />
      </Block>
      <Block id="how-title" title={p.howTitle}>
        <Facts rows={p.how} />
      </Block>
      <Related
        links={[
          { href: '/services', label: t.pages.service.links.services },
          { href: '/faq', label: t.pages.service.links.faq },
        ]}
      />
      <Contact />
    </>
  );
}
