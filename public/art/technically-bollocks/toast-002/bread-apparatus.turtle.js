// Toolglass / Technically Bollocks No. 002. Original pen-plot engraving.
// Runs as an ink plate in The Tortoise or exports the typeset SVG with Node.
// node connected-bread-apparatus.turtle.js > connected-bread-apparatus.svg
(() => {
const W=1200,H=640;
const marks=[], labels=[];
const inks={ink:'#282522',blue:'#284c99',rust:'#944431'};
let ink='ink',weight=1.8;
const pen=(i='ink',w=1.8)=>{ink=i;weight=w;};
function line(points){marks.push({points,ink,weight});}
function L(x,y,X,Y){line([[x,y],[X,Y]]);}
function close(points){line([...points,points[0]]);}
function rect(x,y,w,h){close([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);}
function arc(x,y,rx,ry,a=0,b=360){
 const n=Math.max(2,Math.ceil(Math.abs(b-a)/6));line(Array.from({length:n+1},(_,i)=>{const q=(a+(b-a)*i/n)*Math.PI/180;return[x+rx*Math.cos(q),y+ry*Math.sin(q)];}));
}
function hatch(p,space=6,s=.85){
 const vs=p.map(([x,y])=>y-s*x);
 for(let d=Math.ceil(Math.min(...vs)/space)*space;d<Math.max(...vs);d+=space){
  const xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=vs[j],b=vs[i];if((a<=d&&d<b)||(b<=d&&d<a))xs.push(p[j][0]+(p[i][0]-p[j][0])*(d-a)/(b-a));}xs.sort((a,b)=>a-b);
  for(let k=0;k+1<xs.length;k+=2)L(xs[k],d+s*xs[k],xs[k+1],d+s*xs[k+1]);
 }
}
function tone(p,s=7){pen('ink',.72);hatch(p,s);hatch(p,s*1.7,-.63);pen();}
function screw(x,y,r=3){arc(x,y,r,r);L(x-r*.52,y-r*.26,x+r*.52,y+r*.26);}
function gear(x,y,r,N){
 const p=[];for(let k=0;k<N*4;k++){const q=Math.PI*2*k/(N*4),v=r*[.85,1,1,.85][k%4];p.push([x+v*Math.cos(q),y+v*Math.sin(q)]);}
 pen('ink',2);close(p);pen('blue',1.05);arc(x,y,r*.70,r*.70);arc(x,y,r*.64,r*.64);
 pen('ink',1.05);for(let k=0;k<5;k++){const q=k*2*Math.PI/5;for(const o of [-.10,.10])L(x+r*.23*Math.cos(q+o),y+r*.23*Math.sin(q+o),x+r*.63*Math.cos(q+o),y+r*.63*Math.sin(q+o));}
 arc(x,y,r*.23,r*.23);screw(x,y,r*.10);pen();
}
function dial(x,y,r,s){
 pen('ink',2.1);arc(x,y,r,r);pen('ink',1);arc(x,y,r-4,r-4);
 for(let k=0;k<=10;k++){const q=(145+25*k)*Math.PI/180,a=r-(k%5?9:12),b=r-6;L(x+a*Math.cos(q),y+a*Math.sin(q),x+b*Math.cos(q),y+b*Math.sin(q));}
 const q=s*Math.PI/180;pen('rust',2);L(x,y,x+(r-13)*Math.cos(q),y+(r-13)*Math.sin(q));pen('ink',1.2);screw(x,y,2.4);pen();
}
function label(x,y,t,z=13,k='ink',anchor='middle',letter=2){labels.push({x,y,t,z,k,anchor,letter});}
function pipe(p){pen('ink',1.8);line(p);pen('blue',1);line(p.map(([x,y])=>[x+6,y+5]));pen();}
function flange(x,y,w,h){rect(x,y,w,h);pen('ink',.8);L(x+3,y+3,x+w-3,y+3);L(x+3,y+h-3,x+w-3,y+h-3);screw(x+w/2,y+h/2,2);pen();}
function bread(x,y,s=1){
 const p=[[0,92],[0,30],[-7,22],[-8,12],[-1,3],[12,-3],[31,-6],[53,-5],[72,1],[82,9],[85,19],[80,28],[74,31],[74,92]];
 const tr=(q)=>q.map(([a,b])=>[x+a*s,y+b*s]);
 pen('rust',2.8);line(tr(p));pen('ink',1.1);line(tr([[6,87],[6,27],[-2,18],[1,11],[11,5],[29,0],[52,1],[67,6],[76,13],[77,20],[68,28],[68,87]]));
 for(const [a,b,r] of [[20,17,2],[41,13,3],[51,27,2],[26,36,2.5],[56,46,1.8],[14,50,1.5],[45,59,3],[25,71,2],[54,77,2],[37,47,1.3],[30,22,1.2]])arc(x+a*s,y+b*s,r*s,r*.6*s,5,250);
 pen();
}
function lozenge(x,y,n){pen('blue',1.35);close([[x-14,y],[x-7,y-10],[x+7,y-10],[x+14,y],[x+7,y+10],[x-7,y+10]]);label(x,y+4,n,12,'blue','middle',.5);pen();}
// Folio ruling and registration marks.
pen('ink',1.1);rect(27,28,1146,583);rect(33,34,1134,571);
for(const [x,y,s,t] of [[43,44,1,1],[1157,44,-1,1],[43,594,1,-1],[1157,594,-1,-1]]){L(x,y,x+23*s,y);L(x,y,x,y+20*t);arc(x,y,3,3);}
pen('blue',1.25);L(70,91,1130,91);L(70,539,1130,539);
label(72,71,'TOOLGLASS  /  TECHNICALLY BOLLOCKS',16,'ink','start',2.7);
label(1128,71,'PATENT PLATE 002',15,'blue','end',2.2);
// Standing presenter, after the mechanical draftsman's figure convention.
pen('ink',2);
const coat=[[180,242],[159,246],[147,280],[143,321],[152,374],[147,404],[177,414],[205,402],[226,408],[223,354],[236,303],[227,266],[210,246]];
close(coat);tone([[180,246],[159,249],[150,279],[146,321],[152,379],[150,402],[171,408],[174,375],[169,337],[164,296]],5.1);
tone([[207,248],[225,268],[232,299],[223,326],[213,336],[213,296]],5);
line([[182,246],[176,266],[185,279],[177,285],[195,327],[198,402]]);
line([[204,245],[211,266],[203,281],[210,285],[195,327]]);
pen('blue',1.45);close([[186,254],[202,254],[202,267],[194,264],[184,269]]);L(193,264,195,286);
pen('ink',1.3);for(const y of [337,355,375])screw(196,y,2.2);L(156,345,175,350);L(157,349,172,354);L(208,333,218,329);
pen('ink',2);line([[154,404],[150,444],[151,485],[169,485],[181,438],[193,413]]);
line([[222,406],[223,447],[231,483],[212,486],[199,447],[194,416]]);
tone([[154,412],[165,414],[162,450],[158,480],[152,480],[151,444]],5.8);
tone([[213,413],[220,408],[222,451],[229,480],[220,482],[214,447]],5.8);
line([[151,485],[146,492],[126,497],[123,504],[166,504],[170,495],[169,485]]);
line([[212,486],[208,498],[211,504],[258,504],[254,497],[230,489],[231,483]]);
pen('ink',.9);L(124,501,167,501);L(210,501,254,501);
pen('ink',2);line([[176,246],[178,228],[169,214],[171,191],[181,177],[205,176],[217,190],[217,204],[224,213],[215,217],[214,225],[205,234],[207,247]]);
line([[174,194],[181,191],[184,205],[179,209],[183,221],[192,230],[204,230]]);
pen('ink',1);L(203,202,210,201);L(204,205,211,204);line([[199,215],[209,214],[215,218],[210,221],[204,219]]);arc(212,205,8,7,0,360);
pen('ink',1.6);arc(193,179,42,8,0,360);line([[157,178],[160,168],[169,155],[182,151],[202,151],[214,158],[222,177]]);
tone([[161,170],[168,157],[182,153],[194,153],[185,158],[178,174],[159,177]],4.4);
pen('blue',1.3);line([[160,170],[181,172],[204,171],[219,169]]);line([[159,173],[182,175],[206,174],[219,172]]);
// Outstretched patent-demonstration hand.
pen('ink',1.8);line([[221,269],[240,285],[268,277],[292,260],[305,266],[287,283],[251,304],[236,310],[224,307]]);
tone([[237,295],[251,300],[286,280],[300,269],[304,269],[284,284],[250,302],[237,307]],3.8);
pen('ink',1.35);line([[297,262],[307,250],[314,249],[315,252],[310,258],[322,254],[333,245],[337,247],[328,257],[316,267],[305,269]]);
// Machine chassis, cast top and bread slots.
const top=[[338,259],[404,219],[747,219],[827,257]];
const front=[[338,259],[760,259],[760,476],[338,476]];
const side=[[760,259],[827,257],[827,435],[760,476]];
pen('ink',2.6);close(top);close(front);close(side);tone(side,8);
rect(348,270,402,194);L(338,466,760,466);L(766,462,823,430);
pen('ink',1.35);line([[350,253],[409,225],[742,225],[813,252]]);
for(const x of [350,392,450,509,563,625,692,740]){screw(x,264,2.1);screw(x,469,2.1);}
for(const x of [358,729]){const f=[[x,476],[x+18,476],[x+25,498],[x-5,498]];close(f);tone(f,4);}
for(const x of [452,554]){close([[x,228],[x+79,228],[x+87,243],[x+4,243]]);line([[x+3,231],[x+77,231],[x+83,240],[x+5,240]]);}
bread(459,142,1);bread(561,147,.94);
// Connector towers, gauges and aerial.
pipe([[355,258],[355,215],[339,196],[339,172],[364,149],[405,149],[422,165],[422,213]]);
flange(340,199,26,10);flange(412,178,24,10);
pipe([[752,218],[752,174],[734,154],[704,154],[689,140],[689,125]]);
pipe([[805,247],[805,186],[784,162],[761,162],[750,148],[750,131]]);
flange(795,195,32,11);flange(779,168,29,10);
pen('ink',2.7);L(719,154,737,108);arc(739,106,4,4);
pen('blue',1.45);arc(739,106,17,12,211,327);arc(739,106,26,19,211,327);
pen();for(const [x,y,r,a] of [[378,204,24,244],[691,191,25,305],[731,195,18,211]]){dial(x,y,r,a);L(x,y+r,x,218);}
for(const y of [285,308,331,354,377,400]){pen('blue',1.4);L(786,y,796,y-6);pen('ink',.9);L(785,y+3,807,y-10);}
pen('ink',1.8);arc(798,363,20,17);pen('blue',1.5);line([[798,363],[832,351],[856,331]]);arc(861,326,9,9);
gear(410,349,41,15);gear(453,399,28,12);gear(392,415,26,11);
// Compact external weather display with a deliberate duplicate forecast pointer.
pen('ink',2.4);rect(486,286,233,113);
pen('blue',1.7);rect(494,294,217,97);L(503,317,704,317);
label(507,311,'LOCAL WEATHER',12,'blue','start',1.9);
label(683,311,'07:15',11,'blue','end',.7);
label(675,353,'9°',31,'ink','end',.9);
label(683,374,'LIGHT RAIN',11,'ink','end',1.1);
pen('blue',1.8);line([[513,351],[514,344],[520,340],[526,340],[531,331],[542,327],[553,329],[559,338],[568,340],[572,347],[571,353],[565,357],[520,357],[515,354],[513,351]]);
for(const x of [523,538,553,568])L(x,363,x-7,373);
pen('ink',1);for(const [x,y] of [[490,290],[714,290],[490,395],[714,395]])screw(x,y,2);
pen('ink',1.7);rect(487,412,230,36);pen('blue',1.2);rect(491,416,222,28);
label(602,435,'TOAST™  /  CONNECTED',14,'ink','middle',2);
pen('rust',2);arc(737,435,4,4);pen();
pipe([[829,419],[869,419],[882,405],[882,385],[873,376],[851,376]]);
flange(854,412,12,16);
// Fig. B: smaller toaster, front view, no accounts to set up.
bread(963,360,.71);bread(1021,372,.58);
pen('ink',2.4);line([[932,486],[932,442],[941,425],[954,417],[1058,417],[1077,424],[1088,437],[1088,486],[932,486]]);
pen('ink',1.1);line([[939,478],[939,445],[946,432],[960,423],[1058,423],[1074,430],[1081,441],[1081,478],[939,478]]);
tone([[1060,418],[1077,425],[1087,438],[1087,484],[1077,484],[1078,444],[1070,432]],4.6);
pen();rect(944,487,17,12);rect(1059,487,18,12);
pen('blue',1.3);L(1072,443,1072,469);pen('ink',2);L(1073,454,1101,454);arc(1105,454,5,4);
pen('rust',1.7);arc(954,466,3.1,3.1);
pen('ink',1);line([[981,350],[974,341],[979,333],[974,325]]);line([[1025,356],[1031,346],[1027,338],[1032,329]]);
// Leader labels and floor tone.
lozenge(877,181,'01');pen('blue',1);line([[877,193],[877,221],[841,251],[724,315]]);
lozenge(1018,278,'02');pen('blue',1);line([[1018,289],[1018,313],[1038,329],[1038,353]]);
pen('ink',.8);L(76,508,1121,508);L(122,514,1097,514);
for(let i=0;i<124;i++){const x=93+i*8.1,y=516+(i*7)%8;L(x,y,x+3+(i*23)%9,y+2);}
label(72,565,'01  WEATHER TERMINAL',12,'blue','start',1.2);
label(1128,565,'02  ORDINARY TOASTER',12,'blue','end',1.2);
label(600,588,'FIG. 1. THE FULLY CONNECTED AUTOMATIC BREAD IMPROVEMENT APPARATUS.',16,'ink','middle',1.2);
function drawTurtle(){
 const t=new Turtle();
 for(const m of marks){setInk(m.ink);setWeight(Math.max(.10,m.weight/7));const p=m.points.map(([x,y])=>[(x-W/2)/7,(y-H/2)/7]);t.penup();t.goto(...p[0]);t.pendown();for(const q of p.slice(1)) t.goto(...q);t.penup();}
}
function svg(){
 const out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 640" role="img" aria-labelledby="plate-title plate-desc">','<title id="plate-title">The Fully Connected Automatic Bread Improvement Apparatus</title>','<desc id="plate-desc">Patent-style drawing of a gentleman presenting a huge geared toaster with a weather display. A small ordinary toaster quietly works beside it. Fictional apparatus, original illustration.</desc>','<rect width="1200" height="640" fill="#f5efdf"/>','<g fill="none" stroke-linejoin="round" stroke-linecap="round">'];
 const fmt=n=>Number(n.toFixed(2));
 let current='';let segments=[];
 function flush(){if(segments.length)out.push('<path '+current+' d="'+segments.join('')+'"/>');segments=[];}
 for(const m of marks){const key='stroke="'+inks[m.ink]+'" stroke-width="'+m.weight+'"';if(key!==current){flush();current=key;}segments.push(m.points.map(([x,y],i)=>(i?'L':'M')+fmt(x)+' '+fmt(y)).join(''));}
 flush();out.push('</g>','<g font-family="Georgia, \'Times New Roman\', serif">');
 for(const m of labels)out.push('<text x="'+m.x+'" y="'+m.y+'" fill="'+inks[m.k]+'" font-size="'+m.z+'" text-anchor="'+m.anchor+'" letter-spacing="'+m.letter+'">'+m.t.replace(/&/g,'&amp;')+'</text>');
 out.push('</g></svg>');return out.join('\n');
}
if(typeof Turtle!=='undefined')drawTurtle();
else if(typeof process!=='undefined')process.stdout.write(svg()+'\n');
})();
