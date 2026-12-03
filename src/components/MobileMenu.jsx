import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Wordmark from './Wordmark';
import { navLinks, site } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useLockBody } from '../hooks/useLockBody';
import { scrollToId } from '../utils/scroll';
import { useRoute } from '../RouteContext';
import { localize, sectionHref } from '../routes';
import styles from './MobileMenu.module.css';

export default function MobileMenu({ open, onClose, active }) {
  const { t } = useLocale();
  const panel = useRef(null);
  const closeBtn = useRef(null);
  useFocusTrap(panel, open, onClose);
  useLockBody(open);

  const route = useRoute();
  const isHome = route.page === 'home';

  const go = (event, id) => {
    // The section lives on another page: let the link navigate there.
    if (id !== 'top' && !sectionHref(route, id).startsWith('#')) {
      onClose();
      return;
    }
    event.preventDefault();
    onClose();
    // Wait for the scroll lock to release before scrolling.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
  };

  return (
    <div
      id="mobile-menu"
      ref={panel}
      className={styles.menu}
      data-open={open || undefined}
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menuLabel}
      inert={open ? undefined : ''}
      onTransitionEnd={(e) => {
        if (open && e.target === panel.current) closeBtn.current?.focus();
      }}
    >
      <div className={`${styles.top} shell`}>
        <a href={isHome ? '#top' : localize('/', route.locale)} className={styles.brand} onClick={isHome ? (e) => go(e, 'top') : undefined}>
          <Wordmark />
        </a>
        <button ref={closeBtn} type="button" className={`${styles.close} mono`} onClick={onClose}>
          <span>{t.nav.close}</span>
          <span className={styles.x} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label={t.nav.mobile} className={`${styles.body} shell`}>
        <ul className={styles.list}>
          {navLinks.map((id, i) => (
            <li key={id} className={styles.item} style={{ '--i': i }}>
              <a
                href={sectionHref(route, id)}
                className={styles.link}
                aria-current={active === id ? 'location' : undefined}
                onClick={(e) => go(e, id)}
              >
                <span className={`${styles.num} mono`}>0{i + 1}</span>
                <span className={styles.label}>{t.nav.links[id]}</span>
                <ArrowUpRight className={styles.arrow} size={28} strokeWidth={1.2} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`${styles.foot} shell`}>
        <a href={`mailto:${site.email}`} className={styles.mail}>
          {site.email}
        </a>
        <ul className={`${styles.socials} mono`}>
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className={`${styles.status} mono`}>
          <span className={styles.dot} aria-hidden="true" />
          {t.availability}
        </p>
      </div>
    </div>
  );
}
