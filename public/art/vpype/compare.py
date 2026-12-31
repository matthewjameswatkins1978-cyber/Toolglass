from pathlib import Path
import xml.etree.ElementTree as E
import math
p=Path(__file__).parent
def read(n):
    r=E.parse(p/n).getroot()
    return [((float(i.get('x1')),float(i.get('y1'))),(float(i.get('x2')),float(i.get('y2')))) for i in r.findall('.//{http://www.w3.org/2000/svg}line')]
before,after=read('before.svg'),read('after.svg')
assert sorted(tuple(sorted(x)) for x in before)==sorted(tuple(sorted(x)) for x in after)
def length(s):return sum(math.dist(a,b) for a,b in s)
def travel(s):return sum(math.dist(s[i][1],s[i+1][0]) for i in range(len(s)-1))
a=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 560"><rect width="850" height="560" fill="#f3ecda"/>']
def line(x,y,X,Y,col,w=1,d=''):a.append(f'<line x1="{x}" y1="{y}" x2="{X}" y2="{Y}" stroke="{col}" stroke-width="{w}" {d}/>')
def text(x,y,t,size=20,col='#262a2d'):a.append(f'<text x="{x}" y="{y}" font-size="{size}" font-family="monospace" fill="{col}">{t}</text>')
for j,(title,s) in enumerate([('BEFORE',before),('AFTER LINESORT',after)]):
    ox=35+j*415; oy=105; k=1.8
    a.append(f'<rect x="{ox}" y="{oy}" width="365" height="250" fill="none" stroke="#262a2d"/>')
    text(ox,89,title,22)
    for n,(first,last) in enumerate(s):
        x,y=first;X,Y=last
        line(ox+x*k,oy+y*k,ox+X*k,oy+Y*k,'#262a2d',5)
        text(ox+x*k,oy+y*k-9,str(n+1),17,'#262a2d')
        if n+1<len(s):
            nx,ny=s[n+1][0]
            line(ox+X*k,oy+Y*k,ox+nx*k,oy+ny*k,'#224e94',2,'stroke-dasharray="5 5"')
    text(ox,390,f'PEN UP: {travel(s):.2f}',23,'#224e94');text(ox,420,f'INK: {length(s):.2f}',21)
    print(title, len(s), f'ink={length(s):.6f} travel={travel(s):.6f}')
text(35,40,'THE PEN THAT TAKES THE SCENIC ROUTE',29)
text(35,472,'SOLID: DRAWN LINE',20);line(35,491,100,491,'#262a2d',5)
text(395,472,'DASHED: PEN-UP MOVEMENT',20,'#224e94');line(395,491,460,491,'#224e94',2,'stroke-dasharray="5 5"')
text(35,537,'TOOLGLASS / SIX IDENTICAL SEGMENTS, DIFFERENT ORDER',17)
a.append('</svg>')
(p/'route.svg').write_text('\n'.join(a))
