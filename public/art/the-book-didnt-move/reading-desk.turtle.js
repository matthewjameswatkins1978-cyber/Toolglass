// An original Toolglass plate. Paste into The Tortoise to change the drawing.
const t = new Turtle();
function ink(col,w){setInk(col);setWeight(w);}
function line(p){t.pu();t.goto(p[0][0],-p[0][1]);t.pd();for(const [x,y] of p.slice(1))t.goto(x,-y);t.pu();}
function loop(p){line([...p,p[0]]);}
function box(x,y,w,h){loop([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);}
function arc(x,y,r,a,b,n=32){return Array.from({length:n+1},(_,i)=>{const k=(a+(b-a)*i/n)*Math.PI/180;return [x+r*Math.cos(k),y+r*Math.sin(k)];});}
function ring(x,y,r){line(arc(x,y,r,0,360,38));}
ink('grey',0.24);box(-90,-90,180,180);
for(const x of [-90,90])for(const y of [-90,90]){
 line([[x-4,y],[x+4,y]]);line([[x,y-4],[x,y+4]]);
}
// The book and thumb notch stay in place; the machinery beneath changes.
function page(side,h){return [[0,h-13],[side*21,h-3],[side*52,h],[side*76,h-8]];}
ink('ink',1);loop([[0,49],[-25,63],[-56,65],[-79,55],[-77,5],[-51,15],[-22,12],[0,0],[23,13],[51,16],[77,5],[79,55],[56,65],[25,63]]);
line([[0,49],[0,0]]);line([[-82,53],[-81,0],[-52,9],[-22,6],[0,-6],[24,7],[52,10],[81,0],[82,53]]);
for(let j=0;j<7;j++)for(const s of [-1,1]){
 ink(j===2?'blue':'grey',j===2?0.95:0.45);
 line(page(s,54-j*5).map(([x,y])=>[x*0.78,y]));
}
ink('rust',1.1);loop([[38,64],[48,65],[48,37],[43,42],[38,37]]);
ink('grey',0.32);for(let j=0;j<13;j++){const x=-63+j*10.5;line([[x,1],[x+3,-4]]);}
ink('ink',0.87);box(-75,-69,150,48);box(-70,-64,140,38);
for(let i=0;i<3;i++){
 const x=-48+i*48; ink(i===1?'blue':'rust',0.7);ring(x,-45,13);ring(x,-45,8);ring(x,-45,2.8);
 for(let j=0;j<10;j++) line(arc(x,-45,15,j*36,j*36+14,4));
}
ink('ink',0.57);
line([[-48,-32],[-48,-15],[0,-15],[0,-5]]);line([[48,-32],[48,-15],[0,-15]]);
ink('grey',0.26);for(let j=0;j<26;j++){const x=-71+j*5.5;line([[x,-74],[x+3,-69]]);}
ink('blue',0.48);for(let j=0;j<5;j++)line([[-21,-79+j*1.4],[21,-79+j*1.4]]);
