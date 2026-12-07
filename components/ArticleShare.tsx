'use client';

import { useRef, useState } from 'react';
import ArticleHeart from './ArticleHeart';
import styles from './ArticleShare.module.css';

type Props = { title: string; url: string; hearts?: { origin: string; article: string } };

export default function ArticleShare({ title, url, hearts }: Props) {
  const fallback = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState('');

  async function share() {
    setStatus('');
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (typeof error === 'object' && error !== null && 'name' in error && error.name === 'AbortError') return;
        // If the share sheet is unavailable, keep the canonical link copyable.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus('Link copied.');
    } catch {
      fallback.current?.focus();
      fallback.current?.select();
      setStatus('Copy the selected link.');
    }
  }

  return (
    <div className={styles.share} data-article-share>
      {hearts && <ArticleHeart key={hearts.article} {...hearts} />}
      <button type="button" onClick={share}>Share ↗</button>
      <input
        className={styles.url}
        aria-label="Article link"
        ref={fallback}
        type="url"
        readOnly
        value={url}
        onFocus={(event) => event.currentTarget.select()}
      />
      <output className={styles.status}>{status}</output>
    </div>
  );
}
