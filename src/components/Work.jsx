import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { useLocale } from '../i18n/LocaleContext';
import { useLocalHref } from '../RouteContext';
import Reveal from './Reveal';
import Lines from './Lines';
import styles from './Work.module.css';

/** Home page: client projects right after the hero, each leading to its case on /portfolio. */
export default function Work() {
  const { t } = useLocale();
  const p = t.pages.portfolio;
  const href = useLocalHref();

  return (
    <section id="work" className={`${styles.section} shell`} aria-labelledby="work-title">
      <Reveal as="header" className={styles.header}>
        <h2 id="work-title" className={`${styles.heading} display-sm`}>
          <Lines lines={p.title} />
        </h2>
        <p className={`${styles.lede} rise`} style={{ '--i': 2 }}>
          {p.lede}
        </p>
      </Reveal>

      <ul className={styles.list}>
        {projects.map((project) => {
          const item = p.items[project.id];
          return (
            <Reveal as="li" key={project.id} className={styles.item} threshold={0.2}>
              {project.image && (
                <div className={`${styles.shot} rise`}>
                  <img
                    src={project.image}
                    srcSet={`${project.image.replace('.jpg', '-800.jpg')} 800w, ${project.image} 1200w`}
                    sizes="(max-width: 760px) 100vw, 66vw"
                    alt=""
                    width="1200"
                    height="680"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <div className={`${styles.info} rise`} style={{ '--i': 1 }}>
                <h3 className={styles.name}>
                  <a href={`${href('/portfolio')}#project-${project.id}`} className={styles.link}>
                    {item.name}
                    <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </h3>
                <p className={styles.text}>{item.short}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
