import { publicSiteUrl } from '@/lib/site';
/* eslint-disable @next/next/no-img-element -- SVG plates are served as-is. */
import type { Metadata } from 'next';
import TortoiseStudio from '@/components/TortoiseStudio';
import { EXAMPLES } from '@/lib/tortoise/examples';
import { LIMITS } from '@/lib/tortoise/core';
import { sitePath } from '@/lib/utils';

export const metadata: Metadata = {
  alternates: { canonical: publicSiteUrl + '/tortoise/' },
  title: 'The Tortoise',
  description:
    'A small programmable illustration environment for Toolglass, built on Turtletoy turtle graphics. Write a short program, run it in isolation, and export editorial SVG.',
};

export default function TortoisePage() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">THE TORTOISE / A PROGRAMMABLE ILLUSTRATION ENVIRONMENT</p>
        <h1>
          Draw with <em>instructions</em>,<br />
          not with a mouse.
        </h1>
        <p className="dek">
          The Tortoise is a small turtle-graphics studio built into Toolglass. You write a
          short JavaScript program — move a pen, turn, repeat — and watch an illustration
          draw itself, then export it as clean SVG for print or screen. The same program
          always produces the same drawing.
        </p>
      </div>

      <p className="dek">
        For our own programming language and its checked, portable drawing programmes,
        see <a href={sitePath('/simon/')}>SIMON on Toolglass ↗</a>.
      </p>
      <TortoiseStudio />

      <section className="section">
        <div className="section-title">
          <h2>
            Static plates <i>— no interpreter required</i>
          </h2>
        </div>
        <p className="dek">
          Finished illustrations are prerendered to plain SVG files. They display anywhere —
          in an article, a feed or a printed page — without loading any JavaScript.
        </p>
        <div className="article-grid" style={{ marginTop: 24 }}>
          {EXAMPLES.map((example) => (
            <figure key={example.slug} className="editorial-art">
              <img
                src={sitePath(`/tortoise/${example.slug}.svg`)}
                alt={`Tortoise illustration: ${example.title}`}
                width={1200}
                height={1200}
                style={{ aspectRatio: '1 / 1', objectFit: 'contain', background: '#f7f7f2' }}
              />
              <figcaption>
                <span>{example.title}</span>
                <span>/tortoise/{example.slug}.svg</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <h2>
            How it works <i>— and what it refuses to do</i>
          </h2>
        </div>
        <div className="prose">
          <p>
            Programs run inside a disposable sandboxed frame with its own opaque origin,
            never in this page. The frame cannot reach the page itself, your cookies or
            browser storage, and a strict content-security policy refuses network calls,
            dynamic imports and worker creation. The host checks every result before
            displaying it, and destroys the frame after each run. Everything is bounded: at most{' '}
            {LIMITS.maxCodeChars.toLocaleString()} characters of code,{' '}
            {LIMITS.maxSteps.toLocaleString()} walk steps,{' '}
            {LIMITS.maxSegments.toLocaleString()} drawn segments and{' '}
            {(LIMITS.timeoutMs / 1000).toFixed(0)} seconds of running — a program that loops
            forever is stopped when its frame is destroyed. Reading this page draws nothing
            and runs no reader code; a fresh frame is created only when you press Run. This public build executes only the built-in trusted presets above — editable arbitrary programmes are reserved for local experimental builds until frame isolation is proven further.
          </p>
          <p>
            A program has <code>Canvas</code> and <code>Turtle</code> in scope, as on{' '}
            <a href="https://turtletoy.net/syntax">turtletoy.net</a>. Define{' '}
            <code>function walk(i) {'{ ... }'}</code> to draw step by step and return{' '}
            <code>false</code> when finished. Coordinates run from −100 to 100 on both axes.
            Ink colour and line weight are chosen here in the studio, not by the program —
            four flat inks, no gradients, no textures. For a predictable drawing, avoid{' '}
            <code>Math.random()</code>; vary the drawing with the step index instead.
          </p>
          <p>
            The Tortoise is built on the <a href="https://turtletoy.net">Turtletoy</a> idea and
            uses Reinder Nijhoff&rsquo;s standalone{' '}
            <a href="https://github.com/reindernijhoff/turtletoy-package">turtletoy package</a>{' '}
            (MIT licensed) for the turtle itself. Toolglass only adds the studio around it:
            sandboxed-frame isolation, limits, SVG export and these plates. Illustrations are developed
            separately from the engine, against the same small interface.
          </p>
        </div>
      </section>
    </>
  );
}
