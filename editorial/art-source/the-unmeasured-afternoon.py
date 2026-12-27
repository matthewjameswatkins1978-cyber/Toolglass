"""Original Toolglass procedural engraving. Deterministic non-musical geometry."""
from pathlib import Path
from math import sin,cos,pi
from xml.sax.saxutils import escape
P=Path("public/art/the-machinery-turns-the-lights-flash")
P.mkdir(parents=True,exist_ok=True)
INK='#292d2c'; BLUE='#294b83'; RUST='#9b4e37'; PAPER='#f6f0df'
out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800"><title>The Unmeasured Afternoon</title><desc>A precision panel releases three lines into an unfinished geometrical garden.</desc>',f'<rect width="1200" height="800" fill="{PAPER}"/>']
def path(d,c=INK,w=1,op=1): out.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-opacity="{op}" stroke-linecap="round" stroke-linejoin="round"/>')
def line(x,y,a,b,c=INK,w=1,op=1):path(f'M{x:.2f},{y:.2f}L{a:.2f},{b:.2f}',c,w,op)
def circle(x,y,r,c=INK,w=1,fill='none'):out.append(f'<circle cx="{x}" cy="{y}" r="{r}" stroke="{c}" stroke-width="{w}" fill="{fill}"/>')
def rect(x,y,w,h,c=INK,sw=1,fill='none'):out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" stroke="{c}" stroke-width="{sw}" fill="{fill}"/>')
def plot(points,c=INK,w=1,op=1):
    path('M'+'L'.join(f'{x:.2f},{y:.2f}' for x,y in points),c,w,op)
# An invented bench instrument, deliberately not a diagram of a real machine.
rect(38,38,1124,724,INK,1)
rect(46,46,1108,708,INK,.45)
rect(92,168,336,445,INK,2)
rect(102,178,316,425,INK,.7)
for x in (116,404):
    for y in (192,589):
        circle(x,y,5,INK,.8);line(x-3,y+3,x+3,y-3,INK,.6)
for row in range(3):
    y=241+row*132
    rect(129,y-47,264,106,INK,.8)
    cx=180
    circle(cx,y+6,39,INK,1.6);circle(cx,y+6,34,INK,.6)
    for j in range(31):
        a=pi*.75+1.5*pi*j/30
        r=29 if j%5 else 26
        line(cx+r*cos(a),y+6+r*sin(a),cx+33*cos(a),y+6+33*sin(a),INK,.8)
    a=pi*(1.10+row*.25)
    line(cx,y+6,cx+25*cos(a),y+6+25*sin(a),BLUE,1.6)
    circle(cx,y+6,3,BLUE,.5,BLUE)
    rect(239,y-19,131,47,INK,.9)
    for j in range(12):
        xx=245+j*10.1
        line(xx,y-12,xx,y+21,INK,.4,.55)
    for j in range(5):line(242,y-12+j*8,367,y-12+j*8,INK,.35,.5)
    wave=[(243+i*.99,y+4+11*sin(i*.084+row)*sin(i*.042+row*.9)) for i in range(124)]
    plot(wave,BLUE if row!=2 else RUST,1.5)
    circle(380,y+7,4,RUST if row==2 else BLUE,.8,RUST if row==2 else BLUE)
    # Connector paths travel towards edge of the instrument.
    route_y=247+132*row
    path(f'M 428,{route_y} C 468,{route_y} 482,{350+row*42} 523,{350+row*42}',BLUE if row!=2 else RUST,2)
# Crosshatching on the chassis, including top and bottom lip.
for i in range(0,310,7):
    line(106+i,180,118+i,192,INK,.55,.66)
    line(106+i,591,118+i,603,INK,.55,.66)
for i in range(0,410,7):
    line(103,185+i,114,194+i,INK,.45,.55)
# Thin gateway. A blank space: choice, not another instrument.
for x in (489,499,509):
    line(x,202,x,580,INK,.6,.32)
for y in (350,392,434):circle(523,y,6,INK,.9,PAPER)
path('M529,350 C 553,350 551,390 569,387',BLUE,1.5)
path('M529,434 C 553,434 551,396 569,397',RUST,1.5)
# Layered paths are parametrically drawn, gradually expanding from the measured lines.
# They never contain encoded music or historical schematics.
for k in range(30):
    f=k/29
    c=BLUE if k%6 else RUST
    pts=[]
    for i in range(721):
        t=2*pi*i/720
        r=1-cos(t/2)
        # Lines spread along a family of loops, becoming less constrained.
        x=523+292*(1-cos(t))/2+(71+52*f)*sin(3*t+f*1.9)*sin(t/2)+198*sin(t/2)
        y=392+(219-34*f)*sin(t)*(.62+.37*cos(2*t+f*2.5))+(f-.5)*68*sin(t/2)
        pts.append((x,y))
    plot(pts,c,.72 if k%5 else 1.35,.77 if k%5 else .89)
# Open-ended, outward lines; the missing edge is intentional.
for k in range(18):
    a=-.88+k*.103
    pts=[]
    for j in range(201):
        u=j/200
        x=920+u*(174+19*cos(k*.41))+24*sin(2*pi*u+k*.18)*u*(1-u)
        y=392+28*sin(k*.34)+u*(240*sin(a))+28*sin(2*pi*u+k*.12)*u*(1-u)
        pts.append((x,y))
    plot(pts,INK if k%4 else RUST,.65,.65)
# Two sparse orbital constructions, like an engraving plate's registration marks.
for x,y,r in [(832,177,60),(1008,549,60)]:
    for k in range(5):circle(x,y,r-8*k,BLUE,.65)
    for k in range(24):
        a=k*pi/12
        line(x+(r-2)*cos(a),y+(r-2)*sin(a),x+(r+4)*cos(a),y+(r+4)*sin(a),INK,.6)
    circle(x,y,3,RUST,1,RUST)
# Quiet small type, away from edges.
for x,y,s in [(92,131,"I  /  MEASURE"),(523,131,"II  /  POSSIBILITY"),(92,665,"THE UNMEASURED AFTERNOON"),(938,665,"TOOLGLASS  /  027")]:
    out.append(f'<text x="{x}" y="{y}" fill="{INK}" font-family="monospace" font-size="19" letter-spacing="1.4">{escape(s)}</text>')
line(92,143,1110,143,INK,.6);line(92,642,1110,642,INK,.6)
out.append('</svg>')
(P/'the-unmeasured-afternoon.svg').write_text(''.join(out))
