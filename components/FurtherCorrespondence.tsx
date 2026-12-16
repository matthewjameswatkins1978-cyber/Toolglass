import type { CorrespondenceEntry } from '@/content/further-correspondence';
import { sitePath } from '@/lib/utils';
import styles from './FurtherCorrespondence.module.css';

const displayDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

function EntryBody({ entry }: { entry: CorrespondenceEntry }) {
  const { credit, reader } = entry;
  return (
    <div className={styles.entryBody}>
      <p className={styles.byline}>{entry.byline}</p>
      <div className={styles.reader}>
        <p className={styles.readerLabel}>
          {reader.treatment === 'paraphrase' ? 'From the reader’s letter · paraphrased' : 'From the reader’s letter'}
        </p>
        {reader.treatment === 'paraphrase'
          ? <p className={styles.letter}>{reader.text}</p>
          : <blockquote className={styles.letter}>{reader.text}</blockquote>}
      </div>
      <div className={styles.report}>
        {entry.report.map((paragraph, index) => (
          <p key={index}>{paragraph.map((part, i) =>
            typeof part === 'string' ? part : <strong key={i}>{part.strong}</strong>)}</p>
        ))}
      </div>
      <p className={styles.credit}>
        {credit.lead} {credit.name}, {credit.affiliationRole ? `${credit.affiliationRole} ` : null}
        {credit.website ? <a href={credit.website}>{credit.affiliation}</a> : credit.affiliation}.
        {credit.after ? ` ${credit.after}` : null}
      </p>
    </div>
  );
}

export default function FurtherCorrespondence({ entries }: { entries: readonly CorrespondenceEntry[] }) {
  if (!entries.length) return null;
  const ordered = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <section id="further-correspondence" className={styles.box} aria-labelledby="further-correspondence-title">
      <header className={styles.mast}>
        <span className={styles.mark} aria-hidden="true">✉</span>
        <h2 id="further-correspondence-title">Further Correspondence</h2>
      </header>
      {ordered.map((entry, index) => {
        const date = <time dateTime={entry.date}>{displayDate.format(new Date(entry.date))}</time>;
        return ordered.length === 1 ? (
          <div className={styles.entry} key={entry.id} id={entry.id}>
            <div className={styles.entryTitle}><h3>{entry.title}</h3>{date}</div>
            <EntryBody entry={entry} />
          </div>
        ) : (
          <details className={styles.entry} key={entry.id} id={entry.id} open={index === ordered.length - 1}>
            <summary className={styles.entrySummary}>
              <span>{entry.title}</span>{' '}{date}
            </summary>
            <EntryBody entry={entry} />
          </details>
        );
      })}
      <footer className={styles.footer}><a href={sitePath('/submit/')}>Write to the desk <span aria-hidden="true">↗</span></a></footer>
    </section>
  );
}
