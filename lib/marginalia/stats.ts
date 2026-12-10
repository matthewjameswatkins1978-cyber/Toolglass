// Machine Marginalia — article text statistics.
//
// Pure, dependency-free extraction of structural/statistical
// properties from article text. Runs identically on the server (page
// render) and offline (contact sheet / verification), and the result
// is plain JSON the client component can receive as props.

export interface ParagraphStat {
  chars: number;
  /** Word count per sentence, in order. */
  sentences: number[];
  questions: number;
  exclaims: number;
}

export interface ArticleStats {
  slug: string;
  title: string;
  paragraphs: ParagraphStat[];
  headings: string[];
  wordCount: number;
  charCount: number;
  avgWordLength: number;
  /** Share of aeiou among all letters, 0..1. */
  vowelRatio: number;
  /** Most frequent letters, descending count. */
  charFreqTop: { ch: string; count: number }[];
  punctuation: Record<string, number>;
  /** Word count per sentence across the whole article, in order. */
  sentenceWordCounts: number[];
  /** Sentence ending punctuation ('.' | '?' | '!' | '…'), aligned. */
  sentenceEnders: string[];
}

interface SectionLike {
  heading?: string;
  paragraphs?: string[];
  blocks?: { type?: string; text?: string }[];
}

interface ArticleLike {
  slug: string;
  title?: string;
  intro?: string[];
  thesis?: string;
  sections?: SectionLike[];
}

const MAX_PARAGRAPHS = 96;

function sentencesOf(text: string): { words: number; ender: string }[] {
  const parts = text.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g) ?? [];
  const out: { words: number; ender: string }[] = [];
  for (const part of parts) {
    const words = part.trim().split(/\s+/).filter(Boolean).length;
    if (words === 0) continue;
    const enderMatch = part.trim().match(/([.!?…])+\s*$/);
    out.push({ words, ender: enderMatch ? enderMatch[1] : '.' });
  }
  return out.length ? out : [{ words: text.trim().split(/\s+/).filter(Boolean).length, ender: '.' }];
}

function paragraphTexts(article: ArticleLike): string[] {
  const texts: string[] = [];
  for (const p of article.intro ?? []) texts.push(p);
  if (article.thesis) texts.push(article.thesis);
  for (const section of article.sections ?? []) {
    for (const p of section.paragraphs ?? []) texts.push(p);
    for (const block of section.blocks ?? []) {
      if (block.type === 'code') continue;
      if (typeof block.text === 'string' && block.text.trim()) texts.push(block.text);
    }
  }
  return texts.filter((t) => t.trim().length > 0).slice(0, MAX_PARAGRAPHS);
}

/** Extract the statistics Machine Marginalia draws from. Deterministic:
 *  same article object ⇒ identical stats. */
export function extractStats(article: ArticleLike): ArticleStats {
  const texts = paragraphTexts(article);
  const paragraphs: ParagraphStat[] = [];
  const sentenceWordCounts: number[] = [];
  const sentenceEnders: string[] = [];
  const punctuation: Record<string, number> = {};
  const letterCounts = new Map<string, number>();
  let wordCount = 0;
  let charCount = 0;
  let wordChars = 0;
  let vowels = 0;
  let letters = 0;

  for (const text of texts) {
    const sents = sentencesOf(text);
    paragraphs.push({
      chars: text.length,
      sentences: sents.map((s) => s.words),
      questions: (text.match(/\?/g) ?? []).length,
      exclaims: (text.match(/!/g) ?? []).length,
    });
    for (const s of sents) {
      sentenceWordCounts.push(s.words);
      sentenceEnders.push(s.ender);
    }
    charCount += text.length;
    for (const ch of text) {
      if (/[.,?!;:()[\]{}—–-]/.test(ch)) punctuation[ch] = (punctuation[ch] ?? 0) + 1;
      const lower = ch.toLowerCase();
      if (lower >= 'a' && lower <= 'z') {
        letters++;
        if ('aeiou'.includes(lower)) vowels++;
        letterCounts.set(lower, (letterCounts.get(lower) ?? 0) + 1);
      }
    }
    for (const w of text.split(/\s+/)) {
      if (!w) continue;
      wordCount++;
      wordChars += w.replace(/[^A-Za-z]/g, '').length;
    }
  }

  const charFreqTop = [...letterCounts.entries()]
    .map(([ch, count]) => ({ ch, count }))
    .sort((a, b) => b.count - a.count || a.ch.localeCompare(b.ch))
    .slice(0, 8);

  return {
    slug: article.slug,
    title: article.title ?? article.slug,
    paragraphs,
    headings: (article.sections ?? []).map((s) => s.heading ?? '').filter(Boolean),
    wordCount,
    charCount,
    avgWordLength: wordCount ? wordChars / wordCount : 0,
    vowelRatio: letters ? vowels / letters : 0,
    charFreqTop,
    punctuation,
    sentenceWordCounts,
    sentenceEnders,
  };
}
