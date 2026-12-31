import math,random
from pathlib import Path
random.seed(1968)
p=Path(__file__).parent
W=960
paper="#f3ecda"; ink="#262a2d"; blue="#224e94"; rust="#ad4c2d"; ochre="#b48a38"; green="#47675c"
a=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {W}"><rect width="960" height="960" fill="{paper}"/>']
def line(x,y,X,Y,c=ink,w=1,o=1): a.append(f'<path d="M{x:.2f} {y:.2f} L{X:.2f} {Y:.2f}" stroke="{c}" stroke-width="{w}" opacity="{o}" fill="none"/>')
def path(d,c=ink,w=1,fill="none",o=1): a.append(f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{fill}" opacity="{o}"/>')
def rect(x,y,w,h,c=ink,fill="none",sw=1): a.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" stroke="{c}" fill="{fill}" stroke-width="{sw}"/>')
def circ(x,y,r,c=ink,fill="none",w=1): a.append(f'<circle cx="{x}" cy="{y}" r="{r}" stroke="{c}" fill="{fill}" stroke-width="{w}"/>')
def label(x,y,s,size=17,c=ink): a.append(f'<text x="{x}" y="{y}" font-family="monospace" font-size="{size}" fill="{c}">{s}</text>')
rect(25,25,910,910);rect(35,35,890,890,ink,sw=.7)
label(55,75,"THE ROOM THAT PAINTED BACK",32);label(55,99,"A STUDY IN SIGNAL, MOVEMENT AND CHOICE",13)
# eight abstract pillars in an elliptical arrangement, not actual floor plan
cx,cy=480,460
for i in range(8):
    angle=math.tau*i/8-math.pi/2
    x=cx+330*math.cos(angle); y=cy+220*math.sin(angle)
    path(f"M{x-25} {y-72} l25 -14 l25 14 v144 l-25 14 l-25 -14 Z",ink,2,paper)
    line(x,y-58,x,y+86,ink,1.4)
    for k in range(12):line(x-22,y-60+11*k,x-2,y-49+11*k,ink,.6,.6)
    circ(x+12,y-38,6,blue,blue);circ(x+12,y-13,4,rust,rust)
    # alternating dotted signal routes
    x2=cx+190*math.cos(angle); y2=cy+140*math.sin(angle)
    path(f"M{x:.1f} {y:.1f} Q{(x+x2)/2+25:.1f} {(y+y2)/2-35:.1f} {x2:.1f} {y2:.1f}",blue,2 if i%2==0 else 1.2,o=.72)
    label(x-10,y+107,f"{i+1:02}",15,blue)
# Central framed painting plane, square tracks
rect(304,314,352,292,ink,paper,3);rect(318,328,324,264,ink,paper,1)
for x in range(326,641,10):line(x,329,x,591,ink,.45,.22)
for y in range(338,591,11):line(319,y,641,y,ink,.45,.22)
# Four ink streams with deliberately irregular paths
for j,col in enumerate((blue,rust,ochre,green)):
    for k in range(16):
        ys=365+j*49+k*2.4
        d=f"M333 {ys:.2f}"
        for n in range(1,31):
            x=333+n*10
            y=ys+14*math.sin(n*.37+j)+8*math.cos(n*.67+k*.17)
            d+=f" L{x:.2f} {y:.2f}"
        path(d,col,.9,o=.65)
# X/Y track and apparatus
rect(290,299,380,11,ink,ink);rect(290,606,380,10,ink,ink)
rect(490,300,13,315,ink,paper,2);rect(476,421,42,42,ink,paper,2)
circ(497,442,10,blue,blue);circ(497,442,3,paper,paper)
# engraved base with four switches
rect(312,798,336,75,ink,paper,2)
label(336,818,"MANUAL / SIGNAL",16)
for j,col in enumerate((blue,rust,ochre,green)):
    x=361+j*80
    circ(x,851,17,ink,paper,1.6);circ(x,851,10,col,col);line(x,840,x,829,col,4)
    for q in range(9):
        an=math.pi+q*math.pi/8
        line(x+22*math.cos(an),851+22*math.sin(an),x+26*math.cos(an),851+26*math.sin(an),ink,.65)
for y in range(882,890,4):line(57,y,903,y,ink,.5,.35)
label(58,907,"CTG / TOKYO 1968",16);label(554,907,"IMAGINED PLAN • NOT A SCHEMATIC",12)
a.append("</svg>")
(p/"room.svg").write_text("\n".join(a))
