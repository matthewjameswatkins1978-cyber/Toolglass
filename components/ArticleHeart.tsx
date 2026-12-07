'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ArticleShare.module.css';

type Receipt = { total: number; liked?: boolean };
type State = { receipt: Receipt | null; canVote: boolean; notice?: string };

async function request(endpoint: string, method: 'GET' | 'PUT' | 'DELETE', key?: string): Promise<Receipt> {
  const response = await fetch(endpoint, {
    method,
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
    headers: key ? { 'X-Toolglass-Browser': key } : {},
  });
  if (!response.ok) throw new Error('Hearts unavailable');
  const data: unknown = await response.json();
  if (!data || typeof data !== 'object' || !('total' in data) ||
      typeof data.total !== 'number' || !Number.isSafeInteger(data.total) ||
      data.total < 0 || (key && (!('liked' in data) || typeof data.liked !== 'boolean'))) {
    throw new Error('Invalid hearts receipt');
  }
  return data as Receipt;
}

export default function ArticleHeart({ origin, article }: { origin: string; article: string }) {
  const endpoint = `${origin}/v1/hearts/${article}`;
  const storage = `toolglass:heart:${article}`;
  const stored = useRef<string | undefined>(undefined);
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState<State>({ receipt: null, canVote: false });

  useEffect(() => {
    let alive = true;
    let canVote = true;
    let key: string | undefined;
    try {
      key = localStorage.getItem(storage) || undefined;
    } catch {
      canVote = false;
    }
    stored.current = key;
    request(endpoint, 'GET', key).then(
      receipt => { if (alive) setState({ receipt, canVote }); },
      () => { if (alive) setState({ receipt: null, canVote: false, notice: 'Hearts unavailable.' }); },
    );
    return () => { alive = false; };
  }, [endpoint, storage]);

  async function toggle() {
    if (pending.current || !state.receipt || !state.canVote) return;
    pending.current = true;
    setBusy(true);
    let key = stored.current;
    try {
      if (!key) {
        key = crypto.randomUUID();
        // Per-article key; don't mint or persist an ID just for reading a page.
        localStorage.setItem(storage, key);
        stored.current = key;
      }
      const receipt = await request(endpoint, state.receipt.liked ? 'DELETE' : 'PUT', key);
      setState({ receipt, canVote: true });
    } catch {
      // A timed-out mutation may have committed. Re-read rather than invent a total.
      try {
        const receipt = await request(endpoint, 'GET', key);
        setState({ receipt, canVote: Boolean(stored.current), notice: 'Check your heart and try again.' });
      } catch {
        setState({ receipt: null, canVote: false, notice: 'Hearts unavailable.' });
      }
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  const liked = Boolean(state.receipt?.liked);
  const actionLabel = liked ? 'Remove your heart' : 'Heart this piece';
  const total = state.receipt?.total;
  const buttonLabel = total === undefined
    ? actionLabel
    : `${actionLabel}, ${total} ${total === 1 ? 'heart' : 'hearts'}`;
  return (
    <span className={styles.heart} data-article-heart>
      <button type="button" aria-label={buttonLabel}
              aria-pressed={liked} disabled={busy || !state.canVote || !state.receipt}
              onClick={toggle}>
        <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
        {state.receipt && <span aria-hidden="true"> {state.receipt.total}</span>}
      </button>
      <span className={styles.heartStatus} role="status">
        {state.notice ?? (state.receipt && !state.canVote ? 'Your browser does not allow saving a heart.' : '')}
      </span>
    </span>
  );
}
