"""Original Toolglass drawing; a metaphor for glyph substitution, not a font trace."""
from pathlib import Path
import math, random
p=Path(__file__).parent
W=960; S=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960" width="960" height="960">']
ink='#263334';blue='#2846a8';red='#9d422e';paper='#f5efdf';thin='#b3ad9c'
def add(t): S.append(t)
def line(x,y,x2,y2,col=ink,w=1):add(f'<path d="M{x:.2f} {y:.2f}L{x2:.2f} {y2:.2f}" fill="none" stroke="{col}" stroke-width="{w}"/>')
def rect(x,y,w,h,fill='none',stroke=ink,sw=2):add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
def txt(x,y,t,size=24,col=ink,anchor='start',family='monospace'):add(f'<text x="{x}" y="{y}" fill="{col}" font-family="{family}" font-size="{size}" text-anchor="{anchor}">{t}</text>')
rect(0,0,960,960,paper,paper,0)
rect(34,34,892,892,'none',ink,1.1);rect(45,45,870,870,'none',thin,.9)
txt(72,91,'THE TYPE CASE / 028',23,blue);txt(888,91,'FIG. 01',23,ink,'end')
line(72,112,888,112,ink,1.6)
# Upper type blocks: source characters remain in their case.
chars=['$','e','c','h','o','T','G','\\']
for i,c in enumerate(chars):
 x=86+i*99; y=154
 rect(x+7,y+8,85,88,'#d7cfbb',ink,1);rect(x,y,85,88,paper,ink,2)
 for k in range(6):line(x+85,y+10+k*12,x+92,y+17+k*12,thin,.8)
 txt(x+42.5,y+60,c,42,ink,'middle')
# Dense relational lines gradually resolve glyphs into graphic text.
rng=random.Random(28)
for i in range(8):
 x=128+i*99
 for k in range(15):
  a=x+(k-7)*2.7; z=230+rng.randint(-125,125)+i*49; mid=390+rng.randint(-35,35)
  add(f'<path d="M{a:.1f} 252 C {a:.1f} 320, {z:.1f} {mid-80}, {z:.1f} {mid} S{480+(z-480)*.9:.1f} 500, {480+(z-480)*.9:.1f} 564" stroke="{blue if (i+k)%5==0 else ink}" stroke-opacity="{.66 if (i+k)%5==0 else .20}" stroke-width=".9" fill="none"/>')
# engraved forme and impression
rect(133,564,694,218,'#e1dccb',ink,2);rect(150,581,660,183,paper,blue,2)
for y in range(586,760,7):
 for x in range(155,805,16):
  if ((x+y)%13)<5:line(x,y,x+9,y+5,thin,.55)
rect(171,608,618,128,paper,ink,1)
txt(202,652,'$ echo TG',35,blue);txt(202,708,'TG',45,ink)
line(681,623,681,720,red,2);txt(700,647,'INK',19,red);txt(700,675,'NOT',19,red);txt(700,703,'DATA',19,red)
line(72,826,888,826,ink,1.6)
txt(72,864,'SAME CHARACTERS. DIFFERENT IMPRESSION.',22,blue)
txt(72,895,'AN ILLUSTRATION OF SHAPING, NOT A SCREENSHOT.',17,ink)
add('</svg>')
(p/'type-case.svg').write_text('\n'.join(S))
