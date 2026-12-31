"use strict";
// The overview film premieres on YouTube at 09:00 on 1 January 2027, Taiwan time. Until then, open the local animation.
function filmReady(){return Date.now()>=Date.parse('2027-01-01T09:00:00+08:00')}
function filmLink(kind,mark){return filmReady()
  ?'<a class="'+kind+'" href="https://youtu.be/6ZZEsR9hIvA" target="_blank" rel="noopener noreferrer">'+mark+t('觀看導覽影片（YouTube）','Watch the overview (YouTube)')+'</a>'
  :'<a class="'+kind+'" href="../animation/Preview.html">'+mark+t('觀看導覽動畫','Watch the overview')+'</a>'}
const $=id=>document.getElementById(id),panel=$('panel'),conf='el.ec.integration.03',sizes=[6,8,8,8,8];
let lang=0,dark=false,unit=0,fig=2,state=[],card=0,flipped=[false,false],page=0,q=0,marked=-1,filter=false,list=[],timer,mode='',stamp=0,speaking=false,paused=false;
let record=Array(38).fill(0),local=true;
try{let raw=localStorage.getItem(conf);if(raw){let a=JSON.parse(raw);if(Array.isArray(a)&&a.length===38&&a.every(n=>[0,1,2].includes(n)))record=a;else local=false}}catch{local=false}
// Flashcards: 1 means the card has been turned over at least once.
const cardConf=conf+'.cards',cardSizes=course.map(m=>m.cards.length),cardStart=i=>cardSizes.slice(0,i).reduce((a,b)=>a+b,0),cardCount=cardStart(cardSizes.length);
const validCards=a=>Array.isArray(a)&&a.length===cardCount&&a.every(n=>n===0||n===1);
let turned=Array(cardCount).fill(0);
try{const a=JSON.parse(localStorage.getItem(cardConf)||'null');if(validCards(a))turned=a}catch{}
let openCases=Array(5).fill(false);
const t=(a,b)=>lang?b:a, tr=s=>s.split('~')[lang]||s.split('~')[0],num=n=>('0'+n).slice(-2),active=b=>b?'active':'';
const names=['讀懂規格~Read ratings','電流怎麼走~Trace the path','電夠用嗎？~Enough power?','看懂波形~Read a trace','能結案嗎？~Close the issue?'];
const long=['電學基本量與規格判讀~Electrical quantities and ratings','電路結構與基本定律~Circuit structure and laws','功率、能量與設計裕度~Power, energy and margins','時間特性與波形判讀~How signals change over time','工程證據與問題驗收~Evidence and issue closure'];
const minutes=[90,120,120,120,150],topics=['核心概念~Concepts','互動圖解~Diagrams','翻轉卡~Flashcards','自我測驗~Quiz','情境任務~Task'];
const cases=[
['產品需求｜要符合什麼？~Requirement · What is needed?','裝置需要 5 伏特的供電，允許 4.75 到 5.25 伏特。一般使用時，預計需要 400 毫安培的電流。~The device needs 5 volts, with an allowed range of 4.75 to 5.25 volts. Normal draw is estimated at 400 milliamperes.','電源標籤｜能提供多少？~Supply label · What can it provide?','標籤寫著 5 伏特、1 安培。1 安培是電源在特定條件下可供應的電流。供應商還沒附上這些條件。~The label reads 5 volts and 1 ampere. The supplier still needs to specify when the supply can deliver 1 ampere.','測試紀錄｜實際量到多少？~Test log · What was measured?','測試員記錄了 0.40 安培，等於 400 毫安培。紀錄沒寫當時的工作模式，也沒寫量的是整台裝置或某個模組。~The tester recorded 0.40 amperes, or 400 milliamperes. The mode and whether the reading covers one module or the whole device are missing.'],
['4 個模組共用同一個電源~4 modules share a supply','電源分成 4 路，分別供電給感測、控制、顯示和無線傳輸模組。電流最後沿著共用的線路回到電源。~The supply feeds 4 branches, one each for the sensor, controller, display and radio. All share a return wire.','一般使用時的電流~Current in normal use','感測 40、控制 120、顯示 180、無線傳輸 60，單位都是毫安培。~Sensor 40, controller 120, display 180 and radio 60, all in milliamperes.','假設 4 個模組同時最忙~If all 4 peak together','感測 60、控制 180、顯示 250、無線傳輸 410，單位都是毫安培。這是估算用的假設。~Sensor 60, controller 180, display 250 and radio 410 milliamperes. Simultaneous peaks are an assumption.'],
['想讓畫面更亮~A brighter display','顯示模組最忙時會從 250 增加到 310 毫安培。無線傳輸次數也會變成原來的 2 倍。~The display peak rises from 250 to 310 milliamperes. The radio will send data twice as often (×2).','還缺哪些資訊？~What is missing?','我們暫時沿用原本 410 毫安培的無線傳輸峰值。每次傳輸多久？與螢幕最耗電的時段有沒有重疊？一般使用時的需求也還不知道。~For now, assume the radio still peaks at 410 milliamperes. How long does each burst last? Does it overlap peak display use? Revised normal demand is unknown.'],
['電源端和裝置端的電壓~Supply and device voltages','電源端為 5.00 伏特。裝置端在一般模式量到 4.90 伏特，最忙時穩定後為 4.78 伏特。這些是改設計前的紀錄。~The source is at 5.00 volts. The original device sees 4.90 volts in normal use and 4.78 volts after settling at peak demand.','電壓變化紀錄~Voltage event log','從電壓降到 4.75 伏特開始計時。過了 0.7 毫秒，最低量到 4.65 伏特。到第 2 毫秒才回升到 4.75 伏特。~Start when voltage falls to 4.75 volts. It reaches 4.65 volts at 0.7 milliseconds and returns to 4.75 volts at 2 milliseconds.','還不能確定什麼？~What remains uncertain?','無線傳輸和裝置重新開機的紀錄來自不同系統，兩邊沒有先對時，也還沒取得完整波形與暫態規格。~Radio and restart logs are not synchronised. The full trace and transient limits are missing.'],
['修改前｜舊供電零件、舊韌體~First round · Old power component and old firmware','團隊測試了 20 次，其中有 3 次遇到裝置自己重新開機的情況。這裡說的韌體，就是控制裝置運作的程式。~The device restarted on its own in 3 of 20 tests. Firmware is the software that controls the device.','修改後｜新供電零件、新韌體~Second round · New power component and new firmware','換了供電零件，也更新了韌體。團隊又測了 10 次，裝置都沒再自己重新開機。究竟是哪一項改動有幫助？目前還無法判斷。~No restarts were observed in 10 tests. Both the power component and the firmware changed, so we cannot isolate which change helped.','再過 3 個工作日就要審查~Review in 3 working days','請硬體、韌體及測試人員補齊資料。技術主管確認是否符合規格，專案主管決定後續時程。~Ask hardware, firmware and test leads for evidence. Technical leads assess compliance. Project leads decide timing.']
];
const tasks=[
['同事說：「量到的數字跟預估一樣，可以通過了吧？」請你回覆同事，並寫出還想確認的 2 件事。~A colleague says the reading matches the estimate. How would you respond? Name 2 things to check.','兩個數字確實一樣。先請測試同事確認當時螢幕是否開啟，以及量的是整台裝置還是單一模組。再請供應商補上電源的適用條件。~The figures match. Ask whether the screen was on and whether the reading covers the whole device or just one module. Ask the supplier for the rating conditions.'],
['找出螢幕的電流從哪裡來、從哪裡回去。如果螢幕熄了，你會先問哪 3 個問題？~Trace the current through the display. What 3 questions would you ask if it went dark?','從電源正端經螢幕，再沿共用回線回到負端。其他功能正常嗎？螢幕兩端量到多少伏特？當時哪個模組正在工作？~Trace from positive through the display and back to negative. Do other functions work? What voltage is across the display? Which modules were active?'],
['產品團隊想調亮螢幕。請用一句話說明剩多少供電空間，再說明希望先排入哪項測試。~The team wants a brighter screen. Describe spare capacity and the test you would schedule first.','以目前估計，供電餘量從 10% 降到 4%。請先確認最亮的時刻是否剛好也在無線傳輸，再決定是否調整時程。~Estimated spare capacity falls from 10% to 4%. Check whether peak brightness coincides with transmission before changing the schedule.'],
['請向沒有看到波形的同事說明，電壓降到多低、持續多久，以及還缺什麼資料。~Describe the lowest voltage, duration and missing evidence to a colleague who cannot see the trace.','最低量到 4.65 伏特，低於一般下限約 2 毫秒。還需要完整紀錄、儀器設定、對時資料，以及短暫下降的容許條件。~The minimum was 4.65 volts, with about 2 milliseconds below the general limit. Request the full trace, settings, timing alignment and transient limits.'],
['3 個工作日後要開會。你會建議結案嗎？請說明理由、誰來補資料，以及資料來不及時，哪個決定要等。~The review is in 3 working days. Would you close the issue? Give reasons, owners and the decision that may need to wait.','我建議先保留議題。第 1 天請工程團隊確認短暫壓降的限制，第 2 天追蹤同樣韌體下的比較結果。第 3 天若資料仍不足，請主管延後依賴這項驗收的決定。~Keep the issue open. Ask engineers for transient limits on day 1 and check matched comparisons on day 2. If evidence is still missing on day 3, defer decisions that rely on acceptance.']
];
const icons={menu:'M3 6h18M3 12h18M3 18h18',audio:'M3 14v-2a9 9 0 0 1 18 0v2M3 13h4v7H5a2 2 0 0 1-2-2zM21 13h-4v7h2a2 2 0 0 0 2-2z',moon:'M21 14A9 9 0 0 1 10 3a9.1 9.1 0 1 0 11 11Z',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',arrow:'M3 12h18m-7-7 7 7-7 7',stats:'M4 20V9m7 11V4m7 16v-7',time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',close:'M5 5l14 14M19 5L5 19'};
function icon(n){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="'+icons[n]+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"/></svg>'}
function btn(action,label,cls='',name=''){return '<button type="button" data-act="'+action+'" class="'+cls+'" '+(name?'aria-label="'+name+'" title="'+name+'" ':'')+(cls.includes('pick')?'aria-pressed="'+cls.includes('active')+'"':'')+'>'+label+'</button>'}
const offset=()=>unit?6+8*(unit-1):0;
const total=()=>record.filter(x=>x>0).length;
const quizPart=i=>{const x=i?6+8*(i-1):0;return record.slice(x,x+sizes[i])},cardPart=i=>turned.slice(cardStart(i),cardStart(i)+cardSizes[i]);
const progressText=()=>t('卡 ','Cards ')+turned.filter(Boolean).length+'/'+cardCount+' · '+t('題 ','Quiz ')+total()+'/38';
const tabCount=i=>i===2?cardPart(unit).filter(Boolean).length+'/'+cardSizes[unit]:i===3?quizPart(unit).filter(Boolean).length+'/'+sizes[unit]:'';
function updateProgress(){
 $('progress').textContent=progressText();
 document.querySelectorAll('[data-count]').forEach(e=>e.textContent=tabCount(Number(e.dataset.count)))
}
const rights=()=>t('僅供內部學習與審閱。請尊重著作權，保留依法使用的權利。','For internal study and review. Respect copyright. Lawful uses remain permitted.');
function notify(v){
const box=panel.open?$('dialogNotice'):$('notice');
clearTimeout(timer);$('notice').textContent='';
box.textContent=v;timer=setTimeout(()=>box.textContent='',2600)
}
function save(){if(local)try{localStorage.setItem(conf,JSON.stringify(record));localStorage.setItem(cardConf,JSON.stringify(turned))}catch{local=false}}
function lessonNavigation(){
 const step=(index,label,side)=>btn('unit:'+index,'<span>'+label+'</span><b>'+tr(names[index])+'</b>','unitStep '+side);
 return '<nav class="unitNav" aria-label="'+t('切換單元','Lesson navigation')+'">'+
 (unit>0?step(unit-1,t('← 前一單元','← Previous lesson'),'prev'):'')+
 (unit<names.length-1?step(unit+1,t('下一單元 →','Next lesson →'),'next'):'')+'</nav>'
}
function render(){
LocalVoice.setLanguage(lang);
document.documentElement.lang=lang?'en':'zh-Hant-TW';document.documentElement.dataset.theme=dark?'dark':'light';
document.title=t('電路學','Electrical Circuits')+' · Engineering Literacy';
$('bar').innerHTML='<div class="wrap row">'+btn('menu',icon('menu'),'square',t('電路學選單','Electrical Circuits menu'))+'<a class="brand" href="#top">Engineering Literacy</a><div class="tools">'+btn('audio',icon('audio')+'<span>'+t('朗讀','Listen')+'</span>','audio',t('朗讀目前的學習區塊','Read the current section'))+btn('lang',t('EN','繁中'),'square',t('Switch to English','切換為繁體中文'))+btn('theme',icon(dark?'sun':'moon'),'square',t('切換明暗','Toggle theme'))+btn('stats',icon('stats')+'<span id="progress">'+progressText()+'</span>','meter',t('學習紀錄','Progress'))+'</div></div>';
$('main').innerHTML='<div class="wrap"><div class="hero"><div class="copy"><div class="eyebrow"><i></i>'+t('工程素養系列','ENGINEERING LITERACY')+'　/　01</div><h1>'+t('電路學','Electrical<br>Circuits')+'</h1>'+(lang?'':'<div class="sub">Electrical Circuits</div>')+'<p>'+t('展示時，螢幕突然暗了，裝置自己重新開機。3 個工作日後要開審查會。身為產品或專案經理，你會先問工程師什麼？','The screen goes dark during a demo. The device restarts on its own. With 3 working days until the review, what would you ask the engineers as a product or project manager?')+'</p><div class="line">'+btn('start',t('進入課程','Go to lesson')+icon('arrow'),'primary')+btn('case',t('查看案例','View case'),'plain')+filmLink('filmLink','▶ ')+'</div></div><div class="art"><img src="cover.svg" alt="'+t('桌上型環境監測器，螢幕顯示溫度與濕度。','Desktop environmental monitor showing temperature and humidity.')+'"></div></div>'+
'<section id="lesson" tabindex="-1"><div class="row title"><h2>'+t('從 5 個工作問題開始','5 questions for your next review')+'</h2><div class="meta">'+icon('book')+t('5 個單元','5 lessons')+icon('time')+t('10 小時','10 hours')+'</div></div><nav class="modules">'+names.map((n,i)=>btn('unit:'+i,'<small>0'+(i+1)+'</small><b>'+tr(n)+'</b><span>'+minutes[i]+' min</span>','pick '+active(i===unit))).join('')+'</nav><article><div class="eyebrow">'+t('第 '+(unit+1)+' 單元','Module '+(unit+1))+'</div><h2>'+tr(long[unit])+'</h2><nav class="tabs" aria-label="'+t('單元內容','Lesson sections')+'">'+topics.map((v,i)=>btn('page:'+i,tr(v)+(i===2||i===3?' <small data-count="'+i+'">'+tabCount(i)+'</small>':''),'pick '+active(i===page))).join('')+'</nav><div id="content"></div></article>'+lessonNavigation()+'</section></div>';
$('foot').innerHTML='<div class="wrap credits"><a href="https://www.ibs.ncnu.edu.tw/index.php/faculty/tenured-professor/299-smlo" target="_blank" rel="noopener noreferrer">Architect: Prof. Shihmin Lo ↗</a><span>© '+t('版權所有','All rights reserved')+'</span><a href="#top" class="topLink">↑ '+t('回頁首','Top')+'</a></div>';
paint()
}
function exhibits(all=false){return (all?'':'<strong class="caseHead">'+t('案例資料（作答時可展開查閱）','Case records (open as needed)')+'</strong>')+cases.slice(0,all?5:unit+1).map((a,i)=>'<details data-case="'+i+'" '+(openCases[i]?'open':'')+'><summary>'+tr(['先讀懂 3 份資料~Read the 3 records','電流走哪些路？~Where does current flow?','調亮螢幕的影響~A brighter display','電壓變化紀錄~Voltage event log','修改前後的測試~Before and after the changes'][i])+'</summary>'+a.map((v,n)=>n%2?'<p>'+tr(v)+'</p>':'<strong>'+tr(v)+'</strong>').join('')+'</details>').join('')}
function diagram(){
const a=graphic(unit,fig,state,lang);
const label=a.statement?a.title+' — '+a.statement:a.title;
const guide=a.guide?'<p id="unit-guide">'+a.guide+'</p>':'';
const description=a.guide?' aria-describedby="unit-guide"':'';
return '<section class="viz"><div class="row"><div class="eyebrow">'+t('互動圖解 ','Diagram ')+(fig+1)+'</div>'+btn('reset',t('重設','Reset'),'link')+'</div><h3>'+a.title+'</h3>'+guide+'<svg role="img"'+(a.statement?' data-spoken-in-note="true"':'')+' aria-label="'+label+'"'+description+' viewBox="0 0 480 240">'+a.svg+'</svg>'+a.options.map((o,j)=>'<div class="seg">'+o.map((v,x)=>btn('set:'+j+':'+x,v,'pick '+active(x===(state[j]||0)))).join('')+'</div>').join('')+'<p role="status" aria-atomic="true">'+(a.statement?a.statement+' · ':'')+a.note+'</p><div class="row pager">'+btn('figprev','←','mini',t('上一圖','Previous diagram'))+'<b>'+num(fig+1)+' / '+num(chartNames[unit].length)+'</b>'+btn('fignext','→','mini',t('下一圖','Next diagram'))+'</div></section>'}
function quizView(){
const a=course[unit].quiz[q],pos=offset(),rec=record.slice(pos,pos+sizes[unit]),wrong=rec.filter(v=>v===2).length;
let h='<div class="row"><strong>'+t('第 '+(q+1)+' 題，共 '+sizes[unit]+' 題','Question '+(q+1)+' of '+sizes[unit])+'</strong>'+btn('wrong',filter?t('全部題目','All items'):t('錯題重測','Retry missed')+' ('+wrong+')','plain')+'</div>';
h+='<div class="seg">'+rec.map((r,i)=>filter&&!list.includes(i)?'':btn('item:'+i,(i+1)+(r===1?' ✓':r===2?' ×':''),'pick '+active(q===i))).join('')+'</div>';
h+='<h3>'+a.q[lang]+'</h3>'+a.p.map((p,i)=>btn('answer:'+i,'<b>'+'ABC'[i]+'</b> '+p[lang],'answer '+(marked<0?'':(i===a.ans?'right':i===marked?'miss':'')))).join('');
if(marked>=0)h+='<div class="feedback" role="status"><strong>'+t(marked===a.ans?'答對了':'再想一想',marked===a.ans?'Correct':'Review this')+' · '+a.p[a.ans][lang]+'</strong><p>'+a.key[lang]+'</p>'+btn('nextq',t('下一步','Continue')+icon('arrow'),'primary')+'</div>';
return '<div class="grid"><section>'+h+'<p class="hint">'+t('先選最合適的答案，再試著用自己的話向同事解釋。','Choose the best answer, then explain it to a colleague in your own words.')+'</p></section><aside>'+exhibits()+'</aside></div>'
}
function paint(){
let d=course[unit],body=d.body.filter((_,i)=>i%2===lang),h='';
if(page===0){
const extra=[
t('先認得兩個容易混淆的單位。瓦特（W）說明用電有多快，瓦特小時（Wh）說明一段時間總共用多少。穩定直流下，5 伏特乘 0.4 安培就是 2 瓦特，持續 1 小時共用 2 瓦特小時。','Watts (W) measure how fast energy is used. Watt-hours (Wh) measure the total over time. With steady direct current, 5 volts times 0.4 amperes is 2 watts, using 2 watt-hours in 1 hour.'),
t('電流分流後，各路加起來等於原本流進來的電流。電壓也可以分段檢查，像 5 伏特送出，若配線上降了 0.22 伏特，裝置兩端就剩 4.78 伏特。','The currents leaving a junction add up to the current entering it. For voltage, a 5-volt supply with 0.22 volts lost on the wiring leaves 4.78 volts at the device.'),
t('有些報告會把電流寫成毫安培。代入以安培計算的公式前，先除以 1,000。','If a report gives milliamperes, divide by 1,000 to calculate in amperes.'),
t('正弦波是一種平滑、規律起伏的波形。有效值用來比較在同一電阻上產生相同平均熱功率的直流電壓。電容量的單位是法拉，1 微法拉等於 0.000001 法拉。','A sine wave rises and falls smoothly. Effective voltage gives the same average heating in a fixed resistor as the equivalent direct voltage. Capacitance is measured in farads. 1 microfarad equals 0.000001 farads.'),
t('先查團隊事先同意的判定方式，再比較數字。請勿用練習門檻直接判定真實產品。','Agree on the decision rule first. The practice threshold does not qualify a real product.')];
const headings=[t('會議上的問題','At the meeting'),t('從哪裡看起？','Where to start'),t('工程師在說什麼？','What the terms mean'),t('回到這台裝置','Back to the device'),t('帶回會議室','At the next review')];
const intro=[t('先看懂標籤，再看數字','Read the label before the figures'),t('追蹤螢幕的供電路徑','Trace the power path to the display'),t('還能不能調亮螢幕？','Can the display get brighter?'),t('放大看這 2 毫秒','Zoom in on those 2 milliseconds'),t('改善之後，可以結案嗎？','Can we close the issue?')];
h='<div class="grid"><section><div class="question"><strong>'+headings[0]+'</strong><p>'+body[0]+'</p></div>'+body.slice(1,5).map((p,i)=>'<h3>'+headings[i+1]+'</h3><p>'+p+'</p>').join('')+'<details class="math"><summary>'+t('想知道怎麼算？展開看步驟','Curious about the maths? See the steps')+'</summary><p>'+body[5]+'</p><p>'+extra[unit]+'</p></details>'+btn('page:1',t('從第一張圖開始','Explore from the first diagram')+icon('arrow'),'primary')+'</section><div><h3 class="sideIntro">'+intro[unit]+'</h3>'+diagram()+btn('case',t('查看案例資料','View case records'),'plain caseLink')+'</div></div>'}
if(page===1)h='<div class="grid narrow"><div class="figs">'+chartNames[unit].map((a,i)=>btn('fig:'+i,num(i+1)+'　'+tr(a),'pick '+active(i===fig))).join('')+'</div>'+diagram()+'</div>';
if(page===2){
h='<div class="deck"><div class="pair">'+[0,1].map(n=>{
const a=d.cards[card+n],side=flipped[n];
return '<button type="button" class="turn" title="'+t('點選翻面，再點翻回','Select to turn the card over or back')+'" data-act="flip:'+n+'" aria-pressed="'+side+'"><span class="rotor">'+[0,1].map(f=>'<span class="face '+(f?'reverse':'')+'" aria-hidden="'+(Boolean(f)!==side)+'"><strong>'+a[0][lang]+'</strong><span>'+a[f+1][lang]+'</span><i aria-hidden="true">↻</i></span>').join('')+'</span></button>'}).join('')+'</div><div class="row">'+btn('backcard',t('← 上兩張','← Previous pair'),'plain')+'<b>'+(card/2+1)+' / '+d.cards.length/2+'</b>'+btn('nextcard',t('下兩張 →','Next pair →'),'plain')+'</div></div>'}
if(page===3)h=quizView();
if(page===4)h='<div class="grid"><section><h3>'+t('你的任務','Your task')+'</h3><p>'+tr(tasks[unit][0])+'</p><p class="hint">'+t('請先自行作答。本頁不收集文字，不需輸入真實資料。','Work privately before checking. No text is collected. Keep real project information private.')+'</p><details><summary>'+t('對照參考思路','Compare your reasoning')+'</summary><p>'+tr(tasks[unit][1])+'</p></details>'+(unit===4?btn('stats',t('回顧進度','Review progress')+icon('arrow'),'primary'):'')+'</section><aside>'+exhibits()+'</aside></div>';
$('content').innerHTML=h;
updateProgress()
}
function popup(kind){

mode=kind;let title='',body='';
if(kind==='menu'){title=t('電路學','Electrical Circuits');body=names.map((v,i)=>btn('unit:'+i,num(i+1)+'　'+tr(long[i]),'menuitem')).join('')+(filmReady()?filmLink('menuitem menuLink',''):'')+'<a class="menuitem menuLink" href="../animation/Preview.html">'+t('導覽動畫（可選幕）','Overview animation (choose a scene)')+'</a>'+btn('case',t('查看案例','View case'),'menuitem')+btn('stats',t('學習紀錄','Progress'),'menuitem')+btn('terms',t('術語與使用說明','Glossary and usage notes'),'menuitem')}
if(kind==='case'){title=t('裝置為什麼會自己重新開機？','Why did the device restart on its own?');body='<p>'+t('你負責一台能顯示室內環境資訊的小裝置。展示時，螢幕暗了一下，裝置接著自己重新開機。3 個工作日後要開審查會。先讀團隊交給你的資料，想想還需要問什麼。','Your environmental monitor briefly goes dark and restarts on its own during a demonstration. The review is in 3 working days. Read the team’s records and consider what to ask next.')+'</p>'+exhibits(true)}
if(kind==='terms'){title=t('術語與使用說明','Glossary and usage notes');body='<p>SI · International System of Units · 國際單位制<br>DC · Direct current · 直流<br>AC · Alternating current · 交流<br>RC · Resistor–capacitor · 電阻電容<br>RMS · Root mean square · 均方根值<br>CSV · Comma-separated values · 逗號分隔值</p><p>'+rights()+'</p><p>'+t('個人頁為外部連結，由你主動開啟。教材是虛構案例，工程核定由權責人負責。','The profile page is an external link that opens only when you choose it. The case is fictional. Authorised engineers make technical decisions.')+'</p>'}
if(kind==='stats'){
title=t('學習紀錄','Practice record');
body='<div class="reportGrid"><b>'+t('單元','Lesson')+'</b><b>'+t('翻轉卡','Flashcards')+'</b><b>'+t('自我測驗','Quiz')+'</b><b>'+t('答對','Correct')+'</b>'+names.map((n,i)=>{const r=quizPart(i);return '<strong>'+tr(n)+'</strong><span>'+cardPart(i).filter(Boolean).length+' / '+cardSizes[i]+'</span><span>'+r.filter(Boolean).length+' / '+r.length+'</span><span>'+r.filter(v=>v===1).length+'</span>'}).join('')+'<strong>'+t('合計','Total')+'</strong><span>'+turned.filter(Boolean).length+' / '+cardCount+'</span><span>'+total()+' / 38</span><span>'+record.filter(v=>v===1).length+'</span></div>'+
'<p>'+t('翻轉卡計算翻開過的張數，自我測驗計算已答題數與最新答對數。僅保留本機練習狀態，不作正式成績。','Flashcards count cards turned over at least once. Quiz shows questions attempted and latest correct answers. Local practice only, not a grade.')+'</p><p>'+(local?t('瀏覽器可能清除本機紀錄。','The browser may clear this record.'):t('本機儲存不可用或格式異常，目前只保留本次紀錄。','Storage unavailable or invalid. Session only.'))+'</p><div class="line">'+btn('export',t('匯出 CSV','Export CSV'),'primary')+btn('clear',t('清除紀錄','Clear data'),'plain')+'</div>'}
panel.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('close',icon('close'),'square',t('關閉','Close'))+'</div><div id="dialogNotice" role="status"></div>'+body;
if(!panel.open)panel.showModal();panel.scrollTop=0
}
function csv(){
let rows=['module,type,item,latest'];turned.forEach((v,n)=>{let m=0;while(n>=cardStart(m+1))m++;rows.push(['M'+(m+1),'card','C'+num(n-cardStart(m)+1),v?'turned':'unopened'].join(','))});record.forEach((v,i)=>rows.push(['M'+(i<6?1:2+Math.floor((i-6)/8)),'quiz','Q'+num(i<6?i+1:(i-6)%8+1),['unattempted','correct','review'][v]].join(',')));
return rows.join('\r\n')
}
function exportData(){const a=document.createElement('a');a.download='EC01-practice.csv';a.href=URL.createObjectURL(new Blob([csv()],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
let continueReading=null;function stopAudio(){continueReading=null;stamp++;LocalVoice.cancel();paused=speaking=false;audioButtons()}
function audioButtons(){let b=document.querySelector('[data-act="audio"]');if(!b)return;b.innerHTML=icon('audio')+'<span>'+(speaking?(paused?t('繼續','Resume'):t('暫停','Pause')):t('朗讀','Listen'))+'</span>';b.setAttribute('aria-label',b.textContent);b.title=b.textContent;let stop=$('stopAudio');if(stop)stop.remove();if(speaking)b.insertAdjacentHTML('afterend','<button id="stopAudio" data-act="stop" class="square" aria-label="'+t('停止','Stop')+'">■</button>')}
// Group each measurement before finding a safe break, even at the length limit.
function narrationChunks(source, limit=145){
  const result=[];
  const token=/[+−-]?\d+(?:,\d{3})*(?:\.\d+)?(?:[ \t]*(?:–|−|±|\/|to|至|到)[ \t]*\d+(?:,\d{3})*(?:\.\d+)?)?(?:[ \t]*(?:milliamperes?|milliseconds?|microfarads?|kilohms?|amperes?|volts?|watts?|hours?|seconds?|ohms?|farads?|毫安培|毫秒|安培|伏特|千歐姆|歐姆|微法拉|法拉|瓦特小時|瓦特|小時|赫茲|分鐘|工作日|次|秒|倍|天|mA|mW|ms|kHz|Hz|kΩ|Ω|μF|Wh|V|A|W|F|h|τ|%))?|[A-Za-z]+(?:[’'-][A-Za-z]+)*|\s+|./gu;
  for(const paragraph of source.split(/[\n|]+/)){
    let part='';
    function flush(){if(part.trim())result.push(part.trim());part=''}
    for(const word of paragraph.match(token)||[]){
      // Keep a closing quotation mark with the sentence it ends.
      if(!part&&result.length&&/^[」』”’)）]$/.test(word)){result[result.length-1]+=word;continue}
      if(part.length+word.length>limit && !/^[，、。！？,.!?]$/.test(word))flush();
      part+=word;
      if(/^[。！？.!?]$/.test(word))flush();
    }
    flush();
  }
  return result;
}
let place={text:'',at:0};
// Read only what the learner is looking at: the course introduction, or one section of one lesson.
function reading(){
 if(document.querySelector('.hero').getBoundingClientRect().bottom>250){
  const hero=document.querySelector('.copy');
  return {name:t('課程介紹','Course introduction'),text:[t('電路學','Electrical Circuits'),hero.querySelector('p').textContent,...names.map((n,i)=>t('第 '+(i+1)+' 單元，','Lesson '+(i+1)+', ')+tr(n))].join('\n')};
 }
 const name=t('第 '+(unit+1)+' 單元，','Lesson '+(unit+1)+', ')+tr(topics[page]);
 const copy=$('content').cloneNode(true);
 copy.querySelectorAll('svg,.seg,.pager,.eyebrow,.hint,.caseHead,.figs,.deck>.row,[aria-hidden="true"],details:not([open]),button:not(.turn):not(.answer)').forEach(e=>e.remove());
 copy.querySelectorAll('p,button,h1,h2,h3,summary,strong,div,span,b').forEach(e=>e.after(/^(P|H1|H2|H3|BUTTON|SUMMARY|DIV|STRONG)$/.test(e.tagName)?'\n':' '));
 return {name,text:name+t('。','.')+'\n'+copy.textContent};
}
function talk(){
if(speaking){paused=!paused;if(paused)LocalVoice.pause();else{LocalVoice.resume();const next=continueReading;continueReading=null;if(next)next()}audioButtons();return}
const unavailable=()=>notify(t('目前無法使用本機朗讀，請閱讀文字。','Local narration unavailable. Text remains available.'));
const voice=LocalVoice.selected();if(!voice)return unavailable();
const {name,text}=reading();
const chunks=narrationChunks(text),id=++stamp;
// Continue an interrupted section. The stop button always returns to its start.
let at=place.text===text&&place.at<chunks.length?place.at:0;
place={text,at};
notify((at?t('接續朗讀：','Continuing: '):t('朗讀：','Reading: '))+name);
speaking=true;audioButtons();
function go(){if(id!==stamp)return;if(paused){continueReading=go;return}place.at=at;if(at>=chunks.length){place={text:'',at:0};speaking=paused=false;audioButtons();return}
LocalVoice.speak(chunks[at++],voice,go,()=>{if(id===stamp){stopAudio();unavailable()}})}
go()
}
// Stay in the same learning section when changing lessons.
function enter(i,section=page){unit=i;page=section;q=card=0;fig=page===1?0:[2,2,0,3,2][i];filter=false;flipped=[false,false];list=[];marked=-1;state=[]}
function move(){let a=$('lesson');a.focus({preventScroll:true});a.scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
let b=e.target.closest('button[data-act]');if(!b)return;
let action=b.dataset.act,[a,x,y]=action.split(':');x=Number(x);y=Number(y);
if(a==='audio')return talk();if(a==='stop'){place={text:'',at:0};return stopAudio()}if(speaking)stopAudio();
if(['menu','case','stats','terms'].includes(a))return popup(a);
if(a==='close')return panel.close();
if(a==='export')return exportData();
if(a==='clear'){if(confirm(t('確定清除本課程的練習紀錄？','Clear this course’s practice record?'))){record.fill(0);turned.fill(0);filter=false;marked=-1;try{localStorage.removeItem(conf);localStorage.removeItem(cardConf);local=true}catch{local=false;notify(t('本次已重設，無法確認儲存資料是否已移除。','Session reset. Local removal could not be confirmed.'))}paint();popup('stats')}return}
if(panel.open)panel.close();
if(a==='start')return move();
if(a==='unit'){enter(x,b.classList.contains('next')&&page===4?0:page);render();move();return}
if(a==='page'){page=x;state=[];fig=x===1?0:[2,2,0,3,2][unit];render();document.querySelector('article').scrollIntoView({block:'start'})}
else if(a==='lang'||a==='theme'){if(a==='lang')lang=1-lang;else dark=!dark;render()}
else{
let m=course[unit];if(['fig','figprev','fignext'].includes(a)){let n=chartNames[unit].length;fig=a==='fig'?x:(fig+n+(a==='figprev'?-1:1))%n;state=[]}
if(a==='set'){state[x]=y;if(unit===4&&fig===1&&x===0)state[1]=0}
if(a==='reset')state=[];
if(a==='flip'){flipped[x]=!flipped[x];turned[cardStart(unit)+card+x]=1;save();updateProgress();b.setAttribute('aria-pressed',String(flipped[x]));b.querySelectorAll('.face').forEach((f,i)=>f.setAttribute('aria-hidden',String(Boolean(i)!==flipped[x])));return}
if(a==='nextcard'||a==='backcard'){card=(card+m.cards.length+(a==='nextcard'?2:-2))%m.cards.length;flipped=[false,false]}
if(a==='item'){q=x;marked=-1}
if(a==='answer'){if(marked!==-1)return notify(t("請先選下一題或重新點選題號。","Continue or select the question number to retry."));marked=x;record[offset()+q]=x===m.quiz[q].ans?1:2;save()}
if(a==='wrong'){list=m.quiz.map((_,i)=>i).filter(i=>record[offset()+i]===2);if(!filter&&!list.length)return notify(t('目前沒有錯題。','No missed items.'));filter=!filter;q=filter?list[0]:0;marked=-1;action='item:'+q}
if(a==='nextq'){let arr=filter?list:m.quiz.map((_,i)=>i),index=arr.indexOf(q);marked=-1;
if(index+1>=arr.length){filter=false;q=0;paint();return popup('stats')}q=arr[index+1];action='item:'+q}
paint()}
let focus=document.querySelector('[data-act="'+action+'"]');if(focus)focus.focus({preventScroll:true})
});
window.addEventListener('pagehide',stopAudio);
// Remember which case records the reader has opened while moving between sections.
document.addEventListener('toggle',e=>{if(e.target.dataset?.case)openCases[Number(e.target.dataset.case)]=e.target.open},true);
// Keep the record current when the course is open in another tab.
window.addEventListener('storage',e=>{
 if(!local||![conf,cardConf,null].includes(e.key))return;
 try{
  const a=JSON.parse(localStorage.getItem(conf)||'null'),b=JSON.parse(localStorage.getItem(cardConf)||'null');
  record=Array.isArray(a)&&a.length===38&&a.every(n=>[0,1,2].includes(n))?a:Array(38).fill(0);
  turned=validCards(b)?b:Array(cardCount).fill(0);
 }catch{return}
 updateProgress();if(panel.open&&mode==='stats')popup('stats')
});
render();

