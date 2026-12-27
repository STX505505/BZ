import re,base64,json,runpy
from pathlib import Path as P
runpy.run_path('report.py')
def seconds(t):
 h,m,s=t.replace(',','.').split(':')
 return int(h)*3600+int(m)*60+float(s)
srt=P('out/AIS-True-TH.srt').read_text('utf8')
groups=[]
for b in srt.strip().split('\n\n'):
 ix,time,content=b.split('\n',2)
 a,z=[seconds(y) for y in time.split(' --> ')]
 assert z>a and (not groups or a>=groups[-1][1]) and z<=324.1
 groups.append([a,z,content])
assert len(groups)==97
page=P('out/Deep-Dive.html')
s=page.read_text('utf8')
for font in ['b','m']:
 f=P('film/assets/fonts/'+font+'.ttf')
 s=s.replace('../'+f.as_posix(),'data:font/ttf;base64,'+base64.b64encode(f.read_bytes()).decode())
s=s.replace('poster="Cover.png"','poster="data:image/png;base64,'+base64.b64encode(P('out/Cover.png').read_bytes()).decode()+'"')
s=s.replace('</script></html>',"""if(v.addTextTrack && typeof VTTCue !== 'undefined'){
 const cc=v.addTextTrack('subtitles','ไทย','th');
 cc.mode='hidden';
 for (const [a,b,t] of """+json.dumps(groups,ensure_ascii=False)+""") cc.addCue(new VTTCue(a,b,t));
 cc.mode='disabled';
}</script></html>""")
s=s.replace('</main>', '<details><summary>สิทธิ์การใช้แบบอักษร IBM Plex Sans Thai</summary><pre style="white-space:pre-wrap;font-size:12px">'+P('film/assets/fonts/OFL.txt').read_text('utf8')+'</pre></details></main>')
page.write_text(s,'utf8')
print(len(s),'bytes with poster, fonts, 97 timed cues')
