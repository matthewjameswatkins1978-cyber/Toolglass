"""The Unfinished Machine – fifth compositional study. Original deterministic SVG engraving."""
from math import sin, cos, pi, sqrt, atan2
from random import Random
from pathlib import Path
R=Random(270101); W,H=1800,600
I='#242725'; B='#224e94'; RUST='#a34d34'; P='#f2ecdd'; PA='#faf7ec'; M='#aca48e'
S=[]
def e(s):S.append(s)
def path(d,stroke=I,w=1,fill='none',ex=''):e(f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {ex}/>')
def pt(ps,stroke=I,w=1,fill='none',close=False,ex=''):path('M'+' L'.join(f'{x:.2f},{y:.2f}' for x,y in ps)+(' Z' if close else ''),stroke,w,fill,ex)
def ln(x,y,u,v,c=I,w=.8,ex=''):pt([(x,y),(u,v)],c,w,ex=ex)
def ellipse(x,y,rx,ry,f='none',c=I,w=.8,ex=''):e(f'<ellipse cx="{x:.2f}" cy="{y:.2f}" rx="{rx:.2f}" ry="{ry:.2f}" fill="{f}" stroke="{c}" stroke-width="{w}" {ex}/>')
def poly(ps,fill=PA,c=I,w=1):pt(ps,c,w,fill,True)
def screw(x,y,r=3):
 ellipse(x,y,r,r,P,I,.8);ln(x-r*.6,y+r*.4,x+r*.6,y-r*.4,I,.7)
def ann(cx,cy,rx,ry,a0,a1,n=180):return [(cx+rx*cos(a0+(a1-a0)*i/n),cy+ry*sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
def ring(cx,cy,rx,ry,b=7,teeth=42,accent=False):
 ellipse(cx,cy,rx,ry,B if accent else I,I,1.2);ellipse(cx,cy,rx-b,ry-b,PA,I,.9)
 for j in range(teeth):
  a=2*pi*j/teeth
  ln(cx+(rx-b+1)*cos(a),cy+(ry-b+1)*sin(a),cx+(rx-1)*cos(a),cy+(ry-1)*sin(a),I,.55)
 for r in [.8,.58,.25]:ellipse(cx,cy,rx*r,ry*r,'none',B if accent and r==.58 else I,.65)
 for j in range(8):
  a=2*pi*j/8;ln(cx+rx*.28*cos(a),cy+ry*.28*sin(a),cx+rx*.57*cos(a),cy+ry*.57*sin(a),I,.8)
  screw(cx+rx*.71*cos(a),cy+ry*.71*sin(a),2)
 ellipse(cx,cy,max(4,rx*.13),max(4,ry*.13),P,I,1)
e(f'<svg xmlns="http://www.w3.org/2000/svg" width="2172" height="724" viewBox="0 0 {W} {H}" role="img"><title>The Unfinished Machine — fifth composition</title><desc>A continuous sheet of paper is guided through a finely engraved imaginary drawing machine; holes give way to traces, a dense drawing, and an open ink line.</desc><defs><pattern id="hatch" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M0 0V4.5" stroke="{I}" stroke-width=".55"/></pattern><pattern id="cross" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0M0 0L5 5" stroke="{I}" stroke-width=".34" opacity=".65"/></pattern><pattern id="fine" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-33)"><path d="M0 0V3" stroke="{I}" stroke-width=".4"/></pattern><pattern id="light" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 0V4" stroke="{P}" stroke-width=".50" opacity=".55"/></pattern></defs>')
e(f'<rect width="{W}" height="{H}" fill="{P}"/>')
for j in range(6500):
 x=R.uniform(18,1782);y=R.uniform(14,586);ellipse(x,y,R.uniform(.18,.62),R.uniform(.18,.56),I,'none',0,f'opacity="{R.uniform(.04,.13):.2f}"')
for x in range(42,1770,143):
 for y in (31,569):ln(x-4,y,x+4,y,M,.6);ln(x,y-4,x,y+4,M,.6)
# Architectural datum and etched tracks beneath the object; tilted to evoke a printmaker's table.
for x in range(65,1725,14):ln(x,550,x+16,525,I,.35,'opacity=".35"')
ln(52,550,1748,550,I,.8)
for k in range(4):
 path(f'M75 {516+k*7} C500 {499+k*7} 1060 {526+k*7} 1682 {504+k*7}',I,.55,ex='opacity=".3"')
# Main back frame: thin engraved cast-metal arcs rather than rectangular boxes.
poly(ann(903,290,320,239,pi*1.10,pi*1.91,220)+ann(903,290,284,203,pi*1.91,pi*1.10,220),B,I,1.7)
poly(ann(903,290,313,232,pi*1.10,pi*1.91,220)+ann(903,290,294,213,pi*1.91,pi*1.10,220),'url(#hatch)',I,.8)
for offset,r in [(0,1), (13,1), (32,1)]:
 pts=ann(903,290,320-offset,239-offset,pi*1.10,pi*1.91,220);pt(pts,I,1.2)
for j in range(104):
 a=pi*1.10+pi*.81*j/103
 ln(903+288*cos(a),290+207*sin(a),903+319*cos(a),290+238*sin(a),I,.7 if j%5==0 else .35)
for j in range(16):
 a=pi*1.12+pi*.76*j/15;screw(903+303*cos(a),290+222*sin(a),3.1)
# Supports, two massive tilted cylindrical feed and exit rollers.
def roller(cx,cy,rx,ry,length=110):
 # body extends up-right along axis
 dx,dy=length*.46,-length*.78
 back=(cx+dx,cy+dy)
 ellipse(*back,rx,ry,PA,I,1.2);poly([(cx-rx,cy),(back[0]-rx,back[1]),(back[0]+rx,back[1]),(cx+rx,cy)],'url(#fine)',I,1.2)
 for j in range(35):
  a=pi*j/34; x=cx+rx*cos(a);y=cy+ry*sin(a);ln(x,y,x+dx,y+dy,I,.4)
 ring(cx,cy,rx,ry,6,38,True);ring(back[0],back[1],rx*.56,ry*.56,4,28)
for (x,y) in [(268,341),(1340,371)]:
 poly([(x-75,490),(x+69,490),(x+118,455),(x-26,455)],'url(#cross)',I,1.1)
 poly([(x-44,474),(x-32,y),(x+38,y+10),(x+61,474)],B,I,1.2)
 poly([(x-34,466),(x-22,y+10),(x+31,y+20),(x+47,466)],'url(#hatch)',I,.8)
 for a in [-17,17]: screw(x+a,474,4)
roller(249,338,69,42,134);roller(1379,367,55,30,117)
# Engraved cranks / ratchets mounted on a common cast-metal plate.
poly([(402,469),(425,400),(578,377),(622,389),(606,455),(551,472)],'url(#hatch)',I,1.25)
poly([(418,461),(440,409),(575,394),(599,401),(589,445),(545,459)],PA,I,.9)
for q in [(425,454),(438,416),(578,386),(597,442),(552,461)]: screw(*q,3)
poly([(459,414),(589,384),(595,402),(470,441)],'url(#fine)',I,1.2)

ring(462,426,47,39,9,48,True);ring(532,428,28,24,5,32);ring(590,394,19,17,5,30)
# dark spine below the assembly, with an open pair of travelling supports
poly([(350,476),(574,485),(624,462),(400,453)],'url(#cross)',I,1.1)
for x in range(359,570,6):ln(x,475,x+35,454,I,.6)
for j in range(5):
 path(f'M{330+j*8} 242 C{378+j*8} 239 {390+j*8} 466 {463+j*8} 484 S{636+j*8} 490 {676+j*8} 345',B if j==2 else I,.85)
for j in range(4):path(f'M{1190+j*12} 293 C{1170+j*12} 485 {1280+j*13} 512 {1430+j*9} 458',B if j==1 else I,.7)
# Connected cast rear feet, placed beneath the ribbon in the layer order.
for x,y,foot in [(609,229,633),(1190,226,1180)]:
 poly([(x-12,y),(x+18,y),(foot+24,504),(foot-23,504)],I,I,1.2)
 poly([(x-4,y+6),(x+10,y+6),(foot+13,494),(foot-13,494)],'url(#light)',I,.8)
 ln(x+11,y+8,foot+13,496,I,1.4)
 poly([(foot-62,516),(foot+60,516),(foot+86,495),(foot-36,495)],'url(#cross)',I,1.0)
 for u in [-30,30]: screw(foot+u,507,3)
# The paper is one continuous strip parametrised along its centreline.
def C(s):
 return (58+1680*s, 319-69*sin(2*pi*s+.50)+22*sin(4*pi*s-1.25)-38*s)
def p(s,v):
 x,y=C(s);h=46+69*sin(pi*s)**2+8*cos(2*pi*s);return x+v*(18+31*sin(2*pi*s)),y+v*h
N=500;a=[p(i/N,-1) for i in range(N+1)];b=[p(i/N,1) for i in range(N+1)]
poly(a+[(x,y+8) for x,y in reversed(b)],'url(#hatch)',I,1.3)
poly(a+b[::-1],PA,I,1.7)
for v in (-.93,.93):pt([p(i/N,v) for i in range(N+1)],I,.55)
# fine ghost calibration grid, all on same ribbon
for v in [-.75,-.5,-.25,0,.25,.5,.75]:pt([p(i/N,v) for i in range(N+1)],M,.33,ex='opacity=".65"')
for j in range(2,101):
 s=j/103;pt([p(s,-.88),p(s,.88)],M,.45,ex='opacity=".65"')
# input holes gradually resolve into continuous traces.
for j in range(25):
 s=.012+j*.009
 for k in range(7):
  if (j*j+3*k+j*k)%9<5:
   x,y=p(s,-.67+k*.22);ellipse(x,y,2.3,1.8,I,'none',0)
for k in range(6):
 ps=[]
 for j in range(241):
  s=.24+.19*j/240;v=(k-2.5)*.2+.12*sin(j*.10+k*.46)+.05*sin(j*.21+k)
  ps.append(p(s,v))
 pt(ps,B if k in [1,4] else I,.8)
# The central plot is a flowing guilloché, merging rather than standing apart from the strip.
for k in range(23):
 ps=[]
 for j in range(371):
  t=2*pi*j/370
  u=.575+(.15-.0015*k)*sin(3*t+.018*k)
  v=(.8-.013*k)*sin(4*t+.037*k)
  ps.append(p(u,v))
 pt(ps,B if k%5!=0 else I,.72 if k%5 else .58,ex='opacity=".86"')
# outward marks become a branching network. End unfinished.
def branch(s,v,angle,l,dep):
 u=s+l*cos(angle);w=v+l*8*sin(angle)
 pt([p(s,v),p(u,w)],RUST if dep<=1 else B,.5 if dep<2 else 1.0)
 if dep and u<.968 and abs(w)<.77:
  branch(u,w,angle-.29,l*.68,dep-1);branch(u,w,angle+.34,l*.61,dep-1)
branch(.75,.01,0,.05,5)
# one continuous rust branch, from the same node, ending in an unclosed motion
pt([p(.75,.01),p(.80,.01),p(.85,-.035),p(.90,-.06),p(.979,-.06)],RUST,1.7);x,y=p(.979,-.06);ellipse(x,y,3.4,3.4,PA,RUST,1.25)
# Attach overhead arch to the rear frame with cast uprights.
# The two triangular braces sit behind the sheet and continue to the base.
# Integrate the right-hand pivot into the arch rather than leaving a free wheel.
poly([(990,102),(1004,83),(1029,89),(1035,143),(1000,158)],'url(#hatch)',I,1.3)
for q in [(1006,98),(1023,105)]: screw(*q,3)
# A fine overhead arm reaches through to the centre of the plotted mark.
ring(731,104,49,39,7,45,True)
poly([(971,126),(1002,111),(1034,140),(1007,152)],'url(#cross)',I,1.4)
ring(1007,133,38,29,6,36)
poly([(1005,151),(1017,155),(952,174),(942,160)],'url(#hatch)',I,1.2)
poly([(736,112),(745,83),(934,151),(926,174)],B,I,1.6)
poly([(743,106),(749,91),(928,154),(923,166)],'url(#cross)',I,.8)
for k in range(7):
 ln(752+25*k,100+8.6*k,746+25*k,115+8.6*k,I,.55)
ring(936,158,27,21,5,36)
poly([(934,175),(953,163),(1026,235),(1004,247)],I,I,1.3)
poly([(942,174),(950,170),(1018,235),(1008,240)],'url(#light)',I,.8)
ring(1012,245,18,15,4,26,True)
# long tapered drawing pen and alignment spring
x,y=p(.58,-.15)
poly([(1004,242),(1020,244),(x+8,y-25),(x-6,y-25)],PA,I,1.3)
poly([(x-6,y-25),(x+8,y-25),(x,y)],I,I,.75)
for j in range(12):
 t=j/11;lx=1009+(x-1009)*t;ly=249+(y-280)*t;ln(lx-7,ly,lx+7,ly+4,B,.68)
# Foreground bearing cheeks: shafts and circular drums catch the paper at the edges.
for u,side,r in [(.13,-1,35),(.85,1,28)]:
 cx,cy=p(u,side)
 y=cy-side*4
 # bearing frame, engraved cylindrical end plate and small pin
 ellipse(cx+17,y-10,r,r*.66,'url(#hatch)',I,1.4)
 path(f'M{cx-r:.1f} {y:.1f}L{cx-r+17:.1f} {y-10:.1f} M{cx+r:.1f} {y:.1f}L{cx+r+17:.1f} {y-10:.1f}',I,1.7)
 ellipse(cx,y,r,r*.66,PA,I,1.6)
 ring(cx,y,r,r*.66,5,34,True)
 for j in range(10):
  a=pi*2*j/10;ellipse(cx+(r-8)*cos(a),y+(r*.66-6)*sin(a),.8,.8,I,I,.4)
# subtle border; no words or seasonal symbolism.
ln(39,48,1760,48,M,.55,'opacity=".45"')
e('</svg>')
Path(__file__).with_name('unfinished-machine-study-05.svg').write_text('\n'.join(S))
