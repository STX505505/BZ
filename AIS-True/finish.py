import subprocess as sp, json, pathlib,re
from pathlib import Path as P
target='out/AIS-True-dtac.mp4'
def probe(p):
 return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_chapters','-show_format','-of','json',p]))
s=probe('work/render.mp4')
vid=s['streams'][0]
print('source',vid.get('width'),vid.get('height'),vid.get('nb_frames'),vid.get('duration'),flush=True)
assert abs(float(vid['duration'])-324.1)<.06
assert vid['width']==1920 and vid['height']==1080
sp.run(['ffmpeg','-y','-loglevel','error','-i','work/render.mp4','-i','film/assets/mix.m4a','-i','out/AIS-True-TH.srt','-i','work/chapters.txt','-map','0:v:0','-map','1:a:0','-map','2:s:0','-map_chapters','3','-map_metadata','3','-metadata:s:a:0','language=tha','-metadata:s:s:0','language=tha','-metadata:s:s:0','handler_name=ภาษาไทย','-disposition:s:0','0','-c:v','copy','-c:a','copy','-c:s','mov_text','-movflags','+faststart',target],check=True)
z=probe(target);P('work/final.json').write_text(json.dumps(z,ensure_ascii=False,indent=2),'utf8')
print('output',z['format']['duration'],z['format']['size'],len(z['chapters']),[(t['codec_name'],t.get('nb_frames'),t.get('duration')) for t in z['streams']],flush=True)
assert len(z['chapters'])==10
assert [s['codec_name'] for s in z['streams'][:3]]==['h264','aac','mov_text']
assert abs(float(z['streams'][1]['duration'])-324.1)<.08
assert len(re.findall('-->',P('out/AIS-True-TH.srt').read_text('utf8')))==97
sp.run(['ffmpeg','-v','error','-y','-i',target,'-map','0:s:0','-c:s','srt','work/extracted.srt'],check=True)
assert P('work/extracted.srt').read_text('utf8').count('-->')==97
pts=[5,12,30,47,67,86,108,117,136,149,158,167,180,208,225,236,255,269,279,300,310,322]
sp.run(['ffmpeg','-hide_banner','-y','-xerror','-i',target,'-filter_complex',"[0:v]split=2[q][prev];[q]blackdetect=d=0.2:pix_th=0.06,nullsink;[prev]select='"+'+'.join('eq(n,'+str(i*30)+')' for i in pts)+"',scale=320:180,tile=4x6[ss];[0:a]ebur128=peak=true:framelog=verbose[snd]",'-map','[ss]','-frames:v','1','-update','1','-q:v','2','work/decoded.jpg','-map','[snd]','-f','null','-'],stderr=open('work/quality.log','w'),check=True)
print(P('work/quality.log').read_text('utf8',errors='replace')[-550:])
