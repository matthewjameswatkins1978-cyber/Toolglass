from pathlib import Path
from xml.sax.saxutils import escape
p=Path(__file__).parent
w=h=960
blue='#2448a6'; rust='#a0492c'; ink='#272d34'; paper='#f8f1df'
s=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-labelledby="title desc"><title id="title">The shape of a program</title><desc id="desc">Nested JavaScript lines and their relative indentation pitch. The contour rises and falls.</desc><rect width="960" height="960" fill="{paper}"/>']
def line(x,y,X,Y,c=ink,sw=2,dash=''):
 s.append(f'<path d="M{x} {y}L{X} {Y}" stroke="{c}" stroke-width="{sw}" fill="none"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>')
def text(x,y,t,size=26,c=ink,family='monospace',anchor='start',weight='normal'):
 s.append(f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{c}" text-anchor="{anchor}">{escape(t)}</text>')
def box(x,y,a,b,c=blue,sw=2):
 s.append(f'<rect x="{x}" y="{y}" width="{a}" height="{b}" fill="none" stroke="{c}" stroke-width="{sw}"/>')
box(30,30,900,900,ink,3);box(43,43,874,874,blue,1)
text(72,99,'T H E   S H A P E   O F   C O D E',28,blue,weight='bold')
line(72,121,887,121,blue,2)
text(75,169,'01 / SOURCE',28,ink,weight='bold');text(610,169,'02 / RELATIVE PITCH',25,rust,weight='bold')
line(550,145,550,740,blue,2)
levels=[0,2,2,4,2,0,0]
code=['if (ready) {','lamp.on();','if (dark) {','bell.ring();','}','}','log();']
ys=[252+i*74 for i in range(7)]
xs={0:633,2:743,4:853}
for level,x in xs.items():
 line(x,214,x,722,blue,1,'5 8')
 text(x,201,str(level),24,blue,anchor='middle')
for i,(depth,c,y) in enumerate(zip(levels,code,ys)):
 line(74,y+20,886,y+20,blue,0.8,'2 8')
 text(76,y,f'{i+1:02}',24,blue)
 text(128+depth*24,y,c,30,ink)
 line(522,y-10,550,y-10,blue,1)
 line(563,y-10,880,y-10,blue,0.8,'3 8')
 if depth:
  line(118,y+9,118+depth*24,y+9,blue,2)
  for k in range(depth):line(118+k*24,y+4,118+k*24,y+14,blue,1)
pts=' '.join(f'{xs[d]},{y-10}' for d,y in zip(levels,ys))
s.append(f'<polyline points="{pts}" fill="none" stroke="{rust}" stroke-width="5" stroke-linejoin="round"/>')
for depth,y in zip(levels,ys):
 x=xs[depth]
 s.append(f'<circle cx="{x}" cy="{y-10}" r="11" fill="{paper}" stroke="{rust}" stroke-width="4"/>')
text(72,779,'LEADING SPACES',25,blue,weight='bold');text(72,823,'0   2   2   4   2   0   0',29,ink)
text(610,779,'LOW     →     HIGH',25,rust)
line(72,853,887,853,blue,2)
text(72,890,'CONCEPTUAL CONTOUR / NO AUDIO MEASUREMENT',24,blue)
s.append('</svg>')
(p/'contour.svg').write_text('\n'.join(s))
