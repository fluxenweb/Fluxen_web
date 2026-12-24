import { useLocale } from '../i18n/LocaleContext';
import { useLocalHref } from '../RouteContext';
import { PageHeader, Related } from './PageParts';

/** Any unknown address. Built to dist/404.html, which Vercel serves with status 404. */
export default function NotFoundPage() {
  const { t } = useLocale();
  const p = t.pages.notFound;
  const href = useLocalHref();

  return (
    <>
      <PageHeader title={p.title} lede={p.lede} />
      <Related
        title={p.linksTitle}
        links={[
          { href: href('/'), label: t.pages.common.home },
          { href: href('/services'), label: t.nav.links.services },
          { href: href('/portfolio'), label: t.nav.links.work },
          { href: href('/contact'), label: t.nav.links.contact },
        ]}
      />
    </>
  );
}
