import type { ReactNode } from 'react';
import EditorialArt from './EditorialArt';
import { copy } from '@/content/intelligence-feature-copy';
import styles from './IntelligenceFeature.module.css';

const plates = {
  '02-memory.svg': {
    src: '/art/intelligence/02-memory.svg',
    kind: 'PLATE 02 / THE IMPROBABLE FILING CABINET',
    alt: 'Drawers, punched cards and tape reels feed selected records into a working-context display, with a return path for updates.',
    caption: 'A large archive is not the same thing as effective recall. Original conceptual illustration.',
  },
  '03-blackboard.svg': {
    src: '/art/intelligence/03-blackboard.svg',
    kind: 'PLATE 03 / THE COMMITTEE OF EXCELLENT BRAINS',
    alt: 'Three computing stations exchange records through a shared blackboard connected to an acceptance gate.',
    caption: 'A working agreement, not a shared brain. Inspired by the blackboard architecture; not a reconstruction of Hearsay-II.',
  },
};

function inline(text: string): ReactNode[] {
  return text.split(/(\[\d+(?:\s*[,–-]\s*\d+)*\]|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    if (!/^\[\d/.test(part)) return part;
    const nums = part.slice(1, -1).split(',').flatMap((range) => {
      const [from, to] = range.split(/[–-]/).map(Number);
      return to ? Array.from({ length: to - from + 1 }, (_, j) => from + j) : [from];
    });
    return <span className={styles.cites} key={i}>[
      {nums.map((number, j) => <span key={number}>{j > 0 ? ', ' : ''}<a href={`#reference-${number}`} aria-label={`Source ${number}`}>{number}</a></span>)}
    ]</span>;
  });
}

function Sidebar({ id }: { id: keyof typeof copy.sidebars }) {
  const entry = copy.sidebars[id];
  return (
    <aside className={`${styles.panel} ${styles[id]}`} aria-labelledby={`intel-${id}`}>
      <h3 id={`intel-${id}`}>{entry.title}</h3>
      {entry.rows.length > 0 ? (
        <dl>
          {entry.rows.map(([label, detail]) => (
            <div key={label}><dt>{label}</dt><dd>{inline(detail)}</dd></div>
          ))}
        </dl>
      ) : null}
      {entry.notes.map((note) => <p key={note}>{inline(note)}</p>)}
    </aside>
  );
}

export default function IntelligenceFeature() {
  return <>
    {copy.sections.map(({ heading, blocks }) => (
      <section key={heading} className={styles.chapter}>
        <h2>{heading}</h2>
        {blocks.map(({ kind, text }) => {
          if (kind === 'sidebar' && Object.hasOwn(copy.sidebars, text)) {
            return <Sidebar key={text} id={text as keyof typeof copy.sidebars} />;
          }
          if (kind === 'plate' && Object.hasOwn(plates, text)) {
            return (
              <div key={text} className={text === '02-memory.svg' ? styles.inset : styles.wide}>
                <EditorialArt {...plates[text as keyof typeof plates]} width={1200} height={750} />
              </div>
            );
          }
          if (kind === 'pullquote') {
            return <p className={styles.pullquote} key={text}>{text}</p>;
          }
          return <p key={text}>{inline(text)}</p>;
        })}
      </section>
    ))}
    <section aria-labelledby="intel-reading-room" className={styles.readingRoom}>
      <p className="eyebrow">SOURCE REGISTER / 13 ENTRIES</p>
      <h2 id="intel-reading-room">The Reading Room</h2>
      <p>{copy.taxonomyNote}</p>
      <ol>
        {copy.references.map(({ n, credit, label, href, note }) => (
          <li id={`reference-${n}`} key={n}>
            {credit ? <span>{credit} </span> : null}<a href={href}>{label} ↗</a>{note ? <span>. {note}</span> : null}
          </li>
        ))}
      </ol>
    </section>
  </>;
}
