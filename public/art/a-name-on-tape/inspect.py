"""Read-only examination of our generated fixture; never executes BASIC or plays audio."""
import json, struct, functools, operator, hashlib, wave, sys
from pathlib import Path
tap, wav = map(Path, sys.argv[1:3])
data=tap.read_bytes()
blocks=[]; off=0
while off<len(data):
    n=int.from_bytes(data[off:off+2],'little')
    b=data[off+2:off+2+n]
    assert len(b)==n and functools.reduce(operator.xor,b,0)==0
    blocks.append(b)
    off+=n+2
assert off==len(data) and len(blocks)==2
head,body=blocks
assert head[0]==0 and head[1]==0 and body[0]==255
length=int.from_bytes(head[12:14],'little')
autostart=int.from_bytes(head[14:16],'little')
program=body[1:-1]
assert length==len(program)==102 and autostart==10
assert b'"Sapte Stele"' in program and 'Șapte Stele'.encode('utf8') not in program
pos=0; lines=[]
while pos<len(program):
    num=int.from_bytes(program[pos:pos+2],'big'); n=int.from_bytes(program[pos+2:pos+4],'little'); payload=program[pos+4:pos+4+n]
    assert len(payload)==n and payload[-1]==13
    lines.append({'line':num,'bytes':n})
    pos+=4+n
assert pos==len(program) and [x['line'] for x in lines]==[10,20,30]
with wave.open(str(wav),'rb') as w:
    audio={'channels':w.getnchannels(),'rate_hz':w.getframerate(),'bits':w.getsampwidth()*8,'frames':w.getnframes(),'seconds':w.getnframes()/w.getframerate()}
result={'input':'Șapte Stele','embedded_text':'Sapte Stele','input_utf8_first_character':'c8 98','output_ascii_first_character':'53','tap_bytes':len(data),'header_bytes':len(head),'data_block_bytes':len(body),'program_bytes':length,'header_filename':head[2:12].decode('ascii'),'autostart_line':autostart,'line_lengths':lines,'xor_checksums':'both zero','wav':audio,'tap_sha256':hashlib.sha256(data).hexdigest(),'wav_sha256':hashlib.sha256(wav.read_bytes()).hexdigest()}
print(json.dumps(result,indent=2,ensure_ascii=False))
