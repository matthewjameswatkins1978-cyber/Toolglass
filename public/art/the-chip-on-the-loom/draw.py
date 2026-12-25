from pathlib import Path
import random
random.seed(31)
p=Path(__file__).parent
paper='#f2ead6'; ink='#25251e'; cobalt='#244d8b'; rust='#a64a2d'; pale='#d2c5a9'
a=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 960" width="1200" height="960"><rect width="1200" height="960" fill="{paper}"/><rect x="28" y="28" width="1144" height="904" fill="none" stroke="{ink}" stroke-width="2"/>']
def line(x1,y1,x2,y2,c=ink,w=2,op=1):
 a.append(f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{c}" stroke-width="{w}" opacity="{op}" fill="none" stroke-linecap="square"/>')
def rect(x,y,w,h,fill,stroke=ink,sw=2):a.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
def text(x,y,t,size=23,fill=ink,anchor='start'):a.append(f'<text x="{x}" y="{y}" font-family="DejaVu Sans Mono,monospace" font-size="{size}" fill="{fill}" text-anchor="{anchor}">{t}</text>')
text(62,81,'TOOLGLASS / MATERIAL STUDY',23,cobalt);text(1137,81,'FIG. 01',23,cobalt,'end');line(62,105,1138,105,cobalt)
# Silicon sketch. Imaginary block diagram, no reproduction of actual die.
rect(95,276,354,354,paper,ink,4);rect(116,297,312,312,pale,ink,2)
for i in range(1,16):
 x=116+i*19.5;line(x,297,x,609,ink,1,.26);line(116,297+i*19.5,428,297+i*19.5,ink,1,.26)
# deliberately invented layout
rect(138,319,108,93,cobalt,ink);rect(138,435,76,148,rust,ink);rect(239,435,65,148,paper,ink);rect(267,319,139,83,paper,ink);rect(327,435,79,148,cobalt,ink)
for x in range(147,247,12):line(x,325,x,405,paper,2,.75)
for y in range(449,580,14):line(146,y,206,y,paper,2,.8)
for y in range(330,397,12):line(275,y,397,y,cobalt,2,.8)
for y in range(447,580,12):line(335,y,398,y,paper,2,.75)
for i in range(11):
 x=105+i*32;line(x,265,x,277,ink,2);line(x,630,x,642,ink,2)
 y=285+i*32;line(83,y,95,y,ink,2);line(449,y,461,y,ink,2)
text(272,681,'IMAGE / GRID',30,cobalt,'middle')
# A small hinge linking the image and woven texture, no copied design.
line(465,386,541,386,cobalt,3);line(465,518,541,518,cobalt,3)
line(482,386,541,240,cobalt,2,.75);line(482,518,541,681,cobalt,2,.75)
# upright loom and hand-made line texture
x0,y0,w,h=570,209,540,540
rect(x0-23,y0-43,w+46,27,pale,ink,3);rect(x0-23,y0+h+17,w+46,27,pale,ink,3)
rect(x0,y0,w,h,paper,ink,3)
# proportional copy of fictional geometry, rendered as alternating threads instead of identical surface
blocks=[(0.06,0.06,.35,.30,cobalt),(.06,.43,.24,.47,rust),(.38,.43,.20,.47,paper),(.48,.06,.45,.26,paper),(.68,.43,.25,.47,cobalt)]
def color(u,v):
 for x,y,ww,hh,c in blocks:
  if x<=u<x+ww and y<=v<y+hh:return c
 return pale
n=60;step=w/n
for i in range(n):
 x=x0+(i+.5)*step;line(round(x,2),y0-16,round(x,2),y0+h+16,ink,1,.52)
paths={}
for j in range(n):
 y=y0+(j+.5)*step
 for i in range(n):
  x=x0+(i+.5)*step;c=color((i+.5)/n,(j+.5)/n)
  d=random.choice([-.4,0,.35])
  if (i+j)%2==0: seg=(round(x-step*.49,2),round(y+d,2),round(x+step*.49,2),round(y-d,2))
  else: seg=(round(x+d,2),round(y-step*.49,2),round(x-d,2),round(y+step*.49,2))
  paths.setdefault(c,[]).append('M%s %sL%s %s'%seg)
for c,segs in paths.items():
 d=' '.join(segs);a.append(f'<path d="{d}" stroke="{c}" stroke-width="7" opacity=".96" fill="none" stroke-linecap="square"/>')
for x in range(570,1111,9):line(x,194,x,209,ink,1,.6);line(x,749,x,766,ink,1,.6)
text(840,833,'THREAD / SCALE',30,cobalt,'middle')
line(62,874,1138,874,cobalt,2)
text(62,909,'CONCEPTUAL STUDY / NOT A REAL CHIP OR WEAVING',24,ink)
a.append('</svg>')
(p/'translation.svg').write_text('\n'.join(a))
