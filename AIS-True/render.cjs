const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const {spawn}=require('node:child_process'),fs=require('node:fs'),{once}=require('node:events');
const scenes=require('./film/assets/scenes.json');
require('./film/assets/draw.js');
GlobalFonts.registerFromPath('film/assets/fonts/b.ttf','Plex');
const canvas=createCanvas(1920,1080),g=canvas.getContext('2d');
const paint=(d,t)=>globalThis.AISFilm(g,d,t);
async function main(){
 if(process.argv[2]==='review'){
  for(const f of [0.26,0.83]){
   const sheet=createCanvas(1600,2025),gr=sheet.getContext('2d');
   scenes.forEach((d,i)=>{paint(d,d.dur*f);gr.drawImage(canvas,i%4*400,Math.floor(i/4)*225,400,225)});
   fs.writeFileSync('work/sheet'+Math.round(f*100)+'.jpg',sheet.toBuffer('image/jpeg',92))
  }
  paint(scenes[1],5.8);fs.writeFileSync('out/Cover.png',canvas.toBuffer('image/png'));return
 }
 const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','pipe:0','-vf','scale=out_color_matrix=bt709,format=yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:v','libx264','-preset','veryfast','-crf','16','-threads','8','-an','work/render.mp4'],{stdio:['pipe','ignore','inherit']});
 const done=once(p,'close');let frame=0;
 for(const d of scenes){
  let len=Math.round(d.dur*30);
  for(let k=0;k<len;k++){
   paint(d,k/30);
   if(!p.stdin.write(canvas.data()))await once(p.stdin,'drain');
   frame++;
  }
  console.log(d.id,frame,Math.round(process.uptime()),'s');
 }
 p.stdin.end();if((await done)[0]!==0||frame!==9723)throw Error('encode failed');
}
main().catch(e=>{console.error(e);process.exit(1)});
