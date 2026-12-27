from pathlib import Path as P
import re,json
for name in ('shots.txt','finish.py','report.py','pack_report.py','out/Research-TH.md','out/Script-TH.md','work/chapters.txt'):
 p=P(name)
 t=p.read_text('utf8')
 t=t.replace('BizWars-AIS-True-dtac.mp4','AIS-True-dtac.mp4').replace('BizWars-TH.srt','AIS-True-TH.srt')
 t=re.sub('artist=Thai Business Wars\n','',t)
 t=re.sub('THAI BUSINESS WARS.*?01','สงครามมือถือไทย',t)
 t=t.replace('THAI BUSINESS WARS   /   ภาพจำลองและเสียงสังเคราะห์','ภาพกราฟิกประกอบและเสียงสังเคราะห์')
 t=t.replace('ภาพประกอบสร้างด้วย AI เพื่อจำลองยุคสมัยและสถานการณ์ บุคคลในภาพไม่ใช่คู่สัญญาหรือผู้ให้สัมภาษณ์','ภาพวัตถุและแผนภาพเคลื่อนไหวเป็นภาพอธิบายแนวคิด')
 t=t.replace("'1','-q:v','2','work/decoded.jpg'","'1','-update','1','-q:v','2','work/decoded.jpg'")
 p.write_text(t,'utf8')
