"""The Specimen Room. Original coded engraving, not a representation of the actual files."""
from pathlib import Path
import math
P=Path(__file__).parent
paper='#f5efdf'; ink='#263334'; blue='#2846a8'; red='#9d422e'; pale='#d0c9b5'
s=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960" width="960" height="960">']
def line(x,y,x2,y2,c=ink,w=1):
 s.append(f'<path d="M{x:.1f} {y:.1f}L{x2:.1f} {y2:.1f}" fill="none" stroke="{c}" stroke-width="{w}"/>')
def box(x,y,w,h,f='none',c=ink,sw=1.5):
 s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" stroke="{c}" stroke-width="{sw}"/>')
def text(x,y,t,size=24,c=ink,anchor='start'):
 s.append(f'<text x="{x}" y="{y}" fill="{c}" font-family="monospace" font-size="{size}" text-anchor="{anchor}">{t}</text>')
def path(d,c=ink,w=1,f='none'):
 s.append(f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{f}"/>')
box(0,0,960,960,paper,paper);box(34,34,892,892);box(45,45,870,870,'none',pale,.8)
text(72,92,'THE SPECIMEN ROOM',29,blue);text(888,92,'FIG. 01',22,ink,'end');line(72,114,888,114)
# Three shallow timber cases, each rendered with linear engraving.
for i,(title,label,datum) in enumerate([('I','TRUE.JPG','fmt/43'),('II','FALSE.PNG','fmt/43'),('III','BROKEN.JPG','fmt/43')]):
 x=79+i*271;y=194;w=244;h=494
 path(f'M{x} {y}l14 -18h244l-14 18Z',ink,1,pale)
 path(f'M{x+w} {y}l14 -18v494l-14 18Z',ink,1,'#d9d1bc')
 for q in range(0,490,7):line(x+w+1,y+q,x+w+13,y+q-15,pale,.9)
 box(x,y,w,h,'#e7deca',ink,2);box(x+10,y+10,w-20,h-20,paper)
 for k in range(20,475,9):
  line(x+1,y+k,x+9,y+k+8,ink,.5);line(x+w-9,y+k,x+w-1,y+k+8,ink,.5)
 text(x+22,y+46,title,28,blue);line(x+20,y+66,x+w-20,y+66,ink)
 # Mat and print. The two first prints use exactly the same engraving.
 px=x+23;py=y+92;pw=198;ph=245
 box(px,py,pw,ph,'none',ink,1);box(px+7,py+7,pw-14,ph-14,paper,pale,1)
 if i!=2:
  for j in range(43):
   yy=py+19+j*4.6
   d=f'M{px+18} {yy:.2f}'
   for k in range(1,61):
    q=k/60;xx=px+18+q*162
    f=(math.sin(q*math.pi*3+yy*.052)+.45*math.cos(q*math.pi*7-yy*.04))*5.8
    d+=f'L{xx:.2f} {yy+f:.2f}'
   path(d,blue if j%6==0 else ink,.82)
 else:
  # Empty mount, broken registration lines, and two surviving end markers.
  for xx,yy,dx,dy in [(px+17,py+17,1,1),(px+pw-17,py+17,-1,1),(px+17,py+ph-17,1,-1),(px+pw-17,py+ph-17,-1,-1)]:
   line(xx,yy,xx+dx*32,yy,red,2);line(xx,yy,xx,yy+dy*32,red,2)
  text(px+pw/2,py+ph/2,'26 B',28,red,'middle')
 box(x+23,y+362,198,45,paper,red if i==1 else ink)
 text(x+122,y+391,label,22,red if i==1 else ink,'middle')
 box(x+23,y+426,198,43,paper,blue)
 text(x+122,y+455,datum,25,blue,'middle')
# Common provenance line across all three cabinets, then a different result on the final print.
for i in range(3):
 cx=201+i*271
 line(cx,697,cx,741,blue,1.6)
 s.append(f'<circle cx="{cx}" cy="741" r="5" fill="{blue}"/>')
line(201,741,743,741,blue,1.5)
text(472,781,'IDENTIFIED: JFIF 1.01',26,blue,'middle')
for i in range(3):
 text(201+i*271,824,['DECODED','DECODED','NO IMAGE'][i],23,red if i==2 else ink,'middle')
line(72,851,888,851);text(72,884,'THREE LABELS. TWO PICTURES.',23,ink)
s.append('</svg>')
(P/'specimens.svg').write_text('\n'.join(s))
