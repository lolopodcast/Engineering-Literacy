"use strict";
const byId=id=>document.getElementById(id),nav=document.querySelector("nav"),diagram=byId("diagram"),sub=byId("sub"),reduce=matchMedia("(prefers-reduced-motion: reduce)");
const starts=[0,21,57,99,141,197,248,311,353];
let request=0,last="",prior=-1,scene=-1,shown=byId("intro");
const captions=cues.map(c=>{
 const pair=document.createElement("div"),en=document.createElement("div");
 pair.textContent=c[3].replace(/\n/g,"");en.lang="en";en.textContent=c[4].replace(/\n/g," ");pair.append(en);sub.append(pair);return pair
});
const buttons=starts.map((s,i)=>{let b=document.createElement("button");b.textContent="第 "+(i+1)+" 幕";b.onclick=()=>{seek(s*1000)};nav.append(b);return b});
function paint(){
if(!scrubbing)timeline.value=position;
let ms=position,pic=frameAt(ms,reduce.matches),j=starts.filter(t=>ms>=1000*t).length-1;
if(pic!==last){
 const next=pic.startsWith("<svg")?diagram:byId(pic);
 if(next===diagram)diagram.innerHTML=pic;
 if(next!==shown){next.hidden=false;shown.hidden=true;shown=next}
 last=pic;
}
if(j!==scene){scene=j;byId("page").textContent="0"+(j+1)+" / 09";byId("course").textContent=j?"電路學  Electrical Circuits":"工程素養系列  01";buttons.forEach((b,k)=>b.setAttribute("aria-current",String(k===j)))}
let index=cues.findIndex(v=>ms>=v[1]&&ms<v[2]);
if(prior!==index){if(prior>=0)captions[prior].className="";if(index>=0)captions[index].className="live";prior=index}
}
const play=byId("play"), language=byId("language"), statusLine=byId("status");
const duration=386000, timeline=byId("timeline");
let scrubbing=false, position=0, nextCue=0, running=false, paused=false, pending=false, previous=0, voice=null;
function controls(){
  play.textContent=language.value==="gb"?(running?"Pause":paused?"Resume":"Play"):(running?"暫停":paused?"繼續":"播放");
  byId("stop").textContent=language.value==="gb"?"Stop":"停止";
}
function seek(ms){
  cancelAnimationFrame(request);
  LocalVoice.cancel();
  running=paused=pending=false;
  position=ms;
  nextCue=cues.findIndex(c=>c[2]>ms);
  if(nextCue<0)nextCue=cues.length;
  statusLine.textContent="選擇幕號後按播放。 / Select a scene and press Play.";
  controls();
  paint();
}
function unavailable(){
  voice=null;
  const [zh,en]=LocalVoice.reason();statusLine.textContent=zh+"先播放字幕。 / "+en+" Captions only for now.";
}
function tick(now){
  if(!running)return;
  let target=position+Math.min(150,Math.max(0,now-previous));
  previous=now;
  const c=cues[nextCue];
  if(c && target>=c[1]){
    if(!pending){
      pending=true;
      target=Math.max(position,c[1]);
      if(voice){
        LocalVoice.speak(c[language.value==="gb"?4:3].replace(/\n/g,language.value==="gb"?" ":""),
          voice,()=>{pending=false;nextCue++;},unavailable);
        if(!running)return;
      }
    }
    if(!voice && target>=c[2]){pending=false;nextCue++;}
    else target=Math.min(target,c[2]-1);
  }
  position=Math.min(duration,target);
  paint();
  if(position===duration){
    running=false;
    controls();
    statusLine.textContent="播放完畢 / Finished";
  }else request=requestAnimationFrame(tick);
}
play.onclick=()=>{
  if(running){
    running=false;paused=true;
    cancelAnimationFrame(request);
    LocalVoice.pause();
    controls();
    return;
  }
  if(position===duration)seek(0);
  if(!paused){
    voice=language.value==="silent"?null:LocalVoice.selected();
    statusLine.textContent="";
    if(language.value!=="silent"&&!voice)unavailable();
  }else LocalVoice.resume();
  running=true;paused=false;
  
  controls();
  previous=performance.now();
  request=requestAnimationFrame(tick);
};
byId("stop").onclick=()=>seek(0);
function changeTrack(){
  seek(position);
  
  LocalVoice.setLanguage(language.value==="gb");
}
language.onchange=changeTrack;
timeline.oninput=()=>{scrubbing=true};
timeline.onchange=()=>{scrubbing=false;seek(Number(timeline.value))};
timeline.onblur=()=>{scrubbing=false};
window.addEventListener("pagehide",()=>seek(0));
changeTrack();
Promise.all(Array.from(document.querySelectorAll("#picture img"),img=>img.decode())).then(paint).catch(()=>{statusLine.textContent="圖面尚未完成解碼，請確認圖檔及瀏覽器支援。"});