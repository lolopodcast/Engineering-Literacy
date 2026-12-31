"use strict";
// Interactive diagrams for Electronics. Each case returns one 480 × 240 drawing with its options and a short reading guide.
const chartNames=[
['電流的單行道~A one-way street for current','3.3 V 怎麼分~Where do the 3.3 volts go?','你的眼睛怎麼看~What your eyes see','改一顆燈，動到哪裡？~Change one LED, and what moves?'],
['小訊號，大電流~Small signal, large current','全關、半開、全開~Off, half on, fully on','兩顆料，同一把尺~2 parts, one scale','兩種降壓方式~2 ways to lower the voltage'],
['跟著訊號走~Follow the signal','格子有多細~How fine are the steps?','細，還是準？~Consistent or accurate?','平均與校正~Averaging and calibration'],
['拼出規則~Build the rule','8 列真值表~The 8-row truth table','1 個門檻，還是 2 個？~1 threshold or 2?','調整開啟的時間~Change the on time'],
['規格書在說什麼~What a data sheet tells you','同一型號，不同的料~One part number, different parts','5 台看得到嗎？~Would 5 units show it?','3 個方案~3 options']
];
function graphic(m,g,s,lang){
const t=(a,b)=>lang?b:a,L=v=>v.split('~')[lang]||v.split('~')[0];
let options=[],note='',svg='',ink="var(--ink)",hot="var(--red)",soft="var(--muted)",gold="var(--gold)",paper="var(--paper)",tile="var(--tile)",pale="rgba(226,164,62,.32)",line="var(--line)",green="#2f7d6d",blue="#2f78c4";
const text=(x,y,v,c=ink,size=16,align='middle',bold)=>svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+align+'" fill="'+c+'"'+(bold?' font-weight="700"':'')+'>'+v+'</text>';
const path=(d,c=ink,w=2,dash='')=>svg+='<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+dash+'"/>';
const fill=(d,c)=>svg+='<path d="'+d+'" fill="'+c+'"/>';
const dot=(x,y,r=5,c=hot)=>svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const ring=(x,y,r,c=line)=>svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="1.5"/>';
const rect=(x,y,w,h,c,r=5)=>svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
function pick(labels,start=0){const n=options.length;options.push(labels.split('|').map(L));return s[n]||start}
function block(x,y,w,h,v,active,size=14){rect(x,y,w,h,active?hot:tile);v.split('/').forEach((a,i,all)=>text(x+w/2,y+h/2+5+(i-(all.length-1)/2)*18,a,active?paper:ink,size,'middle',active))}
function arrow(x,y,c=hot){path('M'+(x-7)+' '+(y-6)+'l7 6-7 6',c,2.5)}
function fan(x,y,on,r=26){ring(x,y,r+6,on?green:soft);for(let a=0;a<4;a++)svg+='<ellipse cx="'+x+'" cy="'+(y-r/2-1)+'" rx="7" ry="'+(r/2)+'" fill="'+(on?green:soft)+'" opacity="'+(on?1:.45)+'" transform="rotate('+(a*90+(on?20:0))+' '+x+' '+y+')"/>';dot(x,y,5,ink)}
const wave=(x,y,w,h,f)=>{let d='';for(let i=0;i<=80;i++){d+=(i?'L':'M')+(x+w*i/80).toFixed(1)+' '+(y-h*f(i/80)).toFixed(1)}return d};
let i,j,k,n,v,a;
switch(10*m+g){
case 0:
i=pick('接對~Right way|接反~Reversed');j=pick('直流~DC|交流~AC');
if(!j){const c=i?soft:hot;path('M50 100V50H190M262 50H420V190H50V140',c,3);path('M34 100H66M41 112H59M50 112V140',ink,3);text(24,96,'+',ink,18);
fill(i?'M250 34V66L206 50Z':'M202 34V66L246 50Z',i?soft:hot);path(i?'M204 34V66':'M248 34V66',i?soft:hot,4);path('M190 50H204M248 50H262',c,3);
dot(420,120,20,i?tile:'#ffd36b');ring(420,120,20,i?soft:gold);if(!i){path('M452 96l12-9M456 120h15M452 144l12 9',gold,3);arrow(330,50);path('M210 190h-12l7-6m-7 6 7 6',hot,2.5)}
text(236,132,i?t('幾乎沒有電流','Almost no current'):t('電流順利通過','Current flows easily'),i?soft:hot,20,'middle',1);
note=i?t('二極體接反時，幾乎沒有電流通過，所以燈不亮。','Connected backwards, the diode passes almost no current, so the light stays off.'):t('二極體接對方向，電流通過，燈就亮了。','The right way round, the diode conducts and the light comes on.')}
else{const f=x=>Math.sin(x*4*Math.PI),h=x=>i?Math.min(0,f(x)):Math.max(0,f(x));path('M30 120H200M280 120H450',line,1.5);path(wave(30,120,170,55,f),soft,3);path(wave(280,120,170,55,h),hot,3.5);
fill(i?'M256 102V138L226 120Z':'M224 102V138L254 120Z',ink);path(i?'M224 102V138':'M256 102V138',ink,4);text(115,215,t('進入：兩個方向','In: both ways'),ink,15);text(365,215,t('出來：一個方向','Out: one way'),hot,15,'middle',1);
note=t('交流電來回變換方向，二極體只留下其中一半。再加上濾波和穩壓，就能供電給電子產品。','Alternating current keeps changing direction, and a single diode keeps only half of it. Add filtering and regulation, and it can power a device.')}
break;
case 1:
i=pick('紅色 2.0 V~Red 2.0 V|藍色 3.0 V~Blue 3.0 V|藍色 3.2 V~Blue 3.2 V');v=[2,3,3.2][i];n=((3.3-v)/130*1000);a=400/3.3;
text(40,34,t('電源 3.3 V','3.3 V supply'),ink,16,'start',1);rect(40,50,400,58,tile);rect(40,50,v*a,58,i?blue:hot);rect(40+v*a,50,(3.3-v)*a,58,gold);
text(40+v*a/2,85,'LED '+v.toFixed(1)+' V','#fff',19,'middle',1);text(440,132,t('電阻 ','Resistor ')+(3.3-v).toFixed(1)+' V',ink,17,'end',1);
text(40,176,t('電流','Current'),ink,16,'start');rect(110,160,330,22,tile);rect(110,160,33*n,22,hot);text(40,222,(i===0?'10':'≈ '+n.toFixed(1))+' mA',hot,30,'start',1);text(440,218,'('+'3.3 − '+v.toFixed(1)+') ÷ 130 Ω',soft,15,'end');
note=[t('紅色 LED 留下 1.3 V 給電阻，電流是 10 mA。','The red LED leaves 1.3 V for the resistor, giving 10 mA.'),t('換成藍色，電阻上只剩 0.3 V，電流降到約 2.3 mA。','With blue, only 0.3 V is left and the current falls to about 2.3 mA.'),t('同型號的另一顆藍色 LED，順向電壓只多 0.2 V，電流就只剩約 0.8 mA。','Another blue LED of the same model needs just 0.2 V more, and the current falls to about 0.8 mA.')][i];break;
case 2:
i=pick('明亮環境~Bright surroundings|黑暗環境~In the dark');a=i?[['470 nm',.676,blue],['507 nm',1,'#2b9c91'],['555 nm',.402,green],['630 nm',.0033,hot]]:[['470 nm',.091,blue],['507 nm',.444,'#2b9c91'],['555 nm',1,green],['630 nm',.265,hot]];
path('M50 186H440',line,2);a.forEach(([x,y,c],q)=>{const X=70+q*98,h=Math.max(2,y*118);rect(X,186-h,62,h,c,4);text(X+31,176-h,y<.01?'0.3%':Math.round(y*100)+'%',ink,17,'middle',1);text(X+31,206,x,ink,14);text(X+31,225,[t('藍','Blue'),t('藍綠','Blue-green'),t('綠','Green'),t('紅','Red')][q],soft,13)});
text(240,20,t('眼睛的相對敏感度','Relative sensitivity of the eye'),soft,14);
note=i?t('在暗處，藍光變得顯眼，紅光幾乎看不見。臥室裡的藍燈可能刺眼。百分比以各曲線的最高點為 100%。','In the dark, blue stands out and red almost disappears. A blue light in a bedroom may be glaring. Each curve is scaled to its own peak.'):t('光功率相同時，藍光看起來只有紅光的約 1/3 亮。百分比以各曲線的最高點為 100%。','At the same optical power, this blue looks only about 1/3 as bright as this red. Each curve is scaled to its own peak.');break;
case 3:
i=pick('電路~Circuit|BOM|舊料~Old parts|新料~New parts|重工~Rework|報價~Price');a=[t('電路與測試','Circuit/and tests'),t('BOM 與 MRP','BOM/and MRP'),t('庫存與在途','Stock and/open orders'),t('交期與訂量','Lead time and/minimum order'),t('成品與在製品','Finished and/part-built units'),t('報價與承諾','Price and/promises')];
const P=[[20,18],[180,18],[340,18],[20,178],[180,178],[340,178]];P.forEach(([x,y],q)=>{path('M240 120L'+(x+60)+' '+(y+(q<3?44:0)),q===i?hot:line,q===i?3.5:1.5)});dot(240,120,31,blue);text(240,126,'LED','#fff',17,'middle',1);P.forEach(([x,y],q)=>block(x,y,120,46,a[q],q===i,lang?12.5:14));
note=[t('問研發：電路要改嗎？哪些測試要重做？','Ask R&D whether the circuit must change and which tests to repeat.'),t('問工程與生管：從哪一版、哪一天開始生效？MRP 切換了嗎？','Ask engineering and production planning which revision applies, from what date, and whether MRP has switched.'),t('問倉管與採購：還有多少紅燈？別的產品能不能用？','Ask the warehouse and purchasing how many red LEDs remain and whether other products can use them.'),t('問採購：藍燈是共用料嗎？交期多長，最少買多少？','Ask purchasing whether the blue LED is a shared part, how long it takes and what the minimum order is.'),t('問工廠：已做好的要重工，還是照原樣出貨？','Ask the factory whether existing units need rework or can ship as they are.'),t('問業務與主管：費用誰付？誰有權核定價格？','Ask sales and management who pays and who can approve the price.')][i];break;
case 10:
i=pick('0 V|1 V|2.5 V|3.3 V');v=[0,1,2.5,3.3][i];n=[0,1,2,2][i];path('M24 120H142',n?gold:soft,3);text(80,84,t('控制電壓','Control voltage'),ink,14,'middle',1);text(80,109,v+' V',ink,19,'middle',1);text(80,141,t('接在閘極（gate）','at the gate'),soft,13);rect(142,78,72,84,n===2?hot:tile);text(178,126,t('電晶體','Transistor'),n===2?paper:ink,lang?12:14);
path('M178 78V40H400V84M400 156V200H178V162',n===2?hot:soft,n===2?6:n?2:2,n?'':'5 7');fan(400,120,n===2);text(290,30,n===2?'0.50 A':n?t('很小的電流','A tiny current'):'0 A',n===2?hot:soft,18,'middle',1);text(290,226,'5 V',soft,14);
note=[t('控制電壓是 0，電晶體關閉，風扇不轉。','With no control voltage, the transistor is off and the fan is still.'),t('1 V 落在原料的閾值範圍 0.6–1.2 V 內，可能剛開始導通，還推不動風扇。','1 V lies within the original part\'s threshold range of 0.6–1.2 V. It may just start to conduct, but it can\'t drive the fan.'),t('2.5 V 是廠商保證導通電阻的條件，風扇可以啟動。','At 2.5 V, the manufacturer guarantees the on-resistance, so the fan can start.'),t('產品提供 3.3 V，高於保證條件，原料可以完全導通。','The product supplies 3.3 V, above the guaranteed condition, so the original part turns fully on.')][i];break;
case 11:
i=pick('全關~Off|半開~Half on|全開~Fully on');a=[[t('接近 5 V','Close to 5 V'),'0 A',t('接近 0 W','Close to 0 W'),2],['1.2 V','0.40 A','0.48 W',210],['0.03 V','0.50 A','0.015 W',7]][i];
[[t('電晶體上的壓降','Drop across transistor'),a[0]],[t('電流','Current'),a[1]]].forEach(([x,y],q)=>{rect(30+q*215,24,205,74,tile);text(132+q*215,50,x,soft,14);text(132+q*215,82,y,ink,24,'middle',1)});
text(30,134,t('發熱','Heat'),ink,16,'start',1);rect(30,146,420,30,tile);rect(30,146,a[3]*2,30,i===1?hot:green);text(30,214,a[2],i===1?hot:green,28,'start',1);fan(420,212,i===2,14);
note=[t('關閉時幾乎沒有電流，所以幾乎不發熱。','When it\'s off, almost no current flows, so there is almost no heat.'),t('壓降和電流都不小，相乘後最熱。風扇只得到 3.8 V，可能轉不起來。','Both the drop and the current are sizeable, so the heat is greatest. The fan gets only 3.8 V and may not start.'),t('壓降很小，所以電流雖大，發熱卻很少。','The drop is tiny, so there is little heat even with a large current.')][i];break;
case 12:
i=pick('原料~Original|替代料~Replacement');n=x=>40+x*40;a=i?[2,4,10]:[.6,1.2,2.5];path('M40 150H450',ink,2);for(k=0;k<=10;k+=2){path('M'+n(k)+' 146V154',ink,2);text(n(k),172,k,soft,14)}text(456,172,'V',soft,14);
rect(n(a[0]),92,n(a[1])-n(a[0]),44,gold);if(!i)path('M'+n(.9)+' 92V32',gold,1.5);text(i?n(3):n(0),i?80:24,t('閾值範圍 ','Threshold ')+a[0].toFixed(1)+'–'+a[1].toFixed(1)+' V',ink,14,i?'middle':'start');
path('M'+n(a[2])+' 60V150',green,3);text(i?n(10)-6:n(2.5)+8,50,t('保證導通 ','Guaranteed at ')+a[2]+' V',green,15,i?'end':'start',1);
path('M'+n(3.3)+' 100V196',hot,4);text(n(3.3),216,t('產品的控制電壓 3.3 V','Product control voltage 3.3 V'),hot,17,'middle',1);
note=i?t('3.3 V 落在替代料的閾值範圍裡，離保證條件 10 V 還很遠。有些能導通，有些可能不行。','3.3 V falls inside the replacement\'s threshold range and far below the guaranteed 10 V. Some parts may conduct and others may not.'):t('3.3 V 已超過原料的保證條件 2.5 V，可以放心導通。','3.3 V is above the original part\'s guaranteed 2.5 V, so it will conduct as specified.');break;
case 13:
i=pick('線性式~Linear|切換式~Switching');block(24,90,86,52,'5 V',0,20);block(370,90,86,52,'3.3 V',1,20);path('M110 116H160M320 116H362',ink,3);arrow(364,116,ink);rect(160,74,160,84,tile);
if(!i){text(240,112,t('線性穩壓器','Linear regulator'),ink,15,'middle',1);text(240,136,'0.2 A',soft,15);path('M200 66q-8-9 0-18t0-18M240 66q-8-9 0-18t0-18M280 66q-8-9 0-18t0-18',hot,3);text(240,196,'(5 − 3.3) V × 0.2 A = 0.34 W',hot,19,'middle',1);text(240,222,t('多出來的電壓變成熱','The extra voltage becomes heat'),soft,15)}
else{text(240,98,t('快速開關','Rapid switching'),ink,14,'middle',1);path('M178 140V112H198V140H218V112H238V140H258V112H278V140H300',hot,3);path(wave(330,196,120,4,x=>Math.sin(x*30)),green,3);path('M40 210V182H60V210H80V182H100V210H120V182H140V210',hot,2.5);text(240,202,t('開關 → 濾波 → 平穩','Switch → filter → steady'),ink,16)}
note=i?t('切換式通常比較省電，但零件較多，也會產生切換雜訊。','A switching regulator usually wastes less power, but it needs more parts and creates switching noise.'):t('線性式簡單、雜訊低，代價是發熱。這裡忽略穩壓器本身的小電流。','A linear regulator is simple and quiet, but it gives off heat. This ignores the small current it uses itself.');break;
case 20:
i=pick('感測~Sense|放大~Amplify|濾波~Filter|ADC|顯示~Display');a=[t('感測器','Sensor'),t('放大 ×100','Gain ×100'),t('濾波','Filter'),'ADC',t('螢幕','Display')];a.forEach((x,q)=>{block(14+q*93,24,80,44,x,q===i,lang?13:14);if(q<4)path('M'+(95+q*93)+' 46h9',soft,2)});
text(240,132,['10 mV','1.0 V',t('約 1.0 V，較平穩','About 1.0 V, steadier'),'1,241 / 4,096','1,000 ppm'][i],hot,31,'middle',1);
if(i<3)path(wave(60,184,360,i===0?5:18,x=>i===2?Math.sin(x*7)*.25:Math.sin(x*7)*.3+Math.sin(x*97)*.6),i===2?green:soft,2.5);else text(240,186,i===3?'1.0 V ÷ 3.3 V × 4,096':t('準確度 ±50 ppm','Accuracy ±50 ppm'),soft,18);
note=[t('1,000 ppm 時，感測器只送出 10 毫伏特，訊號很小。','At 1,000 ppm, the sensor puts out only 10 millivolts.'),t('放大 100 倍變成 1.0 伏特，雜訊也一起放大。','A gain of 100 makes it 1.0 volt. The noise grows too.'),t('濾波減少快速跳動，但反應會慢一點。','The filter reduces rapid jumping but slows the response a little.'),t('ADC 把 3.3 伏特分成 4,096 格，1.0 伏特約落在第 1,241 格。','The ADC divides 3.3 volts into 4,096 steps. 1.0 volt falls at about step 1,241.'),t('最後換算成 ppm。數字很整齊，準確度仍取決於感測器。','Finally it\'s converted to ppm. The number looks neat, but accuracy still depends on the sensor.')][i];break;
case 21:
i=pick('10 位元~10-bit|12 位元~12-bit|16 位元~16-bit');n=[3300/1024,3300/4096,3300/65536][i];path('M56 24V196H450',soft,1.5);text(50,20,'mV',soft,13,'end');text(50,38,'10',soft,13,'end');text(50,200,'0',soft,13,'end');text(450,218,t('時間','Time'),soft,13,'end');
v=x=>.5+5.6*x+2.6*Math.sin(x*5.2);a=y=>196-y*16.4;let d='',q0=null;for(k=0;k<=360;k++){const y=Math.floor(v(k/360)/n)*n;d+=(k?(y!==q0?'H'+(60+k)+'V'+a(y).toFixed(1):''):'M60 '+a(y).toFixed(1));q0=y}d+='H420';let e='';for(k=0;k<=60;k++)e+=(k?'L':'M')+(60+6*k)+' '+a(v(k/60)).toFixed(1);path(e,gold,2,'4 5');path(d,hot,3);
text(436,60,t('每格約 ','Step ≈ ')+n.toFixed([1,1,2][i])+' mV',hot,20,'end',1);text(436,84,['1,024','4,096','65,536'][i]+t(' 格',' steps'),ink,16,'end');
note=[t('10 位元的格子最粗，看得出階梯。虛線是真正的電壓。','10 bits give the coarsest steps. The dashed line is the real voltage.'),t('12 位元每格約 0.8 毫伏特，相當於 0.8 ppm。','12 bits give steps of about 0.8 millivolts, equal to 0.8 ppm.'),t('16 位元幾乎看不出階梯。這是解析度提高，感測器並沒有變準。','With 16 bits the steps almost vanish. Resolution improves, but the sensor is no more accurate.')][i];break;
case 22:
i=pick('穩定又準~Tight, centred|穩定但偏~Tight, off-centre|分散但不偏~Scattered, centred|分散又偏~Scattered, off-centre');[92,62,32].forEach(r=>ring(150,120,r,soft));dot(150,120,4,ink);a=[[-1,-.6],[.8,-.9],[.2,.9],[-.7,.7],[1,.3],[0,-.2],[-.2,.1]];k=i>1?50:13;const ox=i%2?46:0,oy=i%2?-36:0;a.forEach(([x,y])=>dot(150+ox*(i>1?.8:1)+x*k,120+oy*(i>1?.8:1)+y*k,6,hot));
text(280,92,t('跳動','Spread'),soft,16,'start');text(280,118,i>1?t('大','Large'):t('小','Small'),i>1?hot:green,24,'start',1);text(280,154,t('固定偏差','Constant offset'),soft,16,'start');text(280,180,i%2?t('有','Yes'):t('沒有','None'),i%2?hot:green,24,'start',1);
note=[t('讀值集中，也靠近真實值。這是最理想的情況。','Readings are close together and near the true value. This is what you want.'),t('讀值很穩定，卻每次都偏同一邊。需要校正。','Readings are consistent but always off to one side. This needs calibration.'),t('讀值跳來跳去，但平均靠近中心。平均或濾波有幫助。','Readings jump around, but their average is near the centre. Averaging or filtering helps.'),t('又跳動又偏掉，兩種方法都需要。','Readings jump around and are off-centre. You need both.')][i];break;
case 23:
i=pick('原始讀值~Raw|平均~Average|校正後~Calibrated');v=x=>208-(x-970)*2.1;[980,1000,1020,1040].forEach(x=>{text(52,v(x)+5,x.toLocaleString('en-US'),soft,13,'end');path('M60 '+v(x)+'H450',line,1)});path('M60 '+v(1040)+'H450',green,3,'8 6');text(446,v(1040)-9,t('參考儀器 1,040','Reference 1,040'),green,15,'end',1);
n=i===2?40:0;[1012,988,1005,995,1000].forEach((x,q)=>{if(i!==2)dot(100+q*62,v(x),7,i?soft:hot)});if(i){path('M80 '+v(1000+n)+'H372',hot,4);text(226,v(1000+n)+25,t('平均 ','Average ')+(1000+n).toLocaleString('en-US'),hot,17,'middle',1)}
note=[t('5 次讀值在 988 到 1,012 之間跳動。','The 5 readings jump between 988 and 1,012.'),t('平均後是 1,000，跳動變少，但仍比參考儀器少 40。','The average is 1,000. The jumping is reduced, but it\'s still 40 below the reference.'),t('校正補回固定少掉的 40。參考儀器本身也要準，而且要在不同濃度下確認。','Calibration adds back the missing 40. The reference must be accurate too, and other levels need checking.')][i];break;
case 30:
i=pick('濃度正常~Level normal|濃度過高~Level high');j=pick('感測器正常~Sensor working|感測器故障~Sensor failed');k=pick('手動關~Manual off|手動開~Manual on');a=j?0:1;n=i&&a;v=n||k;const W=(d,on)=>path(d,on?hot:soft,on?4:2);
[[t('濃度過高','High level'),i,40],[t('感測器正常','Sensor working'),a,96],[t('手動開啟','Manual on'),k,176]].forEach(([x,b,y])=>{text(20,y+5,x,ink,14,'start');rect(128,y-14,28,28,b?hot:tile);text(142,y+6,b,b?paper:ink,16,'middle',1)});
W('M156 40H190V56H206',i);W('M156 96H190V80H206',a);W('M156 176H270V130H296',k);W('M266 68H280V106H296',n);block(206,44,60,48,'AND',n,15);block(296,94,56,48,'OR',v,15);W('M352 118H386',v);fan(424,118,v);text(424,184,v?t('風扇開','Fan on'):t('風扇關','Fan off'),v?green:soft,17,'middle',1);
note=j&&i&&!k?t('濃度過高，感測器卻故障，風扇不會開。這種情況要有警示，並由團隊決定預設動作。','The level is high but the sensor has failed, so the fan stays off. This case needs a warning and an agreed default.'):v?(k?t('手動開啟時，OR 成立，風扇就會開。','With manual on, the OR condition is met and the fan runs.'):t('兩個條件都成立，AND 輸出 1，風扇開啟。','Both conditions are true, so AND gives 1 and the fan runs.')):t('AND 需要兩個條件都成立，手動也沒開，所以風扇不動。','AND needs both conditions and manual is off, so the fan stays off.');break;
case 31:
i=pick('全部~All|風扇開啟~Fan on|感測器故障~Sensor failed');[t('濃度過高','High level'),t('感測器正常','Sensor OK'),t('手動開啟','Manual on'),t('風扇','Fan')].forEach((x,q)=>text(90+q*100,24,x,q===3?hot:soft,14,'middle',1));
for(k=0;k<8;k++){a=[k>>2&1,k>>1&1,k&1];v=(a[0]&&a[1])||a[2]?1:0;const h=i===1?v:i===2?!a[1]:0,y=32+k*25;if(h)rect(30,y,420,23,i===1?green:gold,4);[...a,v].forEach((x,q)=>text(90+q*100,y+17,x,h?'#fff':q===3&&v?hot:ink,16,'middle',q===3))}
note=[t('3 個輸入，每個有 0 和 1，共 8 種組合。每一列都要有答案。','3 inputs, each 0 or 1, give 8 combinations. Every row needs an answer.'),t('8 種組合中，有 5 種會讓風扇開啟。','The fan is on in 5 of the 8 combinations.'),t('感測器故障有 4 種組合。濃度讀值已不可信，該怎麼處理？','4 combinations have a failed sensor. The reading can\'t be trusted, so what should happen?')][i];break;
case 32:
i=pick('1 個門檻~1 threshold|2 個門檻~2 thresholds');a=[990,1010,995,1005,985];v=x=>150-(x-960)*1.55;rect(60,20,390,146,tile);path('M60 '+v(1000)+'H450',hot,2,'7 5');text(446,v(1000)-6,t('開 1,000','On 1,000'),hot,13,'end');if(i){path('M60 160H450',blue,2,'7 5');text(446,155,t('關 800（未按比例）','Off 800 (not to scale)'),blue,13,'end')}
a.forEach((x,q)=>{const X=94+q*68;if(q)path('M'+(X-68)+' '+v(a[q-1])+'L'+X+' '+v(x),soft,2)});k=0;n=0;a.forEach((x,q)=>{const X=94+q*68,b=x>=1000?1:i?k:0;n+=b!==k;k=b;dot(X,v(x),6,ink);text(X,v(x)+(x>1000?-11:21),x.toLocaleString('en-US'),ink,13);rect(X-30,180,60,24,b?green:tile);text(X,197,b?t('開','On'):t('關','Off'),b?'#fff':soft,14,'middle',1)});
text(240,230,t('切換 ','Switches ')+n+t(' 次',n===1?' time':' times'),n>1?hot:green,18,'middle',1);
note=i?t('達到 1,000 才開，降到 800 才關。讀值在中間跳動時，風扇維持開啟。','The fan turns on at 1,000 and off only at 800. While readings move in between, it stays on.'):t('只有 1 個門檻時，讀值在 1,000 附近跳動，風扇就一直開開關關。','With one threshold, readings around 1,000 keep switching the fan on and off.');break;
case 33:
i=pick('20%|60%|100%',0);n=[.2,.6,1][i];path('M50 40V150H450',soft,1.5);text(44,58,'5 V',soft,13,'end');text(44,155,'0',soft,13,'end');let z='M54 150';for(k=0;k<4;k++){const X=54+k*96;z+='V54H'+(X+96*n)+(n<1?'V150H'+(X+96):'')}path(z,hot,3.5);path('M54 '+(150-96*n)+'H440',green,3,'8 6');
text(50,200,t('開啟時間 ','On ')+Math.round(n*100)+'%',ink,18,'start',1);text(450,200,t('平均約 ','Average ≈ ')+(5*n)+' V',green,22,'end',1);
note=[t('大部分時間是關的，平均約 1 V，風扇可能轉不起來。','It\'s off most of the time. The average is about 1 V and the fan may not start.'),t('開啟 60% 的時間，平均約 3 V。電壓還是 5 V，只是開得比較短。','On for 60% of the time, the average is about 3 V. The voltage is still 5 V, just for less of the time.'),t('一直開著，平均就是 5 V。實際轉速要看風扇規格。','Always on, the average is 5 V. The actual speed depends on the fan.')][i];break;
case 40:
i=pick('極限~Limits|建議~Recommended|範圍~Range|條件~Conditions');rect(60,8,360,224,paper);path('M60 8H420V232H60Z',line,1.5);text(76,30,t('虛構規格書 · 電晶體','Fictional data sheet · Transistor'),soft,13,'start');
[[t('絕對最大額定值','Absolute maximum ratings'),t('控制電壓 ±20 V','Control voltage ±20 V'),40],[t('建議操作條件','Recommended operating conditions'),t('控制電壓 10 V','Control voltage 10 V'),92]].forEach(([x,y,Y],q)=>{if(q===i)rect(68,Y,344,46,pale);text(78,Y+19,x,ink,14,'start',1);text(78,Y+38,y,ink,14,'start')});
if(i===2)rect(208,146,96,80,pale);if(i===3)rect(306,146,106,80,pale);[[t('項目','Item'),t('最小','Min'),t('最大','Max'),t('測試條件','Condition')],[t('閾值電壓','Threshold'),'2.0','4.0 V','0.25 mA'],[t('導通電阻','On-resistance'),'—','50 mΩ','10 V']].forEach((R,q)=>[78,232,280,360].forEach((X,c)=>text(X,166+q*25,R[c],q?ink:soft,13,c?'middle':'start',!q)));
note=[t('這是不能超過的極限，不是平常使用的目標。','These are limits you mustn\'t exceed, not targets for normal use.'),t('平常使用要落在這裡。產品只有 3.3 V，已經不符合。','Normal use should fall here. At 3.3 V, the product already doesn\'t meet it.'),t('設計要能接受最小到最大的每一顆。典型值不是保證。','The design must accept every part from minimum to maximum. A typical value isn\'t a guarantee.'),t('數字只在這些條件下成立。50 毫歐姆是在 10 V 時量的。','The figures hold only under these conditions. The 50 milliohms was measured at 10 V.')][i];break;
case 41:
i=pick('25°C|10°C');n=x=>50+(x-1.8)*165;rect(n(2.8),34,n(4.2)-n(2.8),140,pale,4);path('M50 176H450',ink,2);[2,2.5,3,3.5,4].forEach(x=>{path('M'+n(x)+' 172V180',ink,2);text(n(x),196,x.toFixed(1),soft,14)});text(450,218,t('閾值電壓（V）','Threshold (V)'),soft,14,'end');path('M'+n(3.3)+' 24V176',hot,3);text(n(3.3)+6,22,t('控制電壓 3.3 V','Control voltage 3.3 V'),hot,14,'start',1);text(n(3.72),54,t('餘裕不足','Too little margin'),ink,14);
for(k=0;k<40;k++){const base=2.06+.62*((k*7%40)/39)*(.62+.38*((k*13%40)/39))+(k===5?.12:k===18?.1:k===31?.11:0),x=base+(i?.1:0),y=62+(k*11%10)*11;v=[5,18,31].includes(k)?(i?2.86+(k%3)*.05:2.68+(k%3)*.03):Math.min(x,2.76);dot(n(v),y,5,v>2.8?hot:green)}
note=i?t('溫度降低，閾值整體升高，少數幾顆就推不動了。這是示意圖，低溫是不是原因還要測試確認。','As it gets colder, every threshold rises and a few parts no longer have enough margin. This is an illustration. Testing must confirm whether cold is the cause.'):t('40 個點代表 40 顆合格的替代料，每一顆的閾值都不同。位置是示意，不是量測值。','The 40 dots stand for 40 good replacement parts, each with a different threshold. Positions are illustrative, not measured.');break;
case 42:
i=pick('抽 5 台~Draw 5 units|抽 40 台~Draw 40 units');n=i?4:68;for(k=0;k<100;k++)rect(24+(k%20)*21.6,22+Math.floor(k/20)*25,18,21,k<n?green:hot,3);text(24,176,n+'%',green,30,'start',1);text(104,174,t('全部正常，看不出問題','all work, so nothing looks wrong'),ink,15,'start');text(24,214,(100-n)+'%',hot,30,'start',1);text(104,212,t('至少出現 1 台異常','at least 1 unit fails'),ink,15,'start');
note=i?t('改抽 40 台，全部正常的機率只剩約 4%，問題幾乎藏不住。','With 40 units, the chance that all work falls to about 4%. The problem has almost nowhere to hide.'):t('假設不良率真的是 7.5%。每一格代表抽一次 5 台，100 次中約有 68 次完全看不出問題。','Suppose 7.5% of units really fail. Each square is one draw of 5 units. In about 68 of 100 draws, nothing looks wrong.');break;
case 43:
i=pick('A 等原料~A Wait|B 改電路~B Redesign|C 另找料~C New part');n=w=>60+w*30;a=[12,6,4];path('M60 178H430',ink,2);[0,4,8,12].forEach(w=>{path('M'+n(w)+' 174V182',ink,2);text(n(w),200,w,soft,14)});text(240,222,t('週','Weeks'),soft,14);a.forEach((w,q)=>{const y=34+q*46;text(40,y+21,'ABC'[q],q===i?hot:soft,18,'middle',1);rect(60,y,w*30,30,q===i?hot:tile);text(70,y+21,w+t(' 週',' weeks'),q===i?paper:ink,15,'start',q===i)});path('M'+n(8)+' 20V178',green,3,'8 5');text(n(8)+6,20,t('答應出貨：第 8 週','Promised: week 8'),green,14,'start',1);
note=[t('不用改設計，但比承諾晚 4 週，交期也還沒有書面確認。','No design change, but it\'s 4 weeks late and the date isn\'t confirmed in writing.'),t('需要 NT$60,000 和新電路板，低溫表現還要驗證。','It needs NT$60,000 and a new board, and low-temperature results are still pending.'),t('最快，每顆多 NT$1，但還沒選定料號與供應商。','It\'s the fastest and costs NT$1 more per part, but no part or supplier has been chosen.')][i];break;
}
return {title:L(chartNames[m][g]),options,note,svg}
}
