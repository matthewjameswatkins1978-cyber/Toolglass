// Toolglass Christmas 2026: 16 bars of the traditional Jingle Bells chorus,
// straight 4/4, no drums. Original reharmonisation for SIMON Baby Sound.
// Usage: node jingle-bells-2026.mjs /path/to/simon/dist /path/to/output.wav
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const [dist, output] = process.argv.slice(2);
if (!dist || !output) throw Error('Supply SIMON dist path and WAV destination');
const {makeRat} = await import(pathToFileURL(resolve(dist,'src/core/rational.js')));
const {renderBabyScore} = await import(pathToFileURL(resolve(dist,'src/host/baby-sound-render.js')));
const {encodeMidi} = await import(pathToFileURL(resolve(dist,'src/baby/sound/index.js')));
const rat = (n,d=1)=>makeRat(n,d,undefined,'DIVISION_BY_ZERO');
const events=[];
const note=(trackId,presetId,midi,beat,gate,velocity,channel,sem={})=>{
  events.push({trackId,presetId,kind:'synth',step:midi-60,onset:rat(Math.round(beat*4),4),
    duration:rat(Math.round(gate*4),4),velocity,accent:false,ratchet:1,channel,sem});
};
// One complete public-domain chorus, C major; melody is never reharmonised
// by altering its pitch or metric placement.
const a = [
 [[64,1],[64,1],[64,2]], [[64,1],[64,1],[64,2]], [[64,1],[67,1],[60,1],[62,1]], [[64,4]],
 [[65,1],[65,1],[65,1],[65,1]], [[65,1],[64,1],[64,.5],[64,.5],[64,1]],
 [[64,1],[62,1],[62,1],[64,1]], [[62,2],[67,2]],
];
const b = [...a.slice(0,6),[[67,1],[67,1],[65,1],[62,1]],[[60,4]]];
const melody=[...a,...b];
melody.forEach((bar,i)=>{
  let t=i*4;
  for(const [p,d] of bar){
    note('melody','keys_ep_fm',p+12,t,Math.max(.25,d-.25),.78,0,{brightness:.57,decay:.88});
    t+=d;
  }
  if(t!==(i+1)*4) throw Error('Malformed melody bar');
});
// Beat, root, voiced chord. Starts simply and develops extensions, passing
// diminished harmony, secondary dominants, then deliberately atonal clusters.
const changes=[
 [[0,36,[48,52,55]]], [[0,36,[48,52,57]]], [[0,36,[48,52,55]]], [[0,36,[48,52,55,59]]],
 [[0,41,[48,53,57,60]]], [[0,40,[48,55,57,62]]], [[0,38,[48,54,57,60]],[2,43,[47,53,57,62]]], [[0,43,[47,53,57,62]]],
 [[0,36,[52,55,59,62]],[2,45,[49,55,59,65]]], [[0,38,[48,53,57,64]],[2,43,[47,53,57,64]]],
 [[0,36,[52,55,59,62]],[2,44,[48,54,60,63]]], [[0,45,[49,55,60,64]],[2,38,[48,53,57,64]]],
 [[0,41,[52,57,60,67]],[2,42,[48,51,57,63,64]]],
 [[0,43,[48,52,57,62]],[2,44,[49,50,55,61,65]]],
 [[0,38,[48,49,54,59,63]],[1,39,[47,50,51,56,62]],[2,42,[48,49,55,60,64]],[3,41,[46,47,53,58,61,66]]],
 // Last bar: twelve pitch classes in a tritone-pair row, grouped
 // into three attacks, then the entire chromatic aggregate ("oh dear").
 [[0,37,[49,48,54,55]],[1,42,[50,56,51,57]],[2,37,[52,58,53,59]],[3,42,[44,45,46,47,48,49,50,51,52,53,54,55]]]
];
changes.forEach((bar,i)=>{
  for(let j=0;j<bar.length;j++){
    const [start,root,chord]=bar[j], end=bar[j+1]?.[0]??4;
    const span=end-start;
    for(let n=start;n<end;n++){
      const p=i<4?root+(n%2?7:0):n===start?root:n===end-1 && i<15?((root+7)>48?root-5:root+7):root+12;
      note('bass','bass_finger_pluck',p,i*4+n,.75,.43,1,{brightness:.35,body:.6});
    }
    for(const p of chord){
      note('harmony','keys_tine_fm',p,i*4+start,span-.25,i<8?.23:i>=14?.26:.19,2,{brightness:i>=14?.7:.38,decay:.68});
      if(i>=8 && !(i===15 && start===3)) note('organ','keys_organ',p,i*4+start,span-.25,.095,3,{brightness:.31,body:.38,space:.15});
    }
    // Slightly firmer off-beat comp in the latter phrase; no timing swing.
    if(i>=4 && i<15 && span>=2){
      for(const p of chord.slice(1))note('harmony','keys_tine_fm',p,i*4+start+1.5,.5,.13,2,{brightness:.45});
    }
  }
});
events.sort((a,b)=>a.onset.n/a.onset.d-b.onset.n/b.onset.d);
const score={id:'toolglass-jingle-bells-2026',tempoBpm:rat(136),tuning:'12-edo',
 pattern:{id:'christmas',bars:16,stepsPerBar:16,subdivisionBeats:rat(1,4),swing:0,seed:20261224,tracks:[]},
 events,totalBeats:rat(66)};
const render=renderBabyScore(score,{allowedCapabilities:new Set(['audio.render_wav']),maxActions:10,maxPayloadBytes:1_000_000},
 {sampleRate:32000,maxSeconds:30,maxPolyphony:24});
if(render.clippedSamples || render.eventsRendered!==events.length)throw Error('Render did not pass');
writeFileSync(output,render.wav);
writeFileSync(output.replace(/\.wav$/i,'.mid'),encodeMidi(score));
console.log(JSON.stringify({events:render.eventsRendered,frames:render.frames,sampleRate:render.sampleRate,
 peak:render.peak,rms:render.rms,clipped:render.clippedSamples,polyphony:render.polyphonyPeak,wavSha:render.sha256,
 bars:16,bpm:136,drums:0,swing:0}));
