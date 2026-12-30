"""The Diverging Hours, original geometric engraving, drawn from the verified 2026b observations."""
import math
from pathlib import Path
P=Path(__file__).parent
paper='#f5efdf'; ink='#263334'; blue='#2846a8'; red='#963e2e'; pale='#c9c0ac'
s=['<svg xmlns="http://www.w3.org/2000/svg" width="960" height="960" viewBox="0 0 960 960">']
def path(d,c=ink,w=1,f='none'):
 s.append(f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="{f}"/>')
def line(x,y,X,Y,c=ink,w=1):path(f'M{x:.2f} {y:.2f}L{X:.2f} {Y:.2f}',c,w)
def rect(x,y,w,h,f='none',c=ink,sw=1):s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" stroke="{c}" stroke-width="{sw}"/>')
def circ(x,y,r,c=ink,w=1,f='none'):s.append(f'<circle cx="{x}" cy="{y}" r="{r}" stroke="{c}" stroke-width="{w}" fill="{f}"/>')
def text(x,y,t,size=24,c=ink,a='start'):s.append(f'<text x="{x}" y="{y}" font-family="monospace" font-size="{size}" fill="{c}" text-anchor="{a}">{t}</text>')
rect(0,0,960,960,paper,paper)
rect(30,30,900,900);rect(41,41,878,878,'none',pale)
text(70,83,'THE DIVERGING HOURS',28,blue);text(890,83,'FIG. 01',20,ink,'end');line(70,108,890,108)
# Telegraph-style single signal line, with narrow repeated copper traces.
rect(346,134,268,80,'#e6decb',ink,1.7);rect(356,144,248,60,paper,pale)
text(480,181,'16:00 UTC',34,blue,'middle')
for k in range(7):
 off=(k-3)*5
 path(f'M{480+off} 214V258H{270+off}V316H{270+off}M{480+off} 258H{690+off}V316',blue if k%3==0 else pale,1.1)
circ(270,264,4,blue,1,blue);circ(690,264,4,blue,1,blue)
rect(179,274,182,28,paper,pale,.7);rect(599,274,182,28,paper,pale,.7)
text(270,295,'28 OCTOBER',24,ink,'middle');text(690,295,'04 NOVEMBER',24,ink,'middle')
# Art deco railway time receivers. The clock hands are correctly oriented.
def dial(x,y,hour,city,colour):
 r=105
 for i in range(6):circ(x,y,r+5+i*2,pale if i%2 else ink,.65)
 circ(x,y,r,ink,2,'#eee7d5');circ(x,y,r-6,ink,.8,paper);circ(x,y,r-24,pale,.8)
 for i in range(60):
  a=math.pi*i/30-math.pi/2; R=97; rr=82 if i%5==0 else 91
  line(x+rr*math.cos(a),y+rr*math.sin(a),x+R*math.cos(a),y+R*math.sin(a),ink,1.6 if i%5==0 else .6)
 for i in range(12):
  a=math.pi*i/6-math.pi/2; tx=x+66*math.cos(a);ty=y+66*math.sin(a)+6
  text(round(tx,2),round(ty,2),str(i or 12),17,ink,'middle')
 a=hour*math.pi/6-math.pi/2
 line(x,y,x+52*math.cos(a),y+52*math.sin(a),colour,7);line(x,y,x,y-78,ink,3)
 circ(x,y,6,ink,1,colour);circ(x,y,2,paper,1,paper)
 text(x,y+143,city,23,ink,'middle');text(x,y+170,f'{hour:02d}:00',30,colour,'middle')
# Main row, same times. Second row, separated by the new rule.
dial(270,435,9,'VANCOUVER',blue);dial(690,435,9,'VANCOUVER',blue)
for x in [270,690]:
 for k in range(5):line(x+(k-2)*4,615,x+(k-2)*4,633,pale,1)
dial(270,728,9,'SEATTLE',blue);dial(690,728,8,'SEATTLE',red)
# Quiet dividing engine column: two local zone-rule paths.
for j in range(24):
 y=337+j*21
 line(468,y,492,y+12,pale,.75)
line(480,322,480,875,pale,1.2)
s.append('</svg>')
(P/'clockworks.svg').write_text('\n'.join(s))
