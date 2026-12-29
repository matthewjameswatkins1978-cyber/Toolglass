from math import sin,cos,pi
from pathlib import Path
out=Path(__file__).parent
W=960
p=['<svg xmlns="http://www.w3.org/2000/svg" width="960" height="960" viewBox="0 0 960 960"><rect width="960" height="960" fill="#f2eddf"/>']
ink='#272727'; blue='#1744a1'; copper='#a25134'
def path(d,c=ink,w=1,fill='none',op=1):p.append(f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" opacity="{op}" stroke-linecap="round" stroke-linejoin="round"/>')
def circle(x,y,r,c=ink,w=1,fill='none'):p.append(f'<circle cx="{x}" cy="{y}" r="{r}" stroke="{c}" stroke-width="{w}" fill="{fill}"/>')
def rect(x,y,w,h,c=ink,fill='none',sw=1):p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" stroke="{c}" fill="{fill}" stroke-width="{sw}"/>')
def label(x,y,s,size=18,c=ink):p.append(f'<text x="{x}" y="{y}" font-family="monospace" font-size="{size}" fill="{c}">{s}</text>')
rect(28,28,904,904,ink,sw=2);rect(38,38,884,884,ink,sw=.6)
label(58,81,'T H E   C L A S S R O O M',23);label(58,109,'D I S K   /   L I N E   /   M E M O R Y',15,blue)
# engraved disc, cutaway data paths; deliberate field of 77 tracks
cx,cy=480,405
rect(221,165,518,480,ink,sw=2)
for i in range(12):
 path(f'M{226+i*8} 172 l-4 465',ink,.7,op=.28)
for i in range(77):
 r=49+i*2.25
 circle(cx,cy,r,blue if i%9==0 else ink,1.8 if i%9==0 else .85)
for i in range(15):
 a=i*2*pi/15
 path(f'M{cx+57*cos(a):.2f} {cy+57*sin(a):.2f} L{cx+222*cos(a):.2f} {cy+222*sin(a):.2f}',ink,1.1,op=.85)
circle(cx,cy,39,ink,2,'#f2eddf');circle(cx,cy,19,blue,2)
# read slot and branching circuits
rect(464,168,32,166,ink,'#f2eddf',2)
for k in range(8):path(f'M{469+k*3} 178 V320',copper,.8)
for j in range(3):
 x=173+j*307
 # links from disc to three CRT-like abstractions
 path(f'M{480+(j-1)*93} 648 V{677+j*9} H{x} V727',blue,2)
 for o in [-4,4]: path(f'M{480+(j-1)*93+o} 650 V{672+j*9+o} H{x+o} V727',ink,.7)
 rect(x-108,727,216,133,ink,'#e4dcc9',2);rect(x-95,739,190,98,ink,'#f2eddf',1.5)
 # modern turtle construction, mathematical rather than reconstruction
 px,py=x,789
 for k in range([4,12,9][j]):
  a=k*[9,15,10][j]*pi/180
  pts=[]
  for t in range(4):
   b=a+t*pi/2
   pts.append((px+(20+k*2.4 if j==0 else 38)*cos(b),py+(20+k*2.4 if j==0 else 38)*sin(b)))
  d='M'+' L'.join(f'{u:.2f} {v:.2f}' for u,v in pts)+' Z'
  path(d,blue if j==1 else ink,2.0,op=.88)
 for k in range(9):path(f'M{x-80+k*17} 848 h10',ink,1.2)
label(58,899,'77 TRACKS   |   15 SECTORS   |   ONE CLASSROOM',17)
p.append('</svg>');(out/'classroom.svg').write_text(''.join(p))
