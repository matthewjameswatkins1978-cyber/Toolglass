// TOOLGLASS / THE TORTOISE
// THE MISSING HANDS — original conceptual engraving for Godfried-Willem Raes.
// Actual Turtletoy pen movements. No raster textures, remote assets, or audio.
// 1200 x 820 print plate, within the square Tortoise coordinate world.
const t=new Turtle(),W=1200,H=820,S=6.25,CX=600,CY=410;
const D=Math.PI/180;
let ink='ink',weight=1.2, backdrop=false;
const masks=[
 [226,258,-94,-26,94,78],[277,254,-92,-29,92,71],[316,261,-63,-35,63,37],
 [166,259,-70,-39,70,53],[111,258,-81,-35,81,34],[67,260,-54,-39,55,41],
 [195,257,-47,-39,43,39],[138,260,-53,-36,53,36]
];
function toLocal(X,Y,a,r){
 const A=a*D;let x=X-CX-r*Math.cos(A),y=Y-CY-r*Math.sin(A);
 return [-x*Math.sin(A)+y*Math.cos(A),x*Math.cos(A)+y*Math.sin(A)]
}
function uncovered(A,B){
 let covered=[];
 for(const [a,r,x0,y0,x1,y1] of masks){
   const p=toLocal(...A,a,r),q=toLocal(...B,a,r);
   let lo=0,hi=1;
   for(const [v,d,l,h] of [[p[0],q[0]-p[0],x0,x1],[p[1],q[1]-p[1],y0,y1]]){
     if(Math.abs(d)<1e-9){if(v<l||v>h){lo=1;hi=0;break;}}
     else{let A=(l-v)/d,B=(h-v)/d;lo=Math.max(lo,Math.min(A,B));hi=Math.min(hi,Math.max(A,B));}
   }
   if(lo<hi)covered.push([Math.max(0,lo),Math.min(1,hi)]);
 }
 covered.sort((a,b)=>a[0]-b[0]);let at=0,open=[];
 for(const [l,h] of covered){if(l>at)open.push([at,l]);at=Math.max(at,h)}
 if(at<1)open.push([at,1]);
 return open.map(([l,h])=>[[A[0]+(B[0]-A[0])*l,A[1]+(B[1]-A[1])*l],[A[0]+(B[0]-A[0])*h,A[1]+(B[1]-A[1])*h]]);
}
function pen(i='ink',w=1.2){ink=i;weight=w;setInk(i);setWeight(Math.max(.1,w/S));}
function P(x,y){return [(x-CX)/S,(y-CY)/S]}
function strokeRaw(points){
 if(points.length<2)return;
 t.penup();t.goto(...P(...points[0]));t.pendown();
 for(const p of points.slice(1))t.goto(...P(...p));t.penup();
}
function stroke(points){
 if(!backdrop){strokeRaw(points);return;}
 for(let i=1;i<points.length;i++)for(const p of uncovered(points[i-1],points[i]))strokeRaw(p);
}
function L(x,y,X,Y){stroke([[x,y],[X,Y]]);}
function loop(points){stroke([...points,points[0]]);}
function rect(x,y,w,h){loop([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);}
function ellipse(x,y,rx,ry,a=0,b=360,step=4){
 const n=Math.max(2,Math.ceil(Math.abs(b-a)/step));
 stroke(Array.from({length:n+1},(_,i)=>{const q=(a+(b-a)*i/n)*D;return [x+rx*Math.cos(q),y+ry*Math.sin(q)]}));
}
function theta(a,r,cx=CX,cy=CY){return[cx+r*Math.cos(a*D),cy+r*Math.sin(a*D)];}
function arc(r,a,b,step=2,cx=CX,cy=CY){const n=Math.ceil(Math.abs(b-a)/step);stroke(Array.from({length:n+1},(_,i)=>theta(a+(b-a)*i/n,r,cx,cy)));}
function ring(a,b,r,R){const n=Math.ceil((b-a)/2);loop([...Array.from({length:n+1},(_,i)=>theta(a+(b-a)*i/n,R)),...Array.from({length:n+1},(_,i)=>theta(b-(b-a)*i/n,r))]);}
function hatch(p,spacing=4,s=.75){
 const v=p.map(([x,y])=>y-s*x);
 for(let d=Math.floor(Math.min(...v)/spacing)*spacing;d<=Math.max(...v);d+=spacing){
 const xs=[];for(let i=0;i<p.length;i++){let j=(i+1)%p.length;if((v[i]<=d&&d<v[j])||(v[j]<=d&&d<v[i]))xs.push(p[i][0]+(p[j][0]-p[i][0])*(d-v[i])/(v[j]-v[i]));}
 xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)L(xs[i],d+s*xs[i],xs[i+1],d+s*xs[i+1]);
 }}
function shade(p,d=4,s=.72,cross=true){const oi=ink,ow=weight;pen('grey',.65);hatch(p,d,s);if(cross)hatch(p,d*1.65,-.58);pen(oi,ow);}
function bolt(x,y,r=3){ellipse(x,y,r,r,0,360,45);L(x-r*.57,y-r*.2,x+r*.57,y+r*.2);}
function polyArc(a,b,r,R){const n=Math.ceil((b-a)/2);return [...Array.from({length:n+1},(_,i)=>theta(a+(b-a)*i/n,R)),...Array.from({length:n+1},(_,i)=>theta(b-(b-a)*i/n,r))];}
function cubic(a,b,c,d,n=22){
 stroke(Array.from({length:n+1},(_,i)=>{const q=i/n,k=1-q;return [k*k*k*a[0]+3*k*k*q*b[0]+3*k*q*q*c[0]+q*q*q*d[0],k*k*k*a[1]+3*k*k*q*b[1]+3*k*q*q*c[1]+q*q*q*d[1]]}));
}
function gear(x,y,r,n,accent='ink'){
 const pts=[];for(let i=0;i<n*4;i++){const a=i/(n*4)*360, v=[.84,1,1,.84][i%4];pts.push(theta(a,r*v,x,y));}
 pen('ink',1.6);loop(pts);ellipse(x,y,r*.78,r*.78);pen('grey',.75);ellipse(x,y,r*.72,r*.72);
 for(let i=0;i<n;i++){const a=360*i/n;const p=theta(a,r*.77,x,y),q=theta(a+5,r*.88,x,y);L(...p,...q);}
 pen(accent,1.1);ellipse(x,y,r*.46,r*.46);ellipse(x,y,r*.36,r*.36);
 for(let j=0;j<6;j++){let a=j*60;let p=theta(a-5,r*.37,x,y),q=theta(a-5,r*.7,x,y);L(...p,...q);p=theta(a+5,r*.37,x,y);q=theta(a+5,r*.7,x,y);L(...p,...q);}
 pen('ink',1.3);ellipse(x,y,r*.14,r*.14);bolt(x,y,r*.075);
}
// Registration, small compositor's ruler.
pen('grey',.75);rect(20,20,1160,780);
for(const [x,y,sx,sy] of [[20,20,1,1],[1180,20,-1,1],[20,800,1,-1],[1180,800,-1,-1]]){
 pen('ink',1.3);L(x,y,x+22*sx,y);L(x,y,x,y+22*sy);pen('rust',.8);ellipse(x,y,4,4,0,360,30);}
for(let x=50;x<1160;x+=25){pen('grey',.65);L(x,32,x,32+(x%100===0?10:4));L(x,788,x,788-(x%100===0?10:4));}
for(let y=50;y<790;y+=25){L(32,y,32+(y%100===0?10:4),y);L(1168,y,1168-(y%100===0?10:4),y);}
// Machine backbone: old blackened steel; the interrupted future sector (upper right)
// is drawn as incomplete registration arcs, not a filled-in invented future.
const a0=42,a1=332;backdrop=true;
for(const r of [183,189,197,208,286,299,308,323,332,340]){
 pen(r===183||r===208||r===299||r===340?'ink':'grey',r===183||r===340?2:0.8);
 arc(r,a0,a1,1.5);
}
for(const [r,R] of [[189,197],[299,308],[323,332]]){
 shade(polyArc(a0,a1,r,R),3.2,.8,true);
}
pen('ink',1.5);
for(const a of [a0,a1]){
 L(...theta(a,183),...theta(a,340));L(...theta(a+((a===a0)?2:-2),189),...theta(a+((a===a0)?2:-2),335));
 for(const r of [202,290,319])bolt(...theta(a,r),3.4);
}
for(let a=47;a<329;a+=14){
 for(const r of [203,316,336]){
 pen('ink',1);const p=theta(a,r);bolt(...p,2.35);
 }
 if(a%2===1){pen('grey',.65);L(...theta(a,309),...theta(a,322));}
}
// Interrupted rings (a score still unwritten): grey construction marks, gaps do the work.
for(const r of [183,208,299,340]){
 pen('grey',.8);for(let a=335;a<399;a+=7){arc(r,a,Math.min(a+3.2,402),1.4);}
}
pen('rust',1.6);
arc(340,332,338);arc(183,332,338);
for(const a of [337,343,349,355,361,367,373,379,385,391,397]){
 const p=theta(a,351),q=theta(a,357);if(q[0]<937||q[1]>442||q[1]<88)L(...p,...q);
}
// The clear dial: no hands, and no fictitious reading. Uneven motifs
// on the outside denote the very different physical response of instruments.
backdrop=false;pen('ink',1.7);arc(161,0,360,2.2);pen('grey',.7);arc(156,0,360,3.5);arc(145,0,360,3.5);
for(let a=0;a<360;a+=6){const major=a%30===0;pen(major?'ink':'grey',major?2:.62);L(...theta(a,major?135:141),...theta(a,153));}
for(let a=0;a<360;a+=30){const p=theta(a,129);pen('ink',.85);ellipse(...p,2,2,0,360,45);}
pen('grey',.7);arc(116,211,328,3);arc(117,34,131,3);
pen('ink',1.4);ellipse(CX,CY,11,11,0,360,18);ellipse(CX,CY,5,5,0,360,25);
pen('rust',1.6);ellipse(CX,CY,15,15,315,405,7);
L(CX-2,CY-3,CX+2,CY+3);
pen('grey',.65);L(CX-37,CY,CX-18,CY);L(CX+18,CY,CX+37,CY);L(CX,CY-37,CX,CY-18);L(CX,CY+18,CX,CY+37);
// Instead of generic repeating gear labels, each sector is an imagined instrument
// mechanism, observed from a different angle. Local drawing transformations.
function local(a,r,fn){
 const O=theta(a,r), A=a*D, U=[-Math.sin(A),Math.cos(A)], V=[Math.cos(A),Math.sin(A)];
 const p=(x,y)=>[O[0]+x*U[0]+y*V[0],O[1]+x*U[1]+y*V[1]];
 const l=(x,y,X,Y)=>L(...p(x,y),...p(X,Y));
 const shape=v=>loop(v.map(v=>p(...v)));
 const sketch=v=>stroke(v.map(v=>p(...v)));
 const rec=(x,y,w,h)=>shape([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
 const e=(x,y,rx,ry,a=0,b=360,step=8)=>{let n=Math.ceil(Math.abs(b-a)/step);sketch(Array.from({length:n+1},(_,i)=>{let q=(a+(b-a)*i/n)*D;return [x+rx*Math.cos(q),y+ry*Math.sin(q)]}));};
 const sh=(v,d=3,s=.8,c=true)=>shade(v.map(v=>p(...v)),d,s,c);
 const b=(x,y,R=2)=>bolt(...p(x,y),R);
 const gearLocal=(x,y,R,n,i)=>gear(...p(x,y),R,n,i);
 fn({p,l,shape,sketch,rec,e,sh,b,gear:gearLocal});
}
// Connecting wire harness, laid between individual groups; runs trace back
// toward the inaccessible future and terminate in open connectors.
backdrop=true;for(const r of [216,220,224]){
 pen('blue',r===220?1.35:.75);
 arc(r,48,328,2);
}
for(let a=49;a<324;a+=16){pen('ink',1.1);L(...theta(a,212),...theta(a,227));pen('grey',.66);L(...theta(a+1.6,212),...theta(a+1.6,227));}
pen('blue',1.6);
for(let r of [216,220,224]){
 const p=theta(328,r), q=theta(339,r+5), v=theta(348,r+9);
 cubic(p,q,q,v,13);
 local(348,r+9,({rec,l})=>{rec(-2,-2,4,7);l(-1,5,-1,8);l(1,5,1,8);});
}
backdrop=false;
// Individual instrument tails run to the cobalt harness. The gaps between them
// are deliberate: no single actuator is the source of the whole orchestra.
for(const a of [70,111,138,166,195,226,277,316]){
 local(a,231,({p,l,sketch,e,rec})=>{
   pen('blue',1.05);for(let k=0;k<3;k++){
    let x=-12+k*9;
    sketch([[x,-12],[x,-7],[x+5,-2],[x+5,8],[x+10,13]]);
    pen('ink',.85);rec(x+8,11,4,4);pen('blue',1.05);
   }
   pen('grey',.65);l(-16,-4,26,-4);
 });
}
// Banks of metal organ pipes: varying bore and length, mouth, lip, foot, clamp.
local(226,258,({l,shape,sketch,e,rec,sh,b})=>{
 pen('ink',1.7);rec(-91,-23,182,8);rec(-91,52,182,6);
 for(let j=0;j<10;j++){
 const x=-83+j*17.5,w=11+(j%3),h=36+(9-j)*5.5,top=-20+h;pen('ink',1.25);
 rec(x,-12,w,h);e(x+w/2,top,w/2,3,0,360,15);e(x+w/2,-12,w/2,2,0,360,25);
 shape([[x,-12],[x+w,-12],[x+w*.65,-24],[x+w*.35,-24]]);
 rec(x+2,top-13,w-4,7);l(x+2,top-8,x+w-2,top-8);
 pen('grey',.7);for(let k=1;k<=3;k++)l(x+w-k*1.4,-10,x+w-k*1.4,top-16);
 for(let k=0;k<6;k++)l(x+1,-9+k*2,x+w-1,-9+k*2);
 pen('rust',.8);e(x+w/2,top-10,2.5,1.2);
 pen('ink',.8);b(x+w/2,-19,1.4);
 }
 pen('grey',.7);for(let j=-84;j<86;j+=6)l(j,-22,j+3,-17);
});
// Celesta-like double banks. Sound bars, hammers, coils and tuned boxes.
// The actual Gesta has two registers on a wheeled chassis; not a scale reconstruction.
local(277,254,({p,l,shape,sketch,e,rec,sh,b})=>{
 for(let row=0;row<2;row++){
 const y=-25+row*47;pen('ink',1.5);rec(-88,y,176,35);
 sh([[-88,y],[-82,y],[-82,y+35],[-88,y+35]],2.2,.9,true);
 for(let j=0;j<11;j++){
 let x=-81+j*15,bo=9+j%2;
 pen('ink',1.1);rec(x,y+2,12,15);
 for(let k=0;k<5;k++){pen('grey',.65);l(x+1,y+4+k*2,x+11,y+4+k*2);}
 pen('blue',.9);sketch([[x+6,y+17],[x+6,y+20],[x+9,y+23]]);
 pen('rust',1.1);e(x+9,y+23,3.2,1.7);
 pen('ink',.9);rec(x,y+25,12,8);e(x+6,y+29,2.8,1.5);
 pen('grey',.67);l(x+1,y+32,x+11,y+31);
 }
 pen('ink',1.2);for(let q of [-85,85])b(q,y+17,2);
 }
 // wooden resonator endgrain and board
 pen('ink',1.3);rec(-88,60,176,8);
 for(let k=-84;k<=84;k+=5){pen('grey',.65);sketch([[k,61],[k+1,63],[k-1,66]]);}
});
// Wound spring and solenoid station, offset across the last dark quadrant.
local(316,261,({p,l,shape,sketch,e,rec,sh,b})=>{
 pen('ink',1.6);rec(-59,-31,118,65);
 for(const x of [-52,32]){rec(x,-23,20,50);sh([[x,-23],[x+5,-23],[x+5,27],[x,27]],2,.75);}
 pen('blue',1.4);sketch(Array.from({length:167},(_,j)=>{const q=j/166;return[-31+63*q,Math.sin(q*15*2*Math.PI)*12]}));
 pen('ink',.95);sketch(Array.from({length:167},(_,j)=>{const q=j/166;return[-31+63*q,Math.sin(q*15*2*Math.PI+.35)*12+2.0]}));
 pen('rust',1.25);e(0,0,9,9);e(0,0,3,3);pen('ink',1);for(let x of [-48,47]){b(x,-18,2);b(x,20,2);}
 for(let x=-29;x<33;x+=9){pen('grey',.7);l(x,-29,x+4,-25);}
});
// Snare drum: visible skin, shell, rim, lug hardware and fifteen imagined
// articulations; a motif, not the actual Snar_2 arrangement.
local(166,259,({p,l,shape,sketch,e,rec,sh,b})=>{
 pen('ink',1.7);e(0,-2,67,36,0,360,4);e(0,-2,62,31,0,360,4);
 pen('grey',.65);e(0,-2,58,29,0,360,4);
 for(let j=0;j<38;j++){let a=360*j/38*D;let x=56*Math.cos(a),y=27*Math.sin(a)-2;l(x,y,x*.94,y*.94);}
 pen('ink',1.4);e(0,-2,67,36,180,360,4);sketch([[-67,-2],[-67,14]]);sketch([[67,-2],[67,14]]);e(0,14,67,36,0,180,4);
 for(let j=0;j<11;j++){
 let a=(12+j*15)*D,x=67*Math.cos(a),y=-2+36*Math.sin(a);
 pen('ink',.95);rec(x-2,y+1,4,13);b(x,y+2,1.1);b(x,y+13,1.1);
 }
 for(let j=0;j<13;j++){
 let x=-54+j*9;pen('ink',.7);l(x,-9,x,3);pen('rust',.94);e(x,5,2.2,1.7);
 }
 pen('blue',1.1);sketch([[-61,-35],[-51,-27],[-35,-20]]);sketch([[61,-35],[51,-27],[35,-20]]);
 pen('ink',.65);for(let j=0;j<21;j++){let x=-50+j*5;let y=22+20*Math.sqrt(Math.max(0,1-x*x/3600));l(x,y-5,x+2,y-1);}
});
// A barrel-organ cylinder: a physical antecedent to punched instructions,
// its deliberately non-musical pin pattern is a visual record of past machinery.
local(138,260,({p,l,shape,sketch,rec,e,sh,b})=>{
 pen('ink',1.65);rec(-48,-31,96,62);
 rec(-40,-24,80,48);e(-40,0,7,24,90,270,5);e(40,0,7,24,-90,90,5);
 pen('grey',.7);
 for(let i=0;i<22;i++){let x=-38+3.6*i;for(let j=0;j<8;j++){
 let y=-19+j*5.2;
 if((i*7+j*3)%11<5){pen('ink',.8);e(x,y,1.3,1,0,360,60);l(x,y-1,x+.6,y-2.5);}
 }}
 pen('ink',1.1);e(-40,0,4,23,90,270,7);e(40,0,4,23,-90,90,7);
 pen('grey',.75);for(let y=-20;y<=20;y+=4){l(-48,y,-43,y+2);l(43,y,48,y+2);}
 pen('blue',1);sketch([[-42,25],[-35,28],[-24,28],[-16,24]]);
 for(const x of [-45,45])for(const y of [-28,28]){pen('ink',.9);b(x,y,1.6);}
});
// A brass bell and spiral tube: eccentric slowness versus the sharp snare.
local(111,258,({p,l,shape,sketch,e,rec,sh,b})=>{
 pen('ink',1.6);
 for(let k=0;k<3;k++)e(-10,4,52-k*3,29-k*3,195,555,3.5);
 pen('ink',1.3);for(let k=0;k<3;k++)e(-5,4,28-k*3,14-k*2,0,360,5);
 // flared bell profile leading onto horn mouth, line engraving of flare
 shape([[19,-7],[45,-16],[68,-30],[73,-28],[73,28],[68,30],[45,16],[19,7]]);
 e(73,0,6,28,0,360,6);e(72,0,3,25,0,360,8);
 for(let i=0;i<13;i++){let y=-25+i*4.2;pen('grey',.68);sketch([[66,y],[52,y*.65],[40,y*.40],[29,y*.27]]);}
 pen('rust',1.25);e(73,0,4,25,270,450,8);
 pen('blue',1.1);sketch([[-60,7],[-66,7],[-74,20],[-79,20]]);
 pen('ink',1.1);rec(-79,15,5,10);for(let x=-36;x<0;x+=10){rec(x,-15,6,25);rec(x-2,-19,10,3);}
});
// Circuit board & exposed gear assembly — no exact electrical schematic.
local(67,260,({p,l,shape,sketch,e,rec,sh,b,gear})=>{
 pen('ink',1.5);rec(-50,-35,101,72);rec(-46,-31,93,64);
 for(let y=-24;y<28;y+=13){
 for(let x=-39;x<=38;x+=19){
 pen('blue',.8);e(x,y,2,2,0,360,45);sketch([[x+2,y],[x+7,y],[x+11,y+4],[x+13,y+4]]);
 pen('ink',.65);e(x+13,y+4,1.5,1.5,0,360,45);
 }}
 pen('ink',1);for(const x of [-44,44])for(const y of [-29,31])b(x,y,2);
});
// Small gearbox between pipe and snare.
local(195,257,({gear})=>{gear(-19,0,26,16,'blue');gear(20,18,18,13,'ink');gear(21,-20,16,12,'rust');});
// Small metal ribs, screws and wear patterns provide a distinct industrial
// surface without a raster texture. Interrupt marks around the unbuilt sector.
backdrop=true;
for(let a=45;a<330;a+=2.2){
 let a2=a+.9;
 pen('grey',.65);L(...theta(a,310),...theta(a2,314));
 if(Math.sin(a*.43)>-.25)L(...theta(a,318),...theta(a2,322));
 if(Math.sin(a*.83)>.35)L(...theta(a-.2,333),...theta(a+.35,336));
}
for(let a=52;a<330;a+=24){
 pen('ink',.95);ring(a-2,a+2,288,297);
 pen('grey',.7);L(...theta(a,289),...theta(a,296));
 const p=theta(a,292.5);pen('ink',.85);ellipse(...p,1.8,1.8,0,360,45);
}
backdrop=false;
// Extra outer fine lines that articulate metal edges.
backdrop=true;for(let a=44;a<330;a+=5.3){pen('grey',.65);const r=330+((Math.sin(a*14)+1)*2);L(...theta(a,333),...theta(a-.6,r));}
backdrop=false;
// Radial braces and suspension caps frame the entire clock/machine.
// Registration arcs indicate engineering drawing, not measurement.
for(const a of [55,93,136,184,240,294]){
 pen('ink',1.5);ring(a-1.6,a+1.6,340,361);
 pen('grey',.7);L(...theta(a-1,342),...theta(a-1,358));
 pen('ink',1);bolt(...theta(a,354),2.3);
}
pen('grey',.7);arc(360,46,330,2.5);
for(let a=48;a<333;a+=7){L(...theta(a,362),...theta(a,366));}
// Thin support base and exposed wiring under the assembly.
pen('ink',1.65);
stroke([[345,669],[324,718],[292,738],[444,738],[458,727],[465,700]]);
stroke([[735,712],[749,737],[904,737],[866,720],[849,667]]);
for(const p of [[[345,669],[354,680],[337,726],[310,735],[293,738],[324,718]],[[851,670],[860,703],[875,724],[904,737],[887,737],[867,722]]])shade(p,3.2,.8,true);
pen('ink',1.1);L(291,744,906,744);L(310,749,887,749);
for(let x=300;x<900;x+=4){pen('grey',.65);L(x,750,x+5,752+(x%9));}
for(let x=345;x<855;x+=5){let depth=8*Math.sin((x-345)/510*Math.PI);pen('grey',.7);L(x,756,x+3,756+depth);if(x%3===0)L(x+1,756,x-4,756+depth);}

// Margin engravings: magnified acoustic and control components. They are consciously
// smaller, so the central void reads first. Connecting leaders do not assert dimensions.
function panel(x,y,w,h){
 pen('grey',.7);rect(x,y,w,h);rect(x+4,y+4,w-8,h-8);
 for(let k=0;k<5;k++){pen('grey',.65);L(x+8+k*8,y+4,x+8+k*8,y+8);}
}
panel(57,100,196,137); // vibrating bar, hammer, resonator
pen('ink',1.6);stroke([[71,184],[237,184],[241,171],[75,171],[71,184]]);
rect(109,185,85,36);ellipse(151,204,14,7);ellipse(151,204,10,5);
shade([[109,185],[119,185],[119,221],[109,221]],2.5,.8);
pen('ink',2);L(81,120,139,160);ellipse(143,167,10,5,0,360,8);
pen('blue',1);rect(197,112,16,32);for(let i=0;i<7;i++)L(199,115+4*i,211,115+4*i);L(205,144,205,160);
pen('rust',1.1);rect(200,160,10,7);
pen('rust',.8);for(let i=0;i<5;i++)ellipse(143,172,13+i*7,4+i*2,205,333,10);
pen('grey',.75);stroke([[253,182],[272,182],[293,206],[317,220]]);
ellipse(317,220,4,4,0,360,25);
panel(57,290,196,146); // hand-wound literal spring, varied compression
pen('ink',1.6);rect(72,307,33,111);rect(205,307,30,111);
shade([[72,307],[82,307],[82,418],[72,418]],3.3,.8);shade([[227,307],[235,307],[235,418],[227,418]],3.3,.8);
for(let x of [88,220]){bolt(x,316,3);bolt(x,410,3);}
pen('blue',1.25);
stroke(Array.from({length:361},(_,j)=>{const q=j/360;return[105+100*q,362+35*Math.sin(2*Math.PI*(8*q+3*q*q))]}));
pen('ink',.9);
stroke(Array.from({length:361},(_,j)=>{const q=j/360;return[105+100*q,365+35*Math.sin(2*Math.PI*(8*q+3*q*q)+.29)]}));
pen('grey',.7);L(106,362,205,362);
pen('rust',1.2);for(let j=0;j<4;j++)ellipse(157,362,3+j*5,2+j*3,310,410,9);
pen('grey',.75);stroke([[253,363],[274,363],[292,346],[312,346]]);ellipse(312,346,3,3);
panel(947,98,196,141); // control / circuit: signals enter but cannot know the future
pen('ink',1.2);rect(971,128,83,83);rect(979,136,67,67);
for(let y=141;y<202;y+=12){for(let x=984;x<1042;x+=13){pen('blue',.85);ellipse(x,y,2,2,0,360,30);stroke([[x+2,y],[x+6,y],[x+9,y+3],[x+11,y+3]]);}}
for(let i=0;i<6;i++){pen('ink',1.15);L(964,139+i*12,971,139+i*12);L(1054,139+i*12,1066,139+i*12);}
pen('blue',1.1);stroke([[1066,151],[1088,151],[1088,142],[1111,142],[1111,160],[1129,160]]);
stroke([[1066,175],[1081,175],[1081,190],[1101,190],[1101,178]]);
pen('rust',1.3);ellipse(1102,178,3,3,0,360,30);
pen('grey',.75);stroke([[947,175],[925,175],[915,192],[898,203]]);ellipse(898,203,3,3);
panel(947,293,196,143); // three traces: pitch, amplitude, timing. All invented.
for(let row=0;row<3;row++){
 const y=314+40*row;pen('grey',.7);L(963,y+22,1129,y+22);for(let x=973;x<1120;x+=12)L(x,y+20,x,y+24);
 pen(row===0?'blue':row===1?'rust':'ink',1.2);
 const end=1082;const pts=[];for(let i=0;i<=120;i++){const q=i/120;let Y;if(row===0)Y=4*Math.sin(q*17)+4*Math.sin(q*31)+8*q;else if(row===1)Y=(2+9*q)*Math.sin(q*12);else Y=(i%17<3?11:1)*(1-q*.35);pts.push([963+(end-963)*q,y+22-Y]);}stroke(pts);
 pen('grey',.8);for(let x=end+3;x<1127;x+=8)L(x,y+22,x+3,y+22);
}
pen('rust',1.15);for(let y=303;y<422;y+=8)L(1082,y,1082,y+4);
pen('grey',.75);stroke([[947,387],[924,387],[913,368],[894,368]]);ellipse(894,368,3,3);
// Bottom left: make the sole human instrument a pencil and a folded manuscript,
// not a fabricated portrait. A beautiful open circuit: the cable leaves the
// mechanisms and terminates just short of the page — someone must complete it.
const page=[[68,585],[228,567],[271,621],[102,647]];
pen('ink',1.7);loop(page);loop([[75,589],[225,572],[264,621],[106,642]]);
pen('grey',.7);for(let k=0;k<8;k++){const q=k/8;const a=[82+23*q,593+45*q],b=[234+25*q,578+43*q];L(...a,...b);}
pen('blue',1.2);stroke([[106,605],[122,598],[138,605],[152,594],[171,595],[184,585],[198,593],[213,585],[235,605]]);
pen('ink',1.1);stroke([[88,590],[99,598],[101,607]]);stroke([[222,574],[225,587],[244,590]]);
pen('rust',1.7);loop([[157,646],[220,610],[225,616],[163,652],[152,655]]);L(157,646,152,655);
pen('grey',.68);L(164,648,222,614);
pen('ink',1.45);loop([[89,648],[249,630],[274,649],[115,667]]);
shade([[115,667],[274,649],[274,668],[115,687]],3.1,.75);
pen('ink',1.8);stroke([[89,648],[89,722],[89,740]]);stroke([[115,687],[115,741]]);stroke([[274,668],[274,724]]);
pen('blue',2);cubic([357,639],[338,714],[304,703],[282,677],25);cubic([282,677],[258,635],[267,606],[249,605],18);
pen('blue',1);cubic([364,640],[344,715],[309,710],[288,677],25);
pen('rust',1.3);ellipse(247,604,3,3,0,360,25);
// Bottom right: notice the blank at the end of a punched strip; no fixed score
// supplied and no recognisable notation. The missing holes are the unwritten future.
const tape=[[1000,580],[1140,559],[1154,616],[1015,641]];
pen('ink',1.5);loop(tape);shade([[1000,580],[1006,579],[1021,640],[1015,641]],2.6,.72);
for(let i=0;i<12;i++){
 const x=1006+i*11,y=583-i*1.6;
 for(let row=1;row<=4;row++){if(i<8&&(i*7+row*3)%5!==0){pen('ink',1);ellipse(x+row*2.2,y+row*12,2.5,2.5,0,360,30);}}
 pen('grey',.65);ellipse(x,y,1.4,1.4,0,360,40);
}
pen('blue',1.55);cubic([968,582],[937,559],[939,553],[907,536],20);pen('grey',.8);ellipse(907,536,3,3);
pen('rust',1.2);stroke([[1101,563],[1116,627]]); // boundary of information.
pen('grey',.7);L(47,774,1153,774);
