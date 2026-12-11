/* Toolglass: Late Shift. One clock, five voices, a motif and its mirror.
   Change the settings, not the source, in the article's workbench. */
globalThis.LateShift = (() => {
  const rate=32000, tau=2*Math.PI, wave=(f,p)=>Math.sin(tau*f*p);
  const freq=Array.from({length:128},(_,n)=>440*2**((n-69)/12));
  const melody=[60,null,63,67,null,65,63,null,60,58,null,55,null,58,60,null];
  const roots=[36,32,39,34], chords=[[0,3,7],[0,4,7],[0,4,7],[0,3,7]];
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const settings=(raw={})=>({
    bpm:clamp(Number(raw.bpm)||114,82,146),
    axis:clamp(Math.round(Number(raw.axis)||65),60,72),
    echo:clamp(Number.isFinite(Number(raw.echo))?Number(raw.echo):1,0,1.4),
    duration:raw.full===false?24:180,
  });
  const env=(t,a,d)=>Math.min(1,t/a)*Math.exp(-t/d);
  const tone=(f,p)=>wave(f,p)+.19*wave(2*f,p);
  const noise=t=>(((t*1664525+1013904223)^Math.floor(t*2246822519/2048))&65535)/32768-1;
  function synth(raw={}) {
    const {bpm,axis,echo,duration}=settings(raw);
    const beat=60/bpm, step=beat/4, measure=beat*4;
    const coda=Math.floor((duration-7)/measure);
    function pluck(s) {
      if(s<0)return 0;
      const k=Math.floor(s/step),b=k>>4,i=k&15,p=s-k*step;
      if (b===0 || (b===1 && i>=8) || (duration===180 && b>=coda)) return 0;
      let note=melody[i];
      if(note===null)return 0;
      const section=b>=56 ? (b>>2)&1 : b>=4 && (b<32||b>=48);
      if(section) note=2*axis-note;
      return .135*tone(freq[note],p)*env(p,.008,.083);
    }
    const frames=Math.round(duration*rate);
    const out=new Int16Array(frames*2);
    function fill(from,to) {
      for(let t=from;t<Math.min(to,frames);t++) {
        const s=t/rate;
        const k=Math.floor(s/step), i=k&15, b=k>>4, p=s-k*step;
        const beatSlot=i>>2, bp=s-Math.floor(s/beat)*beat;
        const root=roots[b&3];
        const quiet=(b>=24 && b<32)||(b>=48&&b<56);
        const ending=duration===180&&b>=coda;
        const n=(noise(t)-noise(t-1))*.5;
        const bassHit=i===0||i===3||i===6||i===8||i===11||i===14;
        const bass=bassHit&&!ending ? (quiet?.15:.26)*tone(freq[root+[0,0,12,7][i>>2]],p)*env(p,.007,.093):0;
        const kick=!quiet&&!ending&&(beatSlot===0||beatSlot===2||(b>=4&&beatSlot===3))?.28*Math.exp(-bp/.09)*wave(1,43*bp+4.8*(1-Math.exp(-bp/.025))):0;
        const hat=!(i&1)&&!ending?(quiet?.024:.057)*n*Math.exp(-p/(i%4===2?.017:.038)):0;
        const sn=!quiet&&!ending&&(beatSlot===1||beatSlot===3)?.13*n*Math.exp(-bp/.055):0;
        const cp=s-Math.floor(s/(beat*2))*beat*2;
        const f=root+24, ch=chords[b&3];
        const chord=b>=3&&!ending?.035*(wave(freq[f+ch[0]],cp)+wave(freq[f+ch[1]],cp)+wave(freq[f+ch[2]],cp))*env(cp,.05,quiet?.84:.48):0;
        const hp=s-(b*16+14)*step;
        const hinge=(b===3||b===31||b===55)&&i>=14?.034*(wave(freq[59],hp)+wave(freq[62],hp)+wave(freq[65],hp)+wave(freq[68],hp))*env(hp,.012,.18):0;
        const nd=pluck(s);
        const delay1=pluck(s-3*step),delay2=pluck(s-6*step);
        const release=s-coda*measure;
        const last=ending?.09*(wave(freq[36],release)+.51*wave(freq[60],release)+.31*wave(freq[63],release)+.31*wave(freq[67],release))*env(release,.065,1.86):0;
        const centre=bass+kick+sn+chord+hinge+nd+last;
        const edge=Math.min(1,s/.012,(duration-s)/.36);
        const left=(centre+hat+echo*(.41*delay1+.14*delay2))*edge;
        const right=(centre+hat+echo*(.35*delay1+.20*delay2))*edge;
        out[t*2]=Math.round(clamp(left,-.97,.97)*32767);
        out[t*2+1]=Math.round(clamp(right,-.97,.97)*32767);
      }
    }
    return {frames,out,fill,duration};
  }
  function wav(out) {
    const data=new ArrayBuffer(44+out.length*2), v=new DataView(data);
    const ascii=(n,s)=>[...s].forEach((c,i)=>v.setUint8(n+i,c.charCodeAt(0)));
    ascii(0,'RIFF'); v.setUint32(4,data.byteLength-8,true); ascii(8,'WAVE');
    ascii(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);
    v.setUint16(22,2,true);v.setUint32(24,rate,true);v.setUint32(28,rate*4,true);
    v.setUint16(32,4,true);v.setUint16(34,16,true);
    ascii(36,'data');v.setUint32(40,out.length*2,true);
    new Int16Array(data,44).set(out); // PCM is little endian in all target browsers.
    return data;
  }
  return {rate,settings,synth,wav};
})();
