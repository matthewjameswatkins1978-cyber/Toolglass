// The Mechanical Ouroboros — Pip / Toolglass.
// Original Tortoise programme. Change STUDY to 0 (Patent), 1 (Ribbon) or 2 (Rivet).
const STUDY = 2;
const t = new Turtle(), RAD = Math.PI / 180;
const P = (a,r) => [r*Math.cos(a*RAD),8+r*Math.sin(a*RAD)];
function ink(col,w){setInk(col);setWeight(w);}
function line(pts){t.pu();t.goto(...pts[0]);t.pd();for(const p of pts.slice(1))t.goto(...p);t.pu();}
function poly(pts){line([...pts,pts[0]]);}
function arc(a,b,r,n=18){return Array.from({length:n+1},(_,j)=>P(a+(b-a)*j/n,r));}
function circ(x,y,r,n=24){poly(Array.from({length:n},(_,j)=>[x+r*Math.cos(j*2*Math.PI/n),y+r*Math.sin(j*2*Math.PI/n)]));}
function ring(a,b,lo,hi){poly([...arc(a,b,hi),...arc(b,a,lo)]);}
function join(a,r,s){line([P(a,r),P(a,s)]);}
function bez(p,q,r,s){return Array.from({length:25},(_,i)=>{const u=i/24,v=1-u;return p.map((x,k)=>v*v*v*x+3*v*v*u*q[k]+3*v*u*u*r[k]+u*u*u*s[k]);});}
// The shell: identical plate rules, with width and joint size tapering towards the tail.
const count=STUDY===0?18:STUDY===1?10:15, start=-56, end=230;
for(let i=0;i<count;i++){
  const a=start+(end-start)*i/count,b=start+(end-start)*(i+1)/count,m=(a+b)/2;
  const w=6+10*Math.pow(i/(count-1),0.65),R=61;
  ink('ink',STUDY===1?0.86:0.72);
  ring(a-0.35,b+0.35,R-0.76*w,R+0.76*w);
  ink('grey',0.26);
  for(let j=0;j<8;j++){const k=a+1.2+(b-a-3)*j/8;line([P(k,R+0.28*w),P(k+1.7,R+0.69*w)]);}
  ink('blue',STUDY===1?1.65:0.78);
  line(arc(a+0.5,b-0.7,R-0.36*w,10));
  ink('ink',0.36);
  line(arc(a+1,b-1,R+0.24*w,10));
  join(b-1.9,R-0.64*w,R+0.22*w);
  if(i>1 && (STUDY!==1 || i%2===0)){
    const [x,y]=P(m,R);
    ink(i%5===0?'rust':'ink',0.49);circ(x,y,1.15+w/12,18);
    line([[x-0.52,y+0.55],[x+0.52,y-0.55]]);
  }
}
// Tail tapers into a punched strip. The two curves terminate inside the jaws.
const a=P(start,66),b=P(start,56);
ink('ink',0.86);
line([...bez(a,[28,-56],[12,-57],[4,-57]),[2,-57],[2,-51],[5,-51],...bez([5,-51],[16,-51],[25,-48],b)]);
ink('blue',0.67);line(bez(P(start,61),[28,-52],[15,-54],[4,-54]));
ink('rust',0.5);for(let j=0;j<3;j++)circ(7+4*j,-54,0.77,10);
// Head and open jaw; eye, ratchet teeth, heat-sink fins.
ink('ink',1.12);
poly([[-52,-43],[-49,-65],[-43,-71],[-8,-71],[1,-67],[8,-62],[6,-58],[-18,-58],[-20,-49],[5,-49],[9,-46],[2,-40],[-28,-39],[-37,-31]]);
ink('ink',0.62);
line([[-48,-62],[-43,-67],[-9,-67],[-1,-63],[4,-62]]);
line([[-47,-44],[-39,-37],[-26,-44],[-12,-43]]);
for(let i=0;i<4;i++){
  const x=-14+i*4.9;
  line([[x,-58],[x+1.5,-55.7],[x+3,-58]]);
  line([[x-1,-49],[x+0.5,-51.2],[x+2,-49]]);
}
ink('blue',0.95);circ(-28,-58,6,32);
ink('blue',0.55);circ(-28,-58,3.65,22);
ink('rust',0.78);circ(-27,-58,1.08,14);
ink('grey',0.35);
for(let i=0;i<5;i++)line([[-45+i*2,-64],[-45+i*2,-60]]);
for(let i=0;i<4;i++)line([[-19+i*2.2,-46],[-17.4+i*2.2,-44]]);
// Patent-paper frame and registration marks.
ink('grey',0.26);
poly([[-89,-87],[89,-87],[89,88],[-89,88]]);
for(const x of [-89,89])for(const y of [-87,88]){
  line([[x-4,y],[x+4,y]]);line([[x,y-4],[x,y+4]]);
}
for(let j=-75;j<=75;j+=5){
  const mark=j%25===0?3.8:1.6;
  line([[j,88],[j,88-mark]]);
}
if(STUDY===0 || STUDY===2) {
  for(let a=-29;a<=185;a+=4){
    const k=a%5===1;
    line([P(a,81),P(a,k?84:82.5)]);
  }
}
if(STUDY===2){
  // Three open sets of circuit traces instead of annotation text.
  ink('grey',0.36);
  line([[-67,-53],[-61,-53],[-57,-58],[-52,-58]]);circ(-70,-53,2,14);
  line([[32,-72],[20,-72],[12,-64]]);circ(34,-72,2,14);
  line([[78,58],[70,58],[67,62]]);circ(80,58,2,14);
}
function walk(){return false;}
