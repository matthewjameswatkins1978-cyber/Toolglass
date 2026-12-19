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
// A roof aerial sends a filament of little data packets into a micro.
ink('ink',1.05); line([[-62,28],[-62,68],[-24,68]]); line([[-65,28],[-65,71],[-24,71]]);
for(let i=0;i<6;i++){const x=-60+i*6;const h=18-i*2;ink('ink',0.75);line([[x,70-h],[x,70+h]]);}
ink('grey',0.4);line([[-80,24],[-65,35],[-50,24]]);line([[-84,19],[-65,32],[-46,19]]);
for(let i=0;i<8;i++){const y=-10+i*5;line([[-83,y],[-72,y+6]]);}
for(let i=0;i<5;i++){ink(i%2?'grey':'blue',0.42+i*0.08);line(arc(-23,70,9+i*6,-52,25));}
ink('blue',0.6);line([[8,66],[21,62],[32,51],[39,37],[42,26]]);
for(let i=0;i<4;i++){const x=10+i*8,y=63-i*i*3;ink(i%2?'rust':'blue',0.55);box(x,y,3,3);}
ink('ink',1.05);
loop([[-29,25],[64,25],[72,17],[72,-24],[63,-31],[-28,-31],[-34,-23],[-34,17]]);
box(-26,-23,80,40);box(-22,-19,72,32);
ink('grey',0.27);for(let y=-16;y<12;y+=2)line([[-19,y],[47,y]]);
ink('blue',0.92);const bits=['111 101 111','101 111 010','111 101 111'];for(let j=0;j<3;j++)for(let i=0;i<bits[j].length;i++)if(bits[j][i]==='1')box(-11+i*4,5-j*6,2.5,2.5);
ink('rust',0.58);ring(62,-17,2.8);
ink('ink',0.92);loop([[-22,-33],[60,-33],[80,-64],[80,-73],[-66,-73],[-66,-64]]);
line([[-66,-65],[80,-65]]);loop([[-20,-39],[51,-39],[67,-60],[-46,-60]]);
ink('ink',0.36);for(let j=0;j<4;j++)for(let i=0;i<12;i++){const x=-25+6.9*i-j*2.9,y=-43-4.4*j;box(x,y,4.4,2.6);}
ink('rust',0.7);line([[-14,-61],[28,-61]]);
ink('grey',0.26);for(let i=0;i<31;i++)line([[-65+i*4.6,-77],[-61+i*4.6,-73]]);
