// Generate static art and the finite hand-position tables using the current SIMON
// and Baby Graphics. Run with a built SIMON checkout at the pinned revision.
// No interpreter, process or network request is needed by the public clock.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = path.resolve(process.argv[2] || '../simon');
const pin = '305f89e590c55fdb74b470fc1209c6412f0f0496';
assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),pin);
const load = p => import(pathToFileURL(path.join(root,'dist/src',p)).href);
const { check, plan } = await load('core/index.js');
const { createExhibitHost } = await load('host/index.js');
const { ALL_STD_LIBRARIES } = await load('stdlib/index.js');
const { INK_FUNCTIONS } = await load('baby/graphics/ink.js');
const { SVG_FUNCTIONS } = await load('baby/graphics/svg.js');
const { mkScene, mkEl } = await load('baby/graphics/element.js');
const source = fs.readFileSync('editorial/simon/midnight-clock.simon','utf8');
const host = createExhibitHost();
const checked = check(source,{manifest:host.manifest,libraries:ALL_STD_LIBRARIES});
assert.equal(checked.status,'valid',JSON.stringify(checked.diagnostics));
function actions(event,payload) {
  const result = plan(checked,event,payload,null,{maxFuel:100000,maxActions:200,maxAllocations:50000});
  assert(result.ok,JSON.stringify(result));
  assert(result.actions.length>0 && result.actions.length <=200);
  for(const a of result.actions) {
    assert.equal(a.capability,'gfx.segment');
    assert(a.args.slice(0,4).every(n=>Number.isFinite(n)&&n>=0&&n<=100));
    assert.match(a.args[4],/^#[0-9a-f]{6}$/i);
  }
  return result.actions;
}
const call = (list,name,args)=>list.find(x=>x.name===name).impl(args,{burnFuel(){},alloc(){}});
const engine=call(INK_FUNCTIONS,'gfx.ink_guilloche',[50,50,20,12,1,2027]);
const ticks=actions('dial',{detail:1}).map(({args:[x1,y1,x2,y2,stroke,strokeWidth]})=>mkEl({shape:'line',x1,y1,x2,y2,stroke,strokeWidth}));
const scene=mkScene('none',[...engine.elements.map(e=>mkEl({...e,opacity:0.27,strokeWidth:0.7})),...ticks]);
const svg=call(SVG_FUNCTIONS,'gfx.scene_svg',[scene,100,100]);
assert(svg.includes('<svg')&&svg.includes('polyline')&&svg.includes('<line'));
fs.writeFileSync('public/art/midnight-clock/dial.svg',svg+'\n');
const quant=n=>Math.round(n*100)/100;
function table(steps,radius,ink,weight){
 const positions=[];
 for(let start=0;start<steps;start+=120) {
  const count=Math.min(120,steps-start);
  for(const {args:[x1,y1,x2,y2]} of actions('hands',{start,count,steps,radius,ink,weight})) {
    assert.equal(x1,50);assert.equal(y1,50);
    positions.push([quant(x2),quant(y2)]);
  }
 }
 assert.equal(positions.length,steps);
 assert.deepEqual(positions[0],[50,50-radius]);
 assert.deepEqual(positions[steps/4],[50+radius,50]);
 assert.deepEqual(positions[steps/2],[50,50+radius]);
 assert.deepEqual(positions[3*steps/4],[50-radius,50]);
 return positions;
}
const positions={hour:table(1440,40,'#224e94',4),minute:table(60,28,'#262a2d',3),second:table(60,22,'#ad4c2d',1.8)};
fs.writeFileSync('content/midnight-clock.json',JSON.stringify(positions)+'\n');
console.log('SIMON '+pin+': 84 checked dial ticks; Baby Graphics guilloche; 1,560 checked hand positions; cardinal endpoints verified.');
