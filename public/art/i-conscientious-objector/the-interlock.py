from math import sin,cos,pi
from pathlib import Path
from random import Random
import html
rng=Random(24)
W,H=1200,900
ivory="#f5efdf"; ink="#282a2c"; blue="#244a8c"; rust="#a84432"; muted="#b3ada1"; light="#d9d2bd"
a=[]
def add(s): a.append(s)
def path(d,fill="none",stroke=ink,sw=3,extra=""):
    add(f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {extra}/>')
def rect(x,y,w,h,fill,stroke=ink,sw=3,extra=""):
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>')
def circ(x,y,r,fill="none",stroke=ink,sw=3):
    add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
def line(x,y,x2,y2,c=ink,w=2,extra=""):
    add(f'<path d="M{x} {y}L{x2} {y2}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" {extra}/>')
def label(x,y,s,sz=22,c=ink,anchor="start",font="monospace"):
    add(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" font-size="{sz}" fill="{c}" letter-spacing="2">{html.escape(s)}</text>')
def gear(cx,cy,r,n,fill=blue):
    pts=[]
    for i in range(n):
      for f,rad in [(0,r-18),(.16,r-18),(.18,r),(.72,r),(.74,r-18),(.96,r-18)]:
        t=(i+f)*2*pi/n
        pts.append((cx+rad*cos(t),cy+rad*sin(t)))
    path("M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+" Z",fill,ink,3)
    circ(cx,cy,r-35,"url(#blueH)",ivory,2)
    circ(cx,cy,r-57,ivory,ink,3)
    for k in range(6):
        t=2*pi*k/6
        circ(cx+cos(t)*(r-70),cy+sin(t)*(r-70),9,ink,ivory,2)
    circ(cx,cy,33,fill,ink,4); circ(cx,cy,15,ivory,ink,3)
add(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc"><title id="title">The Interlock</title><desc id="desc">An imagined letterpress. The drive turns but a red interlock holds the printing platen above an untouched sheet.</desc>')
add(f'''<defs>
<pattern id="hatch" patternUnits="userSpaceOnUse" width="11" height="11" patternTransform="rotate(38)"><path d="M0 0V11" stroke="{ink}" stroke-width="1.4"/></pattern>
<pattern id="blueH" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(38)"><path d="M0 0V7" stroke="{ivory}" stroke-width="1.4"/></pattern>
<pattern id="rustH" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(-40)"><path d="M0 0V9" stroke="{ivory}" stroke-width="1.4"/></pattern>
<pattern id="fine" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)"><path d="M0 0V5" stroke="{ink}" stroke-width=".8"/></pattern>
</defs>''')
rect(0,0,W,H,ivory,"none",0)
# Slim etched plate edge and imperfect registration marks.
rect(32,32,1136,836,"none",ink,2)
for x,y in [(49,49),(1151,49),(49,851),(1151,851)]:
    line(x-9,y,x+9,y,muted,1);line(x,y-9,x,y+9,muted,1);circ(x,y,4,"none",muted,1)
rect(69,68,15,49,rust,"none",0)
label(105,110,"THE INTERLOCK",54,ink)
# floor / cast-iron bed
path("M134 707 L929 707 1052 644 260 644 Z",light,ink,4)
path("M134 707 L929 707 929 755 134 755 Z",ink,ink,3)
path("M929 707 L1052 644 1052 692 929 755 Z","url(#hatch)",ink,3)
for x in range(159,915,18): line(x,715,x+17,744,ivory,1)
path("M183 755 L260 755 245 784 168 784 Z",ink,ink,3)
path("M836 755 L913 755 929 784 851 784 Z",ink,ink,3)
# frame; shadows and bolts
path("M273 650 L273 227 330 199 330 632 Z",blue,ink,4)
path("M273 227 L330 199 351 220 302 247 Z",light,ink,3)
path("M273 650 L302 634 302 247 273 227 Z","url(#blueH)",ink,3)
path("M822 650 L822 227 877 199 877 633 Z",blue,ink,4)
path("M822 227 L877 199 897 220 851 247 Z",light,ink,3)
path("M822 650 L851 634 851 247 822 227 Z","url(#blueH)",ink,3)
# top bridge
path("M242 198 L880 198 934 169 300 169 Z",light,ink,4)
path("M242 198 L880 198 880 253 242 253 Z",blue,ink,4)
path("M880 198 L934 169 934 223 880 253 Z","url(#hatch)",ink,3)
for x in range(261,866,13): line(x,206,x+31,245,ivory,1)
# left wheel large, slightly overlaps frame: power but not competence.
gear(272,421,165,20)
# rotating crank and linkage
path("M270 421 L305 331 328 341 289 431 Z",ivory,ink,4)
circ(316,337,12,rust,ink,3)
path("M320 330 L564 261 572 282 327 353 Z",blue,ink,3)
for i in range(17): line(341+i*12,341-i*3.5,354+i*12,342-i*3.5,ivory,1.2)
# screw shaft and upper assembly
rect(532,250,85,131,light,ink,4)
for y in range(258,380,12): line(536,y+7,613,y,ink,2)
circ(573,275,14,ivory,ink,3)
path("M460 382 L733 382 789 353 516 353 Z",light,ink,4)
path("M460 382 L733 382 733 439 460 439 Z",blue,ink,4)
path("M733 382 L789 353 789 410 733 439 Z","url(#hatch)",ink,3)
for x in range(470,716,12):line(x,388,x+29,433,ivory,1.1)
# suspended printing form: three brass rules and actual gap below
path("M485 439 L704 439 704 469 485 469 Z",ink,ink,3)
for x in range(493,700,11):line(x,447,x,465,ivory,1)
# paper on base with ruled phantom impression only at margin
path("M373 692 L764 692 850 648 459 648 Z",ivory,ink,3)
path("M373 692 L764 692 764 699 373 699 Z",light,ink,2)
line(400,686,751,686,muted,1);line(470,654,826,654,muted,1)
# interlock; rust dominates at centre; pinned to right frame, holds platen
path("M797 430 L842 405 861 434 815 460 674 501 661 468 Z",rust,ink,4)
path("M797 430 L842 405 861 434 815 460 674 501 661 468 Z","url(#rustH)","none",0)
circ(839,433,26,ivory,ink,4);circ(839,433,13,rust,ink,3)
path("M661 468 L674 501 655 507 643 475 Z",rust,ink,3)
# bent lever into clear negative space; no pseudo-anthropomorphic expression
path("M846 416 L936 328 954 349 862 447 Z",rust,ink,3)
path("M936 328 Q949 314 966 328 L978 341 Q982 356 966 366 L954 349 Z",ink,ink,3)
# visual pulse arrows on left & dotted action path arrested
for x in [87,115,143]:
    path(f"M{x} 407 l18 14 -18 14", "none",blue,4)
# callout lines

# proof marks below
for x in range(142,1028,16):
   line(x,796,x+13,796,muted,1)
label(68,840,"A LIMIT IS NOT A CONSCIENCE.",34,blue)
add("</svg>")
out=Path("public/art/i-conscientious-objector/the-interlock.svg")
out.write_text("\n".join(a))
