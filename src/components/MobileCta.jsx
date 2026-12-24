import { useEffect, useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { site } from '../config/site';
import { subscribe } from '../hooks/scrollLoop';
import { useLocale } from '../i18n/LocaleContext';
import { useRoute } from '../RouteContext';
import { sectionHref } from '../routes';
import styles from './MobileCta.module.css';

/**
 * Phones and tablets, where the header has no room for its button: a bar at the
 * bottom that appears past the first screen and leaves once the form is in view.
 */
export default function MobileCta() {
  const { t } = useLocale();
  const route = useRoute();
  const [shown, setShown] = useState(false);

  useEffect(
    () =>
      subscribe(() => {
        const end = document.getElementById('contact') ?? document.querySelector('footer');
        const vh = window.innerHeight;
        setShown(window.scrollY > vh * 0.6 && end.getBoundingClientRect().top > vh);
      }),
    [],
  );

  return (
    <div className={styles.bar} data-shown={shown || undefined}>
      <a href={sectionHref(route, 'contact')} className={styles.cta}>
        {t.nav.cta}
        <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>
      <a href={site.telegram} className={styles.telegram} target="_blank" rel="noreferrer noopener">
        <Send size={20} strokeWidth={1.5} aria-hidden="true" />
        <span className="visually-hidden">
          {t.pages.common.telegram}
          {t.footer.newTab}
        </span>
      </a>
    </div>
  );
}
