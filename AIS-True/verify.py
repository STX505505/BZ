import hashlib,json,re,subprocess as sp,zipfile
from pathlib import Path as P
root=P('backup/original')
out=P('out')
srt=out/'AIS-True-TH.srt'
def digest(p): 
 with p.open("rb") as f:return hashlib.file_digest(f,"sha256").hexdigest().upper()
if root.is_dir():
 h=json.loads(P("backup/SHA256.json").read_text("utf8"))
 for row in h:assert digest(root/row['path'])==row['sha256'],row['path']
 print('All original files intact',len(h))
 assert digest(root/'film/assets/mix.m4a')==digest(P('film/assets/mix.m4a'))
 assert digest(root/'out/BizWars-TH.srt')==digest(srt)
info=json.loads(P("work/final.json").read_text("utf8"))
assert int(info['streams'][0]['nb_frames'])==9723
assert len(info['chapters'])==10
assert srt.read_text('utf8').strip()==P('work/extracted.srt').read_text('utf8').strip()
assert "black_start" not in P('work/quality.log').read_text('utf8',errors='replace')
assert not re.search(r'biz\s*wars|business\s*wars',json.dumps(info.get('chapters'))+json.dumps(info['format'].get('tags')),re.I)
for src in [*P('film/compositions').glob('*.html'),P('film/assets/draw.js'),P('film/assets/scenes.json'),P('shots.txt'),P('work/chapters.txt'),P('film/index.html'),*out.glob('*.html'),*out.glob('*.md'),srt]:
 assert not re.search(r'biz\s*wars|business\s*wars',src.read_text("utf8"),re.I),src
print('Verified captions, frame count, chapters and onscreen copy')
files=[*P('film').glob('*.*'),*P('film/assets').rglob('*'),*P('film/compositions').glob('*.html'),*P('.').glob('*.cjs'),*P('.').glob('*.txt'),*P('.').glob('package*.json'),*[P(name) for name in ('finish.py','report.py','pack_report.py','README.md','work/chapters.txt','work/timing.json')],*out.glob('*.md'),srt,out/'Cover.png',out/'Deep-Dive.html']
with zipfile.ZipFile(out/'AIS-True-Editable.zip','w',compression=zipfile.ZIP_DEFLATED,compresslevel=4) as z:
 for f in files:
  if f.is_file(): z.write(f,'AIS-True/'+f.as_posix())
with zipfile.ZipFile(out/'AIS-True-Editable.zip') as z:
 assert z.testzip()==None
 print('Project ZIP verified',len(z.namelist()))
