// A shared, deterministic 1920x1080 stage. Coordinate origin is the upper left.
(function(scope){
const K='#101c32', W='#fff9ec', A='#b7ed57', B='#56cbff', R='#ff675f', Y='#ffce4b', O='#ff943c', P='#beadff', M='#70e3c4', S='#bcc6d1';
const pi=Math.PI, sin=Math.sin,cos=Math.cos,clamp=x=>Math.max(0,Math.min(1,x)),mix=(x,y,p)=>x+(y-x)*p;
const titles=['จาก dtac ไป True','AIS vs True  (+dtac)','ใครคือคู่ปรับเดิมของ AIS?','สองสัญญา เปิดทางให้สองค่าย','บัตรใบเดียว คุมค่าโทรได้','ลูกค้า AIS ใช้ระบบเติมเงินแค่ไหน?','โทรนาทีละบาท ตลอด 24 ชั่วโมง*','โทร 45 วินาที ได้เรตนี้กี่วินาที?','คู่แข่งรายที่สามเข้ามาแล้ว','ขายซิมเพิ่มให้บ้านที่ติดเน็ต','สามกลุ่มชิงคลื่น 3G','ประมูล 900 MHz นาน 5 วัน 4 คืน','ใครได้คลื่นไปใช้จริง?','ค่าโครงข่ายปีละ 100 ล้านบาท','ถ้ารับลูกค้าได้อีกเท่าตัวล่ะ?','สองกลุ่มเริ่มศึกษาการรวมกิจการ','ใครนำตลาดมือถือไทย?','ถ้ารวมส่วนแบ่งบนฐานเดิม','เมื่อซิมย้าย รายได้ไปไหน?','กสทช. รับทราบการรวมธุรกิจ','สองแบรนด์ อยู่ในกลุ่มเดียวกัน','อัตราค่าบริการเฉลี่ยต้องลดลง','แพ็กเกจเดิมให้เน็ต 10 GB','ได้เน็ตเพิ่ม แต่บิลเท่าเดิม','สองกลุ่มครองตลาดเกือบทั้งหมด','ยังมีผู้ให้บริการรายอื่น','ผลประโยชน์ที่ทรูประเมินไว้','ทรูประกาศรวมโครงข่ายสำเร็จ','AIS ขยายฐานเน็ตบ้าน','ย้ายแค่ซิม จ่ายทั้งบ้านเท่าไร?','ฐานลูกค้ามือถือที่แต่ละค่ายรายงาน','เปลี่ยนแบรนด์ ยังอยู่กลุ่มเดิม','ถ้าเปลี่ยนค่ายพรุ่งนี้'];
function draw(g,d,t){
const i=d.id,D=d.dur,[,b,c]=d.cues,end=d.cues.at(-1);
const prog=(at=0,dur=1)=>clamp((t-at)/dur),ease=(at,du=.75)=>1-(1-prog(at,du))**3, move=(at,du=1.4)=>(1-cos(pi*prog(at,du)))/2;
const pop=(at,du=.65)=>{let a=prog(at,du)-1;return 1+2.4*a**3+1.4*a*a};
const dark=[1,2,4,7,11,12,16,18,21,22,25,27,28,31,33].includes(i),fg=dark?W:K,bg=dark?K:'#f7f3e6',shade=dark?'#060e20':'#152033',acc=dark?Y:'#075d69',lineColor=dark?'#34455d':'#cbc9be';
const float=(k=0)=>9*sin(2.4*t+k),money=x=>Math.round(x).toLocaleString('en-US');
g.save();g.lineJoin='round';g.lineCap='round';
function group(x,y,s,a,f,opacity=1){if(s<.0001||opacity<=0)return;g.save();g.translate(x,y);g.scale(s,s);g.rotate(a);g.globalAlpha*=clamp(opacity);f();g.restore()}
function ink(fill,edge,width){if(fill){g.fillStyle=fill;g.fill()}if(edge&&width){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}}
function box(x,y,w,h,col,r=0,edge=null,n=5){if(w<=0||h<=0)return;g.beginPath();g.roundRect(x,y,w,h,Math.min(r,w/2,h/2));ink(col,edge,n)}
function slab(x,y,w,h,col,r=20,z=12){box(x+z,y+z,w,h,shade,r,shade);box(x,y,w,h,col,r,K,6)}
function disk(x,y,r,col,edge=null,w=5){if(r<=0)return;g.beginPath();g.arc(x,y,r,0,2*pi);ink(col,edge,w)}
function arc(x,y,r,a,h,col,n=6){g.beginPath();g.arc(x,y,r,a,a+h);ink(null,col,n)}
function path(pts,col,stroke=K,n=5){g.beginPath();for(let j=0;j<pts.length;j+=2)j?g.lineTo(pts[j],pts[j+1]):g.moveTo(pts[j],pts[j+1]);if(col)g.closePath();ink(col,stroke,n)}
function ln(x,y,X,Y,col=K,w=5){path([x,y,X,Y],null,col,w)}
function txt(str,x,y,size,col=fg,width=1600,align='center'){
 g.font=size+'px Plex';g.textAlign=align;g.textBaseline='alphabetic';g.fillStyle=col;g.fillText(String(str),x,y+size*.34,width)
}
function pill(str,x,y,w,h,col=Y,sz=43,at=0,angle=0){group(x,y,pop(at,.52),angle,()=>{slab(-w/2,-h/2,w,h,col,h/2,7);txt(str,0,0,sz,K,w-42)})}
function reveal(str,x,y,sz,at,col=fg,w=1500){let a=ease(at,.5);group(x,y+35*(1-a),1,0,()=>txt(str,0,0,sz,col,w),a)}
function star(x,y,r,col=Y){group(x,y,r,.25*t,()=>path([0,-1,.16,-.17,1,0,.16,.17,0,1,-.16,.17,-1,0,-.16,-.17],col,null))}
function arrow(x,y,X,H,col=fg,n=10,p=1){if(p<=0)return;let a=Math.atan2(H-y,X-x),len=Math.hypot(X-x,H-y)*p;group(x,y,1,a,()=>{ln(0,0,len,0,col,n);path([len-26,-22,len,0,len-26,22],null,col,n)})}
function signal(x,y,s,col){group(x,y,s,0,()=>{for(let k=0;k<4;k++)box(k*22,-22-k*18,15,22+k*18,k<=2+sin(t*3)?col:lineColor,4)})}
function coin(x,y,s,rot=0){group(x,y,s,rot,()=>{disk(7,9,52,K);disk(0,0,52,Y,K,6);disk(0,0,41,null,'#db861c',4);txt('฿',0,-1,62,K);arc(0,0,44,3.6,.72,W,5)})}
function sim(x,y,s,col,name='',a=0){
 group(x,y,s,a,()=>{
  const pts=[-111,-150,41,-150,111,-80,111,150,-111,150];
  group(11,13,1,0,()=>path(pts,shade,shade,8));path(pts,col,K,7);
  ln(-98,-136,31,-136,'#ffffffaa',6);ln(-97,-136,-97,-35,'#ffffff99',6);
  txt(name,-7,-77,name.length>5?38:54,K,170);
  box(-77,-16,154,129,Y,18,K,6);
  for(let z of [-24,24])ln(z,-14,z,110,K,4);
  for(let z of [26,70])ln(-74,z,74,z,K,4);
  box(-29,12,58,73,'#ffe796',12,K,5);
  disk(79,130,5,K)
 })
}
function phone(x,y,s,col,label,sub='',a=0){
 group(x,y,s,a,()=>{
  slab(-163,-265,326,530,K,54,13);box(-148,-248,296,496,col,41,W,4);box(-58,-231,116,26,K,15);
  signal(-115,-165,.36,K);box(82,-189,36,18,null,4,K,3);box(85,-185,25,10,K,3);
  txt(label,0,-100,65,K,251);txt(sub,0,139,40,K,250);box(-62,217,124,8,K,4);
 })
}
function radio(x,y,s,col,name,angle=0){
 group(x,y,s,angle,()=>{
  slab(-112,-295,38,178,K,16,6);slab(-137,-190,274,421,col,34,11);
  for(let j=0;j<6;j++)box(-58+j*21,-161,10,26,K,5);
  box(-108,-107,216,103,'#e0edba',11,K,7);txt(name,0,-55,55,K,192);
  for(let j=0;j<12;j++){let u=j%3*75-74,v=Math.floor(j/3)*47+37;box(u-28,v-18,56,35,K,10);txt('123456789*0#'[j],u,v,24,W)}
 })
}
function tower(x,y,s,col,phase=0){
 group(x,y,s,0,()=>{
  for(let j=0;j<3;j++){let k=(t*.52+j/3+phase)%1;for(let a of [-.67,pi-.67])group(0,-165,1,0,()=>arc(0,0,48+k*171,a,1.34,col,11-6*k),1-k)}
  path([-111,172,0,-148,111,172],null,fg,17);
  path([-58,19,80,92,-110,168,110,168,-80,92,58,19,-33,-48,33,-48],null,fg,9);
  box(-151,165,302,23,fg,10);box(-87,-121,174,16,fg,7);
  for(let z of [-1,1])slab(z*80-18,-149,36,104,col,8,4);
  disk(0,-165,32,col,fg,7);disk(0,-165,10+5*sin(t*5),W)
 })
}
function home(x,y,s,col){
 group(x,y,s,0,()=>{
  slab(-168,-66,336,234,W,16,10);path([-213,-49,0,-218,213,-49,174,-7,0,-146,-174,-7],col,K,9);
  box(-46,40,92,127,col,8,K);disk(24,109,6,K);
  for(let j of [-1,1]){box(j*108-27,32,54,69,B,5,K);ln(j*108,33,j*108,101);ln(j*108-27,67,j*108+27,67)}
  for(let n=0;n<3;n++)arc(0,-35,23+n*22,-2.31,1.48,n==2&&sin(t*4)<0?S:K,9);disk(0,-33,7,K)
 })
}
function note(x,y,s,top,mid,bot,col,a=0){
 group(x,y,s,a,()=>{
  slab(-222,-210,444,419,W,15,13);box(-197,-185,394,79,col,10);
  txt(top,0,-144,43,K,353);txt(mid,0,-17,81,K,397);
  for(let j=-187;j<178;j+=23)ln(j,56,j+11,56,K,4);
  txt(bot,0,123,43,K,383);
  for(let j=-164;j<=164;j+=12)box(j,175,3+((j+164)/12%3)*2,16,K)
 })
}
function route(x,y,X,H,col,at=0){
 let u=ease(at,1.3);if(!u)return;
 ln(x,y,mix(x,X,u),mix(y,H,u),lineColor,9);
 for(let j=0;j<4;j++){let v=((t-at)*.42+j*.25)%1;if(v<u)disk(mix(x,X,v),mix(y,H,v),10,col,K,3)}
}
function stamp(x,y,col,at,str){group(x,y,pop(at),-.10+.38*(1-ease(at)),()=>{slab(-212,-59,424,118,col,13,9);box(-200,-47,400,94,null,5,K,3);txt(str,0,0,55,K,377)})}
function wheel(x,y,r,values,colors,at){
 let a=-pi/2;g.save();g.lineCap='butt';
 for(let j=0;j<values.length;j++){const v=values[j]*pi/50;arc(x,y,r,a,v*ease(at+.3*j,1.13),colors[j],92);a+=v}
 g.restore()
}
function counter(x,y,v,at,sz,col=acc,suf=''){reveal(money(v*ease(at,1.35))+suf,x,y,sz,at,col)}
// Fine printing marks, fixed source line and shot-level transitions.
box(0,0,1920,1080,bg);
for(let k=0;k<2;k++)for(let x=0;x<6;x++)for(let y=0;y<13;y++)disk(45+x*15+k*1755,421+y*20,2.5,lineColor);
ln(144,143,1776,143,lineColor,3);
signal(146,115,.48,fg);txt(d.tag,211,96,36,fg,1120,'left');
let progX=1404;for(let j=0;j<33;j++)box(progX+j*11,85,6,23,j<i?acc:lineColor,2);
const head=(i==1||i==2||i==33);
if(!head)reveal(titles[i-1],960,235,82,0,fg,1540);
txt(d.src,150,991,29,fg,1610,'left');
ln(145,947,1775,947,lineColor,3);
ln(145,947,145+1630*prog(0,D),947,acc,5);
const f=float();
switch(i){
 case 1:case 32:{
 const opening=i==1,u=move(opening?1.45:.45,2.3),xx=mix(431,1490,u),yy=(opening?522:591)-(opening?102:-54)*sin(pi*u);
 if(opening)reveal('จาก dtac ไป True',960,251,107,0);
 else box(208,345,1504,466,'#deebd2',83,K,6);
 const y=opening?545:578;
 arrow(728,y,1192,y,fg,12,ease(.32));
 phone(431,y,.74,B,'dtac','',-.09);phone(1490,y,.74,R,'True','',.09);
 sim(xx,yy+44+f,.48+.26*sin(pi*u),mix(0,1,u)<.8?B:R,'',-.1+u*.2+sin(pi*u)*.46);
 if(opening)pill('ย้ายไปหาคู่แข่งจริงไหม?',960,837,806,110,Y,61,b-.2);
 else{pill('True Corporation',960,415,550,86,Y,46,1.95);reveal('เช็กยอดใช้จริง  +  ส่วนลดทั้งบ้าน',960,866,53,b)}
 break}
 case 2:case 21:{
 const u=move(i==2?b-.7:1,1.28);
 if(i==2){reveal('AIS vs True  (+dtac)',960,266,135,0);reveal('สงครามมือถือไทย  3 ทศวรรษ',960,395,55,.4,Y)}
 const y=i==2?657:605;
 if(i==2){sim(432,y+f,.98*pop(.2),A,'AIS',-.14);txt('VS',765,y,68,Y); }
 const cx=i==2?1305:960,delta=mix(i==2?308:495,164,u);
 if(u>0)group(cx,y,1,0,()=>box(-340,-196,680,392,'#263452',58,Y,5),u);
 sim(cx-delta,y+float(1),1.01*pop(.36),R,'True',-.13);sim(cx+delta,y+float(3),1.01*pop(.52),B,'dtac',.13);
 pill('True Corporation',cx,y+190,522,76,Y,44,i==2?b:end-.55);
 if(i==21)reveal('1 บริษัทแม่',960,347,46,b,Y);
 break}
 case 3:case 4:{
 if(i===3){radio(500,609+f,.91*pop(.1),A,'AIS',-.14);radio(1420,609-f,.91*pop(.4),B,t<b?'?':'TAC',.14);txt('VS',960,550,121,acc);pill('TAC   →   dtac',960,755,502,90,B,52,b)}
 else{for(let j=0;j<2;j++){let u=j?b:.3,x=j?1380:540;note(x,550+float(j*2),.99*pop(u),j?'การสื่อสารฯ':'องค์การโทรศัพท์ฯ',j?'TAC':'AIS',j?'สัญญาให้บริการ':'900 MHz',j?B:A,j?.06:-.06);stamp(x+184,801,j?B:A,u+.81,'สัมปทาน')}
 reveal('สิทธิให้บริการเริ่มจากสัญญากับรัฐ',960,899,43,end,Y)}
 break}
 case 5:{
 let u=move(b,.98),v=move(b+1.05,1.15),w=move(c+.64,2.35);
 group(535,560+f,.95*pop(.1),-.09,()=>{slab(-325,-177,650,354,A,36);txt('บัตรเติมเงิน',-279,-95,62,K,340,'left');txt('100 ฿',204,-94,55,K);
 box(-274,1,548,111,W,12,K);txt('8 5 2 1   7 0 4 9',0,52,53,K);box(-268+536*u,6,536*(1-u),101,S,6);
 if(v<1)coin(-245+525*u,45+sin(t*26)*13,1.06*(1-v),t*.55)});
 arrow(931,567,1132,567,acc,12,ease(b+.55));
 radio(1413,605,.95,'#c4c9ff',Math.round(100*v*(1-w))+' ฿',.07);
 for(let j=0;j<4;j++){let m=prog(b+.61+j*.15,.82);if(m>0&&m<1)coin(820+571*m,558-170*sin(pi*m),.55,t)}
 pill(t<c?'ขูดรหัส  →  เติมเงิน':'ใช้หมดก็หยุด',883,854,572,92,Y,48,.6);break}
 case 6:{
 for(let k=0;k<4;k++){let u=pop(b-.65+.29*k);sim(370+394*k,515-20*u+float(k),.86*pop(.2+.17*k),k<3&&u>.25?A:S,k<3&&u>.25?'1-2-Call!':'',.055*sin(k+t))}
 reveal('3 ใน 4',960,747,118,b,acc);reveal('One-2-Call!  8.14 ล้าน  จากลูกค้า AIS 10.66 ล้านราย',960,872,48,b+.6);break}
 case 7:{
 radio(480,606+f,1.02*pop(.18),B,'Happy',-.19);
 group(1203,539,pop(b-.5),.04,()=>{slab(-425,-163,850,326,Y,32);txt('นาทีละ 1 บาท*',0,-45,105,K,780);txt('ตลอด 24 ชั่วโมง',0,78,60,K)});
 for(let j=0;j<5;j++)star(846+j*170,368+330*(j%2),18+10*sin(t*3+j));
 reveal('*เริ่มนับตั้งแต่วินาทีไหน?',1195,815,56,c-.85);break}
 case 8:{
 for(let j=0;j<2;j++){let y=445+j*245,at=j?b:.2,u=ease(at,2.2);
 txt(j?'18.00 น.':'16.00 น.',335,y,57);box(555,y-33,900,66,'#dbd8cf',15,K,5);
 box(555,y-33,675*u,66,B,12,K,5);
 if(!j&&u>2/3)box(1005,y-33,675*u-450,66,A,5,K,4);
 for(let n of [0,30,45,60]){let x=555+n*15;ln(x,y-42,x,y+42,K,4);txt(n+' วิ',x,y+82,32)}
 let x=555+(j?60:30)*15;path([x-16,y-58,x,y-39,x+16,y-58],R,K,3);txt('เริ่มเรต 1 บาท',x,y-83,32,K);
 pill(j?'0 วิ':'15 วิ',1620,y,166,87,j?R:A,46,at+1.45)}
 reveal('เวลาโทรเท่ากัน  แต่ได้เรตพิเศษไม่เท่ากัน',960,878,52,c,acc);break}
 case 9:{
 const u=move(c-.28,.85);
 for(let j=0;j<2;j++)sim(960+(j?1:-1)*(203+320*ease(1.2)),552+float(j*2),.96,j?B:A,j?'dtac':'AIS',j?.12:-.12);
 group(960,558+f,1.4*pop(1.48),0,()=>{g.scale(Math.max(.04,Math.abs(cos(pi*u))),1);sim(0,0,1,u<.5?O:R,u<.5?'Orange':'TrueMove')});
 reveal('2545   TA Orange',607,854,54,b-.5);arrow(912,851,1013,851,K,7,ease(c-.42));reveal('2549   TrueMove',1319,855,54,c-.15);break}
 case 10:case 29:case 30:{
 if(i===30){
 const u=move(b,1.55);note(462,551,.88,'มือถือ',Math.round(499-u*100)+' ฿','ต่อเดือน',B,-.05);
 note(1458,551,.88,'เน็ตบ้าน',Math.round(549+u*150)+' ฿',u<.5?'มีส่วนลด':'เสียส่วนลด',Y,.05);
 txt('+',960,469,89);reveal(money(1048+50*u)+' ฿',960,590,88,.3,acc,450);
 pill('มือถือถูกลง 100  •  ทั้งบ้านจ่ายเพิ่ม 50 บาท',960,853,1130,96,R,49,c-.5);break}
 const start=i==10?b-.58:b;
 route(640,572,1352,572,acc,start);home(i==10?480:1410,583+f,1.12*pop(.1),i==10?R:O);
 if(i==10){sim(1450,580-f,1.12*pop(start+.32),R,'True',.1);pill('ส่วนลดพ่วงบริการ',960,435,467,85,Y,44,c-.5);reveal('ก่อนย้าย ลองรวมค่าใช้จ่ายทั้งบ้าน',960,866,58,c)}
 else{sim(454,571+f,1.11,A,'AIS',-.08);pill('3BB',1415,729,227,80,O,46,b);pill('ปิดดีลซื้อ 3BB',960,445,445,84,A,45,b);reveal('เน็ตบ้านรวม 4.7 ล้านครัวเรือน',960,858,68,c-.25)}
 break}

 case 11:case 12:case 13:{
 if(i==11){
 const ar=[['AIS',14625,A],['True',13500,R],['dtac',13500,B]];
 ar.forEach(([name,v,col],k)=>{const x=450+k*510,at=b-.84+k*.42;tower(x,513,.77*pop(.31+k*.25),col,k*.22);pill(name,x,697,240,77,col,44,at);reveal(money(v),x,795,51,at+.2)});
 reveal('รวม 41,625 ล้านบาท',960,884,57,c-.6,Y)
 }else if(i==12){
 group(503,579,.99*pop(.1),-.07,()=>{slab(-238,-223,476,446,W,26);box(-237,-223,474,110,R,21,K);txt('ธันวาคม  2558',0,-168,48,K);
 for(let k of [-1,1])box(k*154-15,-254,30,69,W,13,K);
 let r=prog(.45,3.15)*4;txt('วันที่ '+(1+Math.floor(r)),0,16,98,K);for(let j=0;j<5;j++)disk(-124+62*j,146,18,j<=r?K:S)})
 reveal('ยอดชนะประมูล 2 ใบ',1270,410,54,.45);counter(1270,565,151952,b-.5,159);reveal('ล้านบาท',1270,713,65,b-.35);
 pill('ทำไมไม่มีชื่อ AIS?',1222,848,626,90,R,52,c);
 }else{
 note(521,550,.98*pop(.2),'ใบที่ 1','75,654','ล้านบาท',B,-.05);
 note(1395,550,.98*pop(.37),'ใบที่ 2','76,298','ล้านบาท',R,.05);
 const p=move(c-.48,.85);
 pill('True',1395,792,343,100,R,55,.64);
 group(521-265*p,792,1,-.13*p,()=>{pill('JAS',0,0,289,96,S,52,.52);if(t>b)ln(-116,-28,-116+232*ease(b),-28+56*ease(b),R,11)});
 if(p>0)arrow(443,793,539,793,K,8,p);
 pill('AIS (AWN)',746,792,337,101,A,50,c-.1);
 reveal(t<c?'JAS ไม่ชำระตามกำหนด':'ประมูลใหม่ พฤษภาคม 2559',962,900,40,b,acc)
 }break}
 case 14:case 15:{
 const two=i==15, u=two?move(.25,2.15):0;
 tower(441,563,.95,acc);route(590,546,840,546,acc);
 for(let j=0;j<(two?10:5);j++){const r=Math.floor(j/5),x=873+(j%5)*168,y=554-81*u+r*189;sim(x,y+float(j)*.38,.46*(r?pop(.2+(j%5)*.24):two?1:pop(b-.6+j*.16)),r?Y:B,'');}
 // Second set of subscriptions appears only when capacity is used.
 reveal((two?'2':'1')+' ล้านเบอร์',1217,335,47,two?.52:b-.85);
 pill(money(100-50*u)+' บาท / เบอร์ / ปี',960,831,719,107,two?A:Y,63,two?0:c-.55);break}
 case 16:{
 const u=move(b-.5,2.4);
 for(let j=0;j<2;j++){const x=960+(j?1:-1)*mix(494,211,u),y=546+float(j*2);group(x,y,pop(.18+.18*j),mix(j?.15:-.15,0,u),()=>{slab(-202,-182,404,364,j?B:R,28);
 txt(j?'Telenor':'CP',0,-77,63,K);txt(j?'dtac':'True',0,63,82,K)})}
 if(u>.9)disk(960,546,53,Y,K,7);
 if(u>.9)txt('+',960,543,81,K);
 reveal('ประกาศศึกษาแผน  •  ยังไม่ปิดดีล',960,849,65,b,Y);break}
 case 17:case 25:{
 const pre=i==17,values=pre?[46.70,31.17,19.74,2.39]:[53.83,43.61,2.52,.03];
 const cols=pre?[A,R,B,Y]:[R,A,Y,P];
 const labels=pre?['AIS','True','dtac','NT']:['True','AIS','NT','MVNO'];
 for(let j=0;j<4;j++){
 const y=390+140*j,at=pre?[.43,b-.68,c-.6,c+.05][j]:.39+j*.35;
 const u=ease(at,1.26);txt(labels[j],335,y,48,fg,230,'right');
 box(390,y-34,1020,68,lineColor,16);
 const w=values[j]*17*u;
 if(u>0){box(390,y-34,w,68,cols[j],Math.min(15,w*.2),K,w<8?0:4);if(w>40)box(401,y-24,w-22,7,'#ffffff77',4)}
 reveal((values[j]*u).toFixed(2)+'%',1607,y,54,at,fg,302)}
 if(!pre)pill('True + AIS  =  97.44%',960,896,698,80,Y,48,c-.5);
 else reveal('ส่วนแบ่งตามจำนวนผู้ใช้บริการ',960,895,42,c,acc);
 break}
 case 18:{
 let u=move(.6,2.45);
 const l=421,s=20.5;
 txt('AIS',344,427,55,fg,231,'right');box(l,380,46.7*s,94,A,10);txt('46.70%',l+46.7*s-145,425,55,K);
 txt('True',344,586,55,fg,233,'right');box(l,539,31.17*s,94,R,10);txt('31.17%',l+31.17*s/2,585,53,K);
 const x=l+move(.6,1.32)*s*31.17,y=745-159*move(1.92,1.13);
 if(u<.94)group(0,0,1,0,()=>txt('dtac',344,745,55,fg,224,'right'),1-u);
 box(x,y-47,19.74*s,94,B,10);txt('dtac 19.74%',x+19.74*s/2,y,48,K);
 ln(l+46.7*s,350,l+46.7*s,664,W,3);
 reveal('50.91%',1605,584,63,b-.25,Y,295);
 reveal('แซง AIS  4.21 จุดเปอร์เซ็นต์',960,820,74,b+.15,Y);break}
 case 19:{
 let u=move(c-.63,1.43);
 const y=625;
 for(let k=0;k<2;k++){let x=k?1412:508;
 box(x-207-u*251,y-214,414+u*496,422,u>.66?'#d3ecdf':'#ece2ca',36,K,5)}
 if(u>.98)box(923,y-210,74,414,'#d3ecdf');
 sim(508,y,.83,R,'True',-.07);sim(1412,y,.83,B,'dtac',.07);
 let f1=move(b-.75,2.07),f2=move(c+.28,1.8);
 arrow(751,y,1163,y,K,8,ease(.5));
 for(let j=0;j<2;j++){let p=j?f2:f1;if(j&&t<c)continue;
 coin(676+p*568,y-103*sin(pi*p)-j*92,.84,p*pi*2)}
 pill(t<c?'ก่อนดีล  •  ข้ามกลุ่ม':'หลังดีล  •  กลุ่มเดิม',960,379,638,87,Y,47,.2);
 reveal('แรงจูงใจตัดราคาอาจลดลง',960,888,46,end-.32,acc);break}
 case 20:{
 group(583,581,.96*pop(.1),-.08,()=>{
 slab(-270,-267,540,525,W,16);txt('มติ กสทช.',0,-172,65,K);
 for(let j=0;j<5;j++)box(-197,-95+43*j,390-j%2*94,12,S,5);
 stamp(65,126,R,2.32,'รับทราบ')});
 sim(1175,559+f,.8*pop(1.2),B,'dtac',-.09);sim(1542,559-f,.8*pop(1.45),R,'True',.09);
 reveal('กำหนดให้แยกแบรนด์',1364,357,52,b-.8);
 pill('3 ปี',1364,801,338,111,Y,72,b);break}
 case 22:{
 const u=move(.8,2);
 group(506,577,1,0,()=>{g.lineCap='butt';arc(0,0,193,-pi/2,2*pi,lineColor,71);arc(0,0,193,-pi/2,2*pi*.12*u,Y,71);txt('−'+Math.round(u*12)+'%',0,-9,100,Y);txt('ใน 90 วัน',0,81,42)});
 reveal('เฉลี่ยแบบถ่วงน้ำหนัก',1307,427,65,b-.9,W,725);
 for(let k=0;k<8;k++)sim(990+k*90,591+float(k),.286*pop(b-.7+k*.13),k<6?B:R);
 reveal('ตามจำนวนผู้ใช้แต่ละโปร',1303,753,50,c-.42,Y);break}
 case 23:case 24:{
 const more=i==24;
 const u=more?1:move(c-.15,1.54);
 note(476,587,1.05,'บิลรายเดือน','300 ฿','ราคาเดิม',Y,-.055);
 for(let j=0;j<15;j++){let k=j%5,row=Math.floor(j/5);let v=j<10?(more?1:pop(.15+j*.067)):more?1:pop(c-.1+k*.19);
 group(1017+k*139,387+row*117,v,0,()=>{slab(-58,-42,116,84,j<10?B:A,12,7);txt('1 GB',0,0,31,K)})}
 let total=more||u>.6?15:10;
 reveal(total+' GB',1294,732,60,.05);
 pill(more?'20 บาท / GB':u>.6?'ถ้าเพิ่มอีก 5 GB ล่ะ?':'30 บาท / GB',1294,843,613,88,more?A:Y,47,more?.1:b-.45);
 if(more)pill('ใช้จริง 8 GB',488,855,427,82,B,44,b-.42);break}
 case 26:{
 tower(500,578,.96,acc);route(659,544,1200,544,acc,.4);
 for(let k=0;k<3;k++)sim(1200+k*179,544+float(k),.63*pop(.6+k*.35),[B,Y,P][k],'',.1*(k-1));
 txt('NT   2.52%',500,825,56);reveal('MVNO   0.03%',1381,797,58,.7);
 reveal('เช่าโครงข่ายมาขายบริการต่อ',1372,878,44,b-.3,acc);break}
 case 27:{
 wheel(502,584,193,[35,65],[Y,'#536585'],.5);
 reveal('35%',502,571,96,b-.7,Y);reveal('รวมโครงข่าย',502,659,36,b-.4);
 counter(1297,521,250000,.4,155);
 reveal('ล้านบาท  •  มูลค่าปัจจุบันสุทธิ',1297,676,48,1,W,840);
 reveal('ประมาณการ  ไม่ใช่กำไรที่รับรู้แล้ว',960,886,49,c-.5,Y);break}
 case 28:{
 const u=move(.75,2.73);
 for(let j=0;j<6;j++){let x=289+j*269;route(960,505,x,791,Y,.15+.13*j);home(x,807,.36*pop(.22+j*.13),j%2?R:B)}
 if(u<1){tower(470+490*u,518,.85,R);tower(1450-490*u,518,.85,B)}
 if(u>.45)group(960,518,.85,0,()=>tower(0,0,1,Y),2*u-1);
 pill('One Network',471,474,430,83,B,47,3.36);
 pill('ธ.ค. 2568',1449,474,361,83,R,47,3.58);
 reveal('ผลประหยัดจริงยังต้องวัดแยก',960,906,42,c-.35,Y);break}
 case 31:{
 [48.8,47.2].forEach((value,k)=>{
 const x=535+k*848,at=k?c-.6:b-.7,u=ease(at,1.57),col=k?A:R;
 sim(x,452+f,.72*pop(.28+k*.2),col,k?'AIS':'True',k?.086:-.086);
 reveal((value*u).toFixed(1),x,690,140,at,col);reveal('ล้านราย',x,809,46,at,W);
 });
 ln(960,361,960,825,lineColor,4);reveal('หนึ่งคนอาจมีหลายซิม',960,888,45,end-.4,Y);break}
 case 33:{
 home(479,569+f,1.13*pop(.05),Y);
 sim(653,709-f,.56*pop(.48),B,'dtac',.18);
 sim(305,695+f,.5*pop(.58),R,'True',-.16);
 reveal('ถ้าเปลี่ยนค่ายพรุ่งนี้',1238,361,72,.18,W,888);
 reveal('ทั้งบ้านจ่าย',1240,504,118,b-.7,W,870);
 reveal('น้อยลงกี่บาท?',1240,674,123,c-.52,Y,958);
 for(let j=0;j<4;j++)star(260+128*j,320+59*cos(j+2),pop(c+j*.1)*(21+6*sin(t*4+j)));
 break}
}
g.restore();
}
scope.AISFilm=draw;
})(globalThis);


