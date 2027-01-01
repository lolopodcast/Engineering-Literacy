"use strict";
// Course-neutral engine. Titles, lessons, records and tasks come from content.js.
function filmReady(){return Boolean(meta.film)}
function filmLink(kind,mark){return filmReady()?'<a class="'+kind+'" href="'+meta.film+'" target="_blank" rel="noopener noreferrer">'+mark+t('觀看導覽影片（YouTube）','Watch the overview (YouTube)')+'</a>':''}
function motionLink(kind,mark){return meta.animation?'<a class="'+kind+'" href="'+meta.animation+'">'+mark+t('觀看導覽動畫','Watch the overview animation')+'</a>':''}
// The series home page lists every course.
const hub='https://lolopodcast.github.io/Engineering-Literacy/';
const $=id=>document.getElementById(id),panel=$('panel'),conf=meta.store,sizes=course.map(m=>m.quiz.length),quizCount=sizes.reduce((a,b)=>a+b,0),quizStart=i=>sizes.slice(0,i).reduce((a,b)=>a+b,0);
let lang=0,dark=false,unit=0,fig=0,state=[],card=0,flipped=[false,false],page=0,q=0,marked=-1,filter=false,list=[],timer,mode='',stamp=0,speaking=false,paused=false;
let record=Array(quizCount).fill(0),local=true;
try{let raw=localStorage.getItem(conf);if(raw){let a=JSON.parse(raw);if(Array.isArray(a)&&a.length===quizCount&&a.every(n=>[0,1,2].includes(n)))record=a;else local=false}}catch{local=false}
// Flashcards: 1 means the card has been turned over at least once.
const cardConf=conf+'.cards',cardSizes=course.map(m=>m.cards.length),cardStart=i=>cardSizes.slice(0,i).reduce((a,b)=>a+b,0),cardCount=cardStart(cardSizes.length);
const validCards=a=>Array.isArray(a)&&a.length===cardCount&&a.every(n=>n===0||n===1);
let turned=Array(cardCount).fill(0);
try{const a=JSON.parse(localStorage.getItem(cardConf)||'null');if(validCards(a))turned=a}catch{}
let openCases=Array(5).fill(false);
const t=(a,b)=>lang?b:a, tr=s=>s.split('~')[lang]||s.split('~')[0],num=n=>('0'+n).slice(-2),active=b=>b?'active':'';
const names=meta.lessons.map(l=>l.name),long=meta.lessons.map(l=>l.long);
const minutes=meta.lessons.map(l=>l.minutes),topics=['核心概念~Concepts','互動圖解~Diagrams','翻轉卡~Flashcards','自我測驗~Quiz','情境任務~Task'];
const icons={menu:'M3 6h18M3 12h18M3 18h18',audio:'M3 14v-2a9 9 0 0 1 18 0v2M3 13h4v7H5a2 2 0 0 1-2-2zM21 13h-4v7h2a2 2 0 0 0 2-2z',moon:'M21 14A9 9 0 0 1 10 3a9.1 9.1 0 1 0 11 11Z',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',arrow:'M3 12h18m-7-7 7 7-7 7',stats:'M4 20V9m7 11V4m7 16v-7',time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',close:'M5 5l14 14M19 5L5 19'};
function icon(n){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="'+icons[n]+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"/></svg>'}
function btn(action,label,cls='',name=''){return '<button type="button" data-act="'+action+'" class="'+cls+'" '+(name?'aria-label="'+name+'" title="'+name+'" ':'')+(cls.includes('pick')?'aria-pressed="'+cls.includes('active')+'"':'')+'>'+label+'</button>'}
const offset=()=>quizStart(unit);
const total=()=>record.filter(x=>x>0).length;
const quizPart=i=>{const x=quizStart(i);return record.slice(x,x+sizes[i])},cardPart=i=>turned.slice(cardStart(i),cardStart(i)+cardSizes[i]);
const progressText=()=>t('卡 ','Cards ')+turned.filter(Boolean).length+'/'+cardCount+' · '+t('題 ','Quiz ')+total()+'/'+quizCount;
const tabCount=i=>i===2?cardPart(unit).filter(Boolean).length+'/'+cardSizes[unit]:i===3?quizPart(unit).filter(Boolean).length+'/'+sizes[unit]:'';
function updateProgress(){
 $('progress').textContent=progressText();
 document.querySelectorAll('[data-count]').forEach(e=>e.textContent=tabCount(Number(e.dataset.count)))
}
const rights=()=>t('僅供內部學習與審閱。請尊重著作權，保留依法使用的權利。','For internal study and review. Respect copyright. Lawful uses remain permitted.');
function notify(v,ms=2600){
const box=panel.open?$('dialogNotice'):$('notice');
clearTimeout(timer);$('notice').textContent='';
box.textContent=v;timer=setTimeout(()=>box.textContent='',ms)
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
document.title=tr(meta.title)+' · Engineering Literacy';
$('bar').innerHTML='<div class="wrap row">'+btn('menu',icon('menu'),'square',t('課程選單','Course menu'))+'<a class="brand" href="#top">Engineering Literacy</a><div class="tools">'+btn('audio',icon('audio')+'<span>'+t('朗讀','Listen')+'</span>','audio',t('朗讀目前的學習區塊','Read the current section'))+btn('lang',t('EN','繁中'),'square',t('Switch to English','切換為繁體中文'))+btn('theme',icon(dark?'sun':'moon'),'square',t('切換明暗','Toggle theme'))+btn('stats',icon('stats')+'<span id="progress">'+progressText()+'</span>','meter',t('學習紀錄','Progress'))+'</div></div>';
$('main').innerHTML='<div class="wrap"><div class="hero"><div class="copy"><div class="eyebrow"><i></i>'+t('工程素養系列','ENGINEERING LITERACY')+'　/　'+meta.number+'</div><h1>'+tr(meta.title)+'</h1>'+(lang?'':'<div class="sub">'+meta.title.split('~')[1]+'</div>')+'<p>'+tr(meta.intro)+'</p><div class="line">'+btn('start',t('進入課程','Go to lesson')+icon('arrow'),'primary')+btn('case',t('查看案例','View case'),'plain')+(filmReady()?filmLink('filmLink','▶ '):motionLink('filmLink','▶ '))+'</div></div><div class="art"><img src="cover.svg" alt="'+tr(meta.coverAlt)+'"></div></div>'+
'<section id="lesson" tabindex="-1"><div class="row title"><h2>'+tr(meta.lead)+'</h2><div class="meta">'+icon('book')+t('5 個單元','5 lessons')+icon('time')+t('10 小時','10 hours')+'</div></div><nav class="modules">'+names.map((n,i)=>btn('unit:'+i,'<small>0'+(i+1)+'</small><b>'+tr(n)+'</b><span>'+minutes[i]+' min</span>','pick '+active(i===unit))).join('')+'</nav><article><div class="eyebrow">'+t('第 '+(unit+1)+' 單元','Module '+(unit+1))+'</div><div class="row unitHead"><h2>'+tr(long[unit])+'</h2>'+btn('glossary',icon('book')+t('名詞解釋','Glossary'),'plain')+'</div><nav class="tabs" aria-label="'+t('單元內容','Lesson sections')+'">'+topics.map((v,i)=>btn('page:'+i,tr(v)+(i===2||i===3?' <small data-count="'+i+'">'+tabCount(i)+'</small>':''),'pick '+active(i===page))).join('')+'</nav><div id="content"></div></article>'+lessonNavigation()+'</section></div>';
$('foot').innerHTML='<div class="wrap credits"><a href="https://www.ibs.ncnu.edu.tw/index.php/faculty/tenured-professor/299-smlo" target="_blank" rel="noopener noreferrer">Architect: Prof. Shihmin Lo ↗</a><span>© '+t('版權所有','All rights reserved')+'</span><a href="#top" class="topLink">↑ '+t('回頁首','Top')+'</a></div>';
paint()
}
function exhibits(all=false){return (all?'':'<strong class="caseHead">'+t('案例資料（作答時可展開查閱）','Case records (open as needed)')+'</strong>')+meta.lessons.map((l,i)=>all||meta.lessons[unit].records.includes(i)?i:-1).filter(i=>i>=0).map(i=>'<details data-case="'+i+'" '+(openCases[i]?'open':'')+'><summary>'+tr(meta.lessons[i].caseTitle)+'</summary>'+meta.lessons[i].case.map((v,n)=>n%2?'<p>'+tr(v)+'</p>':'<strong>'+tr(v)+'</strong>').join('')+'</details>').join('')}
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
const heads=d.heads.map(tr),last=body.length-1;
h='<div class="grid"><section><div class="question"><strong>'+heads[0]+'</strong><p>'+body[0]+'</p></div>'+body.slice(1,last).map((p,i)=>'<h3>'+heads[i+1]+'</h3><p>'+p+'</p>').join('')+'<details class="math"><summary>'+t('想知道怎麼算？展開看步驟','Curious about the maths? See the steps')+'</summary><p>'+body[last]+'</p>'+(d.extra?'<p>'+tr(d.extra)+'</p>':'')+'</details>'+btn('page:1',t('從第一張圖開始','Explore from the first diagram')+icon('arrow'),'primary')+'</section><div class="sticky"><h3 class="sideIntro">'+tr(meta.lessons[unit].side)+'</h3>'+diagram()+btn('case',t('查看案例資料','View case records'),'plain caseLink')+'</div></div>'}
if(page===1)h='<div class="grid narrow"><div class="figs">'+chartNames[unit].map((a,i)=>btn('fig:'+i,num(i+1)+'　'+tr(a),'pick '+active(i===fig))).join('')+'</div>'+diagram()+'</div>';
if(page===2){
h='<div class="deck"><div class="pair">'+[0,1].map(n=>{
const a=d.cards[card+n],side=flipped[n];
return '<button type="button" class="turn" title="'+t('點選翻面，再點翻回','Select to turn the card over or back')+'" data-act="flip:'+n+'" aria-pressed="'+side+'"><span class="rotor">'+[0,1].map(f=>'<span class="face '+(f?'reverse':'')+'" aria-hidden="'+(Boolean(f)!==side)+'"><strong>'+a[0][lang]+'</strong><span>'+a[f+1][lang]+'</span><i aria-hidden="true">↻</i></span>').join('')+'</span></button>'}).join('')+'</div><div class="row">'+btn('backcard',t('← 上兩張','← Previous pair'),'plain')+'<b>'+(card/2+1)+' / '+d.cards.length/2+'</b>'+btn('nextcard',t('下兩張 →','Next pair →'),'plain')+'</div></div>'}
if(page===3)h=quizView();
if(page===4){const k=d.task,cell=v=>tr(v);
const work='<h3>'+tr(k.title)+'</h3>'+k.intro.map(p=>'<p>'+tr(p)+'</p>').join('')+k.tables.map(a=>(a.title?'<h4>'+tr(a.title)+'</h4>':'')+'<div class="scroll" tabindex="0"><table><thead><tr>'+a.rows[0].map(c=>'<th>'+cell(c)+'</th>').join('')+'</tr></thead><tbody>'+a.rows.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+cell(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>').join('')+(k.steps.length?'<h4>'+t('請完成','Your task')+'</h4><ol>'+k.steps.map(p=>'<li>'+tr(p)+'</li>').join('')+'</ol>':'')+'<p class="hint">'+t('請先自行作答。本頁不收集文字，不需輸入真實資料。','Work privately before checking. No text is collected. Keep real project information private.')+'</p><details><summary>'+t('對照參考思路','Compare your reasoning')+'</summary>'+(k.hints.length>1?'<ul>'+k.hints.map(p=>'<li>'+tr(p)+'</li>').join('')+'</ul>':'<p>'+tr(k.hints[0])+'</p>')+'</details>'+(unit===names.length-1?btn('stats',t('回顧進度','Review progress')+icon('arrow'),'primary'):'');
// A task without its own tables needs the case records beside it.
h=k.tables.length?'<div class="taskPage">'+work+'</div>':'<div class="grid"><section>'+work+'</section><aside>'+exhibits()+'</aside></div>'}
$('content').innerHTML=h;
updateProgress()
}
function popup(kind){

mode=kind;let title='',body='';
if(kind==='menu'){title=tr(meta.title);body='<a class="menuitem menuLink hubLink" href="'+hub+'">'+t('← 系列首頁（所有課程）','← Series home (all courses)')+'</a>'+names.map((v,i)=>btn('unit:'+i,num(i+1)+'　'+tr(long[i]),'menuitem')).join('')+(filmReady()?filmLink('menuitem menuLink',''):'')+motionLink('menuitem menuLink','')+btn('case',t('查看案例','View case'),'menuitem')+btn('stats',t('學習紀錄','Progress'),'menuitem')+btn('glossary',t('名詞解釋','Glossary'),'menuitem')+btn('terms',t('縮寫與使用說明','Abbreviations and usage notes'),'menuitem')}
if(kind==='glossary'){title=t('名詞解釋','Glossary');const list=i=>'<dl class="glossary">'+course[i].terms.map(([n,d])=>{const [a,b]=n.split('~');return '<dt>'+(lang?b+(a===b?'':' <span lang="zh-Hant-TW">'+a+'</span>'):a+(a===b?'':' <span lang="en">'+b+'</span>'))+'</dt><dd>'+tr(d)+'</dd>'}).join('')+'</dl>';body=course.map((_,i)=>i===unit?i:-1).concat(course.map((_,i)=>i===unit?-1:i)).filter(i=>i>=0).map(i=>'<details '+(i===unit?'open':'')+'><summary>'+t('第 '+(i+1)+' 單元　','Lesson '+(i+1)+'　')+tr(long[i])+'</summary>'+list(i)+'</details>').join('')}
if(kind==='case'){title=tr(meta.caseTitle);body='<p>'+tr(meta.caseIntro)+'</p>'+exhibits(true)}
if(kind==='terms'){title=t('縮寫與使用說明','Abbreviations and usage notes');body='<p>'+meta.terms.join('<br>')+'</p><p>'+rights()+'</p><p>'+t('個人頁為外部連結，由你主動開啟。教材是虛構案例，工程核定由權責人負責。','The profile page is an external link that opens only when you choose it. The case is fictional. Authorised engineers make technical decisions.')+'</p><p class="voices">'+t('這台裝置可用的中英文聲線：','Chinese and English voices on this device: ')+(LocalVoice.list().join('、')||t('無','none'))+'</p>'}
if(kind==='stats'){
title=t('學習紀錄','Practice record');
body='<div class="reportGrid"><b>'+t('單元','Lesson')+'</b><b>'+t('翻轉卡','Flashcards')+'</b><b>'+t('自我測驗','Quiz')+'</b><b>'+t('答對','Correct')+'</b>'+names.map((n,i)=>{const r=quizPart(i);return '<strong>'+tr(n)+'</strong><span>'+cardPart(i).filter(Boolean).length+' / '+cardSizes[i]+'</span><span>'+r.filter(Boolean).length+' / '+r.length+'</span><span>'+r.filter(v=>v===1).length+'</span>'}).join('')+'<strong>'+t('合計','Total')+'</strong><span>'+turned.filter(Boolean).length+' / '+cardCount+'</span><span>'+total()+' / '+quizCount+'</span><span>'+record.filter(v=>v===1).length+'</span></div>'+
'<p>'+t('翻轉卡計算翻開過的張數，自我測驗計算已答題數與最新答對數。僅保留本機練習狀態，不作正式成績。','Flashcards count cards turned over at least once. Quiz shows questions attempted and latest correct answers. Local practice only, not a grade.')+'</p><p>'+(local?t('瀏覽器可能清除本機紀錄。','The browser may clear this record.'):t('本機儲存不可用或格式異常，目前只保留本次紀錄。','Storage unavailable or invalid. Session only.'))+'</p><div class="line">'+btn('export',t('匯出 CSV','Export CSV'),'primary')+btn('clear',t('清除紀錄','Clear data'),'plain')+'</div>'}
panel.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('close',icon('close'),'square',t('關閉','Close'))+'</div><div id="dialogNotice" role="status"></div>'+body;
if(!panel.open)panel.showModal();panel.scrollTop=0
}
function csv(){
let rows=['module,type,item,latest'];turned.forEach((v,n)=>{let m=0;while(n>=cardStart(m+1))m++;rows.push(['M'+(m+1),'card','C'+num(n-cardStart(m)+1),v?'turned':'unopened'].join(','))});record.forEach((v,i)=>{let m=0;while(i>=quizStart(m+1)&&m<sizes.length-1)m++;rows.push(['M'+(m+1),'quiz','Q'+num(i-quizStart(m)+1),['unattempted','correct','review'][v]].join(','))});
return rows.join('\r\n')
}
function exportData(){const a=document.createElement('a');a.download=meta.code+'-practice.csv';a.href=URL.createObjectURL(new Blob([csv()],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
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
  return {name:t('課程介紹','Course introduction'),text:[tr(meta.title),hero.querySelector('p').textContent,...names.map((n,i)=>t('第 '+(i+1)+' 單元，','Lesson '+(i+1)+', ')+tr(n))].join('\n')};
 }
 const name=t('第 '+(unit+1)+' 單元，','Lesson '+(unit+1)+', ')+tr(topics[page]);
 const copy=$('content').cloneNode(true);
 copy.querySelectorAll('svg,table,.seg,.pager,.eyebrow,.hint,.caseHead,.figs,.deck>.row,[aria-hidden="true"],details:not([open]),button:not(.turn):not(.answer)').forEach(e=>e.remove());
 copy.querySelectorAll('p,button,h1,h2,h3,summary,strong,div,span,b').forEach(e=>e.after(/^(P|H1|H2|H3|BUTTON|SUMMARY|DIV|STRONG)$/.test(e.tagName)?'\n':' '));
 return {name,text:name+t('。','.')+'\n'+copy.textContent};
}
function talk(){
if(speaking){paused=!paused;if(paused)LocalVoice.pause();else{LocalVoice.resume();const next=continueReading;continueReading=null;if(next)next()}audioButtons();return}
const unavailable=()=>notify(t(...LocalVoice.reason()),7000);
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
function enter(i,section=page){unit=i;page=section;q=card=0;fig=page===1?0:meta.lessons[i].fig;filter=false;flipped=[false,false];list=[];marked=-1;state=[]}
function move(){let a=$('lesson');a.focus({preventScroll:true});a.scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
let b=e.target.closest('button[data-act]');if(!b)return;
let action=b.dataset.act,[a,x,y]=action.split(':');x=Number(x);y=Number(y);
if(a==='audio')return talk();if(a==='stop'){place={text:'',at:0};return stopAudio()}if(speaking)stopAudio();
if(['menu','case','stats','terms','glossary'].includes(a))return popup(a);
if(a==='close')return panel.close();
if(a==='export')return exportData();
if(a==='clear'){if(confirm(t('確定清除本課程的練習紀錄？','Clear this course’s practice record?'))){record.fill(0);turned.fill(0);filter=false;marked=-1;try{localStorage.removeItem(conf);localStorage.removeItem(cardConf);local=true}catch{local=false;notify(t('本次已重設，無法確認儲存資料是否已移除。','Session reset. Local removal could not be confirmed.'))}paint();popup('stats')}return}
if(panel.open)panel.close();
if(a==='start')return move();
if(a==='unit'){enter(x,b.classList.contains('next')&&page===4?0:page);render();move();return}
if(a==='page'){page=x;state=[];fig=x===1?0:meta.lessons[unit].fig;render();document.querySelector('article').scrollIntoView({block:'start'})}
else if(a==='lang'||a==='theme'){if(a==='lang')lang=1-lang;else dark=!dark;render()}
else{
let m=course[unit];if(['fig','figprev','fignext'].includes(a)){let n=chartNames[unit].length;fig=a==='fig'?x:(fig+n+(a==='figprev'?-1:1))%n;state=[]}
if(a==='set'){state[x]=y;if(typeof choiceMade==='function')choiceMade(unit,fig,state,x)}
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
  record=Array.isArray(a)&&a.length===quizCount&&a.every(n=>[0,1,2].includes(n))?a:Array(quizCount).fill(0);
  turned=validCards(b)?b:Array(cardCount).fill(0);
 }catch{return}
 updateProgress();if(panel.open&&mode==='stats')popup('stats')
});
render();

