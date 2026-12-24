import Contact from '../components/Contact';
import { projects } from '../data/projects';
import { useLocale } from '../i18n/LocaleContext';
import { Block, Facts, PageHeader } from './PageParts';
import styles from './Page.module.css';

const host = (url) => new URL(url).hostname.replace(/^www\./, '');

/** /portfolio: real client projects, each with what was built and a link to the live site. */
export default function PortfolioPage() {
  const { t } = useLocale();
  const p = t.pages.portfolio;

  return (
    <>
      <div id="work">
        <PageHeader title={p.title} lede={p.lede} />
        {projects.map((project) => {
          const item = p.items[project.id];
          const rows = [
            [p.client, item.client],
            [p.built, item.built],
            project.url
              ? [
                  p.site,
                  <a href={project.url} target="_blank" rel="noreferrer noopener">
                    {host(project.url)}
                  </a>,
                ]
              : [p.site, item.access],
          ];
          return (
            <Block key={project.id} id={`project-${project.id}`} title={item.name}>
              {project.image && (
                <img
                  className={styles.shot}
                  src={project.image}
                  alt={item.alt}
                  width={project.width || 1200}
                  height={project.height || 750}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <Facts rows={rows} />
            </Block>
          );
        })}
      </div>
      <Contact />
    </>
  );
}
