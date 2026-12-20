'use client';

import { useEffect } from 'react';
import { sitePath } from '@/lib/utils';

export interface GreyhoundDownloadItem {
  readonly label: string;
  readonly path: string;
}

export interface GreyhoundExhibitProps {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly attribution: string;
  readonly descriptorPath: string;
  readonly posterPath: string;
  readonly posterWidth: number;
  readonly posterHeight: number;
  readonly posterAlt: string;
  readonly fallbackSummary: string;
  readonly fallbackMediaPath?: string;
  readonly downloads?: readonly GreyhoundDownloadItem[];
  readonly playerVersion?: string;
}

export default function GreyhoundExhibit({
  id,
  title,
  description,
  attribution,
  descriptorPath,
  posterPath,
  posterWidth,
  posterHeight,
  posterAlt,
  fallbackSummary,
  fallbackMediaPath,
  downloads,
  playerVersion = '0.1.0',
}: GreyhoundExhibitProps) {
  // Greyhound 0.1 exclusively operates in opaque Profile B (same-origin pinned fetch -> sandbox="allow-scripts" srcdoc + Blob worker).
  const loaderSrc = sitePath(`/greyhound/${playerVersion}/greyhound-loader.js`);
  const hostSrc = sitePath(`/greyhound/${playerVersion}/greyhound-host.js`);
  const frameSrc = sitePath(`/greyhound/${playerVersion}/frame/index.html`);
  const resolvedDescriptor = sitePath(descriptorPath);
  const resolvedPoster = sitePath(posterPath);
  const resolvedFallbackMedia = fallbackMediaPath ? sitePath(fallbackMediaPath) : undefined;

  useEffect(() => {
    if (document.querySelector(`script[data-greyhound-loader="${playerVersion}"]`)) {
      return;
    }
    const script = document.createElement('script');
    script.type = 'module';
    script.src = loaderSrc;
    script.dataset.greyhoundLoader = playerVersion;
    document.body.appendChild(script);
  }, [loaderSrc, playerVersion]);

  return (
    <section
      aria-label={title}
      style={{
        margin: '2rem 0',
        border: '1px solid var(--border, #d8d3c8)',
        borderRadius: '8px',
        padding: '1rem',
        background: 'var(--surface, #faf8f4)',
      }}
    >
      <div
        id={`greyhound-${id}`}
        data-greyhound-exhibit=""
        data-greyhound-descriptor={resolvedDescriptor}
        data-greyhound-frame={frameSrc}
        data-greyhound-host={hostSrc}
      >
        <figure style={{ margin: 0 }}>
          <div
            style={{
              width: '100%',
              aspectRatio: `${posterWidth} / ${posterHeight}`,
              background: '#111318',
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <img
              src={resolvedPoster}
              width={posterWidth}
              height={posterHeight}
              alt={posterAlt}
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </div>
          <figcaption style={{ marginTop: '0.75rem', fontSize: '0.95rem', lineHeight: 1.5 }}>
            <strong>{title}</strong> — {description}{' '}
            <span style={{ opacity: 0.75 }}>({attribution})</span>
          </figcaption>
          <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <button
              type="button"
              data-greyhound-activate=""
              style={{
                background: '#181a1f',
                color: '#f4b942',
                border: '1px solid #394256',
                borderRadius: '4px',
                padding: '0.5rem 1rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Load &amp; Play Exhibit
            </button>
            {resolvedFallbackMedia ? (
              <a
                className="gh-fallback-link"
                href={resolvedFallbackMedia}
                style={{ fontSize: '0.85rem', textDecoration: 'underline' }}
              >
                Static audio fallback (WAV)
              </a>
            ) : null}
          </div>
        </figure>
      </div>
      {downloads && downloads.length > 0 ? (
        <div
          aria-label={`${title} downloadable exhibits`}
          style={{
            marginTop: '0.85rem',
            paddingTop: '0.65rem',
            borderTop: '1px solid var(--border, #e5e0d6)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.85rem',
            alignItems: 'center',
            fontSize: '0.84rem',
          }}
        >
          <span style={{ opacity: 0.75 }}>Artifacts &amp; fallbacks:</span>
          {downloads.map((item) => (
            <a key={item.path} href={sitePath(item.path)} style={{ textDecoration: 'underline' }}>
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
      <noscript>
        <p style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
          JavaScript is disabled. {fallbackSummary}
        </p>
      </noscript>
    </section>
  );
}
