// Undocumented Behaviour 01: Letterpress
// Every mark is computed from this passage; no semantic interpretation.
Canvas.setpenopacity(1);
const text=Array.from("A computer does not need to understand a sentence to draw it. When we began making Toolglass, we wanted the empty margins of our magazine to become something other than blank paper. Could the words themselves provide the raw material? Not a picture of the subject, but a picture of the writing: the spaces, the pauses, the repeated letters, the punctuation. Start with a line, fold it into a square, and let the pen follow the words. ## The trouble with straight lines Imagine storing a square image as a long list of pixels. Most programmes begin with the first row, finish it, then jump back to the other side of the image for the next row. It works perfectly well, particularly when you read horizontal strips. But a computer reading a small square of the image may have to visit several separated stretches of the list. The arrangement of the data matters, even though its contents have not changed. In 1891 David Hilbert published a construction that folds a line through a square. Its finite approximations are rather");
const point=function point(n,d){
 let x=0,y=0,t=d;
 for(let s=1;s<n;s*=2){
  const rx=t>>1&1,ry=(t^rx)&1;
  if(!ry){if(rx){x=s-1-x;y=s-1-y;} [x,y]=[y,x];}
  x+=s*rx;y+=s*ry;t>>=2;
 }
 return [x,y];
};
const mode="engraving";
const n=32, pitch=5.15,t=new Turtle();
function xy(i){const [x,y]=point(n,i);return [(x-15.5)*pitch,(y-15.5)*pitch];}
function stroke(a,b,ink,w){setInk(ink);setWeight(w);t.penup();t.goto(...a);t.pendown();t.goto(...b);t.penup();}
function walk(i){
 if(i>=Math.min(text.length,n*n-1))return false;
 const c=text[i], a=xy(i), b=xy(i+1);
 const space=/\s/u.test(c), vowel=/[aeiou]/i.test(c), letter=/[a-z]/i.test(c);
 const ink=space?'grey':!letter?'rust':vowel?'blue':'ink';
 const dx=(b[0]-a[0])/pitch,dy=(b[1]-a[1])/pitch;
 const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
 stroke(a,b,mode==='engraving'?'grey':ink,space?.18:mode==='engraving'?.20:.34);
 if(space)return true;
 const k=letter?c.toLowerCase().charCodeAt(0)-97:c.codePointAt(0)%26;
 if(mode==='typecase'){
  // Six discrete lengths and five positions encode the alphabet uniquely.
  const along=(Math.floor(k/6)-2)*.46,half=.37+(k%6)*.24;
  const x=m[0]+dx*along,y=m[1]+dy*along;
  stroke([x-dy*half,y+dx*half],[x+dy*half,y-dx*half],ink,.38);
 }else if(mode==='engraving'){
  // Five-bit alphabet, with set bits drawn as one-sided teeth.
  for(let j=0;j<5;j++)if(((k+1)>>j)&1){
   const q=(j-2)*.74,x=m[0]+dx*q,y=m[1]+dy*q;
   const sign=vowel?-1:1;
   stroke([x,y],[x-dy*1.72*sign,y+dx*1.72*sign],ink,.30);
  }
 }else{
  // One line of code per letter: a paired mark weighted by alphabet rank.
  const half=.45+(k/25)*1.5;
  stroke([m[0]-dy*half,m[1]+dx*half],[m[0]+dy*half,m[1]-dx*half],ink,.42);
  if(!letter)stroke([m[0]-dx*.8-dy*.9,m[1]-dy*.8+dx*.9],[m[0]+dx*.8-dy*.9,m[1]+dy*.8+dx*.9],ink,.36);
 }
 return true;
}