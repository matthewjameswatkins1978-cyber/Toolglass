import { profilePortraits } from '../../content/profile-portraits';

// Keep the three original interactive pieces and all commissioned visuals.
const interactive = new Set([
  'free-as-in-labour',
  'please-stop-making-ai-sound-so-uncool',
  'the-thinking-surface',
]);

const styles = [
  { name: 'Folded grid', alt: 'Cobalt and ink grids folded into a stepped geometric stack.' },
  { name: 'Crossed wires', alt: 'A collection of angular paths with marked junctions, like a plotter-drawn circuit.' },
  { name: 'Signal rings', alt: 'Nested polygon rings with changing radii and outward ticks.' },
] as const;

export function articleMargin(article: { slug: string; heroImage?: unknown }) {
  if (article.heroImage || profilePortraits.has(article.slug)) return null;
  if (interactive.has(article.slug)) return { type: 'interactive' } as const;
  const hash = Array.from(article.slug).reduce((h, ch) =>
    Math.imul(h ^ ch.charCodeAt(0), 0x01000193), 0x811c9dc5);
  const style = (hash >>> 6) % styles.length;
  return {
    type: 'tortoise',
    style,
    title: styles[style].name,
    art: {
      src: `/art/tortoise-margins/${article.slug}.svg`,
      alt: styles[style].alt,
      caption: `${styles[style].name}. Turtletoy plot drawn from this article’s rhythms.`,
      kind: 'MACHINE MARGINALIA / TURTLETOY',
      width: 480,
      height: 480,
    },
  } as const;
}
