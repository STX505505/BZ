const fs=require('node:fs');
const times=JSON.parse(fs.readFileSync('work/timing.json'));
const rows=fs.readFileSync('shots.txt','utf8').trim().split(/\r?\n/);
const info=times.map((s,i)=>{const row=rows[i].split('|');return {id:i+1,tag:row[1],src:row.at(-1),start:s.start,dur:s.dur,cues:s.cues.map(c=>c.at)}});
fs.writeFileSync('film/assets/scenes.json',JSON.stringify(info,null,2));
let hosts='';
for(const d of info){
 const id='scene'+d.id;
 const html='<template><div id="root" data-composition-id="'+id+'" data-width="1920" data-height="1080" style="position:absolute;inset:0"><canvas id="art'+d.id+'" width="1920" height="1080"></canvas></div><script>\n'+
 'const tl=gsap.timeline({paused:true});const cue={time:0};const data='+JSON.stringify(d)+';const ctx=document.getElementById("art'+d.id+'").getContext("2d");\n'+
 'const paint=()=>window.AISFilm(ctx,data,cue.time);paint();document.fonts.ready.then(paint);tl.to(cue,{time:data.dur,duration:data.dur,ease:"none",onUpdate:paint},0);window.__timelines["'+id+'"]=tl;\n</script></template>';
 fs.writeFileSync('film/compositions/'+id+'.html',html);
 hosts+='<div class="clip" id="'+id+'" data-composition-id="'+id+'" data-composition-src="compositions/'+id+'.html" data-start="'+d.start+'" data-duration="'+d.dur+'" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>\n';
}
fs.writeFileSync('film/index.html','<!doctype html><html lang="th"><head><meta charset="utf-8"><title>AIS vs True (+dtac)</title><script src="assets/gsap.min.js"></script><script src="assets/draw.js"></script><style>@font-face{font-family:Plex;src:url(assets/fonts/b.ttf)}html,body,#root,.clip{position:absolute;inset:0;margin:0;width:1920px;height:1080px;overflow:hidden}body{background:#101c32}</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="324.1" data-fps="30" data-width="1920" data-height="1080">'+hosts+'<audio id="mix" src="assets/mix.m4a" data-start="0" data-duration="324.1" data-track-index="2"></audio></div><script>document.fonts.load("65px Plex");window.__timelines=window.__timelines||{};window.__timelines.main=gsap.timeline({paused:true});</script></body></html>');
