import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { register } from 'node:module';
import { fileURLToPath } from 'node:url';

register('./marginalia-loader.mjs', import.meta.url);
const { articles } = await import('../content/articles-all.ts');
const { articleMargin } = await import('../lib/tortoise/article-margins.ts');
const { extractStats } = await import('../lib/marginalia/stats.ts');
const { collectSegments } = await import('../lib/tortoise/collect.ts');
const { segmentsToSvg } = await import('../lib/tortoise/core.ts');

const output = new URL('../public/art/tortoise-margins/', import.meta.url);
const style = '<style>@media (prefers-reduced-motion:no-preference){path{animation:trace 1s ease-out both;stroke-dasharray:1;stroke-dashoffset:1}path:nth-of-type(3n+2){animation-delay:.17s}path:nth-of-type(3n){animation-delay:.32s}@keyframes trace{to{stroke-dashoffset:0}}}</style>';

function draw(kind, beats) {
  // Only this fixed, offline routine is interpreted; article text is never run.
  const turtle = new Turtle();
  const stroke = (points, ink, weight) => {
    setInk(ink);
    setWeight(weight);
    turtle.penup();
    turtle.goto(...points[0]);
    turtle.pendown();
    for (const point of points.slice(1)) turtle.goto(...point);
    turtle.penup();
  };
  const loop = (points, ink, weight) => stroke([...points, points[0]], ink, weight);
  const value = (i) => beats[i % beats.length];
  loop([[-86,-86],[86,-86],[86,86],[-86,86]], 'grey', .6);
  for (let i = -72; i <= 72; i += 12) {
    stroke([[i,-86],[i,-82]], 'grey', .52);
    stroke([[-86,i],[-82,i]], 'grey', .52);
  }
  if (kind === 0) {
    // Folded grid: short and long sentences shift alternating ledges.
    for (let row = 0; row < 10; row++) {
      const y = -66 + row * 13, x = -67 + value(row) % 14;
      const depth = 12 + value(row + 6) % 13;
      const points = [[x,y+depth],[x+depth,y],[71,y],[71-depth,y+depth],[x,y+depth]];
      stroke(points, row % 3 === 0 ? 'blue' : 'ink', row % 3 === 0 ? 1.75 : .85);
      for (let j = 1; j <= 9; j++) {
        const t = j / 10, a = x + depth + (71 - x - depth)*t;
        stroke([[a,y],[a-depth,y+depth]], 'grey', .53);
      }
    }
  } else if (kind === 1) {
    // Crossed wires: an orthogonal route with data-driven junction heights.
    for (let row = 0; row < 10; row++) {
      const y = -69 + row * 15, turn = -61 + (value(row) % 7)*13;
      const bump = (row % 2 ? -1 : 1) * (4 + value(row + 11) % 7);
      stroke([[-71,y],[turn,y],[turn,y+bump],[72,y+bump]], row % 3 ? 'ink' : 'blue', row % 3 ? .85 : 1.8);
      loop([[turn-2.5,y],[turn,y-2.5],[turn+2.5,y],[turn,y+2.5]], 'blue', .8);
      stroke([[67,y+bump-2],[67,y+bump+2]], 'grey', .6);
    }
  } else {
    // Signal rings: sentence lengths shift the vertices of concentric outlines.
    const vertices = 22;
    for (let i = 0; i < 10; i++) {
      const points = Array.from({ length: vertices }, (_, j) => {
        const a = 2*Math.PI*j/vertices;
        const r = 15 + i*5.8 + (value(j+i*3) % 12-5.5)*(.47+i*.03);
        return [r*Math.cos(a), r*Math.sin(a)];
      });
      loop(points, i % 3 === 0 ? 'blue' : 'ink', i % 3 === 0 ? 1.65 : .84);
    }
    for (let j = 0; j < vertices; j++) {
      const a = 2*Math.PI*j/vertices;
      stroke([[75*Math.cos(a),75*Math.sin(a)],[79*Math.cos(a),79*Math.sin(a)]], 'grey', .55);
    }
  }
}

const generated = [];
const verify = process.argv.includes('--verify');
if (!verify) mkdirSync(output, { recursive: true });
for (const article of articles) {
  const plate = articleMargin(article);
  if (plate?.type !== 'tortoise') continue;
  assert.match(article.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  const beats = extractStats(article).sentenceWordCounts.slice(0, 72);
  if (!beats.length) beats.push(1);
  const run = (data) => {
    const code = `(${draw.toString()})(${plate.style},${JSON.stringify(data)});`;
    const result = collectSegments(code, { maxSegments: 700, maxSteps: 1 });
    const count = result.segments.length / 4;
    assert.ok(!result.error && !result.truncated && count >= 30 && count <= 700,
      `${article.slug}: ${result.error ?? result.truncatedBy ?? count}`);
    assert.ok(result.segments.every((n) => Number.isFinite(n) && Math.abs(n) <= 100));
    const svg = segmentsToSvg(result.segments, {
      styles: result.styles, background: '#eee9dc', size: 480, title: plate.title,
    }).replace('<rect ', style + '<rect ').replaceAll('<path ', '<path pathLength="1" ');
    assert.ok(Buffer.byteLength(svg) < 32_000);
    return { svg, count };
  };
  const { svg, count } = run(beats);
  if (verify) {
    assert.equal(run([...beats]).svg, svg);
    assert.notEqual(run(beats.map((b) => b + 1)).svg, svg);
    assert.ok(!/<(?:script|image|foreignObject)|href=/i.test(svg));
  } else {
    writeFileSync(fileURLToPath(new URL(article.slug + '.svg', output)), svg);
  }
  generated.push(article.slug);
  console.log(`${article.slug}: ${plate.title}; ${count} Turtletoy segments`);
}
assert.equal(new Set(generated).size, generated.length);
console.log(`${verify ? 'Verified' : 'Generated'} ${generated.length} Turtletoy margin plates.`);
