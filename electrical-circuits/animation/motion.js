"use strict";
function frameAt(ms,reduce=false){
const scene=[0,21000,57000,99000,141000,197000,248000,311000,353000].filter(t=>ms>=t).length;
const ink='#252f34',red='#861c38',teal='#11685f',muted='#625952',tile='#f2e9dc',white='#fffdf7';
const rect=(x,y,w,h,c=tile,r=14)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>',
line=(d,c=ink,w=4,more='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" '+more+'/>',
text=(x,y,s,z=32,c=ink,a='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'" text-anchor="'+a+'">'+s+'</text>',
phase=(at,d=700)=>ms<at?0:reduce?1:Math.min(1,(ms-at)/d),
box=(x,y,w,title,value,on=false)=>rect(x,y,w,155,on?red:tile)+text(x+w/2,y+52,title,Math.min(28,Math.floor((w-18)/[...title].reduce((n,c)=>n+(c.charCodeAt(0)>255?1:.6),0))),on?white:muted)+text(x+w/2,y+115,value,Math.min(38,Math.floor((w-22)/[...value].reduce((n,c)=>n+(c.charCodeAt(0)>255?1:.61),0))),on?white:ink);
if(scene===1||scene===9){
let [at,file]=[[0,'intro'],[3000,'off'],[4600,'boot'],[6134,'report'],[14791,'decide'],[353000,'recap'],[367988,'label'],[373044,'lesson']].filter(v=>v[0]<=ms).pop();
return file;
}
let title=['','','展示時發生了什麼事？','標籤和讀值各代表什麼？','只關掉螢幕，其他功能呢？','螢幕調亮後，電還夠用嗎？','電壓降到多低？持續多久？','怎麼知道是換供電零件才改善？','審查會上，你會怎麼建議？'][scene],
en=['','','What happened during the demo?','Rating or reading?','What if the display is off?','Can we power a brighter display?','How low, and for how long?','Did the new power component help?','What would you recommend?'][scene];
let s=rect(0,0,1280,720,white,0)+rect(55,42,11,29,red,0)+line('M55 92H1225','#cfb9ab',2)+text(55,157,title,53,ink,'start')+text(57,204,en,29,muted,'start'),foot='';
if(scene===2){
if(ms<31532){
['感測器 · Sensor','控制器 · Controller','螢幕 · Display','無線 · Radio'].forEach((n,i)=>s+=box(75+i*288,310,266,n,[40,120,180,60][i]+' mA',(ms>=26068&&i===2)||(ms>=28500&&i===3)));
foot='一般模式估算  /  Normal operation     400 mA';
}else{
s+=box(80,310,535,'展示紀錄  /  Demo',ms<35400?'螢幕熄滅  ·  Screen off':'自己重新開機  ·  Restart',true);
if(ms>=41413)s+=box(660,310,535,'無線紀錄  /  Radio','傳送資料  ·  Sending data');
foot=ms>=51135?'距審查會還有 3 個工作日  /  3 working days to prepare':ms>=45954?'紀錄時間未同步，先後順序未知  /  Clocks not aligned': '';
}}
if(scene===3){
s+=box(76,300,346,'電源標籤  /  Rating','5 V  ·  1 A',ms<63550||ms>=79612&&ms<83706);
if(ms>=63550)s+=box(452,300,373,'測試紀錄  /  Reading',ms<87658?'0.40 A':'0.40 A = 400 mA',ms<79612||ms>=83706&&ms<93338);
if(ms>=93338)s+=box(855,300,350,'待確認  /  Check','模式與量測點',true);
foot=ms>=93338?'螢幕有開嗎？量的是哪裡？  /  Display on? Measured where?':ms>=83706?'實際用量取決於操作模式  /  Current varies with use':ms>=69800?'電壓  Voltage  ·  V                 電流  Current  ·  A':'';
}
if(scene===4){
const open=ms>=128427,active=ms>=111303&&!open;
s+=line('M110 275H1080 M110 535H1080')+text(78,286,'+')+text(78,545,'−');
[300,560,820,1080].forEach((x,i)=>{
let cut=open&&i===2;
s+=line('M'+x+' 275'+(cut?'v16 m0 48 l32 -35 M'+x+' 339V535':'V535'),i===2?red:ink,i===2?7:4);
});
if(active){
let f=ms<115605?0.5*phase(111303,3500):0.5+0.5*phase(115605,3400);
s+=line('M110 275H820V535H110',teal,10,'pathLength="1" stroke-dasharray="'+f+' 1"');if(ms>=112200)s+=text(480,286,'▶',35,teal);
if(ms>=117500)s+=text(480,546,'◀',35,teal);
}
['感測 Sensor','控制 Control','螢幕 Display','無線 Radio'].forEach((n,i)=>s+=box(190+i*260,352,220,n,[40,120,open?0:180,60][i]+' mA',i===2&&!open));
foot=open?(ms<133696?'其他 3 路不變，合計多少？  /  Other branches unchanged':'400 mA − 180 mA = 220 mA'):'合計  /  Total     400 mA';
}
if(scene===5){
let after=ms>=178175;
s+=text(90,275,'額定供電能力  /  Rated current',28,ink,'start')+text(1190,275,'1 A = 1,000 mA',31,ink,'end')+rect(90,313,1100,75,tile,0)+rect(90,313,990*phase(144907,900),75,red,0);
// Spare capacity is green, matching its label. The added 60 mA is amber.
const amber='#d9962f';
if(ms>=163541)s+=rect(1080,313,110,75,teal,0);
if(after)s+=rect(1080,313,66*phase(178175,800),75,amber,0)+text(1113,418,'+60 mA',26,'#8a5209');
if(ms>=145807||reduce&&ms>=144907)s+=text(115,363,after?'960 mA':'900 mA',35,white,'start');
if(ms>=150846&&!after)s+=text(90,462,'5 V × 0.9 A = 4.5 W',34,ink,'start');
if(ms>=163541&&(!after||ms>=186124))s+=text(1190,after?476:462,after?'剩餘  40 mA  /  4%':'剩餘  100 mA  /  10%',35,teal,'end');
foot=ms>=191459?'用電高峰會重疊嗎？  /  Do the peaks coincide?':after?'假設無線峰值維持 410 mA  /  Radio peak held at 410 mA':ms>=174245?'傳送次數 × 2  /  Twice as many transmissions':ms>=169043?'螢幕  /  Display     250 → 310 mA   (+60 mA)':'假設 4 個模組同時達到高峰  /  Simultaneous peaks assumed';
}
if(scene===6){
s+=text(98,257,'V',25)+line('M140 246V540H1150',muted,2);
for(let [y,v] of [[280,'4.78'],[328,'4.75'],[488,'4.65']])s+=text(116,y+8,v,24,ink,'end');
if(ms>=208399)s+=line('M140 328H1150',red,3,'stroke-dasharray="9 7"');
let pts=[[160,280,-1],[400,328,0],[568,488,0.7],[880,328,2],[1120,280,3]];
s+=line('M160 280L400 328L568 488L880 328L1120 280',teal,4,'stroke-dasharray="10 7"');
for(let [x,y,v] of pts)s+=rect(x-8,y-8,16,16,teal,8)+text(x,574,v,24);
s+=text(1180,574,'ms',24);
if(ms>=219390)s+=text(568,527,'4.65 V',30,red);
if(ms>=213239&&ms<219390)s+=text(400,257,'開始計時  /  0 ms',28,red);
if(ms>=225349)s+=line('M400 303V282h'+480*phase(225349)+' M880 282v21',red,4)+text(640,266,'≈ 2 ms',29,red);
foot=ms>=238768?'暫態允許範圍待確認  /  Transient limits unknown':'調亮前的部分讀值，虛線僅供示意  /  Selected readings before the change';
}
if(scene===7){
if(ms<268424){
s+=box(90,295,510,'事實  /  Observation','最低  4.65 V');
if(ms>=253582)s+=box(675,295,510,ms<259587?'假說  /  Hypothesis':'假設  /  Assumption',ms<259587?'電壓下降導致重新開機？':'同時達到高峰  ·  900 mA',true);
}else if(ms<284265){
s+=box(90,295,510,'修改前  /  Before','3 / 20',true);
if(ms>=274041)s+=box(675,295,510,'修改後  /  After','0 / 10');
foot='自己重新開機次數 / 試次     ·     Unexpected restarts / tests';
}else{
let ask=ms>=289656,reveal=ms>=295781;
['舊韌體  Old firmware','新韌體  New firmware'].forEach((n,i)=>s+=text(545+425*i,274,n,28,i||!ask?ink:red));
[['舊供電零件','Old power component'],['新供電零件','New power component']].forEach(([zh,en],i)=>s+=text(200,350+i*125,zh,27)+text(200,383+i*125,en,22));
['3 / 20','未測  Not tested',reveal?'未測  Not tested':'?','0 / 10'].forEach((n,i)=>{let x=350+i%2*425,y=305+Math.floor(i/2)*125,on=i===2&&reveal;s+=rect(x,y,390,102,on?red:tile)+text(x+195,y+64,n,34,on?white:ink)});
if(ask)s+=line('M340 238H750V544H340Z',red,4);
foot=ms>=304612?'先同步紀錄時間  /  Align the clocks':ms>=299686?'固定韌體、負載和環境  /  Match firmware, load and environment':'自己重新開機次數 / 試次     ·     Unexpected restarts / tests';
}}
if(scene===8){
[311000,328972,337568].forEach((a,i)=>{if(ms>=a)s+=box(78+i*383,300,358,'第 '+(i+1)+' 天  /  Day '+(i+1),['查規格、版本與時間','比較供電零件並複測','證據不足就不結案'][i],i===(ms<328972?0:ms<337568?1:2))});
foot=ms>=348424?'技術與專案主管  /  誰負責？何時回報？  /  Who owns it, and by when?':ms>=343763?'技術主管確認結果    ·    專案主管調整時程':ms>=328972?'同條件比較  /  Compare under matched conditions':'硬體與韌體團隊  /  Hardware and firmware teams';
}
return '<svg viewBox="0 0 1280 720" role="img" aria-label="'+title+'">'+s+line('M75 606H1205','#d9cabe',2)+text(640,666,foot,29,red)+'</svg>';
}