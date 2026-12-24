from pathlib import Path
iv='#f5efdf'; bl='#244a8c'; ru='#a84432'; ink='#282a2c'
s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img"><title>Five and six bytes</title><desc>Two identical-looking words café. The first has five bytes, the second six.</desc><rect width="1200" height="800" fill="{iv}"/><rect x="28" y="28" width="1144" height="744" stroke="{ink}" fill="none" stroke-width="3"/>']
def txt(x,y,t,sz=30,c=ink,anchor='start',font='monospace'):
 s.append(f'<text x="{x}" y="{y}" font-family="{font}" font-size="{sz}" fill="{c}" text-anchor="{anchor}">{t}</text>')
txt(64,89,'THE GLASSARY / UTF-8',32,bl)
def row(y,word,values,mark):
 txt(70,y,word,100,ink,font='serif')
 txt(1130,y-8,f'{len(values)} BYTES',43,bl,'end')
 for i,v in enumerate(values):
  color=ru if i in mark else bl
  x=70+i*173
  s.append(f'<rect x="{x}" y="{y+29}" width="154" height="126" rx="4" fill="none" stroke="{color}" stroke-width="4"/>')
  txt(x+77,y+110,v,62,color,'middle')
 if len(values)==5:
  s.append(f'<rect x="{70+5*173}" y="{y+29}" width="154" height="126" rx="4" fill="none" stroke="#aaa99e" stroke-width="3" stroke-dasharray="9 9"/>')
row(224,'caf\u00e9',['63','61','66','C3','A9'],{3,4})
s.append(f'<line x1="64" y1="420" x2="1136" y2="420" stroke="{ink}" stroke-width="2"/>')
row(560,'cafe\u0301',['63','61','66','65','CC','81'],{4,5})
s.append('</svg>')
Path(__file__).with_suffix('.svg').write_text('\n'.join(s))
