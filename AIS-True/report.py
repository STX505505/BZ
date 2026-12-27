from pathlib import Path as P
import re,html,json
def inline(s):
 s=html.escape(s)
 s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
 return re.sub(r'\[([^\]]+)\]\((https:[^\)]+)\)',r'<a href="\2" target="_blank" rel="noopener">\1</a>',s)
def chart():
 groups=[('ไตรมาส 3 ปี 2565',[('AIS',46.70,'#cdef50'),('True',31.17,'#ff765c'),('dtac',19.74,'#6ed9ff'),('NT',2.39,'#fff1cf')]),('สิ้นปี 2567',[('True',53.83,'#ff765c'),('AIS',43.61,'#cdef50'),('NT',2.52,'#fff1cf'),('MVNO',.03,'#6ed9ff')])]
 z='<figure><figcaption>ส่วนแบ่งตลาดมือถือตามจำนวนผู้ใช้บริการ</figcaption><div class="graphs">'
 for title,data in groups:
  z+='<div><b>'+title+'</b>'
  for name,val,col in data:
   z+=f'<div class="row"><span>{name}</span><i><em style="background:{col};width:{val/.6}%"></em></i><strong>{val:.2f}%</strong></div>'
  z+='</div>'
 return z+'</div><small>กราฟทั้งสองใช้ช่วง 0–60% เท่ากัน • ค่าสิ้นปี 2567 ของ True รวม dtac แล้ว</small></figure>'
def calc():
 return """<form id="calc"><h3>ถ้าย้ายซิมแล้วบ้านคุณจะจ่ายเท่าไร?</h3>
 <p>ลองใส่ยอดต่อเดือนในหน่วยบาท รวมภาษีให้เหมือนกันทั้งสองฝั่ง ตัวเลขเริ่มต้นเป็นตัวอย่างสมมติ</p>
 <div class="matrix"><strong>ค่าใช้จ่าย</strong><b>ปัจจุบัน</b><b>หลังย้าย</b>"""+''.join(f'<span>{name}</span>'+''.join(f'<input type="number" min="0" max="999999" step="any" required value="{x}" aria-label="{name} {lab}">' for x,lab in [(old,'ปัจจุบัน'),(new,'หลังย้าย')]) for name,old,new in [('มือถือ',499,399),('เน็ตบ้านก่อนลด',699,699),('ส่วนลดรวม',150,0),('บริการพ่วงอื่น',0,0)])+"""<b>สุทธิ / เดือน</b><b id="old"></b><b id="next"></b></div>
 <output id="change" aria-live="polite"></output>
 <small>ยอดทั้งปีสมมติให้ราคาและส่วนลดเท่าเดิม 12 เดือน ยังไม่รวมค่าแรกเข้าหรือค่าปรับ</small><button type="reset">คืนค่าตัวอย่าง</button></form>"""
md=P('out/Research-TH.md').read_text('utf8')
body=[];nav=[];table=False;li=False;idx=0
for l in md.splitlines():
 if table and not l.startswith('|'):
  body.append('</tbody></table></div>');table=False
 if li and not l.startswith('- '):
  body.append('</ul>');li=False
 if not l or l.startswith('# ') or l.startswith('## '):continue
 if l.startswith('### '):
  tm,title=l[4:].split(' • ');idx+=1
  nav.append(f'<a href="#ch{idx}">{tm}　{title}</a>')
  m,s=map(int,tm.split(':'))
  body.append(f'<h2 id="ch{idx}"><button class="go" data-play="{60*m+s}" aria-label="เล่นวิดีโอตั้งแต่ {tm}">▶ {tm}</button>{title}</h2>')
  if tm=='02:19':pass
 elif l.startswith('|'):
  if l.startswith('|---'):continue
  h='td' if table else 'th'
  if not table:
   if 'ฐานวัด' in l:body.append(chart())
   body.append('<div class="scroll"><table><tbody>')
  table=True;body.append('<tr>'+''.join(f'<{h}>{inline(y.strip())}</{h}>' for y in l.strip('|').split('|'))+'</tr>')
 elif l.startswith('- '):
  if not li:body.append('<ul>')
  li=True;body.append('<li>'+inline(l[2:])+'</li>')
 elif l=='---':body.append(calc()+'<hr>')
 else:body.append('<p>'+inline(l)+'</p>')
page="""<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AIS vs True (+dtac) • จากป้ายหน้าร้านถึงบิลทั้งบ้าน</title>
<style>
@font-face{font-family:P;src:url('../film/assets/fonts/m.ttf');font-weight:400 599}
@font-face{font-family:P;src:url('../film/assets/fonts/b.ttf');font-weight:600 900}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:24px}
body{margin:0;background:#fffaef;color:#101c25;font:18px/1.8 P,Tahoma,sans-serif}
header,figure{background:#101c25;color:#fff1cf}header{border-bottom:7px solid #ff704e;padding:38px 0 30px}
main,.head{width:min(94%,970px);margin:auto}main{padding:12px 12px 70px}
h1,h2,h3,figcaption{line-height:1.3;font-weight:700}h1{font-size:clamp(34px,6vw,68px);margin:8px 0 14px}
header strong{letter-spacing:3px;font-size:14px;color:#cdef50}
video{display:block;width:100%;aspect-ratio:16/9;background:#030b10;margin:20px 0 8px}
header a{color:#fff1cf;font-size:16px;margin-right:18px}a{color:#973b22;text-underline-offset:.2em;text-decoration-thickness:1px}
h2{font-size:clamp(24px,4vw,33px);margin:48px 0 20px;padding-top:26px;border-top:2px solid #142330}
p,li{max-width:84ch;margin:14px 0}li{padding-left:6px}button,input{font:inherit;color:inherit}
button,summary{cursor:pointer}button{border:0;background:#101c25;color:#fff1cf;padding:8px 14px;font-size:15px;font-weight:700}
.go{display:inline-block;vertical-align:middle;margin:0 15px 6px 0;background:#ac351e;color:white;white-space:nowrap}
button:hover,button:focus{background:#0b554c}summary{font-weight:bold}details{padding:14px 0}
nav{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:12px}
.scroll{overflow:auto}table{border-collapse:collapse;font-size:16px;width:100%;min-width:620px}th,td{padding:12px 14px;text-align:left;border-bottom:1px solid #b9b2a1;vertical-align:top}th{background:#efe7d2}td:first-child{min-width:138px}
figure,form{margin:24px 0;padding:clamp(16px,4vw,36px)}figcaption,h3{font-size:1.35em;margin:0 0 15px}
.graphs{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin:25px 0}
.row{display:grid;grid-template-columns:62px 1fr 75px;align-items:center;font-size:16px;margin-top:10px}.row strong{text-align:right;font-variant-numeric:tabular-nums}
i,em{height:16px;display:block;background:#31404a}em{min-width:1px}small{display:block;line-height:1.6;opacity:.9}
form{background:#e9efd9;border-top:6px solid #283918}.matrix{display:grid;grid-template-columns:1.4fr 1fr 1fr;align-items:center;gap:12px;margin:20px 0}input{width:100%;padding:4px 8px;border:1px solid #738269;background:#fffdf7;font-variant-numeric:tabular-nums}output{display:block;background:#101c25;color:#cdef50;font-weight:bold;font-size:1.25em;padding:16px;margin:18px 0}form button{margin-top:16px}hr{border:0;border-top:1px solid #aaa599}
@media(max-width:680px){.graphs,nav{grid-template-columns:1fr}body{font-size:16px}.matrix{gap:6px;font-size:15px}input{padding:6px 3px}ul{padding-left:18px}.go{display:block}}
@media print{video,nav,details,button,form,header a{display:none}body{font-size:11pt}.scroll{overflow:visible}table{min-width:0;font-size:9pt}header,figure{print-color-adjust:exact}figure,tr{break-inside:avoid}h2{break-after:avoid}}
</style>
<header id="film"><div class="head"><strong>สงครามมือถือไทย</strong><h1>AIS vs True <span style="color:#ff9e63">(+dtac)</span></h1>จากป้ายหน้าร้านถึงบิลทั้งบ้าน
<video id="v" controls preload="metadata" playsinline poster="Cover.png" src="AIS-True-dtac.mp4"></video>
<a download href="AIS-True-dtac.mp4">ดาวน์โหลดวิดีโอ</a><a href="AIS-True-TH.srt" download>ซับไทย</a><a href="#calc">ลองเทียบบิล</a></div></header>
<main><details><summary>เลือกบทอ่าน • กดเวลาในหัวข้อเพื่อดูช่วงนั้น</summary><nav>"""+''.join(nav)+"""</nav></details>"""+'\n'.join(body)+"""</main>
<script>
const v=document.querySelector('video');
document.querySelectorAll('.go').forEach(el=>el.addEventListener('click',()=>{v.currentTime=Number(el.dataset.play);v.play().catch(()=>{}); v.scrollIntoView({block:'center'})}));
const f=document.querySelector('form'),fmt=n=>n.toLocaleString('th-TH',{maximumFractionDigits:2});
function calc(){
 const a=[...f.querySelectorAll('input')].map(el=>el.valueAsNumber);
 const x=a[0]+a[2]-a[4]+a[6],y=a[1]+a[3]-a[5]+a[7],d=Math.round((y-x)*100)/100;
 const ok=f.checkValidity()&&x>=0&&y>=0;
 document.getElementById('old').textContent=ok?fmt(x):'—';
 document.getElementById('next').textContent=ok?fmt(y):'—';
 document.getElementById('change').textContent=!ok?'ตรวจช่องตัวเลขและส่วนลดอีกครั้ง':d===0?'ค่าใช้จ่ายต่อเดือนเท่าเดิม':(d>0?'จ่ายเพิ่ม ':'ประหยัด ')+fmt(Math.abs(d))+' บาทต่อเดือน หรือ '+fmt(Math.abs(d*12))+' บาทต่อปี';
}
f.addEventListener('input',calc);f.addEventListener('reset',()=>setTimeout(calc,0));f.addEventListener('submit',e=>e.preventDefault());calc();
</script></html>"""
P('out/Deep-Dive.html').write_text(page,'utf8')
