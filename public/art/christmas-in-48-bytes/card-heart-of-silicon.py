from pathlib import Path
from math import sin,cos,pi
ivory='#f5efdf'; blue='#244a8c'; ink='#282a2c'; green='#245a46'; rust='#a84432'; pale='#ded6c1'
s=[]
def add(x):s.append(x)
def path(d,stroke=ink,fill='none',w=2,extra=''):
 add(f'<path d="{d}" stroke="{stroke}" fill="{fill}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>')
def rect(x,y,w,h,fill='none',stroke=ink,sw=2,rx=0):
 add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
def circle(cx,cy,r,fill=ivory,stroke=ink,w=2):add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{w}"/>')
def label(x,y,t,size=19,fill=ink,anchor='start',spacing=1.5):add(f'<text x="{x}" y="{y}" font-family="monospace" font-size="{size}" fill="{fill}" text-anchor="{anchor}" letter-spacing="{spacing}">{t}</text>')
add('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img"><title>The Card with a Heart of Silicon</title><desc>An open festive greeting card with original engraved tree and a tiny component; a magnifying circle reveals a symbolic arrangement of silicon circuitry. No actual chip layout or musical instructions.</desc>')
rect(0,0,1200,900,ivory,'none');rect(33,33,1134,834,'none',ink,2);rect(47,47,1106,806,'none',pale,1)
label(74,96,'TOOLGLASS  /  WINTER ELECTRONICS',19,blue);label(1126,96,'FIG. 01',19,blue,'end')
path('M74 116 H1126',blue,w=2)
# offset printed shadow and open card geometry
path('M122 648 L496 757 1083 652 1017 624 489 716 117 606 Z',pale,pale,1)
path('M139 298 L493 379 1023 258 1060 636 494 752 135 648 Z',ink,ivory,4)
path('M139 298 L493 379 494 742 135 638 Z',ink,'#ebe3d0',2)
path('M493 379 L1023 258 1060 626 494 742 Z',ink,ivory,2)
path('M146 634 L494 732 1048 618',pale,w=2)
# ruled folds
for n in range(7):path(f'M{485+n} {383+n} L{487+n} {734-n}',pale,w=.8)
# create tree in flat card-space by affine map
add('<g transform="translate(202 335) matrix(.92 .23 -.015 .92 0 0)">')
path('M125 24 L140 71 176 71 151 90 163 129 125 105 88 129 100 90 75 71 110 71 Z',green,green,1)
path('M125 95 L75 175 H100 L49 239 H80 L22 310 H108 V337 H143 V310 H229 L170 239 H202 L150 175 H177 Z',green,ivory,3)
for yy in range(143,310,13):
 half=(yy-95)*.43
 for xx in range(int(125-half),int(125+half),12):
  path(f'M{xx} {yy} l8 6',green,w=1.5)
for x,y in [(108,185),(145,207),(85,258),(158,275),(125,296)]:circle(x,y,5,rust,rust,1)
add('</g>')
# track along card right
path('M535 676 L598 663 598 611 625 606',blue,w=2.5)
path('M532 687 L609 670 610 624 637 619',rust,w=2)
# component, three leads, package
for dx in [-15,0,15]:path(f'M{631+dx} 617 l{dx*.1} 46',ink,w=4)
path('M595 615 V580 Q595 560 614 553 H649 Q668 559 668 580 V615 Z',ink,blue,3)
for x in range(603,666,7):path(f'M{x} 584 L{x} 608',ivory,w=.8)
label(547,700,'THREE LEGS',15,blue)
# enlarged circle overlaps card with dotted view leader
path('M666 573 Q709 524 734 493',rust,w=2,extra='stroke-dasharray="4 7"')
circle(856,403,238,ivory,ink,3);circle(856,403,224,'none',blue,2)
# geometric stylised die
rect(713,259,286,286,ivory,blue,3,5);rect(728,274,256,256,'none',blue,1)
# three groups and tracks imply functional blocks, not exact layout
for row in range(8):
 for col in range(8):
  x=745+col*12;y=295+row*12
  rect(x,y,7,7,blue if (row+col)%3!=0 else ivory,blue,1)
rect(736,286,112,112,'none',blue,2)
label(792,418,'MEMORY',14,blue,'middle',.7)
for i in range(7):
 x=870+i*13
 rect(x,312,9,42,ivory,green,1.5)
 path(f'M{x+4.5} 312 V299 H{973-i*3}',green,w=1.3)
 path(f'M{x+4.5} 354 V{366+i*3}',green,w=1.3)
path('M873 386 H963 V374 H875 Z',green,green,1)
label(920,418,'TIMING',14,green,'middle',.7)
for i in range(8):
 path(f'M{744+i*26} 437 V452 H{755+i*26} V472 H{744+i*26} V503',rust,w=2)
circle(956,499,13,ivory,ink,1.8)
for x in range(748,982,28):rect(x,516,12,6,blue,blue,0)
label(856,568,'SYMBOLIC SILICON',17,blue,'middle')
# radial markings in lens rim
for i in range(48):
 a=i*pi/24;q=228;Q=235
 path(f'M{856+q*cos(a):.1f} {403+q*sin(a):.1f} L{856+Q*cos(a):.1f} {403+Q*sin(a):.1f}',blue,w=.9)
# lid title
label(76,805,'THE CARD WITH A HEART OF SILICON',32,blue,spacing=1.7)
label(76,836,'A SMALL MACHINE DOING ONE THING WELL.',17,ink)
label(1126,836,'PIP / 2026',17,green,'end')
add('</svg>')
Path('card-heart-of-silicon.svg').write_text('\n'.join(s))
