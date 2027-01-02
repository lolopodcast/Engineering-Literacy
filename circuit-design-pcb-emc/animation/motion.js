"use strict";
// Every picture change is tied to a caption, so the picture and the narration stay together.
const cueAt=starts.map((_,i)=>cues.filter(c=>c[0]===i).map(c=>c[1]));
function frameAt(ms,reduce=false){
const n=starts.filter(t=>ms>=t).length,at=cueAt[n-1];
const ink='#252f34',red='#861c38',teal='#11685f',amber='#d9962f',brown='#8a5209',muted='#625952',tile='#f2e9dc',white='#fffdf7',edge='#cfb9ab',blue='#2f7fd1',lamp='#cf3542';
const on=k=>ms>=at[k-1],
phase=(k,d=700,wait=0)=>ms<at[k-1]+wait?0:reduce?1:Math.min(1,(ms-at[k-1]-wait)/d),
ease=v=>v*v*(3-2*v),mix=(a,b,v)=>a+(b-a)*v,
clock=window.motionClock??ms,
spin=reduce?20:20+Math.floor(clock/40)%10*9,
size=(s,w,max)=>Math.min(max,Math.floor(w/[...s].reduce((a,c)=>a+(c.charCodeAt(0)>0x2e80?1:.58),0))),
rect=(x,y,w,h,c=tile,r=14,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+h+'" fill="'+c+'" rx="'+r+'" '+more+'/>',
line=(d,c=ink,w=4,more='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" '+(more.includes('linecap')?'':'stroke-linecap="round" ')+more+'/>',
text=(x,y,s,z=28,c=ink,a='middle',more='')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'" text-anchor="'+a+'" '+more+'>'+s+'</text>',
fade=(k,s,d=500,wait=0)=>{const v=phase(k,d,wait);return v?'<g opacity="'+v.toFixed(2)+'">'+s+'</g>':''},
box=(x,y,w,h,zh,en,value,c=tile,f=ink,m=muted,z=42)=>rect(x,y,w,h,c)+text(x+w/2,y+40,zh,size(zh,w-24,28),m)+text(x+w/2,y+70,en,size(en,w-24,21),m)+(value?text(x+w/2,y+h-28,value,size(value,w-28,z),f):''),
hot=(x,y,w,h,zh,en,value)=>box(x,y,w,h,zh,en,value,red,white,'#f6dfd6'),
tick=(x,y,c=teal,w=6)=>line('M'+(x-11)+' '+y+'l8 9l15 -19',c,w),
cross=(x,y,c=red,w=6)=>line('M'+(x-10)+' '+(y-10)+'l20 20m0 -20l-20 20',c,w),
fan=(x,y,r,a,c=teal,hub=white)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+r*.07+'"/>'+[0,90,180,270].map(k=>'<ellipse cx="'+x+'" cy="'+(y-r*.43)+'" rx="'+r*.215+'" ry="'+r*.45+'" fill="'+c+'" transform="rotate('+(a+k)+' '+x+' '+y+')"/>').join('')+'<circle cx="'+x+'" cy="'+y+'" r="'+r*.16+'" fill="'+hub+'"/>';
const defs='<defs><linearGradient id="paper" x2="1" y2=".5"><stop stop-color="#fffdf7"/><stop offset="1" stop-color="#eee3d5"/></linearGradient><linearGradient id="wine" x1=".3" y1="0" x2=".9" y2="1"><stop stop-color="#9c3548"/><stop offset=".55" stop-color="#77152f"/><stop offset="1" stop-color="#490d23"/></linearGradient><linearGradient id="shell" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#fffff8"/><stop offset=".5" stop-color="#f6f0e5"/><stop offset="1" stop-color="#ddcdb8"/></linearGradient><linearGradient id="edge" x2="0" y2="1"><stop stop-color="#e7d9c6"/><stop offset=".13" stop-color="#b99983"/><stop offset=".9" stop-color="#a4826c"/><stop offset="1" stop-color="#695246"/></linearGradient><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#264349"/><stop offset=".56" stop-color="#172d36"/><stop offset="1" stop-color="#10202a"/></linearGradient><radialGradient id="shadow"><stop stop-color="#240414" stop-opacity=".82"/><stop offset="1" stop-color="#240414" stop-opacity="0"/></radialGradient><pattern id="perfs" width="13" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.8" fill="#8b7263"/><path d="M3 6q3-6 6 0" fill="#493635"/></pattern><pattern id="grid" width="29" height="29" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#ffd8a4" opacity=".33"/></pattern></defs>';
// The environmental monitor. depth 1 is the 28 mm body and 0.71 is the new 20 mm body.
const device=(o={})=>{
const z=o.depth===undefined?.71:o.depth,X=v=>(400+v*z).toFixed(1),Y=v=>(v*z).toFixed(1),led=o.led||'#5fb0ff',glow=o.glow===undefined?1:o.glow;
let s='<ellipse cx="231" cy="338" rx="265" ry="51" fill="url(#shadow)" opacity="'+(o.soft?.35:1)+'"/><g transform="skewY(-5)"><rect x="30" y="332" width="62" height="14" rx="6" fill="#38212a"/><rect x="299" y="332" width="62" height="14" rx="6" fill="#38212a"/><path d="M34 0L'+(34+53*z)+' '+Y(-23)+'H'+X(-3)+'Q'+X(48)+' '+Y(-23)+' '+X(48)+' 28V261Q'+X(48)+' 302 '+X(17)+' 316L378 333Z" fill="url(#edge)"/><path d="M30 6L'+(30+51*z)+' '+Y(-20)+'Q'+(30+57*z)+' '+Y(-23)+' 110 '+Y(-23)+'H'+X(-4)+'Q'+X(22)+' '+Y(-22)+' '+X(33)+' '+Y(-9)+'L387 16Z" fill="#fffaef"/><g stroke="#594137" stroke-width="5" stroke-linecap="round" transform="translate('+X(13)+' 64) skewY(-24)">'+[0,14,28,42,56,70,84,98].map(y=>'<path d="M0 '+y+'h'+Y(21)+'"/>').join('')+'</g><rect x="0" y="0" width="400" height="338" rx="44" fill="url(#shell)" stroke="'+(o.soft?'#d9cabe':'#fff3df')+'" stroke-width="3"/><path d="M14 292Q17 325 50 325H351Q381 324 387 297" fill="none" stroke="#bca28d" stroke-width="2"/><rect x="22" y="24" width="356" height="225" rx="28" fill="#100f17" stroke="#d0beab" stroke-width="5"/><rect x="30" y="32" width="340" height="209" rx="21" fill="url(#glass)" stroke="#4d5859" stroke-width="2"/><path d="M53 33H221L86 241H53Q31 241 31 219V54Q31 33 53 33" fill="#fff" opacity=".035"/><rect x="40" y="264" width="194" height="36" rx="5" fill="url(#perfs)"/><circle cx="344" cy="282" r="22" fill="#bca38f"/><circle cx="344" cy="280" r="20" fill="#821936"/><g fill="none" stroke="#fff1cd" stroke-width="3.5" stroke-linecap="round"><path d="M338 274a10 10 0 1 0 12 0M344 269v10"/></g><circle cx="279" cy="282" r="20" fill="'+led+'" opacity="'+.3*glow+'"/><circle cx="279" cy="282" r="10" fill="#6d6864"/><circle cx="279" cy="282" r="10" fill="'+led+'" opacity="'+mix(.3,1,glow)+'"/><circle cx="276" cy="279" r="3.5" fill="#fff" opacity="'+glow+'"/>';
if(o.now)s+='<g stroke="#b7eee0" fill="none" stroke-linecap="round" stroke-width="4"><path d="M303 66q19-17 38 0m-31 8q12-11 24 0m-16 8q4-4 8 0"/></g><g stroke="#f8ca87" stroke-width="5" fill="none"><path d="M78 84a10 10 0 0 1 20 0v39a19 19 0 1 1-20 0Z"/><path d="M88 104v34" stroke-linecap="round"/><circle cx="88" cy="139" r="6" fill="#f8ca87"/></g><text x="120" y="123" font-weight="600" font-size="34" fill="#fff2d9">°C</text><path d="M228 88Q204 119 204 132a24 24 0 0 0 48 0Q252 119 228 88" fill="#93d9d0"/><text x="268" y="133" fill="#b8efe4" font-size="35">%</text><g stroke-width="9" stroke-linecap="round"><path d="M65 184H168M216 184H325" stroke="#425860"/><path d="M65 184H135" stroke="#f4bc6a"/><path d="M216 184H269" stroke="#90dbca"/></g>';
else s+='<text x="58" y="88" font-weight="600" font-size="30" fill="#f8ca87">CO₂</text><text x="54" y="154" font-weight="700" font-size="58" fill="#fff2d9">'+(o.co2||'1,000')+'</text><text x="58" y="192" font-size="27" fill="#b8efe4">ppm</text>'+fan(292,140,56,o.run?spin:20,o.fault?'#f08a8a':o.run?'#93d9d0':'#6f8f93','#fff2d9')+(o.fault?'<path d="M253 101L331 179" stroke="#f08a8a" stroke-width="7" stroke-linecap="round"/>':'');
return s+'</g>'};
const put=(x,y,k,s)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>';
const wrap=(label,s)=>'<svg viewBox="0 0 1280 720" role="img" aria-label="'+label+'">'+defs+s+'</svg>';
const arrow=(x,y,c=red)=>line('M'+x+' '+y+'h42m-14 -14l14 14l-14 14',c,6);
// Time of a word inside a caption: f is its position in the sentence, from 0 to 1.
const word=(k,f)=>{const c=cues.filter(c=>c[0]===n-1)[k-1];return ms>=c[1]+f*(c[2]-c[1])};
const pcb='#2f6b54',copper='#e0a84a';
// Record cards, shown in scenes 1 and 9.
const record=(y,c,zh,en,a,b,bEn)=>rect(55,y,594,102,white,12,'stroke="#dcc9ba" stroke-width="2"')+rect(55,y+10,6,82,c,0)+text(82,y+38,zh,24,'#321b24','start')+text(82,y+76,en,21,'#725958','start')+text(312,y+64,a,32,'#321b24')+line('M412 '+(y+22)+'v58','#dcc9ba',2)+text(530,y+48,b,31,c)+text(530,y+80,bEn,20,'#725958');
const works=y=>record(y,teal,'功能測試','Functional tests','20 台','全部正常','All units work'),
noise=y=>record(y,red,'發出的雜訊','Noise level','168 MHz','限值的 2 倍','Twice the limit');
// A small version 2 board beside the product.
const mini=()=>rect(0,0,128,150,pcb,8,'stroke="#8fc4ac" stroke-width="2"')+line('M16 24H52V58H74 M16 52H34V98H112 M16 124H84',copper,5)+rect(66,40,44,44,'#26302f',5)+rect(22,70,26,20,'#a9adb0',3)+[[16,24],[16,52],[16,124],[84,124],[112,98]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+copper+'"/>').join('');
if(n===1||n===9){
let s=rect(0,0,1280,720,'url(#paper)',0)+rect(705,0,575,720,'url(#wine)',0)+rect(705,0,575,720,'url(#grid)',0)+'<g fill="none" stroke="#f7cc9c" opacity=".21"><circle cx="994" cy="343" r="253"/><circle cx="994" cy="343" r="268"/><path d="M715 343H1270 M994 68V618" stroke-dasharray="6 12"/></g>'+line('M55 92H649M55 632H649',edge,2)+rect(55,42,11,29,'#851d39',0);
let head,sub,label='第 2 版  /  Version 2',dep=.71;
// Noise leaves the product as waves once the check has found it.
const waves=()=>[0,1,2].map(i=>{const v=reduce?.3+i*.25:(clock%2400/2400+i/3)%1;return '<path d="M'+(1216+v*40)+' '+(250-v*26)+'q'+(20+v*14)+' '+(46+v*26)+' 0 '+(92+v*52)+'" fill="none" stroke="#f7b7a0" stroke-width="5" stroke-linecap="round" opacity="'+(1-v).toFixed(2)+'"/>'}).join('');
if(n===1){
s+=text(52,178,'電路設計、',62,'#321b24','start','font-weight="700"')+text(52,248,'電路板與 EMC',62,'#321b24','start','font-weight="700"');
if(!on(2))s+=text(57,300,'Circuit Design, PCBs and EMC',34,'#851d39','start','font-family="Georgia,serif" font-style="italic" font-weight="500"')+text(55,400,'桌上型環境監測器',36,'#321b24','start')+text(57,446,'Desktop environmental monitor',28,'#725958','start','font-weight="500"');
s+=fade(2,works(290))+fade(3,noise(400));
[head,sub]=on(5)?['功能一樣，為什麼還不能賣？','Same job. So why can’t we sell it?']:on(4)?['「功能一樣啊。」','“It does the same job.”']:on(3)?['雜訊是限值的 2 倍。','The noise is twice the limit.']:on(2)?['20 台功能都正常。','All 20 units work.']:['功能正常，就能賣嗎？','It works. Can we sell it?'];
s+=put(742,222,.94,device({run:true}))+put(1138,452,.8,mini());if(on(3))s+=fade(3,waves());
}else if(!on(4)){
s+=text(55,142,'回到同一份紀錄',34,'#321b24','start')+text(57,176,'Back to the same records',24,'#725958','start','font-weight="500"')+works(190)+noise(297);
if(!on(2))s+=rect(55,410,594,92,white,12,'stroke="'+amber+'" stroke-width="3"')+text(352,449,'「只是改外觀和換板子，功能一樣。」',29,brown)+text(352,484,'“A new look and a new board. Same job.”',22,'#725958');
else [['零件','Parts'],['走線','Traces'],['接地','Ground'],['庫存','Stock'],['認證','Approvals']].forEach(([z,e],i)=>{const x=55+i*121;s+=fade(2,rect(x,410,110,92,'#fbe7c4',12,'stroke="'+amber+'" stroke-width="3"')+text(x+55,450,z,28,brown)+text(x+55,483,e,21,brown),400,900+i*650)});
[head,sub]=on(3)?['還有什麼跟著變了？','What else changes with it?']:on(2)?['功能一樣，這些都變了。','Same job. But these all changed.']:['還記得這句話嗎？','Remember this line?'];
s+=put(742,222,.94,device({run:true}))+put(1138,452,.8,mini())+waves();
}else{
dep=mix(1,.71,ease(phase(4,1400,700)));label=dep<.72?'機身 20 mm  /  20 mm body':'機身 28 mm  /  28 mm body';
s+=text(55,170,'薄的就好？',62,'#321b24','start','font-weight="700"')+text(57,222,'Is Thinner Enough?',34,'#851d39','start','font-family="Georgia,serif" font-style="italic" font-weight="500"');
[['薄的就好？','Is thinner enough?'],['只是換板子？','Just a new board?'],['從哪裡回來？','Where does it return?'],['會干擾別人嗎？','Does it disturb others?'],['可以送測嗎？','Ready to test?']].forEach((u,i)=>s+=rect(55,254+i*52,594,44,i?'#f5ecdf':red,8)+text(78,284+i*52,String(i+1),23,i?red:white,'start')+text(112,284+i*52,u[0],23,i?'#321b24':white,'start')+text(630,283+i*52,u[1],20,i?'#725958':'#f6dfd6','end'));
[head,sub]=on(5)?['謝謝收看！','Thank you for watching.']:['從第 1 單元開始  →','Start with lesson 1'];
if(on(5))s+=text(56,664,'案例與數字為教學設計  /  Case and figures created for teaching',18,'#725958','start','font-weight="500"');
if(on(6))s+=text(649,561,'訂閱與分享',30,'#321b24','end')+text(649,604,'Subscribe &amp; share',26,'#725958','end','font-weight="500"');
s+=put(770,200,1,device({depth:dep,run:true}));
}
return wrap(head,s+text(55,561,head,38,'#851d39','start')+text(56,604,sub,26,'#725958','start','font-weight="500"')+text(991,664,label,24,white));
}
const title=['','','一句「沒問題」，答應了幾件事？','最薄的零件，就最合適嗎？','賣得更多，就賺得更多嗎？','電路圖沒變，什麼變了？','電流從哪裡回來？','它會干擾別人嗎？','現在可以送測了嗎？'][n],
en=['','','One promise. How many changes?','Is the thinnest part the best one?','Sell more, earn more?','The schematic is the same. What changed?','Where does the current come back?','Does it disturb others?','Is it ready to test?'][n],
unit=[0,0,1,1,1,2,3,4,5][n];
let s=rect(0,0,1280,720,white,0)+rect(55,42,11,29,red,0)+line('M55 92H1225',edge,2)+text(55,157,title,50,ink,'start')+text(57,202,en,28,muted,'start')+text(1225,202,'單元 '+unit+'  /  Lesson '+unit,23,red,'end'),foot='';
if(n===2){
if(!on(3)){
s+=put(96,290,.78,device({soft:true,depth:1,run:true}));
s+=box(560,256,300,150,'薄一點','Thinner','28 → 20 mm','#fbe7c4',brown,muted,40)+box(890,256,300,150,'便宜一點','Cheaper','降價','#fbe7c4',brown,muted,40);
if(!on(2))s+=fade(1,text(875,470,'「我們就訂 10,000 台。」',34,ink)+text(875,510,'“We’ll order 10,000.”',25,muted),500,5200);
if(on(2))s+=fade(2,rect(560,436,300,120,red)+text(710,488,'PM：「沒問題！」',30,white)+text(710,526,'“No problem!”',23,'#f6dfd6'))+fade(2,rect(890,436,300,120,white,14,'stroke="'+red+'" stroke-width="4" stroke-dasharray="13 11"')+text(1040,488,'沒有人問研發',30,red)+text(1040,526,'Nobody asked R&amp;D',23,red),500,900);
foot=on(2)?'先問再答應  /  Ask before you promise':'客戶的 2 個要求  /  2 requests from the customer';
}else if(!on(6)){
// Two cross-sections with the same thickness and a different number of copper layers.
const sec=(x,q,zh,e)=>rect(x,330,430,128,pcb,6)+Array.from({length:q},(_,i)=>rect(x,330+i*(112/(q-1)),430,16,copper,0)).join('')+text(x+215,300,zh+'  /  '+e,29,ink);
s+=sec(110,4,'4 層','4 layers')+fade(3,arrow(594,394)+sec(690,2,'2 層','2 layers'),500,900);
if(!on(4))s+=fade(3,text(905,514,'每台省 NT$20',34,teal)+text(905,550,'Saves NT$20 per unit',23,muted),500,2000);
if(on(4))[110,690].forEach(x=>s+=fade(on(5)?5:4,line('M'+(x+452)+' 330v128m-9 0h18m-18 -128h18',red,4)+text(x+215,516,'厚 1.6 mm',34,red)+text(x+215,552,'1.6 mm thick',23,muted),500,on(5)?0:900));
foot=on(4)?'層數變少，厚度沒變  /  Fewer layers, same thickness':'少 2 層銅箔，只是比較便宜  /  2 fewer copper layers, just cheaper';
}else{
// Side view: each part lights up, in its own colour, when the narration names it.
const hit=[word(6,.38),word(6,.56),word(6,.72)],col=[red,teal,amber],now=hit.lastIndexOf(true),c=i=>hit[i]?col[i]:'#d8cec1',ring=(x,y,w,h,i)=>now===i?rect(x-9,y-9,w+18,h+18,'none',12,'stroke="'+col[i]+'" stroke-width="4" stroke-dasharray="10 7"'):'';
s+=text(330,250,'機身側面  /  Side view',25,ink)+rect(235,272,210,272,white,16,'stroke="'+c(0)+'" stroke-width="'+(hit[0]?18:10)+'"');
s+=rect(247,300,12,216,blue,3)+line('M253 330H196',blue,3)+text(188,330,'螢幕',24,blue,'end')+text(188,356,'Display',19,blue,'end');
s+=rect(352,296,14,226,pcb,2)+line('M359 312V286H486',pcb,3)+text(494,294,'電路板',22,pcb,'start')+text(494,318,'Board',18,pcb,'start');
s+=rect(278,326,60,112,c(1),8)+ring(278,326,60,112,1)+rect(366,410,62,50,c(2),5)+ring(366,410,62,50,2)+rect(366,484,26,26,'#a9a39b',4);
s+=line('M235 574H445m-210 -9v18m210 -18v18',ink,3)+text(460,583,'20 mm',25,ink,'start');
[['外殼','Case'],['風扇','Fan'],['較高的電源零件','Taller power parts']].forEach(([z,e],i)=>{const y=280+i*94;s+=rect(640,y,540,78,hit[i]?col[i]:'#faf6ef',12,now===i?'stroke="'+ink+'" stroke-width="4"':'')+text(672,y+50,z,31,hit[i]?(i===2?ink:white):edge,'start')+text(1152,y+50,e,24,hit[i]?(i===2?ink:white):edge,'end')});
foot='占厚度的是這些，不是板層  /  These take up the thickness, not the layers';
}}
if(n===3){
const bars=(list,lim=true)=>{let o=rect(120,520,1040,26,pcb,4)+rect(120,520,1040,7,copper,0);if(lim)o+=line('M120 340H1160',red,4,'stroke-dasharray="13 10"')+text(1160,326,'高度上限 3.0 mm  /  Height limit',24,red,'end');return o+list.map(([x,h,c,z,v])=>rect(x,520-h*60,190,h*60,c,8)+text(x+95,520-h*30+2,v,34,white)+text(x+95,520-h*30+32,z,23,white)).join('')};
if(!on(2)){
const v=ease(phase(1,1000,2600));
s+=bars([[545,4,red,'原本  Old','4.0 mm']]);if(v>.9)s+=text(820,420,'放不下',36,red,'start')+text(820,454,'Won’t fit',25,red,'start');
foot='第 1 個超過高度的零件  /  The first part over the limit';
}else if(!on(3)){
// Bursts go in and a smooth flow comes out.
const d=reduce?0:Math.floor(clock/50)%60;let a='M110 440';for(let i=0;i<6;i++)a+='h20v-90h30v90h10';
s+='<clipPath id="in"><rect x="110" y="320" width="330" height="140"/></clipPath><g clip-path="url(#in)">'+line(a.replace('M110',"M"+(110-60+d)),red,6)+'</g>'+text(275,300,'一陣一陣  /  In bursts',26,red);
s+=rect(500,300,280,190,tile)+line('M540 400h20q0 -56 28 -56t28 56q0 -56 28 -56t28 56q0 -56 28 -56t28 56h20',ink,8)+text(640,452,'電感  Inductor',27,ink);
s+=line('M840 395q28 -14 55 0t55 0t55 0t55 0t55 0t55 0',teal,6)+text(1005,300,'比較平順  /  Smoother',26,teal);
s+=text(640,552,'暫存能量，再慢慢放出來  /  Stores energy, then releases it',26,muted);
foot='電源需要它，不能直接拿掉  /  The supply needs it';
}else if(!on(4)){
s+=bars([[330,2,teal,'甲  A','2.0 mm'],[760,2.8,teal,'乙  B','2.8 mm']])+fade(3,tick(560,480,teal,9)+tick(990,480,teal,9),400,1800);
foot='只看高度，2 顆都可以，甲更薄  /  Both fit, and A is thinner';
}else if(!on(5)){
// Drawn to scale from zero, so the ripple looks as small as it really is.
const X0=220,W=900,Y=a=>560-a*255;let d='';for(let i=0;i<=12;i++)d+=(i?'L':'M')+(X0+i*W/12)+' '+Y(i%2?1.05:.75);
const v=phase(4,2200,300);
s+=line('M220 250V560H1130',ink,4)+[0,.5].map(a=>text(206,Y(a)+8,a?'0.50 A':'0',22,muted,'end')).join('')+line('M220 '+Y(.9)+'H1120',muted,3,'stroke-dasharray="9 9"')+text(206,Y(.9)+16,'0.90 A',23,muted,'end')+text(670,Y(.9)+92,'平均 0.90 A，上下各 0.15 A  /  Average 0.90 A, 0.15 A either way',24,muted);
s+='<clipPath id="wv"><rect x="0" y="220" width="'+(X0+W*v)+'" height="370"/></clipPath><g clip-path="url(#wv)">'+line(d,teal,6)+'</g>';
s+=fade(4,line('M220 '+Y(1.05)+'H1120',red,3,'stroke-dasharray="5 8"')+text(206,Y(1.05)+2,'1.05 A',23,red,'end')+text(670,Y(1.05)-16,'最高 1.05 A  /  Peak',28,red),500,2400)+text(1120,588,'時間  /  Time',20,muted,'end');
foot='這種起伏叫漣波，要看最高點  /  This is ripple. Check the peak';
}else{
// The same current through both parts. Only the limit is different.
const sat=on(6)?ease(phase(6,900,500)):0,W=430,Y=a=>486-a*128;
[['甲','Part A','2.0 mm',1,red],['乙','Part B','2.8 mm',1.6,teal]].forEach(([z,e,h,lim,c],q)=>{const x=80+q*600,X0=x+84;
s+=rect(x,226,540,362,q?'#eef5f2':'#fbf1ec',14)+text(x+22,262,z+'  '+e,27,ink,'start');
let d='',o='M'+X0+' 556';for(let i=0;i<8;i++){const a=X0+i*W/8,b=W/8;d+=(i?'L':'M')+a+' '+Y(.75);if(!q&&sat)d+='L'+(a+b*.42)+' '+Y(1)+'L'+(a+b*.5)+' '+Y(1.05+.45*sat)+'L'+(a+b*.58)+' '+Y(1);else d+='L'+(a+b/2)+' '+Y(1.05);const g=q?0:sat;o+='q'+b*.25+' '+(-3-24*g)+' '+b*.5+' 0t'+b*.5+' 0'}d+='L'+(X0+W)+' '+Y(.75);
s+=line('M'+X0+' 282V486H'+(X0+W),ink,3)+line('M'+X0+' '+Y(lim)+'H'+(X0+W),c,4,'stroke-dasharray="12 8"')+line(d,ink,4)+text(X0-8,Y(lim)+7,lim.toFixed(1)+' A',21,c,'end');
s+=text(X0+W/2,q?Y(lim)+27:Y(.35),'飽和電流  /  Saturation current',20,c)+text(X0-8,Y(0),'0',20,muted,'end');
if(on(6))s+=fade(6,text(X0+W/2,522,q?'輸出電壓平穩  /  Steady output':'輸出電壓不穩  /  Unsteady output',20,c)+line(o,c,5),400,600);
if(on(7)){const w=q?2600:300;s+=fade(7,text(x+520,262,(q?'高度 ✓  電流 ✓':'高度 ✓  電流 ✗'),24,c,'end'),400,w)}else s+=text(x+520,262,h,24,muted,'end')});
foot=on(7)?'最薄的，不一定能用。還要比電阻  /  The thinnest may not work. Compare resistance too':on(6)?'電源不穩，晶片可能重新開機（示意）  /  Chips may restart (illustration)':'同一個電流，上限不同  /  Same current, different limits';
}}
if(n===4){
const X=300,u=900/3000000,g=ease(phase(1,1200,900)),h=on(2)?ease(phase(2,1200,900)):0,c=on(3)?ease(phase(3,1400,600)):0;
if(!on(5)){
s+=text(80,324,'不改版',31,ink,'start')+text(80,356,'No change',22,muted,'start')+rect(X,284,2160000*u*g,90,teal,6)+(g===1?text(X+24,340,'6,000 台 × $360 = $2,160,000',31,white,'start'):'');
if(on(2)){s+=text(80,464,'改版',31,ink,'start')+text(80,496,'Redesign',22,muted,'start');
const full=2950000*u*h,cut=820000*u*c;s+=rect(X,424,full,90,amber,6)+(cut?rect(X+full-cut,424,cut,90,'#cbbba7',0)+line('M'+(X+full-cut)+' 424v90',white,4):'');
if(h===1)s+=text(X+24,480,on(4)?'剩下 $2,130,000  Left':'10,000 台 × $295 = $2,950,000',31,ink,'start');
if(c===1)s+=text(X+full-cut/2,464,'− $820,000',27,ink)+text(X+full-cut/2,495,'一次性費用',21,ink)+text(X+full-cut/2,540,'開模、改版、承認、測試',20,muted)+text(X+full-cut/2,564,'One-off cost (NRE)',19,muted);}
if(on(4))s+=fade(4,line('M'+(X+2160000*u)+' 268V528',red,5)+text(X+20,566,'少賺 $30,000  /  $30,000 less',32,red,'start'),500,500);
s+=text(1205,262,'單位：新臺幣元  /  NT$',20,muted,'end');
foot=on(4)?'訂單變多，反而少賺  /  More orders, less profit':on(3)?'改版要先付錢  /  You pay for the redesign first':on(2)?'賣得多，但每台賺得少  /  More units, less on each':'先算不改版賺多少  /  First, what do we earn now?';
}else{
const q=ease(phase(5,1300,300)),U=700/11200000;
[['營業額','Revenue',7200000,11200000,'+56%',teal,U,''],['賺的錢','Profit',2160000,2130000,'− $30,000',red,700/2400000,'']].forEach(([z,e,a,b,t,co,k],i)=>{const y=252+i*172;s+=text(80,y+52,z,32,ink,'start')+text(80,y+86,e,23,muted,'start')+rect(270,y,a*k*q,56,'#cbbba7',6)+rect(270,y+68,b*k*q,56,co,6)+text(290,y+38,'不改版  No change',23,ink,'start')+text(290,y+105,'改版  Redesign',23,white,'start')+(q===1?text(1095,y+84,t,40,co):'')});
foot='營業額不是獲利  /  Revenue isn’t profit';
}}
if(n===5){
if(!on(3)){
s+=text(300,262,'電路圖  Schematic',27,ink)+rect(90,284,420,270,'#faf6ef',12,'stroke="'+edge+'" stroke-width="3"')+rect(130,384,110,80,white,6,'stroke="'+ink+'" stroke-width="4"')+rect(360,384,110,80,white,6,'stroke="'+ink+'" stroke-width="4"')+text(185,434,'A',34)+text(415,434,'B',34)+line('M240 424H360',red,5)+text(300,520,'A 接到 B  /  A connects to B',23,muted);
if(on(2)){const v=phase(2,2600,700);s+=fade(2,arrow(548,420)+text(910,262,'電路板  Board',27,ink)+rect(640,284,540,270,pcb,12)+rect(680,312,90,64,'#26302f',6)+rect(1050,464,90,64,'#26302f',6)+text(725,354,'A',30,white)+text(1095,506,'B',30,white)+rect(840,320,70,44,'#a9adb0',5)+rect(960,310,50,70,'#a9adb0',5)+rect(700,470,80,44,'#a9adb0',5))+line('M725 376V424H930V496H1050',copper,8,'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-v)+'"'+(v?'':' opacity="0"'));}
foot=on(2)?'長度、寬度、位置、旁邊是什麼，都變了  /  Length, width, position, neighbours':'只說明誰接到誰  /  It only shows what connects to what';
}else if(!on(5)){
const wide=on(4)?ease(phase(4,1200,300)):0,w=mix(20,80,wide),q=wide>.5?100:400;
s+=text(140,262,'風扇的走線，長 100 mm  /  The fan’s trace',26,ink,'start');
s+=rect(140,330-w/2,1000,w,copper,0);for(let x=140+w;x<1139;x+=w)s+=line('M'+x.toFixed(1)+' '+(330-w/2)+'v'+w,white,w<40?2:3,'stroke-linecap="butt"');
s+=text(140,414,(wide>.5?'寬 1.0 mm':'寬 0.25 mm')+'，'+q+' 個方塊  /  squares',27,muted,'start');
const V=wide>.5?.025:.1,c=wide>.5?teal:red,b=ease(phase(wide>.5?4:3,900,wide>.5?900:3000));
s+=text(140,476,'用掉的電壓  /  Voltage used',24,muted,'start')+rect(140,492,1000,58,tile,6)+rect(140,492,1000*V/.12*b,58,c,6)+(b===1?(V>.05?text(164,531,V.toFixed(2)+' V',31,white,'start'):text(1120,531,V+' V',31,c,'end')):'')+line('M'+(140+1000*.05/.12)+' 480V562',ink,5)+text(140+1000*.05/.12,590,'上限  Limit 0.05 V',23,ink);
foot=wide>.5?'寬 4 倍，壓降變成 1/4  /  4 times as wide, 1/4 of the drop':'太細，超過上限  /  Too thin, over the limit';
}else if(!on(7)){
// Front first: the parts leave no room. Then the back: the trace takes the shortest way between the same 2 points.
const back=on(6),v=back?ease(phase(6,1700,2600)):0,B=(x,y,w,h,c='#26302f')=>rect(x,y,w,h,c,6);
s+=text(640,256,back?'電路板背面  /  Back of the board':'電路板正面  /  Front of the board',27,ink)+rect(180,276,920,300,back?'#dcc08c':pcb,12);
if(!back){
s+=[[220,310,120,70],[370,300,90,90],[230,420,90,110],[350,430,150,80],[780,300,150,90],[960,310,100,60],[800,430,90,100],[920,410,140,70],[930,510,110,40]].map(([x,y,w,h],i)=>B(x,y,w,h,i%3?'#a9adb0':'#26302f')).join('')+B(530,372,220,112)+text(640,438,'晶片  Chip',26,white);
const q=phase(5,900,1500);if(q)s+=line('M640 326V'+mix(326,366,q),copper,40,'stroke-linecap="butt"')+(q===1?cross(640,372,'#ffd1c9',9)+rect(764,386,200,80,red,10)+text(864,420,'正面放不下',27,white)+text(864,450,'No room here',20,white):'');
}else{
s+=text(370,500,'整片接地的銅',27,'#4a3a1c')+text(370,530,'One sheet of ground copper',20,'#4a3a1c');
if(v)s+=rect(588,276,104,252*v,white,0)+line('M588 276V'+(276+252*v)+'H692V276',red,5)+rect(620,310,40,Math.max(0,212*v-14),copper,0);
if(v===1)s+=text(716,392,'風扇的寬走線',26,brown,'start')+text(716,420,'The fan’s wide trace',20,brown,'start')+text(716,462,'旁邊的銅要讓開 → 缺口',26,red,'start')+text(716,490,'Copper must keep clear: a gap',20,red,'start');
}
s+=rect(560,284,160,42,back?'#efe0c0':'#e9dfd0',8,back?'stroke="'+ink+'" stroke-width="3" stroke-dasharray="7 6"':'')+text(640,313,'電源  Supply',22,ink)+rect(545,528,190,42,back?'#efe0c0':'#e9dfd0',8,back?'stroke="'+ink+'" stroke-width="3" stroke-dasharray="7 6"':'')+text(640,557,'風扇接頭  Fan',22,ink);
foot=back?'解決一個問題，可能帶來另一個  /  Solving one problem may create another':'線的位置，由兩端和零件決定  /  The ends and the parts decide where a trace goes';
}else{
const u=72,X=250;
const row=(y,z,e,seg,c,x0)=>{let x=X+x0*u,o=text(80,y+36,z,29,ink,'start')+text(80,y+66,e,21,muted,'start');seg.forEach(([a,b,w])=>{o+=rect(x+2,y,w*u-4,76,c,6)+text(x+w*u/2,y+36,a,24,white)+text(x+w*u/2,y+62,b,size(b,w*u-10,18),'#f6efe3');x+=w*u});return o};
const sh=on(8)?ease(phase(8,1300,2200)):0,end=mix(12,6,sh),done=sh===1;
s+=row(276,'改板','New board',[['設計','Design',2],['製板','Make',1],['組裝','Build',1],['驗證','Verify',2]],red,0);
s+=row(386,'零件承認','Part approval',[['樣品','Samples',1],['檢查','Checks',1],['可靠度測試','Reliability',4]],teal,mix(6,0,sh));
s+=line('M'+X+' 486H'+(X+12*u),ink,4);for(let i=0;i<=12;i+=2)s+=line('M'+(X+i*u)+' 486v10',ink,3)+text(X+i*u,522,i,23,muted);
s+=line('M'+(X+end*u)+' 262V486',ink,4,'stroke-dasharray="9 8"')+text(X+12*u+16,522,'週 wk',21,muted,'start');
if(done&&!on(9))s+=text(715,304,'樣品第 1 週就到',25,ink,'start')+text(715,332,'第 4 週組裝時用得上',25,ink,'start')+text(715,360,'Samples are ready before assembly',20,muted,'start')+text(715,414,'測的是零件本身，不必等板子',25,teal,'start')+text(715,442,'Tests the part, not the board',20,muted,'start');
if(on(9))s+=fade(9,line('M694 424H790V314H702m16 -12l-16 12l16 12',red,5)+text(812,358,'零件沒通過，板子可能要重改',28,red,'start')+text(812,392,'If the part fails, the board may change',20,red,'start'),500,500);
s+=text(640,574,done?'同時進行，6 週  /  Side by side, 6 weeks':'一件接一件，12 週  /  One after another, 12 weeks',29,done?teal:red);
foot=on(9)?'省下 6 週，也承擔一項風險  /  You save 6 weeks and take on a risk':'不必互相等，才能同時做  /  Run both only if neither has to wait';
}}
if(n===6){
const flow=(d,c,L,rev)=>line(d,c,7)+(reduce?'':line(d,white,3,'stroke-dasharray="4 26" stroke-dashoffset="'+(rev?1:-1)*(Math.floor(clock/40)%30)+'"'));
if(!on(2)){
const v=phase(1,1800,300),q=phase(1,1800,2100);
s+=rect(120,340,210,130,tile)+text(225,402,'晶片 A',31)+text(225,440,'Chip A',23,muted)+rect(950,340,210,130,tile)+text(1055,402,'晶片 B',31)+text(1055,440,'Chip B',23,muted);
s+=line('M330 372H'+mix(330,938,v),red,8)+(v===1?line('M924 358l14 14l-14 14',red,8):'')+text(640,340,'去程  /  Out',28,red);
if(q)s+=line('M950 438H'+mix(950,342,q),teal,8,'stroke-dasharray="16 12"')+(q===1?line('M356 424l-14 14l14 14',teal,8):'')+text(640,490,'回程  /  Back',28,teal);
foot='有去，就一定有回  /  What goes out must come back';
}else if(!on(6)){
// Left: version 1, unbroken ground. Right: version 2, with a gap.
const cut=on(4),v=cut?ease(phase(4,1500,1200)):0,X=130,W=1020,Y=372;
s+=rect(X,262,W,268,'#dcc08c',12)+text(X+24,304,cut?'第 2 版  /  Version 2':'第 1 版  /  Version 1',26,'#4a3a1c','start')+text(X+24,508,'接地的銅片  /  Ground copper',23,'#4a3a1c','start');
if(cut)s+=fade(4,rect(580,262,120,200,white,0)+line('M580 262V462H700V262',red,4)+text(640,302,'缺口  Gap',24,red));
const ret=cut?'M250 '+(Y+18)+'H562V'+mix(Y+18,486,v)+'H718V'+(Y+18)+'H1030':'M250 '+(Y+18)+'H1030';
if(cut&&v>.05)s+='<path d="M562 '+Y+'H718V'+mix(Y+18,486,v)+'H562Z" fill="'+red+'" opacity=".2"/>';
s+=line(ret,teal,7,'stroke-dasharray="14 10" stroke-dashoffset="'+(reduce?0:Math.floor(clock/50)%24)+'"')+line('M250 '+Y+'H1030',red,7)+[250,1030].map(x=>'<circle cx="'+x+'" cy="'+(Y+9)+'" r="17" fill="'+ink+'"/>').join('');
s+=text(430,Y-20,'訊號  Signal',24,red)+text(430,Y+52,'回流  Return current',24,teal);
if(on(3)&&!cut)s+=fade(3,text(640,578,'圍出 20 mm²  /  Loop of 20 mm²',32,teal),500,2600);
if(on(5))s+=fade(5,text(640,578,'只算缺口：20 → 200 mm²，10 倍  /  The gap alone: 10 times',30,red));
foot=on(5)?'2 層板離接地更遠，實際迴路更大  /  With 2 layers the ground is further away, so the loop is bigger still':cut?'過不了缺口，只好繞路  /  It can’t cross, so it goes round':'回流緊貼在訊號下方  /  The return stays right under the signal';
}else if(!on(7)){
const w=(x,r,c)=>[0,1,2].map(i=>{const v=reduce?.25+i*.25:(clock%2400/2400+i/3)%1,R=r+v*90;return '<circle cx="'+x+'" cy="410" r="'+R.toFixed(0)+'" fill="none" stroke="'+c+'" stroke-width="5" opacity="'+(1-v).toFixed(2)+'"/>'}).join('');
s+=rect(300,396,100,20,tile,4,'stroke="'+teal+'" stroke-width="6"')+text(350,500,'迴路小  /  Small loop',28,teal)+text(350,536,'大多互相抵消  /  Mostly cancels out',21,muted);
s+=w(900,90,'#d98a8a')+rect(820,330,160,160,'#f6dfd6',6,'stroke="'+red+'" stroke-width="7"')+text(900,582,'迴路大，像天線  /  Big loop, like an antenna',27,red);
foot='送出雜訊，也接收雜訊  /  Sends out noise and picks it up';
}else{
[['接地有缺口','Gap in the ground'],['電感換了','New inductor'],['風扇線變長','Longer fan cable']].forEach(([z,e],i)=>{const x=80+i*385;s+=fade(7,rect(x,290,350,150,i?'#fbe7c4':'#f6dfd6',14,'stroke="'+(i?amber:red)+'" stroke-width="4"')+text(x+175,358,z,34,i?brown:red)+text(x+175,400,e,24,i?brown:red),400,i?1800+i*700:200)});
s+=fade(7,text(640,508,'3 項一起改了，所以分不出是哪一項',34,ink)+text(640,548,'All 3 changed together, so we can’t tell which one did it',25,muted),500,4200);
foot='假說，還沒證實  /  A hypothesis, not proven';
}}
if(n===7){
if(!on(2)){
const wv=reduce?0:Math.floor(clock/60)%30;
s+=put(110,296,.74,device({soft:true,run:true}))+[0,1,2,3].map(i=>line('M'+(520+i*62+wv)+' '+(360-i*9)+'q'+(20+i*6)+' '+(50+i*9)+' 0 '+(100+i*18),red,6,'opacity="'+(.9-i*.18)+'"')).join('');
s+=rect(880,330,290,170,'#4b4038',18)+rect(906,356,140,60,'#f3ead9',6)+line('M920 400l12 -26l10 30l12 -38l12 34l10 -24l12 30l12 -22l10 14',red,4)+'<circle cx="1110" cy="410" r="36" fill="#a9a39b"/>'+line('M1130 330l34 -66',muted,6)+text(1025,544,'旁邊的收音機',28,ink)+text(1025,576,'A radio nearby',22,muted);
foot='電磁相容  EMC：不干擾別人，也不怕干擾  /  Don’t disturb, don’t be disturbed';
}else if(!on(3)){
// How the number is measured, before the number itself.
const wv=reduce?0:Math.floor(clock/60)%30;
s+=put(90,300,.66,device({soft:true,run:true}))+[0,1,2,3].map(i=>line('M'+(440+i*100+wv)+' '+(372-i*9)+'q'+(16+i*5)+' '+(40+i*9)+' 0 '+(80+i*18),red,6,'opacity="'+(.9-i*.17)+'"')).join('');
s+=line('M960 560V300M905 318H1015M915 352H1005M925 386H995M935 420H985',ink,8)+line('M920 560H1000',ink,8)+text(1040,380,'天線',28,ink,'start')+text(1040,410,'Antenna',21,muted,'start');
s+=line('M400 540H940m-526 -12l-14 12l14 12m512 -24l14 12l-14 12',muted,4)+text(670,576,'3 公尺  /  3 m',24,muted);
s+=fade(2,text(670,262,'電磁場強度，簡稱場強  /  Field strength',29,red)+text(670,294,'單位：每公尺幾微伏特  µV/m',22,muted),500,2400);
foot='在固定距離，量雜訊有多強  /  How strong the noise is at a set distance';
}else if(!on(4)||on(8)){
// The same pre-scan chart is used for every result, in dBµV/m against MHz.
const X=f=>190+(f-30)*3.3,Y=d=>552-(d-15)*7.6,after=on(9)?9:on(8)?8:0,from=after===9?41.5:49.5,to=after===9?42.5:after?41.5:49.5,pk=mix(from,to,after?ease(phase(after,1200,after===9?1600:900)):1),over=pk>43.5,c=over?red:teal;
let d='M'+X(30)+' '+Y(22);for(let f=34;f<=300;f+=4){const z=Math.abs(f-168)<3?pk:23+3*Math.sin(f*.9)+2.5*Math.sin(f*2.3)+(f===240?7:0);d+='L'+X(f).toFixed(1)+' '+Y(z).toFixed(1)}
s+=line('M190 250V552H1100',ink,4)+[20,30,40,50].map(v=>text(174,Y(v)+8,v,22,muted,'end')).join('')+text(178,246,'dBµV/m',20,muted,'end')+[30,88,216,300].map(f=>text(X(f),580,f,21,muted)).join('')+text(1120,580,'MHz',21,muted,'start');
s+=line('M'+X(30)+' '+Y(40)+'H'+X(88)+'V'+Y(43.5)+'H'+X(216)+'V'+Y(46)+'H'+X(300),ink,4,'stroke-dasharray="12 9"')+text(X(262),Y(46)-14,'限值  Limit',24,ink)+line(d,muted,3)+'<circle cx="'+X(168)+'" cy="'+Y(pk)+'" r="11" fill="'+c+'"/>'+text(X(168),580,'168',23,red);
if(!after)s+=fade(3,text(X(168)+24,Y(49.5)+8,'超過限值  Over',30,red,'start'),400,2200)+text(1225,246,'美國 FCC Class B，3 公尺  /  at 3 m',20,muted,'end');
else if(after===8)s+=text(1225,246,'拔掉風扇線  /  Fan cable unplugged',26,teal,'end')+fade(8,text(X(168),Y(43.5)-22,'41.5，低於限值',28,teal),400,2300);
else s+=text(1225,246,'裝回線，加導電布與磁環  /  Cable back, with fixes',25,brown,'end')+fade(9,text(X(168),Y(43.5)-22,'42.5，只差 1 dB',28,red),400,3000)+(on(10)?fade(10,rect(206,250,236,74,red,10)+text(324,284,'只測了 1 台',28,white)+text(324,312,'Only 1 unit tested',22,'#f6dfd6')):'');
foot=on(10)?'低於限值，不等於穩穩通過  /  Under the limit isn’t safely under':on(9)?'有效，但離內部目標 37.5 還差 5 dB  /  It helps, but 5 dB short of our target':after?'線材很可能是出去的路  /  The cable is probably the way out':'每個頻率都有自己的限值  /  Each frequency range has its limit';
}else if(!on(5)){
const v=ease(phase(4,1100,600));
[['限值','Limit',43.5,'150',teal],['第 2 版','Version 2',49.5,'300',red]].forEach(([z,e,a,b,c],i)=>{const y=276+i*130;s+=text(80,y+42,z,31,ink,'start')+text(80,y+74,e,22,muted,'start')+rect(270,y,(i?600:300)*v,88,c,6)+(v===1?text(292,y+55,b+' µV/m',31,white,'start')+text(1190,y+56,a+' dBµV/m',34,c,'end'):'')});
s+=fade(4,text(640,568,'差 6 dB  ≈  2 倍  /  6 dB more is about twice',34,red),500,2600);
foot='用場強比較，6 dB 約是 2 倍  /  For field strength, 6 dB is about twice';
}else if(!on(6)){
const a=reduce?0:Math.floor(clock/30)%100;let d='M'+(470-100+a)+' 440';for(let i=0;i<8;i++)d+='v-100h50v100h50';
s+=rect(110,320,250,150,'#26302f',12)+text(235,388,'晶片',34,white)+text(235,426,'Chip',23,'#d8d2c9')+'<clipPath id="ck"><rect x="470" y="320" width="640" height="140"/></clipPath><g clip-path="url(#ck)">'+line(d,red,7)+'</g>'+line('M370 395H450',ink,5);
s+=text(790,296,'時脈  Clock：24 MHz，每秒 2,400 萬拍',29,red)+text(790,502,'24 million beats a second',22,muted);
s+=text(640,566,'24 MHz 是本案的設定，很常見，但不是規定  /  Our example. Common, not a rule',23,muted);
foot='先找來源：誰一直在快速變化？  /  First the source: what keeps changing fast?';
}else if(!on(7)){
const k=reduce?7:Math.max(1,Math.min(7,Math.floor((ms-at[5]-200)/420)+1));
for(let i=1;i<=7;i++){const x=90+(i-1)*160,a=i<=k,h=a&&i===7;s+=rect(x,340,144,120,h?red:a?'#dbe9e3':tile)+text(x+72,394,i*24,38,h?white:a?teal:edge)+text(x+72,434,'× '+i,24,h?'#f6dfd6':muted)}
s+=text(90,304,'時脈 24 MHz 的整數倍  /  Multiples of the 24 MHz clock',27,ink,'start');
if(k===7)s+=fade(6,text(1122,512,'剛好是 168',30,red)+text(1122,544,'Exactly 168',22,red),400,3000);
foot='有嫌疑，還不是證明  /  A suspect, not proof';
}else{
const w=ease(phase(7,1600,2200)),f=word(7,.45),wv=i=>reduce?.3+i*.25:(clock%2400/2400+i/3)%1;
[['來源','Source','時脈  Clock',red],['路徑','Path',f?'風扇線  Fan cable':'？',f?amber:'#faf6ef'],['受害者','Victim','收音機  Radio',teal]].forEach(([z,e,v,c],i)=>{const x=90+i*390;s+=rect(x,226,320,94,c,12,i===1&&!f?'stroke="'+red+'" stroke-width="4" stroke-dasharray="11 9"':'')+text(x+160,260,z+'  '+e,22,i===1?ink:'#f6efe3')+text(x+160,300,v,29,i===1?ink:white)+(i<2?line('M'+(x+332)+' 273h42m-13 -12l13 12l-13 12',ink,5):'')});
s+=rect(110,376,330,170,pcb,12)+rect(150,410,90,70,'#26302f',6)+text(195,453,'24',28,white)+line('M240 445H300V500H400',copper,6)+text(275,578,'板上的線較短  /  Shorter traces',21,muted);
const P='M440 460C560 380 620 540 740 460S900 440 960 460';
s+=line(P,amber,12,'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-w)+'"'+(w?'':' opacity="0"'));
if(w===1)s+=fan(1030,460,56,spin)+[0,1,2].map(i=>{const v=wv(i);return '<ellipse cx="700" cy="462" rx="'+(150+v*90).toFixed(0)+'" ry="'+(24+v*62).toFixed(0)+'" fill="none" stroke="'+red+'" stroke-width="4" opacity="'+((1-v)*.8).toFixed(2)+'"/>'}).join('')+text(720,578,'風扇線 30 cm，像天線  /  Acts like an antenna',25,red);
foot='再找路徑：雜訊靠什麼出去？  /  Then the path: how does it get out?';
}}
if(n===8){
const opts=[['A','外加對策','Add fixes'],['B','修改 2 層板','Revise 2-layer board'],['C','改回 4 層板','Go back to 4 layers']];
if(!on(3)){
opts.forEach(([l,z,e],i)=>{const x=80+i*385,y=on(2)?250:290,h=on(2)?130:200;s+=rect(x,y,350,h,tile)+'<circle cx="'+(x+48)+'" cy="'+(y+h/2)+'" r="27" fill="'+ink+'"/>'+text(x+48,y+h/2+11,l,31,white)+text(x+92,y+h/2-2,z,30,ink,'start')+text(x+92,y+h/2+30,e,size(e,245,22),muted,'start')});
if(on(2))s+=fade(2,rect(80,414,540,140,'#ece7df')+text(350,470,'已經花掉的錢',32,'#8d857c')+text(350,508,'Money already spent',23,'#8d857c')+line('M190 482H510','#8d857c',3))+fade(2,rect(660,414,540,140,white,14,'stroke="'+red+'" stroke-width="5"')+text(930,470,'接下來要花的錢',32,red)+text(930,508,'What you’ll spend from now on',23,red),500,2400);
foot=on(2)?'只比較還能改變的部分  /  Compare only what you can still change':'先把選項擺在一起  /  Put the options side by side';
}else if(!on(4)){
const cw=92;for(let i=1;i<=12;i++){const x=88+(i-1)*cw,o=i===3||i===7||i===11,z=i===12;s+=rect(x,320,cw-8,110,o?teal:z?red:tile,10)+text(x+42,388,i,36,o||z?white:muted)}
s+=text(88,296,'第幾週  /  Week',25,muted,'start');[3,7,11].forEach(i=>s+=text(130+(i-1)*cw,464,'空檔',25,teal)+text(130+(i-1)*cw,492,'Open',20,teal));
s+=text(1184,536,'客戶要貨  /  Delivery date',26,red,'end')+line('M1142 436V508',red,4);
foot='一次沒通過，就可能遲到  /  One failed test could make you late';
}else if(!on(6)){
s+='<circle cx="270" cy="400" r="96" fill="'+blue+'"/>'+text(270,396,'新電感',32,white)+text(270,432,'New inductor',23,'#e4eefb');
[['臺灣機型','Taiwan model',262],['歐盟機型','EU model',424]].forEach(([z,e,y],i)=>s+=line('M366 '+(i?430:370)+'C470 '+(i?470:330)+' 500 '+(y+65)+' 590 '+(y+65),red,5,'stroke-dasharray="13 10"')+rect(590,y,330,130,tile)+text(755,y+50,z,31)+text(755,y+82,e,22,muted)+text(755,y+115,'已認證  Approved',23,teal));
if(!on(5))s+=fade(4,text(1070,390,'量大，較便宜',30,brown)+text(1070,424,'Bigger order,',22,brown)+text(1070,452,'lower price',22,brown),500,4200);
if(on(5))[['重測？','Retest?'],['申請變更？','Apply for a change?'],['更新文件？','Update documents?']].forEach(([z,e],i)=>s+=fade(5,rect(960,262+i*100,240,88,white,12,'stroke="'+red+'" stroke-width="4" stroke-dasharray="11 9"')+text(1080,300+i*100,z,27,red)+text(1080,332+i*100,e,size(e,216,21),red),400,600+i*600));
foot=on(5)?'由法規人員確認  /  Regulatory staff confirm':'換一顆料，影響好幾個地區  /  One part, several regions';
}else if(!on(8)){
const X=250,u=900/30,v=on(7)?0:phase(6,4200,500),left=on(7)?30:30-Math.floor(v*6+.001)*5;
s+=text(80,338,'舊電感',31,ink,'start')+text(80,370,'Old inductors',20,muted,'start')+rect(X,300,900,84,tile,6);
for(let i=0;i<6;i++)if(left>=(i+1)*5)s+=rect(X+i*5*u+2,300,5*u-4,84,on(7)?'#b9a58f':teal,6);
if(!on(7)){for(let i=0;i<=6;i++)s+=line('M'+(X+900-i*150)+' 384v12',muted,3)+text(X+900-i*150,424,i,24,i<=Math.floor(v*6+.001)?ink:edge);s+=text(X+450,466,'過了幾個月  /  Months',23,muted)+text(640,546,'庫存與在途共 30,000 顆，每月用 5,000 顆  /  30,000 parts, 5,000 a month',27,ink)}
else s+=fade(7,line('M250 300L1150 384M1150 300L250 384',red,8)+text(700,472,'30,000 顆 × NT$6 = NT$180,000',42,red)+text(700,520,'現在全部報廢的損失  /  Cost of scrapping them all now',25,muted),500,700);
foot=on(7)?'新料便宜，也要算舊料  /  Count the old parts too':'舊料還能用 6 個月  /  The old parts will last 6 months';
}else{
const v=[['硬體主管','Hardware lead','設計  Design'],['品質主管','Quality lead','測試與零件  Tests'],['法規人員','Regulatory','適用規定  Rules'],['生管與物管','Planning','切換  Switch'],['有權限的主管','Management','費用  Spending']];
v.forEach(([z,e,d],i)=>{const x=56+i*236;s+=fade(8,rect(x,258,224,150,tile)+text(x+112,300,z,27)+text(x+112,328,e,20,muted)+rect(x+12,346,200,46,white,8)+text(x+112,376,d,size(d,188,22),red)+line('M'+(x+112)+' 408V440H640V462',edge,4),400,300+i*350)});
s+=fade(8,rect(400,462,480,104,red)+text(640,508,'PM：整理成一個建議',32,white)+text(640,545,'One recommendation',24,'#f6dfd6'),500,2700);
foot='每個決定，都有人負責  /  Each decision has an owner';
}}
return wrap(title,s+line('M75 606H1205','#d9cabe',2)+text(640,657,foot,size(foot,1130,28),red));
}
