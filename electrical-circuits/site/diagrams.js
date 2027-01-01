"use strict";
const chartNames=[
['電壓、電流與電阻~Voltage, current and resistance','單位換算~Unit conversion','怎麼看這 3 份資料？~Reading the 3 records'],
['開關與迴路~Switch and loop','串聯與並聯~Series and parallel','各模組的電流~Branch currents','電壓怎麼分配？~Loop voltage'],
['各模組合計要用多少電？~Total power demand','剩餘容量~Capacity left','配線造成的壓降~Wiring voltage drop','功率與能量~Energy use'],
['週期與偏移~Period and offset','切換時會突然跳升嗎？~Can the value jump instantly?','充電曲線~RC charging','電壓短暫下降~A brief voltage dip'],
['量測情境~Measurement points','敘述分類~Classify evidence','對照設計~Controlled comparison','審查前的安排~Preparing for review']
];
function graphic(m,g,s,lang){
const t=(a,b)=>lang?b:a,L=v=>v.split('~')[lang]||v.split('~')[0];
let statement='',guide='',options=[],note='',svg='',ink="var(--ink)",hot="var(--red)",soft="var(--muted)",gold="var(--gold)";
const text=(x,y,v,c=ink,size=16,align='middle')=>svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+align+'" fill="'+c+'">'+v+'</text>';
const path=(d,c=ink,w=2,dash='')=>svg+='<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+dash+'"/>';
const dot=(x,y,r=5,c=hot)=>svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const rect=(x,y,w,h,c,r=5)=>svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
function pick(labels){let n=options.length;options.push(labels.split('|').map(L));return s[n]||0}
function block(x,y,w,v,active=false){rect(x,y,w,43,active?hot:'var(--tile)');text(x+w/2,y+27,v,active?'var(--paper)':ink,15)}
function axis(a,b){path('M58 26V202H450',soft,1.2);text(46,20,a,soft,13);text(467,222,b,soft,12)}
function loop(on,second=false){
path('M85 99V55H198M269 55H369V89l-12 8 24 14 -24 14 24 14 -12 8V187H85V139');
path('M65 99H105M74 112H96M85 112V139',hot,3);text(54,95,'+');text(54,121,'−');
if(!second){dot(198,55);dot(269,55);path('M198 55L269 '+(on?55:30),hot,4)}
if(on){path('M125 55h45l-10-6m10 6-10 6',hot,3);path('M203 187h-45l10-6m-10 6 10 6',hot,3)}
}
let k=10*m+g,i,j,u,v,r,w;
switch(k){
case 0:case 10:
i=pick(k?'斷開~Open|閉合~Closed':'電壓~Voltage|電流~Current|電阻~Resistance');loop(!k||i);text(126,126,'5 V',!k&&!i?hot:ink,20);text(419,124,'10 Ω',i===2?hot:ink,18);
text(237,133,k&&!i?'0 A':'0.5 A',hot,32);
note=k?(i?t('迴路閉合，5 V ÷ 10 Ω = 0.5 A。','Closed path. 5 V ÷ 10 Ω = 0.5 A.'):t('電源仍有 5 V，開路電流為 0 A。','The source still provides 5 V. Open-path current is 0 A.')):[t('電源兩端的電壓是 5 伏特（V）。先認得這個單位就好，其他數字稍後再看。','The voltage across the source is 5 volts (V). Focus on this unit first.'),t('傳統電流沿箭頭流動，整個串聯迴路都是 0.5 A。','Conventional current follows the arrows at 0.5 A throughout.'),t('電阻會阻礙電流。圖中電阻是 10 歐姆（Ω），歐姆是電阻的單位。','Resistance opposes current. Here the resistor is 10 ohms (Ω).')][i];break;
case 1:
i=pick('A ↔ mA|W ↔ mW');j=pick('原單位~Original unit|毫~Milli');
for(let n=0;n<2;n++){rect(48,60+n*80,250,22,n===j?hot:soft);text(385,78+n*80,(i?['2 W','2,000 mW']:['0.5 A','500 mA'])[n],ink,21)}
note=t('兩條線一樣長，表示數量相同。改用較小的單位「毫」來表示，數字就變成 1,000 倍。','The bars are equal because the quantity is unchanged. With the prefix “milli”, the number is 1,000 times as large.');break;
case 2:
i=pick('產品需求~Requirement|電源標籤~Supply label|測試紀錄~Test log');
text(240,46,t(['裝置需要什麼？','電源能提供多少？','實際量到多少？'][i],['What does the device need?','What can the supply provide?','What did the test show?'][i]),ink,21);
text(240,116,t(['5 伏特','1 安培','0.40 安培'][i],['5 volts','1 ampere','0.40 amperes'][i]),hot,36);
path('M86 143H394',soft,1);
text(240,176,t(['容許範圍 4.75 至 5.25 伏特','指定條件下的供電能力','相當於 400 毫安培'][i],['Allowed range: 4.75 to 5.25 volts','Rated capacity under stated conditions','Equivalent to 400 milliamperes'][i]),ink,17);
text(240,211,['5 V ±5%','1 A','0.40 A = 400 mA'][i],soft,16);
note=[t('需求文件說明裝置能接受的電壓範圍。伏特寫作 V。可以問：「這個範圍適用於哪些工作模式？」','The requirement gives the allowed voltage range. V means volts. Ask which operating modes this range covers.'),t('安培寫作 A。標籤上的 1 A 是電源在指定條件下的供應能力。裝置需要多少，才會取用多少。請供應商補充適用條件。','A means amperes. The 1 A rating describes supply capacity. Actual current depends on demand. Ask which conditions the rating covers.'),t('這是測試人員當時量到的電流。它與一般模式的預估數字相同，但紀錄沒寫當時在做什麼、量的是哪裡。先請測試人員補上這兩項。','The tester recorded this current. It matches the normal estimate, but the log omits the mode and measurement point. Ask for both.')][i];break;
case 40:
i=pick('電源端~Source|一般使用~Normal|最忙時~Peak|判定練習~Practice');
text(240,51,options[0][i],soft,18);text(240,120,['5.00 V','4.90 V','4.78 V','4.76 ±0.02 V'][i],hot,34);
text(240,180,t(['從電源送出','裝置收到的電壓','尖峰模式穩定後的裝置端','練習區間 4.74 至 4.78 伏特'][i],['Supply output','Device input','Device input after settling','Exercise range: 4.74 to 4.78 volts'][i]));
note=[t('這是電源送出的電壓。讀報告時，記得先確認量測位置。','This is the voltage at the supply. Always identify the measurement point.'),t('這是裝置端一般使用時的讀值。導線上的壓降可能讓它略低於電源端。','In normal use, the device may receive a slightly lower voltage because of wiring losses.'),t('這是穩定後的讀值。要找瞬間下降，還得查看波形。','This is a settled reading. Check the waveform for brief drops.'),t('另設練習。約定整個區間至少要有 4.75 伏特。但下界只有 4.74 伏特，因此這次無法依約通過。','In this separate exercise the whole interval must reach 4.75 volts. The lower bound of 4.74 volts fails that rule.')][i];break;
case 11:
i=pick('串聯~Series|並聯~Parallel|低阻短路~Short circuit');
if(i===2){text(240,105,t('低阻路徑','Low resistance'),hot,26);text(240,157,t('檢查限流與保護','Check limits and protection'));note=t('結果取決於電源與保護設計。請勿實作短路。','Behaviour depends on source protection. Do not create a short.');break}
path('M62 90V45H407V190H62V137M40 90H84M50 107H74M62 107V137');text(103,126,'6 V');
if(i)path('M235 45V190');for(let n=0;n<2;n++)block(i?195+n*172:367,i?98:64+n*65,80,'3 Ω',true);
text(218,222,i?'1.5 Ω · 4 A':'6 Ω · 1 A',hot,19);note=i?t('每個電阻兩端都是 6 伏特，各流過 2 安培，合計 4 安培。','Each branch sees 6 V and 2 A, drawing 4 A in total.'):t('同一電流 1 A 流過兩個電阻，各降 3 V。','Both carry 1 A. Each drops 3 V.');break;
case 12:case 20:
i=pick(k===12?'原設計~Original|顯示開路~Display open':'一般~Normal|尖峰~Peak|變更估算~Change');u=k===12?[40,120,i?0:180,60]:[[40,120,180,60],[60,180,250,410],[60,180,310,410]][i];
v=u.reduce((a,b)=>a+b);text(240,32,v+' mA'+(k===20?'  ·  '+(v*.005).toFixed(1)+' W':''),hot,24);
if(k===12){
path('M28 58H425M28 189H425');text(28,49,'+');text(28,209,'−');
u.forEach((n,a)=>{let x=91+a*110;path('M'+x+' 58V'+(n?189:74));if(!n)path('M'+x+' 189V96l12-16');dot(x,58,3);dot(x,189,3);block(x-43,109,86,n+' mA',a===2);text(x,218,t(['感測','控制','顯示','無線'][a],['Sensor','Control','Display','Radio'][a]),ink,14)})}
else u.forEach((n,a)=>{let y=64+a*42;text(95,y+6,t(['感測','控制','顯示','無線'][a],['Sensor','Control','Display','Radio'][a]),ink,14,'end');rect(108,y-9,n*.65,17,a===3?gold:hot);text(120+n*.65,y+6,n+' mA',ink,15,'start')});
note=k===12?t('把 4 路電流加起來，就是流回電源的總電流。','The currents in the 4 branches add up to the return current.'):i===2?t('先假設無線傳輸最多仍用 410 毫安培。調亮螢幕後，平常會用多少電還要再量。','Assumes a 410 mA radio peak. Revised normal demand is unknown.'):t('先把各模組的電流加起來，再用電源標籤上的 5 伏特估算功率。圖中的 mA 代表毫安培。','Add the branch currents in milliamperes (mA). Use the 5 volts on the label to estimate power.');break;
case 13:
i=pick('升壓~Rise|路徑~Path|負載~Load');path('M36 185H91V50H212V65H362V185H438',soft,2);
[[91,50,'+5.00 V'],[212,65,'−0.22 V'],[362,185,'−4.78 V']].forEach(([x,y,val],a)=>{if(a<=i){dot(x,y);text(x+32,y-18,val,hot)}});text(237,220,t('沿迴路的位置','Position along loop'));note=t("迴路練習。假設壓降全來自配線。","Loop exercise. Assume all voltage loss comes from wiring. ")+['0 + 5.00 = 5.00 V','5.00 − 0.22 = 4.78 V','5.00 − 0.22 − 4.78 = 0 V'][i];break;
case 21:
i=pick('900 mA|960 mA|1,000 mA');u=[90,96,100][i];rect(40,112,400,23,'var(--good)');rect(40,112,u*4,23,hot);text(240,82,(100-u)+'%','var(--good)',40);text(40,162,'0');text(435,162,'1 A');text(240,197,t('剩餘容量','Remaining capacity'),'var(--good)');note=t('紅色是預計用掉的容量，綠色是額定 1 安培中還剩下的部分。能否滿足需求，還要看測試條件。','Red shows expected use. Green shows how much of the 1 A rating remains. Check test conditions before deciding.');break;
case 22:
i=pick('0 A|0.5 A|0.8 A');j=pick('0.20 Ω|0.25 Ω');u=[0,.5,.8][i];r=[.2,.25][j];path('M45 110H435');block(27,88,110,'5.00 V');block(176,88,125,(u?'−':'')+(u*r).toFixed(u===.5&&r===.25?3:2)+' V',true);block(340,88,112,(5-u*r).toFixed(u===.5&&r===.25?3:2)+' V');text(240,57,t('來回路徑','Round trip'));text(240,184,t('配線損耗 ','Wiring loss ')+Number((u*u*r).toFixed(3))+' W',hot,21);note=t('假設電流保持不變。電源供應的功率，一部分由裝置使用，其餘消耗在配線上。','Constant-current model. Source power equals load power plus path loss.');break;
case 23:
i=pick('0 h|1 h|3 h');u=[0,1,3][i];axis('W','h');rect(59,70,115*u,131,hot,0);text(34,75,2);text(58+115*u,222,u);text(245,48,2*u+' Wh',hot,24);note=t('2 W × 運作時間。矩形面積是能量。','2 W × elapsed hours. The rectangle represents energy.');break;
case 30:
i=pick('1 ms|2 ms');j=pick('0 V|5 V');axis('V','ms');for(let a of [0,5]){text(39,169-23*a,a);path('M58 '+(164-23*a)+'H438',soft,1,'4 4')}
path(Array.from({length:241},(_,a)=>(a?'L':'M')+(58+a*1.58)+' '+(164-23*(5*j+Math.sin(a*Math.PI/30/(i+1))))).join(''),hot,3);
text(58,222,0);text(438,222,4);text(280,25,(i?500:'1,000')+' Hz',hot,18);note=t('正弦波振幅 1 V，週期平均 ','Sine amplitude 1 V. Cycle mean ')+(j*5)+' V. '+(j?'':t('有效值約 0.707 V。','RMS ≈ 0.707 V.'));break;
case 31:
i=pick('切換前~Before|切換後~After');[0,1].forEach(n=>{let y=85+n*105;text(50,y-25,n?'A':'V');path('M68 '+y+'H195q59 0 122 -42h103',hot,3);dot(i?205:185,y,5,gold);path('M195 '+(y+10)+'v-55',soft,1,'3 4')});text(412,217,t('時間 →','Time →'));note=t('切換的那一刻，兩條線都沒有突然跳高。上圖看電容器的電壓，下圖看電感器的電流。這裡假設輸入電流與電壓有限。','Schematic. Ideal capacitor voltage and inductor current remain continuous under finite current and voltage respectively.');break;
case 32:
guide=t('先選電阻和電容量，再看電壓上升得多快。1 千歐姆（kΩ）等於 1,000 歐姆（Ω），1 微法拉（μF）等於 0.000001 法拉（F）。把電阻乘以電容量，就得到時間常數（τ）。經過 1 個時間常數，電壓約達最終值的 63.2%。','Choose a resistance and a capacitance to see how quickly the voltage rises. 1 kilohm (kΩ) equals 1,000 ohms (Ω). 1 microfarad (μF) equals 0.000001 farads (F). Multiply resistance by capacitance to get the time constant (τ). After 1 time constant, the voltage reaches about 63.2% of its final value.');
i=pick('1 kΩ|2 kΩ');j=pick('1 μF|2 μF');u=[0,1,3][pick('起點~Start|1 τ|3 τ')];v=(i+1)*(j+1);axis('V','ms');text(36,51,5);path('M58 46H435',soft,1,'4 4');path(Array.from({length:151},(_,a)=>(a?'L':'M')+(58+a*2.4)+' '+(46+156*Math.exp(-a/30))).join(''),hot,3);dot(58+72*u,46+156*Math.exp(-u),6,gold);text(65+72*u,224,u*v);text(418,222,5*v);text(309,150,(5*(1-Math.exp(-u))).toFixed(2)+' V',hot,26);note=t('時間常數 τ = ','Time constant τ = ')+v+' ms. '+t('電壓從 0 V 開始上升，逐漸接近 5 V。','Voltage rises from 0 V toward 5 V.');break;
case 33:
i=pick('全段~Full|放大~Zoom');axis('V','ms');u=i?[[0,4.75],[.7,4.65],[2,4.75]]:[[-1,4.78],[0,4.75],[.7,4.65],[2,4.75],[3,4.78]];
let pts=u.map(([x,y])=>[76+(x+(i?0:1))*350/(i?2:4),202-(y-4.6)*800,x]);
path('M58 82H450',soft,1,'4 4');path(pts.map(([x,y],a)=>(a?'L':'M')+x+' '+y).join(''),hot,3,'6 5');
pts.forEach(([x,y,val])=>{dot(x,y);text(x,222,val,ink,13)});[4.6,4.65,4.75,4.8].forEach(y=>text(31,207-(y-4.6)*800,y.toFixed(2),ink,13));note=t('圖中只畫出部分電壓範圍。0.7 毫秒時最低 4.65 V，低於 4.75 V 約 2 ms。虛線僅供示意。','Only part of the voltage range is shown. Minimum 4.65 V at 0.7 ms. About 2 ms below 4.75 V. Dashed segments are illustrative.');break;
case 41:
i=pick('①|②|③|④');j=pick('選分類~Classify|事實~Fact|假說~Hypothesis|假設~Assumption|未知~Unknown');
text(240,57,'0'+(i+1)+' / 04',soft);
statement=L(['紀錄最低 4.65 V~Recorded minimum of 4.65 V','電壓下降讓裝置自己重新開機~A voltage dip made the device restart','估算時先當作高峰會重疊~For this estimate, let the peaks overlap','電壓可以短暫降到多低？~How low may the voltage briefly fall?'][i]);text(240,114,statement,ink,18);text(240,175,j?options[1][j]:'?',hot,23);
note=!j?t('請為這句話選擇分類。','Classify the statement.'):j===i+1?t('答對了。請說明還需要的證據。','Correct. What evidence might still be needed?'):t('再試一次。區分觀察、解釋、前提與缺失資料。','Try again. Distinguish observations, explanations, premises and gaps.');break;
case 42:
i=pick('固定舊韌體~Original firmware|固定新韌體~New firmware');
text(200,44,t('舊韌體','Old firmware'),ink,15);text(368,44,t('新韌體','New firmware'),ink,15);
[t('舊供電零件','Old power component'),t('新供電零件','New power component')].forEach((a,n)=>{if(lang){const words=a.split(' ');text(59,85+n*67,words.slice(0,2).join(' '),ink,15);text(59,104+n*67,words[2],ink,15)}else text(59,94+n*67,a,ink,16);[0,1].forEach(b=>block(118+b*168,66+n*67,162,b===n?(n?t('10 次中有 0 次','0 of 10 tests'):t('20 次中有 3 次','3 of 20 tests')):t('還沒測試','Not tested'),i===b))});
text(240,224,t('觀察項目：裝置是否自己重新開機','Unexpected restarts by configuration'),soft,15);
note=i?t('選擇新韌體時，還缺「舊供電零件搭配新韌體」的結果。「還沒測試」和「測了 10 次都沒發生」是兩回事。','With new firmware, test the old power component too. Missing results differ from 10 tests with no restarts.'):t('先用相同的舊韌體。還要補測「新供電零件搭配舊韌體」，才有辦法在同一欄比較兩個供電零件。','Keep the original firmware. Test the new power component with that firmware so you can compare both power components in one column.');break;
case 43:
i=pick('第 1 日~Day 1|第 2 日~Day 2|第 3 日~Day 3');j=pick('待補~Pending|模擬補齊~Simulate complete');
path('M78 94H402',soft);[0,1,2].forEach(a=>{dot(78+a*162,94,9,a===i?hot:soft);text(78+a*162,65,'0'+(a+1));text(78+a*162,134,t(['規格','比較與複測','送審'][a],['Limits','Comparison','Review'][a]),ink,15)});
text(240,189,j?t('可送審','Ready for review'):t('保留議題','Keep open'),hot,22);note=L(['確認電壓能降多低、能持續多久，核對版本並同步紀錄時間。~Check the allowed dip and duration, confirm versions and synchronise the clocks.','使用相同韌體比較新舊供電零件，並確認原本正常的功能仍能運作。~Compare power components with the same firmware and retest previously working features.','技術主管確認是否符合規格，專案主管決定時程。~The technical lead checks compliance. The project lead decides the schedule.'][i]);break;
default:throw Error('Unknown figure')
}
return {statement,guide,options,note,svg,title:L(chartNames[m][g])}
}

// In lesson 5, diagram 2, a new day returns the second choice to its first option.
function choiceMade(unit,fig,state,row){if(unit===4&&fig===1&&row===0)state[1]=0}
