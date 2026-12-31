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
// The course's product. "now" is the model in production. "next" is the new model with a fan.
const device=(o={})=>{
const led=o.led||'#5fb0ff',glow=o.glow===undefined?1:o.glow;
let s='<ellipse cx="231" cy="338" rx="265" ry="51" fill="url(#shadow)" opacity="'+(o.soft?.35:1)+'"/><g transform="skewY(-5)"><rect x="30" y="332" width="62" height="14" rx="6" fill="#38212a"/><rect x="299" y="332" width="62" height="14" rx="6" fill="#38212a"/><path d="M34 0L87 -23H397Q448 -23 448 28V261Q448 302 417 316L378 333Z" fill="url(#edge)"/><path d="M30 6L81 -20Q87 -23 110 -23H396Q422 -22 433 -9L387 16Z" fill="#fffaef"/><path d="M396 22L427 5M404 305L436 288" stroke="#836554" stroke-width="2"/><g stroke="#594137" stroke-width="5" stroke-linecap="round" transform="translate(413 64) skewY(-24)">'+[0,14,28,42,56,70,84,98].map(y=>'<path d="M0 '+y+'h21"/>').join('')+'</g><rect x="0" y="0" width="400" height="338" rx="44" fill="url(#shell)" stroke="'+(o.soft?'#d9cabe':'#fff3df')+'" stroke-width="3"/><path d="M14 292Q17 325 50 325H351Q381 324 387 297" fill="none" stroke="#bca28d" stroke-width="2"/><rect x="22" y="24" width="356" height="225" rx="28" fill="#100f17" stroke="#d0beab" stroke-width="5"/><rect x="30" y="32" width="340" height="209" rx="21" fill="url(#glass)" stroke="#4d5859" stroke-width="2"/><path d="M53 33H221L86 241H53Q31 241 31 219V54Q31 33 53 33" fill="#fff" opacity=".035"/><rect x="40" y="264" width="194" height="36" rx="5" fill="url(#perfs)"/><circle cx="344" cy="282" r="22" fill="#bca38f"/><circle cx="344" cy="280" r="20" fill="#821936"/><g fill="none" stroke="#fff1cd" stroke-width="3.5" stroke-linecap="round"><path d="M338 274a10 10 0 1 0 12 0M344 269v10"/></g><circle cx="279" cy="282" r="20" fill="'+led+'" opacity="'+.3*glow+'"/><circle cx="279" cy="282" r="10" fill="#6d6864"/><circle cx="279" cy="282" r="10" fill="'+led+'" opacity="'+mix(.3,1,glow)+'"/><circle cx="276" cy="279" r="3.5" fill="#fff" opacity="'+glow+'"/>';
if(o.now)s+='<g stroke="#b7eee0" fill="none" stroke-linecap="round" stroke-width="4"><path d="M303 66q19-17 38 0m-31 8q12-11 24 0m-16 8q4-4 8 0"/></g><g stroke="#f8ca87" stroke-width="5" fill="none"><path d="M78 84a10 10 0 0 1 20 0v39a19 19 0 1 1-20 0Z"/><path d="M88 104v34" stroke-linecap="round"/><circle cx="88" cy="139" r="6" fill="#f8ca87"/></g><text x="120" y="123" font-weight="600" font-size="34" fill="#fff2d9">°C</text><path d="M228 88Q204 119 204 132a24 24 0 0 0 48 0Q252 119 228 88" fill="#93d9d0"/><text x="268" y="133" fill="#b8efe4" font-size="35">%</text><g stroke-width="9" stroke-linecap="round"><path d="M65 184H168M216 184H325" stroke="#425860"/><path d="M65 184H135" stroke="#f4bc6a"/><path d="M216 184H269" stroke="#90dbca"/></g>';
else s+='<text x="58" y="88" font-weight="600" font-size="30" fill="#f8ca87">CO₂</text><text x="54" y="154" font-weight="700" font-size="58" fill="#fff2d9">'+(o.co2||'1,000')+'</text><text x="58" y="192" font-size="27" fill="#b8efe4">ppm</text>'+fan(292,140,56,o.run?spin:20,o.fault?'#f08a8a':o.run?'#93d9d0':'#6f8f93','#fff2d9')+(o.fault?'<path d="M253 101L331 179" stroke="#f08a8a" stroke-width="7" stroke-linecap="round"/>':'');
return s+'</g>'};
const put=(x,y,k,s)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>';
const wrap=(label,s)=>'<svg viewBox="0 0 1280 720" role="img" aria-label="'+label+'">'+defs+s+'</svg>';
// Record cards, shown in scenes 1 and 9.
const record=(y,c,zh,en,a,b,bEn)=>rect(55,y,594,102,white,12,'stroke="#dcc9ba" stroke-width="2"')+rect(55,y+10,6,82,c,0)+text(82,y+38,zh,24,'#321b24','start')+text(82,y+76,en,21,'#725958','start')+text(312,y+64,a,32,'#321b24')+line('M412 '+(y+22)+'v58','#dcc9ba',2)+text(530,y+48,b,31,c)+text(530,y+80,bEn,20,'#725958');
const proto=y=>record(y,teal,'樣機','Prototypes','5 台 × 10 次','50 次都啟動','All 50 starts worked'),
pilot=y=>record(y,red,'試產','Pilot run','40 台','3 台未啟動','3 units failed to start');
if(n===1||n===9){
let s=rect(0,0,1280,720,'url(#paper)',0)+rect(705,0,575,720,'url(#wine)',0)+rect(705,0,575,720,'url(#grid)',0)+'<g fill="none" stroke="#f7cc9c" opacity=".21"><circle cx="994" cy="343" r="253"/><circle cx="994" cy="343" r="268"/><path d="M715 343H1270 M994 68V618" stroke-dasharray="6 12"/></g><path d="M1148 445C1237 445 1191 543 1288 529" stroke="#381629" stroke-width="14" fill="none"/><path d="M1148 442C1237 442 1191 540 1288 526" stroke="#b39484" stroke-width="4" fill="none"/>'+line('M55 92H649M55 632H649',edge,2)+rect(55,42,11,29,'#851d39',0);
let head,sub,label='環境監測器新機型  /  New model';
if(n===1){
s+=text(52,202,'電子學',91,'#321b24','start','font-weight="700"')+text(57,260,'Electronics',43,'#851d39','start','font-family="Georgia,serif" font-style="italic" font-weight="500"');
if(!on(2))s+=text(55,374,'桌上型環境監測器',36,'#321b24','start')+text(57,420,'Desktop environmental monitor',28,'#725958','start','font-weight="500"');
s+=fade(2,proto(284))+fade(3,pilot(394));
[head,sub]=on(4)?['規格更好，為什麼轉不起來？','Better specs. So why won’t the fan start?']:on(3)?['3 台的風扇不轉。','The fan won’t start in 3 units.']:on(2)?['5 台樣機都正常。','All 5 prototypes worked.']:['樣機正常，試產為什麼不轉？','Why won’t the fan start?'];
s+=put(770,200,1,device({run:!on(3),fault:on(3)}));
}else if(!on(4)){
s+=text(55,142,'回到同一份紀錄',34,'#321b24','start')+text(57,176,'Back to the same records',24,'#725958','start','font-weight="500"')+proto(190)+pilot(297);
s+=rect(55,404,594,96,white,12,'stroke="'+amber+'" stroke-width="3"')+text(82,442,on(2)?'替代料的導通電阻':'替代料的規格',24,'#321b24','start')+text(82,478,on(2)?'Replacement: on-resistance':'Replacement: ratings',21,'#725958','start');
s+=on(2)?text(505,444,'50 mΩ',30,brown)+text(505,479,'10 V 時量測  /  at 10 V',21,red):text(505,444,'6 A  ·  50 mΩ',30,brown)+text(505,479,'看起來更好  /  Looks better',21,'#725958');
[head,sub]=on(3)?['在什麼條件下量的？','Under what conditions was that measured?']:on(2)?['數字沒錯，條件不同。','Right figures. Different conditions.']:['還記得這句話嗎？','Remember this claim?'];
if(on(3))s+=text(649,561,'產品 3.3 V',30,red,'end');
s+=put(770,200,1,device({fault:true}));
}else{
const v=phase(4,900,700);label='現有機型  /  Current model';
s+=text(55,170,'換燈很簡單？',62,'#321b24','start','font-weight="700"')+text(57,222,'Just Swap the LED?',34,'#851d39','start','font-family="Georgia,serif" font-style="italic" font-weight="500"');
[['1','換燈很簡單？','Just swap the LED?'],['2','真的導通了嗎？','Is it fully on?'],['3','數字夠準嗎？','Can you trust the number?'],['4','規則寫清楚了嗎？','Is the rule complete?'],['5','可以換料嗎？','Can we use this part?']].forEach((u,i)=>s+=rect(55,254+i*52,594,44,i?'#f5ecdf':red,8)+text(78,284+i*52,u[0],23,i?red:white,'start')+text(112,284+i*52,u[1],23,i?'#321b24':white,'start')+text(630,283+i*52,u[2],20,i?'#725958':'#f6dfd6','end'));
[head,sub]=on(5)?['謝謝收看！','Thank you for watching.']:['從第 1 單元開始  →','Start with lesson 1'];
if(on(5))s+=text(56,664,'案例與數字為教學設計  /  Case and figures created for teaching',18,'#725958','start','font-weight="500"');
if(on(6))s+=text(649,561,'訂閱與分享',30,'#321b24','end')+text(649,604,'Subscribe &amp; share',26,'#725958','end','font-weight="500"');
s+=put(770,200,1,device({now:true,led:v>.5?'#5fb0ff':'#ff5a5f',glow:Math.abs(v*2-1)}));
}
return wrap(head,s+text(55,561,head,38,'#851d39','start')+text(56,604,sub,26,'#725958','start','font-weight="500"')+text(991,664,label,24,white));
}
const title=['','','替代料看起來更好，可以直接換嗎？','只換一顆燈，為什麼變暗了？','顯示到個位數，就準到個位數嗎？','風扇為什麼一直開開關關？','有訊號，就代表完全導通嗎？','這個數字，是在什麼條件下量的？','樣機為什麼沒發現？接下來怎麼辦？'][n],
en=['','','It looks better. Can we just switch?','Why did one new light turn out so dim?','It shows single digits. Is it that accurate?','Why does the fan keep switching on and off?','If there is a signal, is it fully on?','Under what conditions was that measured?','Why did the prototypes miss it? What next?'][n],
unit=[0,0,0,1,3,4,2,2,5][n];
let s=rect(0,0,1280,720,white,0)+rect(55,42,11,29,red,0)+line('M55 92H1225',edge,2)+text(55,157,title,50,ink,'start')+text(57,202,en,28,muted,'start')+(unit?text(1225,202,'單元 '+unit+'  /  Lesson '+unit,23,red,'end'):text(1225,202,'案例  /  Case',23,red,'end')),foot='';
// A transistor drawn as a small three-pin part.
const part=(x,y,c)=>rect(x-46,y-52,92,74,'#2e3438',8)+rect(x-46,y-52,92,18,c,8)+[-28,0,28].map(d=>rect(x+d-5,y+22,10,42,'#a9a39b',2)).join('');
if(n===2){
if(!on(3)){
const v=ease(phase(2,2200)),run=v===1;
s+=put(438,272,.9,device({soft:true,co2:Math.round(mix(700,1000,v)/10)*10>=1000?'1,000':String(Math.round(mix(700,1000,v)/10)*10),run}));
if(run)[0,1,2].forEach(i=>{const d=reduce?20:Math.floor(clock/40)%25;s+=line('M'+(868+d*1.6)+' '+(330+i*52)+'q22 -18 44 0t44 0',teal,5,'opacity="'+(reduce?.8:(1-d/25)*.8).toFixed(2)+'"')});
foot=on(2)?'濃度偏高，風扇自動換氣  /  High CO₂ starts the fan':'開發中的新機型  /  New model in development';
}else if(!on(4)){
s+=put(120,274,.86,device({soft:true,run:true}))+line('M420 385C560 330 620 330 700 372',red,4,'stroke-dasharray="4 11"');
s+=rect(700,270,480,280,tile)+part(815,412,'#7b7f82')+text(1000,350,'電晶體',34,ink)+text(1000,386,'Transistor',25,muted)+rect(885,420,262,92,red,10)+text(1016,458,'缺貨 12 週',30,white)+text(1016,492,'Out of stock',21,'#f6dfd6');
foot='控制風扇的零件  /  The part that switches the fan';
}else{
const cards=[['外形','Package','相同  Same',4,0],['腳位','Pins','相同  Same',4,700],['額定電流','Current rating','3 A → 6 A',5,0],['導通電阻','On-resistance','60 → 50 mΩ',5,1300]];
cards.forEach(([z,e,v,k,w],i)=>{const x=70+i*288,big=on(6)&&!on(7)&&i===3;s+=fade(k,rect(x,250,274,170,big?'#fbe7c4':tile,14,'stroke="'+amber+'" stroke-width="'+(big?6:3)+'"')+text(x+137,292,z,28,muted)+text(x+137,322,e,21,muted)+text(x+137,384,v,size(v,240,35),brown)+(on(7)?tick(x+244,276):''),400,w)});
if(on(6)&&!on(7))s+=fade(6,text(1071,462,'越低越好  /  Lower is better',22,brown));
if(on(7))s+=fade(7,rect(70,450,1138,112,white,14,'stroke="'+red+'" stroke-width="4" stroke-dasharray="13 11"')+text(639,498,'測試條件？',35,red)+text(639,538,'Test conditions?',26,red),500,900);
foot=on(8)?'剩 3 個工作日  /  3 working days to decide':on(7)?'可以直接換嗎？  /  Can we just switch?':'供應商推薦的替代料  /  The supplier’s replacement';
}}
if(n===3){
if(!on(3)){
const v=phase(2,900,1400);
s+=put(120,274,.88,device({soft:true,now:true,led:v>.5?'#3f9bff':'#ef3f45',glow:Math.abs(v*2-1)}));
if(!on(2))s+=rect(700,320,440,170,tile)+text(920,385,'現有機型',34)+text(920,419,'Current model',24,muted)+text(920,464,'已量產  /  In mass production',25,red);
if(on(2))s+=fade(2,rect(650,270,530,118,tile)+text(680,318,'客戶：「把紅燈改成藍燈。」',29,ink,'start')+text(680,358,'Customer: “Make the red light blue.”',22,muted,'start'))+fade(2,rect(720,418,460,118,red)+text(750,466,'產品經理：「沒問題！」',29,white,'start')+text(750,506,'Product manager: “No problem!”',22,'#f6dfd6','start'),500,3800);
foot=on(2)?'只換一顆燈？  /  Just one light?':'團隊以前遇過的事  /  An earlier case';
}else if(!on(7)){
const v=ease(phase(4,1100)),led=mix(2,3,v),X=140,L=1000,w=L*led/3.3,c=v>.5?blue:lamp,late=on(5),d=70*(1-ease(phase(5,700)));
s+=text(X,266+d,'電源 3.3 V  /  Supply',26,ink,'start')+text(X+L,266+d,'限流電阻 130 Ω  Resistor   '+(3.3-led).toFixed(1)+' V',26,muted,'end');
s+=rect(X,286+d,L,86,'#cbbba7',0)+rect(X,286+d,w,86,c,0)+text(X+26,340+d,(v>.5?'藍燈  Blue LED':'紅燈  Red LED')+'   '+led.toFixed(1)+' V',32,white,'start');
if(late&&!on(6))s+=fade(5,text(640,470,'電流 = 電阻上的電壓 ÷ 電阻值',40,red)+text(640,520,'Current = voltage across the resistor ÷ resistance',27,muted),500,600);
if(on(6)){const g=ease(phase(6,1300,300)),row=(y,z,e,mA,vf,c,glow,q)=>text(X,y+20,z,26,ink,'start')+text(X,y+48,e,20,muted,'start')+rect(X+95,y,30*mA*q,44,c,6)+text(570,y+33,'(3.3 − '+vf+') V ÷ 130 Ω '+(mA===10?'= 10 mA':'≈ 2.3 mA'),30,c,'start')+'<circle cx="1160" cy="'+(y+22)+'" r="'+mix(20,40,glow)+'" fill="'+c+'" opacity="'+mix(.1,.28,glow)+'"/><circle cx="1160" cy="'+(y+22)+'" r="19" fill="'+c+'" opacity="'+mix(.3,1,glow)+'"/>';
s+=row(418,'紅燈','Red',10,'2.0',lamp,1,1)+fade(6,text(570,592,'以固定的順向電壓估算  /  Estimate with fixed forward voltage',19,muted,'start')+row(510,'藍燈','Blue',2.3,'3.0',blue,.05,g))}
foot=on(6)?'燈可能沒問題，是電路不適合它  /  The LED may be fine. The circuit isn’t.':late?'電阻沒換，都是 130 Ω  /  Same 130 Ω resistor':v>.5?'留給電阻的電壓變少了  /  Less voltage left for the resistor':'紅燈  Red LED     2.0 V + 1.3 V = 3.3 V';
}else{
s+='<circle cx="640" cy="302" r="66" fill="'+blue+'" opacity=".18"/><circle cx="640" cy="302" r="36" fill="'+blue+'"/>'+text(735,296,'改一顆燈',30,ink,'start')+text(735,328,'Change one LED',22,muted,'start');
[['庫存','Stock','舊料怎麼用完？'],['重工','Rework','做好的要改嗎？'],['物料清單','BOM','從哪一版開始？']].forEach(([z,e,q],i)=>{const x=90+i*380;s+=fade(7,line('M640 372V393H'+(x+170)+'V416',edge,4)+box(x,416,340,150,z,e,q,tile,red,muted,33),450,900+i*650)});
foot='量產後，影響不只一顆燈  /  It’s more than one LED';
}}
if(n===4){
if(!on(3)){
const names=[['空氣','Air'],['感測器','Sensor'],['放大','Amplify'],['濾波','Filter'],['轉成數字','ADC'],['螢幕','Display']];
const step=on(2)?Math.min(5,reduce?5:Math.floor((ms-at[1])/1050)):0;
names.forEach(([z,e],i)=>{const x=62+i*196,a=i<=step;s+=rect(x,350,172,136,a?(i===step?red:teal):tile)+text(x+86,415,z,30,a?white:muted)+text(x+86,454,e,23,a?white:muted);if(i<5)s+=line('M'+(x+177)+' 418h12m-6 -6l6 6l-6 6',i<step?teal:edge,4)});
s+=text(148,328,'濃度  Level',22,muted)+text(638,328,'電壓  Voltage',22,muted)+text(1030,328,'數字  Number',22,muted);
foot=on(2)?'數字要經過好幾站  /  The number passes through several steps':'風扇怎麼知道該啟動？  /  How does the fan know when to start?';
}else if(!on(4)){
s+=box(110,280,480,230,'樣機','Prototype','1,003 ppm',tile,ink)+fade(3,box(690,280,480,230,'參考儀器','Reference instrument','1,040 ppm',tile,teal),500,3300);
s+=fade(3,'<circle cx="640" cy="395" r="50" fill="'+red+'"/>'+text(640,414,'?',54,white),500,5200);
foot='同一個地方，差了 37 ppm  /  37 ppm apart';
}else if(!on(5)){
s+=text(640,268,'解析度  /  Resolution',32);
s+=line('M150 470H1130',ink,4);
for(let i=0;i<=8;i++)s+=line('M'+(160+i*120)+' 470v-'+(i%2?38:64),ink,4);
s+=rect(520,392,120,78,'#e9bf77',0)+line('M520 372V340H640V372',red,5)+text(580,322,'約 0.8 ppm',34,red)+text(640,532,'能分辨的最小一格  /  The smallest step',25,muted);
foot='格子細，不等於準  /  Fine steps aren’t the same as accurate';
}else if(on(7)){
const x=v=>140+(v-940)*8.2,k=reduce?5:Math.min(5,Math.floor((ms-at[6])/650)+1),vals=[1012,988,1005,995,1000];
s+=text(640,256,'重複讀 5 次  /  Repeat 5 times',32)+line('M120 440H1160',ink,4);
for(let v=940;v<=1060;v+=10)s+=line('M'+x(v)+' 440v-'+(v%50?12:22),ink,3);
vals.slice(0,k).forEach((v,i)=>s+='<circle cx="'+x(v)+'" cy="'+(400-i%2*34)+'" r="12" fill="'+teal+'"/>');
s+=line('M'+x(1040)+' 440V326',red,6)+text(x(1040)+12,316,'參考 1,040',27,red);
if(k===5)s+=fade(7,line('M'+x(1000)+' 440V326',ink,6)+text(x(1000)-12,316,'平均 1,000  Average',27,ink)+line('M'+(x(1000)+8)+' 472H'+(x(1040)-8)+'m-14 -10l14 10l-14 10',red,5)+text(x(1020),512,'還差 40 ppm',30,red),500,3600)+fade(7,text(640,562,'品管用抽樣和統計檢定判斷差異  /  Quality teams use sampling and statistical tests',25,muted),500,4600);
foot='多讀幾次，才分得出跳動與偏差  /  Repeat to separate noise from offset';
}else{
const x=v=>140+(v-940)*8.2,g=ease(phase(5,1300,900));
s+=text(640,256,'準確度 ±50 ppm  /  Accuracy',32);
s+=rect(x(1003-50*g),350,x(1003+50*g)-x(1003-50*g),110,'#bcd8cf',0)+line('M120 460H1160',ink,4);
for(let v=940;v<=1060;v+=10)s+=line('M'+x(v)+' 460v-'+(v%50?16:30),ink,3);
s+=line('M'+x(1003)+' 460V330',ink,6)+text(x(1003),318,'顯示 1,003',28,ink);
s+=line('M'+x(1040)+' 460V330',red,6)+text(x(1040),318,'參考 1,040',28,red);
if(on(6))s+=fade(6,text(x(953),502,'953',32,teal)+text(x(1053),502,'1,053',32,teal)+text(640,545,'真實值可能的範圍  /  Where the true value could be',25,teal));
foot=on(6)?'在規格內，不代表沒有差異  /  Within spec doesn’t mean no difference':'讀值離真實值多近  /  How close it is to the true value';
}}
if(n===5){
if(!on(2)||on(6)){
const done=on(6);
s+=rect(110,256,1060,done?130:220,tile)+rect(110,256,10,done?130:220,red,0);
if(!done)s+=text(150,310,'產品需求  /  Requirement',24,muted,'start')+'<text x="150" y="378" font-size="42" fill="'+ink+'">濃度<tspan fill="'+red+'">太高</tspan>時，風扇自動開啟。</text>'+'<text x="150" y="430" font-size="28" fill="'+muted+'">When the level is <tspan fill="'+red+'">too high</tspan>, the fan turns on.</text>';
else{s+=text(150,310,'達 1,000 ppm 開啟，降到 800 ppm 關閉。',36,ink,'start')+text(150,354,'On at 1,000 ppm, off at 800 ppm.',25,muted,'start');
[['感測器故障時？','Sensor failure?',0],['有人按手動鍵時？','Manual button?',2300]].forEach(([z,e,w],i)=>s+=fade(6,rect(110+i*540,414,520,140,white,14,'stroke="'+red+'" stroke-width="4" stroke-dasharray="13 11"')+text(370+i*540,478,z,34,red)+text(370+i*540,520,e,25,red),500,w))}
foot=done?(on(7)?'沒寫到的，工程師只能猜  /  Unwritten rules become guesses':'還有哪些情況沒寫？  /  Which cases are missing?'):'多高才算「太高」？  /  How high is “too high”?';
}else{
const vals=[990,1010,995,1005,985],two=on(4),Y=v=>332-(v-1000)*5,X=i=>330+i*170;
const k=two?5:3,play=on(5)||on(3)&&!two,shown=play?Math.min(5,Math.floor(phase(k,3600,400)*5+.001)):0;
s+=two?rect(230,332,890,128,'#efe4d3',0):'';
s+=line('M230 332H1120',red,4,'stroke-dasharray="11 8"')+text(215,341,'1,000',27,red,'end')+text(1135,341,two?'開  On':'門檻',25,red,'start');
if(!two)s+=text(1135,368,'Threshold',19,red,'start');
if(two)s+=line('M230 460H1120',teal,4,'stroke-dasharray="11 8"')+text(215,469,'800',27,teal,'end')+text(1135,469,'關  Off',25,teal,'start')+line('M222 412l16 -9m-16 20l16 -9',muted,3)+text(675,442,'中間維持原狀  /  No change in between',24,brown);
let state=0,count=0,prev=null;
for(let i=0;i<shown;i++){const v=vals[i],nx=two?(v>=1000?1:v<=800?0:state):(v>=1000?1:0),sw=nx!==state;count+=sw;state=nx;
if(prev!==null)s+=line('M'+X(i-1)+' '+Y(prev)+'L'+X(i)+' '+Y(v),muted,3);prev=v;}
for(let i=0,st=0;i<shown;i++){const v=vals[i];st=two?(v>=1000?1:v<=800?0:st):(v>=1000?1:0);
s+='<circle cx="'+X(i)+'" cy="'+Y(v)+'" r="10" fill="'+ink+'"/>'+text(X(i),v>=1000?Y(v)-20:Y(v)+(two?28:38),v.toLocaleString('en-US'),two?21:25)+rect(X(i)-78,490,156,62,st?teal:'#d9cfc2',8)+text(X(i),531,st?'開  On':'關  Off',27,st?white:muted)}
if(play)s+=text(215,531,'風扇  Fan',25,ink,'end');
if(play)s+=text(1225,531,count+' 次',34,red,'end');
foot=on(5)?'切換 1 次  ·  遲滯  /  Switches once  ·  Hysteresis':two?'2 個門檻  /  2 thresholds':on(3)?'切換 '+count+' 次  /  Switches: '+count:'韌體設定的門檻  /  Threshold set in the firmware';
}}
const drop=(x,a,b,c)=>[0,.5].map(o=>{const v=reduce?.5+o/2:(clock%800/800+o)%1,y=mix(a,b,v);return '<path d="M'+(x-17)+' '+(y-10)+'h34l-17 20Z" fill="'+c+'"/>'}).join('');
const circ=(x,w,o={})=>{const c=w?teal:edge,q=w||4,f=o.fan!==false;
return text(x,250,o.top||'5 V',27,ink)+line('M'+x+' 262V'+(f?278:404),c,q,'stroke-linecap="butt"')+(f?fan(x,322,44,w>8?spin:20,w>8?teal:'#9c948b')+line('M'+x+' 366V404',c,q,'stroke-linecap="butt"'):'')+(o.gap?cross(x,438,red,8):rect(x-80,404,160,68,ink,10)+text(x,434,'電晶體',25,white)+text(x,460,'Transistor',19,'#d8d2c9'))+line('M'+x+' 472V556',c,q,'stroke-linecap="butt"')+line('M'+(x-34)+' 560h68',ink,6)+(w>8?drop(x,484,544,teal):'')};
if(n===6){
// One drawing for the whole scene: the signal comes in from the left, the fan current runs from top to bottom.
if(!on(4)){
const go=on(2)?phase(2,900,2300):0,sig=phase(1,1200,2600),x=760;
s+=rect(90,373,290,130,tile)+text(235,427,'微控制器',32)+text(235,465,'Microcontroller',24,muted);
s+=line('M380 438H'+mix(380,x-82,sig),red,4)+text(530,420,'3.3 V',30,red)+text(530,474,'控制訊號',26,red)+text(530,502,'Control signal',20,red);
s+=circ(x,go?16*go:0,{gap:!on(2)})+text(x+62,318,'風扇',28,ink,'start')+text(x+62,348,'Fan',21,muted,'start');
if(on(2))s+=fade(2,text(x+96,432,'只是開關',28,ink,'start')+text(x+96,461,'Just a switch',21,muted,'start')+text(x+40,516,'推動風扇的電流',28,teal,'start')+text(x+40,548,'電源 → 風扇 → 電晶體 → 接地',22,teal,'start')+text(x+40,577,'The current that drives the fan',20,teal,'start'),500,2300);
foot=on(3)?'像水龍頭，小訊號控制大電流  /  Like a tap: small signal, large current':on(2)?'訊號不推風扇，只負責開關  /  The signal only works the switch':'3.3 V 代表「開」，但推不動風扇  /  3.3 V means “on”, but can’t drive a fan';
}else if(!on(5)){
const v=ease(phase(4,2000,300)),e=phase(4,600,2300),x=760;
s+=text(90,352,'控制電壓  /  Control voltage',27,ink,'start')+rect(90,408,560,60,tile,0)+rect(90,408,360*v,60,red,0)+line('M650 438H'+(x-82),red,4)+line('M450 390V486',ink,5)+text(450,522,'閾值電壓',30,red)+text(450,552,'Threshold voltage',22,red);
s+=circ(x,e?3:0)+text(x+62,318,'風扇還不會轉',27,ink,'start')+text(x+62,348,'Fan not turning',21,muted,'start');
if(e)s+=fade(4,text(x+40,512,'只有一點點電流',28,teal,'start')+text(x+40,544,'Only a trickle',21,teal,'start'),500,2300);
foot='達到閾值，才剛開始導通  /  At the threshold, it only just starts to conduct';
}else if(!on(6)){
const v=ease(phase(5,900,3200));
s+=circ(280,1.5,{fan:false,top:'測閾值  /  Threshold test'})+text(306,336,'0.25 mA',38,red,'start');
s+=circ(860,v?16*v:0,{top:'風扇啟動  /  Starting the fan'})+text(930,336,'500 mA',38,teal,'start');
if(v===1)s+=text(570,424,'× 2,000',54,red)+text(570,462,'差了 2,000 倍',26,red);
foot='同樣叫「導通」，電流差很多  /  Both “conduct”, at very different currents';
}else{
[['關閉','Off',0,'沒有訊號','No signal',muted],['剛開始導通','Starting',3,'剛到閾值','At threshold',red],['完全導通','Fully on',16,'電壓夠高','High enough',teal]].forEach(([z,e,w,q,r,c],i)=>{const x=250+i*390;
s+=(i===1?rect(x-200,216,384,380,'#f7efe3',12):'')+line('M'+(x-176)+' 438H'+(x-82),i?red:edge,4)+circ(x,w)+text(x-94,482,q,22,i?red:muted,'end')+text(x-94,508,r,17,i?red:muted,'end')+text(x+58,318,z,23,c,'start')+text(x+58,346,e,20,muted,'start')});
foot='剛開始導通  ≠  完全導通  /  Starting isn’t fully on';
}}
if(n===7){
if(!on(4)){
const open=on(2),v=ease(phase(2,900,900)),w=on(3);
[['原料','Original','60 mΩ','2.5 V',teal],['替代料','Replacement','50 mΩ','10 V',brown]].forEach(([z,e,r,q,c],i)=>{const y=312+i*128;
s+=rect(80,y,1120,112,tile)+rect(80,y,10,112,i?amber:teal,0)+text(120,y+52,z,32,c,'start')+text(120,y+86,e,23,muted,'start')+text(520,y+72,r,44,c)+(open?'<g opacity="'+v+'">'+rect(760,y+12,420,88,w?red:'#e3d6c4',8)+text(970,y+71,w?q:'?',42,w?white:muted)+'</g>':'')});
s+=text(520,266,'導通電阻上限',27)+text(520,296,'Maximum on-resistance',21,muted);
if(open)s+='<g opacity="'+v+'">'+text(970,266,'在多少控制電壓下保證？',27,red)+text(970,296,'Guaranteed at what control voltage?',21,red)+'</g>';
else s+=fade(1,tick(650,494,teal,7)+text(680,503,'看起來較好  /  Looks better',24,teal,'start'),500,5200);
foot=w?'保證的條件不同，不能直接比  /  Different conditions, no direct comparison':open?'保證值一定附帶條件  /  Every guarantee has a condition':'越低，浪費的電壓越少  /  Lower means less voltage lost';
}else if(!on(9)){
// One idea per chart: first the guaranteed voltage, then the threshold.
const th=on(5),max=th?5:10,u=900/max,x=v=>230+v*u,g=ease(phase(th?5:4,900,300)),show=th?on(6):true;
s+=text(640,250,th?'閾值電壓：剛開始導通的電壓  /  Threshold voltage':'要多少控制電壓，才有保證？  /  Voltage needed for the guarantee',28,ink);
for(let v=0;v<=max;v+=th?1:2)s+=line('M'+x(v)+' 540v10',muted,3)+text(x(v),577,v+' V',21,muted);
s+=line('M230 540H1130',muted,3);
(th?[['原料','Original',.6,1.2,teal,'#a9cfc5','0.6–1.2 V','打得開  /  Opens'],['替代料','Replacement',2,4,brown,'#efc987','2.0–4.0 V','不一定打得開  /  May not open']]:[['原料','Original',0,2.5,teal,'#a9cfc5','2.5 V','3.3 V 足夠  /  Enough'],['替代料','Replacement',0,10,brown,'#efc987','10 V','3.3 V 沒有保證  /  No guarantee']]).forEach(([z,e,a,b,c,l,t,q],i)=>{const y=th?300+i*116:314+i*112,W=(b-a)*u*g;
s+=text(56,y+28,z,29,c,'start')+text(56,y+56,e,20,muted,'start')+rect(x(a),y,W,64,l,6);
if(g===1)s+=text(th?i?x(2.62):x(.9):i?x(6.6):x(1.25),th?i?y-9:y+92:y+42,t,th?25:28,c);
if(!th&&g===1)s+=fade(4,i?cross(x(3.3)+44,y+86,red)+text(x(3.3)+68,y+95,q,25,red,'start'):tick(x(3.3)+36,y+32,teal,6)+text(x(3.3)+62,y+42,q,25,teal,'start'),500,1500+i*900);
if(th&&!i&&show)s+=fade(6,tick(x(3.3)+36,y+32,teal,6)+text(x(3.3)+62,y+30,'每一顆都打得開',25,teal,'start')+text(x(3.3)+62,y+57,'Every part opens',19,teal,'start'),500,900);
if(th&&i&&g===1)s+=fade(5,text(x(4)+18,y+28,'較高，也較寬',26,brown,'start')+text(x(4)+18,y+56,'Higher and wider',20,brown,'start'),500,3800);
// 3 example parts. The line from each dot to 3.3 V shows how far the signal is above that part's threshold.
if(th&&i&&on(7))[[2.3,'開得大','Opens wide',teal,7,1500],[2.98,'只開一點','A little',brown,7,3600],[3.76,'打不開','Won’t open',red,8,200]].forEach(([v,zh,en,co,k,w],m)=>{const Y=y+14+m*18;s+=fade(k,(v<3.3?line('M'+x(v)+' '+Y+'H'+(x(3.3)-5),co,5):'')+'<circle cx="'+x(v)+'" cy="'+Y+'" r="8" fill="'+co+'"/>'+text(x(v),y+88,zh,23,co)+text(x(v),y+107,en,16,co),400,w)});
});
if(show)s+=line('M'+x(3.3)+' 300V540',red,6)+text(x(3.3)+12,292,'產品 3.3 V  /  Our product',25,red,'start');
foot=th?(on(8)?'閾值高過 3.3 V，就打不開  /  Above 3.3 V, it won’t open':on(7)?'高出越多，開得越大，電阻越小（示意）  /  Further above, wider open (illustration)':show?'3.3 V 高出原料的閾值很多  /  Well above the original’s threshold':'替代料的閾值範圍不同  /  The replacement’s range is different'):'電路沒改，仍是 3.3 V  /  Same circuit, still 3.3 V';
}else if(!on(10)){
s+=text(430,270,'要比對什麼',24,muted)+text(735,270,'原料  Original',24,teal)+text(1020,270,'替代料  Replacement',24,brown);
[['閾值電壓','Threshold voltage','0.6–1.2 V','2.0–4.0 V'],['保證導通電阻的控制電壓','Voltage where on-resistance is guaranteed','2.5 V','10 V'],['我們的控制電壓','Our control voltage','3.3 V','3.3 V']].forEach(([z,e,a,b],i)=>{const y=290+i*100;s+=fade(9,rect(80,y,1120,88,i<2?tile:white,12,i<2?'':'stroke="'+edge+'" stroke-width="3"')+text(110,y+38,z,28,ink,'start')+text(110,y+68,e,21,muted,'start')+text(735,y+56,a,33,i<2?teal:ink)+text(1020,y+56,b,33,i<2?red:ink),400,i*500)});
foot='換料必問這 2 項  /  2 things to ask about any replacement';
}else if(!on(11)){
const x=640;
s+=rect(75,373,240,130,tile)+text(195,427,'微控制器',30)+text(195,463,'Microcontroller',23,muted)+line('M315 438H'+(x-82),red,4)+text(436,420,'3.3 V',32,red)+text(436,474,'只負責打開開關',25,red)+text(436,502,'Only works the switch',20,red);
s+=circ(x,16*phase(10,900,2200))+fade(10,text(x+66,316,'5 V 推動風扇',32,teal,'start')+text(x+66,350,'5 V drives the fan',23,teal,'start')+text(x+96,432,'開關',28,ink,'start')+text(x+96,461,'The switch',21,muted,'start'),500,2800);
foot='2 種電壓，走 2 條路  /  2 voltages, 2 separate paths';
}else{
// Same circuit twice: what the transistor takes is what the fan loses.
const col=(k,end,x,w,zh,en,use,get,ok,wait,wait2)=>{const c=ok?teal:red,X=x+100;return fade(k,(ok?'':rect(x-190,216,590,384,'#f7efe3',12))+text(x-172,250,zh,27,c,'start')+text(x-172,280,en,20,muted,'start')+line('M'+(x-172)+' 438H'+(x-82),red,4)+text(x-128,424,'3.3 V',22,red)+circ(x,w),300)
+fade(k,text(X,424,'電晶體用掉',23,ink,'start')+text(X,450,'Transistor takes',18,muted,'start')+text(X+165,452,use,36,ok?ink:red,'start')+text(X,480,ok?'電阻小  Low resistance':'電阻大  High resistance',21,c,'start'),400,wait)
+fade(end,text(X-34,306,'風扇得到',23,ink,'start')+text(X-34,332,'Fan gets',18,muted,'start')+text(X+90,336,get,42,c,'start'),400,wait2)
+fade(end,text(X-34,514,'5 V − '+use+' = '+get+(ok?' &gt; 4.5 V':' &lt; 4.5 V'),25,c,'start')+(ok?tick(X-18,540,teal,6):cross(X-20,540,red,6))+text(X+8,550,ok?'轉得動  Starts':'轉不動  Won’t start',26,c,'start')+text(X-34,584,'風扇規格：至少 4.5 V  /  Fan spec: 4.5 V',17,muted,'start'),400,wait2+800)};
s+=col(11,11,240,16,'正常樣機','Good unit','0.15 V','4.85 V',true,3400,5200)+col(12,13,845,8,'異常機','Failed unit','1.2 V','3.8 V',false,2600,200);
foot=on(13)?'電晶體用掉越多，風扇得到越少  /  The more it takes, the less the fan gets':on(12)?'案例量測結果，原因還沒證實  /  Measured, but the cause isn’t proven':'案例量測結果  /  Case measurements';
}}
if(n===8){
if(!on(3)){
const v=ease(phase(2,1500,300));
for(let u=0;u<5;u++){if(v>0)s+='<g opacity="'+v.toFixed(2)+'">'+rect(86+u*226,262,204,290,tile)+text(188+u*226,496,'第 '+(u+1)+' 台',28)+text(188+u*226,530,'10 次  /  10 starts',20,muted)+'</g>';
for(let i=0;i<10;i++){const k=u*10+i,a=[230+k%10*91,284+Math.floor(k/10)*56],b=[132+u*226+i%3*56,300+Math.floor(i/3)*44];if(i===9)b[0]=188+u*226;s+=tick(mix(a[0],b[0],v),mix(a[1],b[1],v),teal,6)}}
foot=on(2)?'50 次啟動 = 5 台 × 10 次  /  50 starts, only 5 units':'50 次都成功  /  All 50 starts worked';
}else if(!on(5)){
s+=box(100,280,500,240,'假設每台出問題的機率','Suppose each unit’s chance of failing is','7.5%',tile,ink);
if(on(4))s+=line('M618 400h42m-14 -14l14 14l-14 14',red,6)+fade(4,hot(680,280,500,240,'抽 5 台，全部正常的機率','Chance that all 5 work','約 68%'));
if(on(4))s+=text(930,556,'0.925 × 0.925 × 0.925 × 0.925 × 0.925',23,muted);
foot='教學估算，假設各台互不影響  /  Teaching estimate, units independent';
}else if(!on(7)){
[['樣機','Prototypes','5 台','25°C','0 台未啟動  /  0 failed',2],['試產','Pilot run','40 台','10°C','3 台未啟動  /  3 failed',0]].forEach(([z,e,a,t,r,q],i)=>{const y=296+i*120,h=i&&on(6);s+=rect(80,y,1120,104,tile)+text(110,y+48,z,31,ink,'start')+text(110,y+80,e,22,muted,'start')+text(455,y+64,a,32)+rect(600,y+12,210,80,h?red:'#e3d6c4',8)+text(705,y+65,t,38,h?white:ink)+text(1005,y+64,r,30,i?red:teal)});
s+=text(455,280,'台數  Units',22,muted)+text(705,280,'溫度  Temperature',22,muted)+text(1005,280,'結果  Result',22,muted);
if(on(6))s+=fade(6,text(640,566,'異常機的閾值：還沒量  /  Thresholds of the failed units: not measured',24,red));
foot=on(6)?'閾值較高？低溫？都還是假說  /  Higher threshold? Cold? Still hypotheses':'台數和溫度都不同  /  Units and temperature both changed';
}else if(!on(8)){
s+=rect(80,258,1120,196,tile)+text(110,310,'同一批 40 台（替代料）',29,ink,'start')+text(110,344,'Same 40 pilot units',22,muted,'start');
s+=hot(480,276,340,160,'25°C','Next step','還沒測試  Not tested')+box(840,276,340,160,'10°C','Pilot result','3 / 40','#e3d6c4',ink);
s+=rect(80,472,1120,92,white,14,'stroke="'+edge+'" stroke-width="3"')+text(110,512,'原料',27,ink,'start')+text(110,542,'Original part',21,muted,'start')+text(1010,528,'10°C  還沒測試  Not tested',27,muted);
foot='只改變溫度，其他都相同  /  Change only the temperature';
}else{
const X=560,w=48,g=ease(phase(8,1500,900));
[['等原料','Wait for the original',12,'#b9a58f'],['修改電路','Change the circuit',6,amber],['另找一顆料','Find another part',4,teal]].forEach(([z,e,k,c],i)=>{const y=280+i*84;s+=text(80,y+30,z,29,ink,'start')+text(80,y+60,e,21,muted,'start')+rect(X,y+6,w*k*g,52,c,6)+(g===1?text(X+18,y+42,k+' 週  weeks',26,k===12?ink:c===amber?ink:white,'start'):'')});
s+=line('M'+(X+8*w)+' 264V534',red,5,'stroke-dasharray="10 8"')+text(X+8*w,254,'第 8 週出貨  /  Ship in week 8',23,red);
if(on(9))s+=fade(9,rect(80,540,545,52,tile,10)+text(352,575,'硬體主管：料件  /  Hardware lead: part',24,ink)+rect(655,540,545,52,tile,10)+text(927,575,'專案主管：時程  /  Project lead: schedule',24,ink));
foot=on(9)?'誰核准，要說清楚  /  Be clear about who decides':'比較時程、費用和風險  /  Compare time, cost and risk';
}}
return wrap(title,s+line('M75 606H1205','#d9cabe',2)+text(640,657,foot,28,red));
}
