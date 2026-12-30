// Editorial production tool, not a public source-code execution service.
// Uses the same hash-pinned SIMON 0.1 worker that Toolglass already ships.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const mode = process.argv[2];
assert(['--write', '--verify'].includes(mode), 'Use --write or --verify');
const playerVersion = '0.1.0';
const workerPath = path.join(root, 'public/greyhound', playerVersion, 'greyhound-worker.js');
const workerPin = 'sha256:dca2409eb55bff93f47bb3c91be97064e8d40be3453738380f5ad4fefb209568';
const sha = (s) => 'sha256:' + crypto.createHash('sha256').update(s).digest('hex');
const canonical = (v) => v === null || typeof v !== 'object' ? JSON.stringify(v)
  : Array.isArray(v) ? '[' + v.map(canonical).join(',') + ']'
  : '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
const json = (v) => JSON.stringify(v, null, 2) + '\n';
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
assert.equal(sha(fs.readFileSync(workerPath)), workerPin, 'Published worker does not match the approved SIMON runtime');
const entries = JSON.parse(read('editorial/simon/plates.json'));
assert(Array.isArray(entries) && entries.length > 0 && entries.length <= 100);
const results = [];
const seen = new Set();
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const number = (x) => Number(x.toFixed(6)).toString();

// Adapter for the original browser worker's message protocol. It runs in
// this dedicated build process; no arbitrary JS or reader input is accepted.
let response;
let requestId = 0;
globalThis.self = { postMessage: (r) => { response = r; } };
await import(pathToFileURL(workerPath).href);
assert.equal(typeof self.onmessage, 'function');
function request(payload) {
  const id = ++requestId;
  response = undefined;
  self.onmessage({ data: { type: 'run', id, payload } });
  assert.equal(response?.id, id, 'No matching worker response');
  return response.value ?? response;
}
function checkedPlan(result) {
  assert(result?.ok, 'SIMON refused: ' + JSON.stringify(result));
  assert(result.plan?.ok);
  const actions = result.plan.actions;
  assert(Array.isArray(actions) && actions.length > 0 && actions.length <= 200);
  for (const a of actions) {
    assert.equal(a.capability, 'gfx.segment');
    assert.equal(a.effect, 'graphics');
    assert.equal(a.version, '1');
    assert(Array.isArray(a.args) && a.args.length === 6);
    const [x1,y1,x2,y2,ink,width] = a.args;
    assert([x1,y1,x2,y2].every(v => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= 118));
    assert(typeof ink === 'string' && /^#[\da-fA-F]{6}$/.test(ink));
    assert(typeof width === 'number' && Number.isFinite(width) && width >= 0.1 && width <= 4);
  }
  return actions;
}
function poster(entry, actions) {
  const lines = actions.map(a => {
    const [x1,y1,x2,y2,ink,width] = a.args;
    return '  <line x1="' + number(x1) + '" y1="' + number(y1) + '" x2="' + number(x2) +
      '" y2="' + number(y2) + '" stroke="' + ink + '" stroke-width="' + number(width) + '" stroke-linecap="round"/>';
  });
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-120 -120 240 240" width="720" height="720" role="img" aria-labelledby="title desc">',
    '  <title id="title">' + escape(entry.title) + '</title>',
    '  <desc id="desc">' + escape(entry.alt) + '</desc>',
    '  <rect x="-120" y="-120" width="240" height="240" fill="#111318"/>',
    ...lines,
    '</svg>',
    '',
  ].join('\n');
}
for (const [index, entry] of entries.entries()) {
  const {id, title, description, alt, controls, seed} = entry;
  assert(typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) && !seen.has(id));
  seen.add(id);
  assert([title, description, alt].every(s => typeof s === 'string' && s.length > 0 && s.length < 500));
  assert(Number.isSafeInteger(seed) && seed >= 0);
  assert(Array.isArray(controls) && controls.length >= 1 && controls.length <= 4);
  const params = new Set(['phase']);
  const initial = {phase: 0};
  for (const c of controls) {
    assert(c.type === 'number' && c.event === 'render' && /^[a-z][a-z0-9_]*$/.test(c.param) && !params.has(c.param));
    assert(c.id === c.param && typeof c.label === 'string');
    assert([c.min,c.max,c.step,c.initial].every(Number.isFinite));
    assert(c.min < c.max && c.step > 0 && c.initial >= c.min && c.initial <= c.max);
    params.add(c.param);
    initial[c.param] = c.initial;
  }
  const source = read('editorial/simon/' + id + '.simon').replaceAll('\r\n', '\n');
  assert(Buffer.byteLength(source) <= 32768);
  const cartridge = {
    schema: 'simon.cartridge.v1',
    metadata: { title, author: 'Toolglass / SIMON Project', license: 'MIT', version: '1.0.0', description },
    source, modules: [], libraries: [],
    capabilities: { required: ['gfx.segment'], optional: [] },
    presentation: { entryEvent: 'render', canvas: {width: 240,height: 240,background:'#111318'}, role:'exhibit' },
    resources: {maxFuel:100000,maxAllocations:50000,maxActions:200,maxStateBytes:4096,maxActionPayloadBytes:32768,maxCallDepth:32},
    seed, initialState: null, assets: {},
  };
  // SIMON v0.1 canonical cartridge representation uses a sorted asset list;
  // these restricted editorial cartridges have no external modules or assets.
  const digest = sha(canonical({...cartridge, assets: []}));
  const cartridgeJson = json(cartridge);
  const incarnation = index + 1;
  const load = () => request({kind:'load', incarnation, cartridgeJson, expectedCanonicalDigest:digest, entryEvent:'render', initialPayload:initial});
  const first = load();
  assert.equal(first.digest, digest, JSON.stringify(first));
  const actions = checkedPlan(first);
  const step = (payload) => checkedPlan(request({kind:'step', incarnation, event:'render', payload}));
  // Test every control corner at two representative phases, plus replay.
  let corners = [{...initial}];
  for (const c of controls) corners = corners.flatMap(p => [{...p, [c.param]:c.min}, {...p,[c.param]:c.max}]);
  for (const p of corners) for (const phase of [0, 12]) step({...p, phase});
  for (const c of controls) assert.notDeepEqual(step({...initial,[c.param]:c.initial === c.min ? c.max : c.min}), actions, 'Control is inert: ' + c.param);
  assert.notDeepEqual(step({...initial,phase:12}), actions, 'Time is inert');
  assert.deepEqual(step(initial), actions, 'Replay differed');
  assert.deepEqual(checkedPlan(load()), actions, 'Reload differed');
  const badDigest = request({kind:'load', incarnation, cartridgeJson, expectedCanonicalDigest:'sha256:'+'0'.repeat(64), entryEvent:'render', initialPayload:initial});
  assert.equal(badDigest.code, 'CANONICAL_DIGEST_MISMATCH');
  const descriptor = {
    schema:'greyhound.exhibit.v1', id, title, description,
    attribution:{author:'Toolglass / SIMON Project',license:'MIT'},
    poster:{path:'poster.svg',width:720,height:720,alt},
    fallback:{summary:description},
    profile:'basic',playerVersion,
    cartridge:{path:'plate.cartridge.json',rawSha256:sha(cartridgeJson),canonicalDigest:digest,bytes:Buffer.byteLength(cartridgeJson)},
    controls,
    presentation:{mode:'svg',width:240,height:240,maxFps:12,maxDurationSec:30,reducedMotion:'manual-step'},
  };
  const dir = path.join(root,'public/greyhound/exhibits',id);
  for (const [name, bytes] of Object.entries({'source.simon':source,'plate.cartridge.json':cartridgeJson,'poster.svg':poster(entry,actions),'plate.exhibit.json':json(descriptor)})) {
    const filename = path.join(dir,name);
    if (mode === '--verify') assert.equal(sha(fs.readFileSync(filename)),sha(bytes),'Stale editorial plate: '+filename);
    results.push({filename,bytes});
  }
  console.log(id + ': ' + actions.length + ' checked line actions; ' + (corners.length * 2) + ' control corners/phase cases; replay, reload, and bad digest verified.');
}
if(mode === '--write') {
  for(const {filename,bytes} of results) {
    fs.mkdirSync(path.dirname(filename),{recursive:true});
    fs.writeFileSync(filename,bytes);
  }
}
console.log('SIMON editorial plates ' + (mode === '--verify' ? 'match committed bytes' : 'generated') + ' (' + entries.length + ').');
