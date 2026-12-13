import type { MagazineArticle } from './articles-all';
import { copy } from './intelligence-feature-copy';

export const intelligenceArticle: MagazineArticle = {
  ...copy.meta,
  notes: copy.meta.notes.map(([key, value]) => [key, value]),
  sections: copy.sections.map(({ heading, blocks }) => ({
    heading,
    paragraphs: blocks.filter(({ kind }) => kind === 'prose' || kind === 'pullquote').map(({ text }) => text),
  })),
  sources: copy.references.map(({ label, href }) => ({ label, href })),
};
