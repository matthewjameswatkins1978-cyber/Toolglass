from pathlib import Path
iv='#f5efdf'; bl='#244a8c'; ru='#a84432'; ink='#282a2c'; gray='#b3ab98'
s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840" role="img"><title>The two ledgers</title><desc>Two rows: first accepts A, holds B; second accepts B, holds A. Both final balances are 30.</desc><rect width="1200" height="840" fill="{iv}"/><rect x="22" y="22" width="1156" height="796" stroke="{ink}" fill="none" stroke-width="3"/>']
def txt(x,y,t,sz=30,c=ink,anchor='start',font='monospace'):
 s.append(f'<text x="{x}" y="{y}" font-family="{font}" font-size="{sz}" fill="{c}" text-anchor="{anchor}">{t}</text>')
def line(d,c=ink,w=3,extra=''):
 s.append(f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linejoin="round" stroke-linecap="round" {extra}/>')
def rect(x,y,w,h,fill,stroke,sw=3):
 s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
txt(62,79,'TOOLGLASS / READER TEST',30,bl);txt(1138,79,'FIG. 01',30,bl,'end')
line('M62 98 H1138',bl,2)
def ticket(x,y,label,decision,accepted):
 c=bl if accepted else ru
 rect(x,y,265,182,iv,c,4)
 # small index area with ledger rulings
 txt(x+20,y+54,label,50,c)
 txt(x+245,y+52,'50',43,ink,'end')
 line(f'M{x+19} {y+70} H{x+244}',gray,2)
 txt(x+132,y+119,decision,36,c,'middle')
 line(f'M{x+25} {y+143} H{x+240}',gray,2)
 txt(x+132,y+167,'REMAIN 30',23,ink,'middle')
def row(y,first,second):
 txt(62,y+37,first+' → '+second,30,bl)
 rect(62,y+56,154,182,iv,ink,3)
 txt(139,y+111,'START',27,ink,'middle');txt(139,y+186,'80',64,bl,'middle')
 for x in [224,519,805]:
  line(f'M{x} {y+147} h15 l-6 -7 m6 7 l-6 7',ink,4)
 ticket(252,y+56,first,'ACCEPT',True);ticket(538,y+56,second,'HOLD',False)
 rect(824,y+56,314,182,bl,bl,3)
 txt(981,y+111,'FINAL',32,iv,'middle');txt(981,y+190,'30',78,iv,'middle')
row(122,'A','B')
line('M62 405 H1138',gray,2)
row(427,'B','A')
line('M62 703 H1138',bl,2)
txt(62,763,'SAME NUMBER. DIFFERENT DECISION.',39,bl)
txt(1138,791,'PIP / 2026',21,ink,'end')
s.append('</svg>')
Path(__file__).with_suffix('.svg').write_text('\n'.join(s))
