from pathlib import Path
from PIL import Image,PngImagePlugin,ImageChops
import struct,zlib,hashlib,json
# A small original, non-executable picture. A second copy carries a plain-text description.
w,h=8,4
im=Image.new('RGB',(w,h))
rows=[
 ['#ff0000','#ff0000','#ff0000','#ffff00','#ffff00','#ffffff','#0000ff','#0000ff'],
 ['#ff0000','#ff0000','#ff0000','#ffff00','#ffff00','#ffffff','#0000ff','#0000ff'],
 ['#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff'],
 ['#000000','#000000','#ffffff','#ff0000','#ff0000','#ffffff','#0000ff','#0000ff']]
im.putdata([tuple(bytes.fromhex(p[1:])) for row in rows for p in row])
im.save('plain.png')
meta=PngImagePlugin.PngInfo()
meta.add_text('Description','A small picture with an ordinary description.')
im.save('described.png',pnginfo=meta)
def inspect(p):
 b=Path(p).read_bytes();i=8;chunks=[]
 while i<len(b):
  n=int.from_bytes(b[i:i+4],'big');k=b[i+4:i+8];v=b[i+8:i+8+n];check=int.from_bytes(b[i+8+n:i+12+n],'big')
  assert zlib.crc32(k+v)&0xffffffff==check
  chunks.append((k.decode(),n,hashlib.sha256(v).hexdigest()))
  i+=12+n
 assert i==len(b)
 x=Image.open(p);x.load()
 return {'name':p,'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest(),'pixel_sha256':hashlib.sha256(x.tobytes()).hexdigest(),'description':x.info.get('Description'),'chunks':chunks}
a,b=inspect('plain.png'),inspect('described.png')
assert a['pixel_sha256']==b['pixel_sha256'] and a['sha256']!=b['sha256']
assert [x for x in a['chunks'] if x[0]=='IDAT']==[x for x in b['chunks'] if x[0]=='IDAT']
assert b['description']=='A small picture with an ordinary description.'
print(json.dumps([a,b],indent=2))
