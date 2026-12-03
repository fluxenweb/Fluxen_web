import Manifesto from '../components/Manifesto';
import Process from '../components/Process';
import About from '../components/About';
import Contact from '../components/Contact';
import { useLocale } from '../i18n/LocaleContext';
import { Block, Facts, PageHeader } from './PageParts';

/** /about: the studio block from the home page, with a short facts list on top. */
export default function AboutPage() {
  const { t } = useLocale();
  const p = t.pages.about;

  return (
    <>
      <PageHeader crumbs={[{ label: p.kicker }]} title={p.title} lede={p.lede} />
      <Block id="about-facts-title" title={p.factsTitle}>
        <Facts rows={p.facts} />
      </Block>
      <div id="studio">
        <Manifesto />
        <Process />
        <About />
      </div>
      <Contact />
    </>
  );
}
