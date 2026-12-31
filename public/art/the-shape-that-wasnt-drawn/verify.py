import math,xml.etree.ElementTree as E
from pathlib import Path
from collections import Counter
s=E.parse(Path(__file__).with_name('field.svg'));ns={'s':'http://www.w3.org/2000/svg'}
counts=[]
def box(x,y):
 a,b=abs(x)-6,abs(y)-5
 return math.hypot(max(a,0),max(b,0))+min(max(a,b),0)
def circle(x,y):return math.hypot(x-2,y+1)-3
def shade(d):return '#224e94' if d<-2 else '#7294b1' if d<0 else '#a94d33' if abs(d)<.01 else '#d7c7ac' if d<2 else '#eee8d8'
for mode,g in enumerate(s.getroot().findall('s:g',ns)[1:4]):
 c=Counter();rects=g.findall('s:rect',ns);assert len(rects)==361
 for i,r in enumerate(rects):
  x,y=i%19-9,i//19-9; a,b=box(x,y),circle(x,y); d=(a,b,max(a,-b))[mode]
  assert r.attrib['fill']==shade(d),(mode,i,d,r.attrib['fill'])
  assert (float(r.attrib['x']),float(r.attrib['y']))==([98,558,328][mode]+16*(x+9),[170,170,566][mode]+16*(y+9))
  c['negative' if d<0 else 'zero' if abs(d)<.01 else 'positive']+=1
 counts.append(c)
print('All 1083 positions and colours match independent Python formula',counts)
for x,y in [(-4,0),(2,-1),(8,0),(5,-1),(6,4)]:
 a,b=box(x,y),circle(x,y); print((x,y),round(a,3),round(b,3),round(max(a,-b),3))
