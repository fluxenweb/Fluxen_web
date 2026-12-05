import { site } from '../config/site';
import { useLocale } from '../i18n/LocaleContext';
import { Block, Facts, NumberedList, PageHeader } from './PageParts';

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

/** /privacy: how the contact form's data is handled. Linked from the form's consent checkbox. */
export default function PrivacyPage() {
  const { t } = useLocale();
  const p = t.pages.privacy;

  return (
    <>
      <PageHeader title={p.title} lede={p.lede} />
      <Block id="privacy-operator" title={p.operator.title}>
        <Facts
          rows={[
            [p.operator.who, p.operator.whoValue],
            [p.operator.contact, mail, p.operator.contactNote],
          ]}
        />
      </Block>
      {p.sections.map((s) => (
        <Block key={s.id} id={`privacy-${s.id}`} title={s.title}>
          {s.list && <NumberedList items={s.list} />}
          {s.facts && <Facts rows={s.facts} />}
          {s.note && <p>{s.note}</p>}
        </Block>
      ))}
      <Block id="privacy-rights" title={p.rights.title}>
        <NumberedList items={p.rights.list} />
        <p>
          {p.rights.before}
          {mail}
          {p.rights.after}
        </p>
      </Block>
      <Block id="privacy-updated" title={p.updated.title}>
        <p>{p.updated.text}</p>
      </Block>
    </>
  );
}
