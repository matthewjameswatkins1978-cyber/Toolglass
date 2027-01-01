// Tests the real exported route and existing opaque player, with ChromeDriver
// already provided by the CI runner. No browser/runtime package dependency.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { once } from 'node:events';

const root = path.resolve('dist/pages');
assert(fs.existsSync(path.join(root, 'simon/index.html')), 'Build and prepare Pages first');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.css':'text/css','.rsc':'text/x-component','.woff2':'font/woff2'};
const server = http.createServer((req,res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    let file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
    if (file !== root && !file.startsWith(root + path.sep)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file,'index.html');
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return res.writeHead(404).end();
    res.setHeader('Content-Type',mime[path.extname(file)] ?? 'application/octet-stream');
    res.setHeader('Cache-Control','no-store');
    fs.createReadStream(file).pipe(res);
  } catch { res.writeHead(500).end(); }
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
const url = 'http://127.0.0.1:' + server.address().port + '/simon/';
const driverPath = process.env.CHROMEWEBDRIVER && fs.existsSync(path.join(process.env.CHROMEWEBDRIVER,'chromedriver'))
  ? path.join(process.env.CHROMEWEBDRIVER,'chromedriver') : 'chromedriver';
const port = 9515;
const driver = spawn(driverPath,['--port=' + port,'--allowed-ips=127.0.0.1'],{stdio:['ignore','pipe','pipe']});
let driverError = '';
driver.on('error',e => { driverError = String(e); });
driver.stderr.on('data',b => { driverError += String(b); });
driver.stdout.resume();
let session;
const address = 'http://127.0.0.1:' + port;
async function call(method, endpoint, params) {
  const res = await fetch(address + endpoint, {method, ...(params === undefined ? {} : {headers:{'Content-Type':'application/json'},body:JSON.stringify(params)}),signal:AbortSignal.timeout(20000)});
  const data = await res.json();
  if (!res.ok || data.value?.error) throw new Error(endpoint + ': ' + JSON.stringify(data.value));
  return data.value;
}
async function waitFor(fn, description, timeout = 20000) {
  const end = Date.now() + timeout;
  let error;
  while (Date.now() < end) {
    try { const value = await fn(); if (value) return value; } catch (e) { error = e; }
    await delay(200);
  }
  throw new Error('Timed out: ' + description + (error ? '; ' + error : ''));
}
const command = (endpoint, params) => call('POST','/session/' + session + endpoint,params);
const execute = (script, args = []) => command('/execute/sync',{script,args});
const element = (selector) => command('/element',{using:'css selector',value:selector});
const click = async (selector) => {
  const e = await element(selector);
  return command('/element/' + e['element-6066-11e4-a52e-4f735466cecf'] + '/click',{});
};
const cdp = (cmd,params) => command('/goog/cdp/execute',{cmd,params});
const navigate = () => command('/url',{url});
const waitLoader = async () => {
  await waitFor(() => execute('return !!document.querySelector("[data-greyhound-activate]") && document.readyState === "complete" && performance.getEntriesByType("resource").some(e=>e.name.endsWith("greyhound-loader.js"))'), 'static poster and activation loader');
  await delay(300);
};
const mount = async () => {
  await waitLoader();
  assert.equal(await execute('return document.querySelectorAll("#greyhound-interference-press iframe").length'),0);
  assert(await execute('return !performance.getEntriesByType("resource").some(e=>/plate\\.cartridge|greyhound-worker|\\.wav/.test(e.name))'), 'Heavy resources loaded before activation');
  await click('[data-greyhound-activate]');
  await waitFor(() => execute('const r=document.querySelector("#greyhound-interference-press"); return !!r?.querySelector("iframe")&&!r.querySelector("figure")'), 'successful Greyhound handshake');
  assert.equal(await execute('return document.querySelector("#greyhound-interference-press iframe").getAttribute("sandbox")'),'allow-scripts');
  await command('/frame',{id:await element('#greyhound-interference-press iframe')});
  await waitFor(() => execute('return document.querySelectorAll("#scene-host svg line").length === 90'),'90 rendered SIMON lines');
  assert.equal(await execute('return self.origin'),'null','Player frame must have opaque origin');
};
const geometry = () => execute('return Array.from(document.querySelectorAll("#scene-host line"),x=>x.outerHTML).join("")');
async function changeControl(name,value) {
  const before = await geometry();
  await execute('const c=[...document.querySelectorAll("#controls-host input")].find(x=>x.getAttribute("aria-label")===arguments[0]); if(!c)throw Error("Missing control"); c.value=arguments[1]; c.dispatchEvent(new Event("input",{bubbles:true}));',[name,String(value)]);
  await waitFor(async () => (await geometry()) !== before,'control changed live geometry: ' + name);
}
try {
  await waitFor(() => call('GET','/status').then(x=>x.ready), 'ChromeDriver startup ' + driverError, 10000);
  const created = await call('POST','/session',{capabilities:{alwaysMatch:{browserName:'chrome','goog:chromeOptions':{args:['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--window-size=1000,900']}}}});
  session = created.sessionId;
  await command('/timeouts',{implicit:0,script:10000,pageLoad:15000});
  await cdp('Network.enable',{});
  await cdp('Network.setBlockedURLs',{urls:['https://*']});
  await navigate();
  await mount();
  await click('#btn-reset');
  await waitFor(() => execute('return document.querySelector("#status-text")?.textContent.startsWith("ready")'), 'paused baseline');
  await delay(300);
  await changeControl('Angle (degrees)',15);
  await changeControl('Line spacing',6.5);
  await click('#btn-reset');
  await waitFor(() => execute('return [...document.querySelectorAll("#controls-host input")].map(x=>x.value).join(",")==="7,4.6"'),'reset restores control values');
  await command('/frame',{id:null});
  console.log('Desktop browser: idle poster, isolated activation, 90 lines, both controls and reset passed.');

  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await navigate();
  await mount();
  await command('/frame',{id:null});
  console.log('Narrow/reduced-motion browser: static poster and isolated activation passed.');

  await cdp('Network.setBlockedURLs',{urls:['https://*','*plate.cartridge.json*']});
  await navigate();
  await waitLoader();
  await click('[data-greyhound-activate]');
  await waitFor(() => execute('return !!document.querySelector("#greyhound-interference-press .gh-error") && !!document.querySelector("#greyhound-interference-press img") && !document.querySelector("#greyhound-interference-press iframe")'),'failed fetch returns to poster');
  console.log('Failed cartridge request: static fallback passed.');

  // Margin notes are anchored in reading order, but must never cover one
  // another (or the main text) when longer copy wraps on the narrow rail.
  // Exercise the actual published HTML/CSS, not a synthetic approximation.
  await cdp('Network.setBlockedURLs',{urls:['https://*']});
  const articlesRoot = path.join(root,'articles');
  const marginalRoutes = fs.readdirSync(articlesRoot,{withFileTypes:true})
    .filter(e => e.isDirectory())
    .map(e => e.name)
    .filter(slug => {
      const file = path.join(articlesRoot,slug,'index.html');
      return fs.existsSync(file) && fs.readFileSync(file,'utf8').includes('class="correspondence-margin-box');
    });
  assert(marginalRoutes.includes('when-the-playground-becomes-the-workplace'));
  for (const width of [1440,960,390]) {
    await cdp('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<680});
    for (const slug of marginalRoutes) {
      await command('/url',{url:'http://127.0.0.1:'+server.address().port+'/articles/'+slug+'/'});
      await waitFor(() => execute('return document.readyState === "complete" && document.fonts.status === "loaded"'),'article styles and fonts: '+slug);
      const issues = await execute(`
        const article = document.querySelector('.magazine-article').getBoundingClientRect();
        const boxes = [...document.querySelectorAll('.correspondence-margin-box')].map(x=>x.getBoundingClientRect());
        const otherRail = [...document.querySelectorAll('.magazine-article-grid > aside, .magazine-article-grid > .article-margin-figure, .correspondence-rail-start')]
          .flatMap(e=>[...e.children]).filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect());
        const intersects=(r,s)=>r.left<s.right-1&&r.right>s.left+1&&r.top<s.bottom-1&&r.bottom>s.top+1;
        const issues=[];
        boxes.forEach((r,i)=>{
          if (r.left<0 || r.right>innerWidth+1 || r.height<=0) issues.push('box outside viewport '+i);
          if (innerWidth>=960 && r.left<article.right-1) issues.push('box inside main text '+i);
          if (innerWidth<960 && (r.left<article.left-1 || r.right>article.right+1)) issues.push('box outside inline column '+i);
          if (otherRail.some(s=>intersects(r,s))) issues.push('box overlaps other rail content '+i);
          for(let j=i+1;j<boxes.length;j++) if(intersects(r,boxes[j])) issues.push('overlapping boxes '+i+' and '+j);
        });
        return issues;
      `);
      assert.deepEqual(issues,[],slug+' at '+width+'px: '+issues.join('; '));
    }
    console.log('Article box-outs: '+marginalRoutes.length+' routes at '+width+'px, no collisions.');
  }

} finally {
  if(session) await call('DELETE','/session/' + session).catch(()=>{});
  driver.kill();
  server.close();
}
