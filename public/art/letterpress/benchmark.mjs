// Exhaustive placements of three rectangle shapes on a 16x16 grid.
function point(n,d){let x=0,y=0,t=d;for(let s=1;s<n;s*=2){const rx=t>>1&1,ry=(t^rx)&1;if(!ry){if(rx){x=s-1-x;y=s-1-y;}[x,y]=[y,x];}x+=s*rx;y+=s*ry;t>>=2;}return [x,y];}
const n=16,h=Array.from({length:n*n},(_,i)=>point(n,i)),r=Array.from({length:n*n},(_,i)=>[i%n,Math.floor(i/n)]);
if(new Set(h.map(p=>p.join(','))).size!==256||h.some((p,i)=>i&&Math.abs(p[0]-h[i-1][0])+Math.abs(p[1]-h[i-1][1])!==1))throw Error('bad path');
function runs(path,x,y,w,h){let count=0,prev=false;for(const [a,b] of path){const hit=a>=x&&a<x+w&&b>=y&&b<y+h;if(hit&&!prev)count++;prev=hit;}return count;}
for(const [w,l] of [[4,4],[1,8],[8,1]]){let a=0,b=0,c=0,hw=0,rw=0;for(let y=0;y<=n-l;y++)for(let x=0;x<=n-w;x++){const hr=runs(h,x,y,w,l),rr=runs(r,x,y,w,l);a+=hr;b+=rr;c++;if(hr>rr)rw++;if(hr<rr)hw++;}console.log(JSON.stringify({region:[w,l],queries:c,hilbertMean:a/c,rasterMean:b/c,hilbertWins:hw,rasterWins:rw}));}
