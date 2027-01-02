"use strict";
const meta={
 "code": "CD01",
 "store": "el.cd.web.01",
 "number": "03",
 "film": "https://youtu.be/rZYQ11zEJV4",
 "animation": "../animation/Preview.html",
 "title": "電路設計、電路板與 EMC~Circuit Design, PCBs and EMC",
 "lead": "從 5 個工作問題開始~5 questions for your next review",
 "intro": "客戶說：「薄一點，再便宜一點。」採購說：「電路圖沒改，只是換一張板子。」身為產品或專案經理，你會先問什麼，再答應？~“Make it thinner, and a little cheaper,” says the customer. “The schematic is the same. It's just a different board,” says purchasing. As a product or project manager, what would you ask before saying yes?",
 "coverAlt": "做薄後的環境監測器，標示厚度從 28 毫米變成 20 毫米，旁邊是一張 2 層電路板。~The thinner environmental monitor, marked as going from 28 to 20 millimetres, beside a 2-layer circuit board.",
 "caseTitle": "薄一點，也便宜一點~Thinner, and cheaper too",
 "caseIntro": "你負責電子學裡的新機型。北美客戶要下單 10,000 台，但要求機身做薄，也要降價。團隊沒問研發就答應了，後來第 2 版功能正常，預掃描卻超標。先讀資料，再決定要問誰。~You manage the new model from Electronics. A North American customer wants 10,000 units, but thinner and cheaper. The team agreed without asking R&D. Version 2 works, yet its pre-scan is over the limit. Read the records, then decide who to ask.",
 "terms": [
  "PCB · Printed circuit board · 印刷電路板",
  "EMC · Electromagnetic compatibility · 電磁相容",
  "ESD · Electrostatic discharge · 靜電放電",
  "NRE · Non-recurring engineering · 一次性工程費用",
  "DFM · Design for manufacturing · 可製造性設計",
  "ECN · Engineering change notice · 工程變更通知",
  "BOM · Bill of materials · 物料清單",
  "FCC · Federal Communications Commission · 美國聯邦通訊委員會",
  "dBµV/m · Decibels relative to 1 microvolt per metre · 以每公尺 1 微伏特為基準的分貝",
  "MHz · Megahertz · 百萬赫茲",
  "ppm · Parts per million · 百萬分之一",
  "CSV · Comma-separated values · 逗號分隔值"
 ],
 "lessons": [
  {
   "name": "薄的就好？~Is thinner enough?",
   "long": "選型取捨與改版獲利~Choosing parts and checking the profit",
   "minutes": 120,
   "side": "先看誰占高度~What takes up the height?",
   "caseTitle": "客戶的要求~The customer's request",
   "case": [
    "做薄~Thinner",
    "機身從 28 毫米做薄到 20 毫米。機身內的零件高度不能超過 3.0 毫米。~Take the body from 28 to 20 millimetres. Parts inside can be no taller than 3.0 millimetres.",
    "降價~Cheaper",
    "每台從 NT$1,200 降到 NT$1,120。採購建議電路板從 4 層改成 2 層，每台省 NT$20。~Cut the price from NT$1,200 to NT$1,120. Purchasing suggests a 2-layer board instead of 4, saving NT$20 per unit.",
    "數量與費用~Quantity and cost",
    "改版後訂 10,000 台，不改版估計 6,000 台。一次性工程費用 NT$820,000。~10,000 units with the redesign, or an estimated 6,000 without it. One-off engineering costs are NT$820,000."
   ],
   "records": [
    0
   ],
   "fig": 0
  },
  {
   "name": "只是換板子？~Just a new board?",
   "long": "從電路圖到電路板~From schematic to board",
   "minutes": 120,
   "side": "電路圖變成實物~From drawing to real board",
   "caseTitle": "第 2 版改了什麼~What changed in version 2",
   "case": [
    "第 1 版~Version 1",
    "4 層板、原電感、15 公分風扇線。~4-layer board, original inductor, 15-centimetre fan cable.",
    "第 2 版~Version 2",
    "2 層板、電感乙、30 公分風扇線。電路圖和板厚都沒變。~2-layer board, inductor B, 30-centimetre fan cable. The schematic and board thickness are unchanged.",
    "風扇走線~The fan trace",
    "長 100 毫米，電流 0.50 安培，壓降上限 0.05 伏特。~100 millimetres long, carrying 0.50 amperes, with a limit of 0.05 volts for the drop."
   ],
   "records": [
    1
   ],
   "fig": 0
  },
  {
   "name": "從哪裡回來？~Where does it return?",
   "long": "回流、去耦與擺放~Return current, decoupling and placement",
   "minutes": 120,
   "side": "跟著電流繞一圈~Follow the loop",
   "caseTitle": "布局與讀值~Layout and readings",
   "case": [
    "讀值~The reading",
    "二氧化碳平均值正確，跳動從約 ±20 變成 ±60 ppm。~The average carbon dioxide reading is right, but it now jumps by about ±60 ppm instead of ±20.",
    "接地~The ground",
    "風扇的寬走線從板邊切出一道缺口，寬 20 毫米，超過時脈線 9 毫米。~The fan's wide trace cuts a gap in from the board edge. It is 20 millimetres wide and runs 9 millimetres past the clock trace.",
    "擺放~Placement",
    "去耦電容離微控制器 25 毫米，第 1 版是 3 毫米。感測線離電感 5 毫米。~The decoupling capacitor is 25 millimetres from the microcontroller, compared with 3 in version 1. The sensor trace is 5 millimetres from the inductor."
   ],
   "records": [
    1,
    2
   ],
   "fig": 0
  },
  {
   "name": "會干擾別人嗎？~Does it disturb others?",
   "long": "電磁相容與預掃描~EMC and the pre-scan",
   "minutes": 120,
   "side": "雜訊怎麼出去？~How does the noise get out?",
   "caseTitle": "預掃描~The pre-scan",
   "case": [
    "結果~The result",
    "168 MHz，距離 3 公尺：第 2 版量到 49.5，限值 43.5，內部目標 37.5 dBµV/m。~At 168 MHz and 3 metres, version 2 measured 49.5. The limit is 43.5 and the internal target is 37.5 dBµV/m.",
    "試過的方法~What was tried",
    "拔掉風扇線是 41.5。加導電布與磁環是 42.5。每項只測 1 台。~41.5 with the fan cable unplugged. 42.5 with conductive fabric and a ferrite ring. 1 unit each.",
    "還沒測試~Not tested",
    "第 1 版、只換回原電感，以及只改用 15 公分風扇線。~Version 1, going back to the original inductor only, and a 15-centimetre fan cable only."
   ],
   "records": [
    1,
    3
   ],
   "fig": 0
  },
  {
   "name": "可以送測嗎？~Ready to test?",
   "long": "送測、改版與共用料決策~Testing, redesign and shared parts",
   "minutes": 120,
   "side": "3 條路，各有代價~3 options, each with a cost",
   "caseTitle": "方案與回報~Options and reports",
   "case": [
    "3 個方案~3 options",
    "A 外加導電布與磁環，B 修改 2 層板，C 改回 4 層板。客戶 12 週後要 10,000 台。~A: add fabric and a ferrite ring. B: revise the 2-layer board. C: go back to 4 layers. The customer wants 10,000 units in 12 weeks.",
    "舊電感~The old inductor",
    "庫存 18,000 顆，在途 12,000 顆。臺灣與歐盟機型每月共用 5,000 顆，都已認證。~18,000 in stock and 12,000 on order. Approved Taiwan and EU models use 5,000 a month between them.",
    "潛在客戶~Possible customers",
    "丙 2,000 台、機率 50%。丁 1,500 台、機率 20%。~Customer P: 2,000 units at 50%. Customer Q: 1,500 units at 20%."
   ],
   "records": [
    3,
    4
   ],
   "fig": 0
  }
 ]
};
const course=[
 {
  "heads": [
   "客戶的要求~The customer's request",
   "從哪裡看起~Where to look",
   "基礎：板層變少，機身不會變薄~The basics: fewer layers don't make it thinner",
   "把「薄一點」變成規格~Turning “thinner” into a specification",
   "基礎：電源裡為什麼有電感~The basics: why there's an inductor in the power supply",
   "回到案例：最薄的不一定能用~Back to the case: the thinnest may not work",
   "划不划算~Does it pay?",
   "看競品，也問客戶為什麼~Check rival products, and ask the customer why",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "新機型的第 1 版已經完成功能驗證。北美客戶看過樣機後說：「機身從 28 毫米做薄到 20 毫米，再便宜一點，我們就訂 10,000 台。」PM 沒問研發，當場答應：「只是改外觀和換板子，功能一樣。」採購也說，把電路板從 4 層改成 2 層，每台可以省 NT$20。聽起來兩個要求一次解決，真的嗎？",
   "The first version of the new model has passed its functional tests. After seeing a sample, a North American customer says, “Take the body from 28 millimetres down to 20 and lower the price a little, and we'll order 10,000.” Without asking R&D, the PM agrees on the spot: “It's only a new look and a new board. It does the same job.” Purchasing adds that going from a 4-layer board to a 2-layer one saves NT$20 per unit. It sounds as if one change meets both requests. Does it?",
   "先把「薄」和「便宜」分開，再問 3 個問題。做得到嗎？這要看機構和零件。划算嗎？降價後多賣的數量，要能補回改版的錢。值得嗎？要看競品和其他客戶。PM 不必自己回答每一題，但要知道問誰，並把答案放在同一張表上。",
   "Separate “thinner” from “cheaper”, then ask 3 questions. Can we do it? That depends on the mechanical design and the parts. Does it pay? The extra units sold at a lower price must cover the cost of the redesign. Is it worth it? Look at rival products and other customers. A PM doesn't have to answer every question, but should know who can and put the answers on one page.",
   "電路板的層數，是銅箔線路有幾層，不是板子有多厚。2 層板和 4 層板都可以做成常見的 1.6 毫米，所以減少層數可以省錢，卻不會讓機身變薄。真正占厚度的是外殼、風扇、接頭，以及電源電路裡較高的零件。機身變薄後，空氣流動的空間也變少，散熱要重新確認。所以做薄首先是機構和電源件的問題。",
   "The number of layers in a circuit board is the number of copper layers, not how thick it is. Both 2-layer and 4-layer boards can be made at the common thickness of 1.6 millimetres. Fewer layers can save money, but they won't make the body thinner. What takes up the thickness is the case, the fan, the connectors and the taller parts in the power circuit. A thinner body also leaves less room for air to move, so cooling has to be checked again. Making a product thinner is first of all a question of mechanics and power parts.",
   "工程師沒辦法照「薄一點」設計，要先換成規格（specification），也就是可以量測、可以驗收的條件。機構工程師扣掉外殼、電路板和必要的空隙後，算出零件高度不能超過 3.0 毫米。接著看方塊圖（block diagram），它用方塊表示電源、感測、控制、風扇等功能怎麼連接，可以很快找到受影響的部分。再看電路圖（schematic），它標出每一顆零件和接線。這次第一個超過高度的，是電源電路裡的電感，高 4.0 毫米。",
   "Engineers can't design to “a bit thinner”. It has to become a specification, a condition you can measure and accept or reject. After allowing for the case, the board and the necessary gaps, the mechanical engineer finds that parts can be no taller than 3.0 millimetres. Next, look at the block diagram. It shows how functions such as power, sensing, control and the fan connect, so you can quickly find what is affected. Then look at the schematic, which shows every part and connection. The first part over the limit is an inductor in the power circuit. It is 4.0 millimetres tall.",
   "晶片需要 3.3 伏特，電源是 5 伏特，中間要靠穩壓器降壓。線性穩壓器簡單，卻把多出來的電壓變成熱。供應 0.4 安培時，發熱 0.68 瓦。切換式穩壓器（switching regulator）很快地開關，假設效率是 90%，發熱只有約 0.15 瓦，適合又薄又怕熱的產品。它需要電感（inductor）暫存能量，讓電流平順。代價是零件較多，也會產生切換雜訊，這會在單元 3 和 4 再談。",
   "The chips need 3.3 volts and the supply is 5, so a regulator has to lower the voltage. A linear regulator is simple, but it turns the extra voltage into heat. Supplying 0.4 amperes, it gives off 0.68 watts. A switching regulator turns on and off very quickly. Assuming it is 90% efficient, it gives off only about 0.15 watts, which suits a thin product that mustn't get hot. It needs an inductor to store energy briefly and smooth the current. In return, you get more parts and some switching noise. Lessons 3 and 4 come back to that.",
   "選電感要同時看 3 個數字。第 1 個是高度，要低於 3.0 毫米。第 2 個是直流電阻（DC resistance），越低，發熱越少。第 3 個是飽和電流（saturation current），也就是電感能承受的電流上限。超過它，電感儲存能量的能力會明顯下降，電流起伏變大，輸出的電壓可能不穩，晶片可能重新開機。這個電路最大要供應 0.90 安培，電流還會上下起伏，這叫漣波（ripple）。從最低到最高共 0.30 安培，所以尖峰是 0.90 加上一半的 0.15，等於 1.05 安培。甲只有 2.0 毫米，最薄，飽和電流卻只有 1.0 安培，不夠。乙是 2.8 毫米、1.6 安培，兩項都符合。高於尖峰只是最低要求。穩壓器也有自己的電流上限，叫限流值，飽和電流最好也不低於它，啟動或短路時才安全。這一點要請硬體主管確認。",
   "Choosing an inductor means looking at 3 figures together. The first is height, which must be under 3.0 millimetres. The second is DC resistance. Lower means less heat. The third is saturation current, the most the inductor can take. Above it, the inductor stores energy much less well and the current swings more. The output voltage may become unsteady, and the chips may restart. This circuit supplies up to 0.90 amperes, and the current also rises and falls. That's called ripple. It swings 0.30 amperes from lowest to highest, so the peak is 0.90 plus half of that, 0.15, which makes 1.05 amperes. Part A is the thinnest at 2.0 millimetres, but its saturation current is only 1.0 ampere. That isn't enough. Part B is 2.8 millimetres and 1.6 amperes, so it meets both. Being above the peak is only the minimum. The regulator has its own current limit, and the saturation current should ideally be no lower than that, so the circuit stays safe at start-up or in a short circuit. Ask the hardware lead to check.",
   "訂單變多，不代表賺得更多。不改版時，估計客戶買 6,000 台，每台賺 NT$360。改版後客戶買 10,000 台，但售價較低，每台只賺 NT$295。另外還要付一次性工程費用（non-recurring engineering，NRE）NT$820,000，包括開模、改版、新件承認與測試。算下來，改版反而少賺 NT$30,000，要賣到約 10,102 台才不會比原本差。營業額卻多了 56%，只看營業額會以為一定划算。",
   "More orders don't always mean more profit. Without the redesign, the customer is expected to buy 6,000 units, and each earns NT$360. With it, they buy 10,000, but the price is lower and each unit earns only NT$295. There is also NT$820,000 of non-recurring engineering (NRE) cost for tooling, redesign, part approval and testing. In the end, the redesign earns NT$30,000 less. You'd have to sell about 10,102 units to be no worse off. Yet revenue rises by 56%. Look only at revenue and the deal seems certain to pay.",
   "客戶為什麼要 20 毫米？也許是要放進展示架，也許只是覺得競品比較薄。競品甲是 22 毫米，但沒有自動換氣。競品乙更便宜，卻有 30 毫米厚。自動換氣是我們獨有的，厚度則不是唯一的賣點。如果 22 毫米就能滿足客戶，零件和模具的選擇可能會多一些。同時要問業務：「這個薄型設計，還有哪些客戶會買？」多一個客戶，就多一份數量分攤 NRE。",
   "Why does the customer want 20 millimetres? Perhaps it has to fit a display rack. Perhaps a rival product just looks slimmer. Rival A is 22 millimetres thick but has no automatic ventilation. Rival B is cheaper but 30 millimetres thick. Automatic ventilation is ours alone, and thickness isn't the only selling point. If 22 millimetres would do, there may be more choice of parts and tooling. Ask sales too, “Who else would buy a thinner design?” Each extra customer adds units to share the NRE.",
   "先回客戶：「了解。請問 20 毫米是哪個場合需要的？我們會在 5 個工作日內回覆可行性、價格和交期。」接著請各單位回報。物管和採購：舊料在各地區的庫存、庫齡和在途訂單，以及新料的報價和交期。硬體和品質：新料要多久才能核准，電磁相容（EMC）和可靠度有什麼風險。生管：新舊料什麼時候切換。業務：客戶原本的用量和其他可能的買家。技術主管核定設計，有權限的主管核定價格，PM 負責把這些答案變成一個建議。",
   "Reply to the customer first: “Thank you. Where does it need to be 20 millimetres? We'll confirm feasibility, price and lead time within 5 working days.” Then ask each team to report back. Material control and purchasing: stock of the old part in every region, how old it is and what is on order, plus the price and lead time of the new part. Hardware and quality: how long approval of the new part will take, and the risks for electromagnetic compatibility (EMC) and reliability. Production planning: when to switch from the old part to the new one. Sales: how many the customer would buy anyway, and who else might buy. The technical lead approves the design and a manager with pricing authority approves the price. The PM turns the answers into one recommendation.",
   "不改版：售價 1,200 − 料工費 840 = 360，360 × 6,000 = NT$2,160,000。改版：料工費 840 − 20（電路板）+ 5（電感）= 825，1,120 − 825 = 295，295 × 10,000 = NT$2,950,000。減掉 NRE 820,000，剩 NT$2,130,000，少了 30,000。損益兩平：(2,160,000 + 820,000) ÷ 295 ≈ 10,101.7，所以要 10,102 台。這裡假設料工費不隨數量改變，實際上要請財務確認哪些費用是固定的。",
   "No change: the price of 1,200 − a unit cost of 840 = 360, and 360 × 6,000 = NT$2,160,000. Redesign: the unit cost is 840 − 20 for the board + 5 for the inductor = 825. 1,120 − 825 = 295, and 295 × 10,000 = NT$2,950,000. Subtract the NRE of 820,000 and NT$2,130,000 is left, which is 30,000 less. Break-even: (2,160,000 + 820,000) ÷ 295 ≈ 10,101.7, so you need 10,102 units. This assumes the unit cost stays the same at any quantity. In practice, ask finance which costs are fixed."
  ],
  "cards": [
   [
    [
     "板層與板厚",
     "Layers and thickness"
    ],
    [
     "4 層板改成 2 層板，產品會變薄嗎？",
     "Does going from 4 layers to 2 make a product thinner?"
    ],
    [
     "不會。兩種都可以做成 1.6 毫米。減少層數主要是省錢。",
     "No. Both can be 1.6 millimetres thick. Fewer layers mainly save money."
    ]
   ],
   [
    [
     "規格",
     "Specification"
    ],
    [
     "客戶說「薄一點」，可以直接交給工程師嗎？",
     "Can you pass “a bit thinner” straight to the engineers?"
    ],
    [
     "不行。要先變成可以量測和驗收的條件，例如零件高度不超過 3.0 毫米。",
     "No. First turn it into something you can measure and accept, such as parts no taller than 3.0 millimetres."
    ]
   ],
   [
    [
     "方塊圖與電路圖",
     "Block diagram and schematic"
    ],
    [
     "兩種圖有什麼不同？",
     "How do the 2 drawings differ?"
    ],
    [
     "方塊圖看功能怎麼連接，適合找影響範圍。電路圖看每顆零件和接線。",
     "A block diagram shows how functions connect, which helps you find what a change affects. A schematic shows each part and connection."
    ]
   ],
   [
    [
     "電感",
     "Inductor"
    ],
    [
     "切換式穩壓器為什麼需要它？",
     "Why does a switching regulator need one?"
    ],
    [
     "它暫存能量，讓電流平順。它常是電源電路裡較高的零件。",
     "It stores energy briefly and smooths the current. It's often one of the taller parts in a power circuit."
    ]
   ],
   [
    [
     "飽和電流",
     "Saturation current"
    ],
    [
     "尖峰電流超過它，會怎麼樣？",
     "What happens if the peak current goes above it?"
    ],
    [
     "電感儲存能量的能力明顯下降，電流起伏變大，電源可能不穩。",
     "The inductor stores energy much less well, the current swings more and the supply may become unstable."
    ]
   ],
   [
    [
     "損益兩平",
     "Break-even"
    ],
    [
     "訂單變多了，怎麼知道划不划算？",
     "Orders are up. How do you know it pays?"
    ],
    [
     "算出要賣幾台，賺的錢才補得回降價和一次性費用，再看訂單有沒有超過。",
     "Work out how many units it takes to cover the lower price and the one-off costs. Then see whether the orders go beyond that."
    ]
   ],
   [
    [
     "一次性工程費用",
     "Non-recurring engineering (NRE)"
    ],
    [
     "降價搶到大訂單，還要先扣掉什麼？",
     "You cut the price and win a big order. What must you subtract first?"
    ],
    [
     "開模、改版、承認和測試等只付一次的費用。數量越少，每台分攤越多。",
     "One-off costs such as tooling, redesign, part approval and testing. The fewer units you sell, the more each one carries."
    ]
   ],
   [
    [
     "庫齡",
     "Stock age"
    ],
    [
     "舊料還有庫存，為什麼要問放了多久？",
     "There's old stock left. Why ask how long it has been there?"
    ],
    [
     "放太久的料，要先由品質確認還能不能用。能用的，再決定用完切換或轉給其他機型。",
     "Quality must first check that very old parts are still usable. Then decide whether to use them up or move them to other models."
    ]
   ]
  ],
  "terms": [
   [
    "板層~Board layer",
    "電路板裡的銅箔線路層數，和板子厚度無關。~A layer of copper tracks in a circuit board. The number of layers doesn't set the thickness."
   ],
   [
    "規格~Specification",
    "可以量測、可以驗收的條件。~A condition you can measure and use to accept or reject."
   ],
   [
    "方塊圖~Block diagram",
    "用方塊表示各項功能怎麼連接的圖。~A drawing that shows how functions connect."
   ],
   [
    "電路圖~Schematic",
    "標出每顆零件和接線的圖。~A drawing that shows every part and connection."
   ],
   [
    "切換式穩壓器~Switching regulator",
    "靠快速開關來降壓並穩定電壓的電路，發熱較少，但會產生雜訊。~A circuit that lowers and steadies voltage by switching quickly. It runs cooler but creates noise."
   ],
   [
    "電感~Inductor",
    "用磁場暫存能量、讓電流平順的零件。~A part that stores energy briefly in a magnetic field and smooths the current."
   ],
   [
    "直流電阻~DC resistance (DCR)",
    "電感線圈本身的電阻，越低發熱越少。~The resistance of an inductor's own winding. Lower means less heat."
   ],
   [
    "飽和電流~Saturation current",
    "電流超過它，電感儲存能量的能力會明顯下降。規格書常寫作 Isat。~The current above which an inductor stores energy much less well. Data sheets often write it as Isat."
   ],
   [
    "漣波~Ripple",
    "電流或電壓在平均值上下的起伏。~The rise and fall of a current or voltage around its average."
   ],
   [
    "一次性工程費用~Non-recurring engineering (NRE)",
    "開模、改版、承認和測試等只付一次的費用。~One-off costs such as tooling, redesign, part approval and testing."
   ],
   [
    "料工費~Materials, labour and overhead",
    "做一台產品的材料、人工和製造費用。~The cost of materials, labour and factory overhead for one unit."
   ],
   [
    "損益兩平~Break-even",
    "賺的錢剛好補回多花的錢。本課用來比較改版與不改版。~The point where earnings just cover the extra cost. Here it compares changing with not changing."
   ],
   [
    "庫齡~Stock age",
    "庫存已經放了多久。~How long stock has been held."
   ],
   [
    "新件承認~Part approval",
    "新零件經過檢查和測試，由技術與品質單位核准使用。~Checking and testing a new part so that engineering and quality can approve it for use."
   ],
   [
    "電磁相容~Electromagnetic compatibility (EMC)",
    "產品不干擾別人，也不容易受別人干擾。~A product's ability to avoid disturbing other equipment and to resist disturbance from it."
   ]
  ],
  "quiz": [
   {
    "q": [
     "4 層板和 2 層板都做成 1.6 毫米。改用 2 層板，最直接的好處是什麼？",
     "A 4-layer board and a 2-layer board are both 1.6 millimetres thick. What is the most direct benefit of using 2 layers?"
    ],
    "p": [
     [
      "機身可以做得更薄",
      "The body can be thinner"
     ],
     [
      "產品的重量明顯減輕",
      "The product becomes much lighter"
     ],
     [
      "電路板的成本較低",
      "The board costs less"
     ]
    ],
    "ans": 2,
    "key": [
     "厚度相同，所以機身不會變薄。層數少，製作步驟較少，成本較低。",
     "The thickness is the same, so the body doesn't get thinner. Fewer layers take fewer steps to make and cost less."
    ]
   },
   {
    "q": [
     "零件高度上限 2.5 毫米，尖峰電流 1.2 安培。哪一顆電感合適？",
     "Parts can be no taller than 2.5 millimetres, and the peak current is 1.2 amperes. Which inductor is suitable?"
    ],
    "p": [
     [
      "高 2.4 毫米，飽和電流 1.5 安培",
      "2.4 mm tall, saturation current 1.5 A"
     ],
     [
      "高 2.0 毫米，飽和電流 0.8 安培",
      "2.0 mm tall, saturation current 0.8 A"
     ],
     [
      "高 3.0 毫米，飽和電流 2.2 安培",
      "3.0 mm tall, saturation current 2.2 A"
     ]
    ],
    "ans": 0,
    "key": [
     "高度和飽和電流要同時符合。2.0 毫米的電流不夠，3.0 毫米的裝不下。",
     "Height and saturation current must both be right. The 2.0 mm part can't handle the current, and the 3.0 mm part won't fit."
    ]
   },
   {
    "q": [
     "電路最大供應 0.70 安培，漣波從最低到最高共 0.20 安培。尖峰電流是多少？",
     "A circuit supplies up to 0.70 amperes, and the ripple is 0.20 amperes from lowest to highest. What is the peak current?"
    ],
    "p": [
     [
      "0.70 安培",
      "0.70 A"
     ],
     [
      "0.80 安培",
      "0.80 A"
     ],
     [
      "0.90 安培",
      "0.90 A"
     ]
    ],
    "ans": 1,
    "key": [
     "尖峰只多出漣波的一半：0.70 + 0.10 = 0.80 安培。",
     "The peak is higher by only half the ripple: 0.70 + 0.10 = 0.80 A."
    ]
   },
   {
    "q": [
     "線性穩壓器把 5 伏特降到 3.3 伏特，供應 0.3 安培。發熱大約多少？",
     "A linear regulator lowers 5 volts to 3.3 and supplies 0.3 amperes. Roughly how much heat does it give off?"
    ],
    "p": [
     [
      "0.51 瓦",
      "0.51 W"
     ],
     [
      "0.99 瓦",
      "0.99 W"
     ],
     [
      "1.50 瓦",
      "1.50 W"
     ]
    ],
    "ans": 0,
    "key": [
     "多出來的 1.7 伏特乘以 0.3 安培，等於 0.51 瓦。",
     "The extra 1.7 volts times 0.3 amperes is 0.51 watts."
    ]
   },
   {
    "q": [
     "客戶說「薄一點」。哪一句才是可以驗收的規格？",
     "The customer says “a bit thinner”. Which of these is a specification you can accept or reject?"
    ],
    "p": [
     [
      "機身要比競品更薄、更好看",
      "The body must be slimmer and better looking than the rival's"
     ],
     [
      "盡量使用最薄的零件",
      "Use the thinnest parts wherever possible"
     ],
     [
      "機身厚度不超過 20 毫米",
      "The body is no more than 20 millimetres thick"
     ]
    ],
    "ans": 2,
    "key": [
     "有數字和上限，才能量測和驗收。",
     "A figure and a limit give you something to measure and accept or reject."
    ]
   },
   {
    "q": [
     "不改版：每台賺 100 元，賣 5,000 台。改版：每台賺 80 元，賣 8,000 台，NRE 200,000 元。哪個說法正確？",
     "Without a change, each unit earns NT$100 and you sell 5,000. With it, each earns NT$80, you sell 8,000 and the NRE is NT$200,000. Which is correct?"
    ],
    "p": [
     [
      "改版多賺 140,000 元",
      "The change earns 140,000 more"
     ],
     [
      "改版少賺 60,000 元",
      "The change earns 60,000 less"
     ],
     [
      "兩者賺的一樣多",
      "Both earn the same"
     ]
    ],
    "ans": 1,
    "key": [
     "不改版賺 500,000 元。改版是 640,000 − 200,000 = 440,000 元，少 60,000 元。",
     "No change earns 500,000. The change earns 640,000 − 200,000 = 440,000, which is 60,000 less."
    ]
   },
   {
    "q": [
     "客戶要求做得跟競品一樣薄。PM 最好先做什麼？",
     "The customer wants the product as thin as a rival's. What should the PM do first?"
    ],
    "p": [
     [
      "了解使用情境，再比較競品的價格和功能",
      "Learn how it's used, then compare price and features"
     ],
     [
      "請採購找最薄的零件，越快下單越好，以免客戶改變主意",
      "Ask purchasing to order the thinnest parts before the customer changes its mind"
     ],
     [
      "告訴客戶競品一定比較差",
      "Tell the customer the rival product must be worse"
     ]
    ],
    "ans": 0,
    "key": [
     "厚度只是其中一項。先知道客戶為什麼需要，才知道哪些條件可以談。",
     "Thickness is only one factor. Once you know why the customer needs it, you know what can be negotiated."
    ]
   },
   {
    "q": [
     "舊電感的庫存還可以用 6 個月，其他地區的機型也在用。換新料前，最該確認什麼？",
     "Stock of the old inductor will last 6 months, and models in other regions use it too. What matters most before switching?"
    ],
    "p": [
     [
      "新電感的單價能不能再便宜一點",
      "Whether the new inductor can be a little cheaper"
     ],
     [
      "把所有地區的舊料立刻報廢要花多少時間",
      "How long it takes to scrap all the old parts in every region at once"
     ],
     [
      "各地區的切換時間、舊料用途和認證影響",
      "When each region switches, where old parts go and how approvals are affected"
     ]
    ],
    "ans": 2,
    "key": [
     "共用料會影響其他機型。舊料可能可以用完再切換，已認證的產品也要先確認。",
     "A shared part affects other models. You may be able to use up the old stock first, and approved products must be checked."
    ]
   }
  ],
  "task": {
   "title": "客戶變更評估表~Evaluate the customer's request",
   "intro": [
    "北美客戶 5 個工作日後要聽答案。請你整理一頁評估表，讓主管決定要不要接受，以及用什麼條件接受。~The North American customer expects an answer in 5 working days. Prepare a one-page evaluation so that management can decide whether to accept, and on what terms."
   ],
   "tables": [
    {
     "title": "電感比較~Inductors",
     "rows": [
      [
       "項目~Item",
       "原料~Original",
       "甲~Part A",
       "乙~Part B",
       "產品條件~Product"
      ],
      [
       "高度~Height",
       "4.0 mm",
       "2.0 mm",
       "2.8 mm",
       "≤ 3.0 mm"
      ],
      [
       "飽和電流~Saturation current",
       "2.0 A",
       "1.0 A",
       "1.6 A",
       "> 1.05 A"
      ],
      [
       "直流電阻~DC resistance",
       "50 mΩ",
       "120 mΩ",
       "80 mΩ",
       "—"
      ],
      [
       "單價~Unit price",
       "NT$6",
       "NT$13",
       "NT$11",
       "—"
      ]
     ]
    },
    {
     "title": "獲利比較~Earnings",
     "rows": [
      [
       "項目~Item",
       "不改版~No change",
       "改版~Redesign"
      ],
      [
       "售價~Price",
       "NT$1,200",
       "NT$1,120"
      ],
      [
       "每台料工費~Unit cost",
       "NT$840",
       "NT$825"
      ],
      [
       "預估銷量~Expected quantity",
       "6,000",
       "10,000"
      ],
      [
       "一次性費用~NRE",
       "0",
       "NT$820,000"
      ]
     ]
    },
    {
     "title": "競品比較~Rival products",
     "rows": [
      [
       "項目~Item",
       "改版後~Our redesign",
       "競品甲~Rival A",
       "競品乙~Rival B"
      ],
      [
       "厚度~Thickness",
       "20 mm",
       "22 mm",
       "30 mm"
      ],
      [
       "供貨價~Supply price",
       "NT$1,120",
       "NT$1,150",
       "NT$1,050"
      ],
      [
       "自動換氣~Automatic ventilation",
       "有~Yes",
       "沒有~No",
       "沒有~No"
      ]
     ]
    }
   ],
   "steps": [
    "選一顆電感，說明另外 2 顆為什麼不合適，再寫 1 項還要確認的事。~Choose an inductor, explain why the other 2 don't suit, and name 1 thing that still needs checking.",
    "算出兩個方案各賺多少，以及改版要賣幾台才不會比原本差。~Work out what each option earns, and how many redesigned units you must sell to be no worse off.",
    "用競品表寫出 1 個贊成做薄的理由、1 個反對的理由，再寫 1 個要問客戶的問題。~Use the rival table to give 1 reason for going thinner, 1 reason against and 1 question for the customer.",
    "請物管與採購、硬體與品質、生管各回報 1 件事，並寫明期限。~Ask for 1 report each from material control and purchasing, hardware and quality, and production planning. Give a deadline.",
    "用 3 句話回覆客戶：已經了解什麼、還要確認什麼、何時答覆。~Reply to the customer in 3 sentences: what you understand, what you still need to confirm and when you will answer."
   ],
   "hints": [
    "選電感時，3 個條件要同時看，不能只比厚度。~Look at all 3 conditions together when you choose an inductor, not just how thin it is.",
    "先算每台賺多少，再乘上數量，最後才減掉一次性費用。~Work out the earnings per unit, multiply by the quantity, then subtract the one-off costs.",
    "好問題會改變決定。例如，客戶要的是安裝空間，還是外觀？~A good question can change the decision. Does the customer need the space, or just like the look?",
    "共用料會影響其他地區。請各單位回報時，範圍要寫清楚。~A shared part affects other regions. Say how wide each report should look.",
    "PM 已經口頭答應過，回覆時要先更正，再給日期。~The PM has already said yes, so correct that first and then give a date."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "基礎：電路板怎麼做出來~The basics: how a board is made",
   "基礎：少了 2 層，少了什麼~The basics: what you lose with 2 fewer layers",
   "走線也有電阻~Tracks have resistance too",
   "回到案例：風扇的走線~Back to the case: the fan trace",
   "新零件也要承認~New parts need approval too",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "公司接受了北美客戶的要求，第 2 版改用 2 層板。採購說：「電路圖一條線都沒改，零件也幾乎一樣，只是換一張板子。為什麼要 6 週，還要重新測試？」PM 也想知道，能不能直接量產。",
   "The company has accepted the North American customer's request, and version 2 will use a 2-layer board. Purchasing says, “Not one line of the schematic has changed, and the parts are almost the same. It's just a different board. Why does it take 6 weeks and a new round of tests?” The PM wonders whether they could go straight to production.",
   "電路圖只說明「誰接到誰」。它沒說線有多長、多寬，從哪裡經過，旁邊是什麼。這些由布局（layout）決定，也就是零件和銅線在電路板上的實際位置。電路圖沒變，布局卻全部重畫了。所以要看 3 件事：線路本身、製造方式，以及改過的零件。",
   "A schematic only says what connects to what. It doesn't say how long or wide a track is, where it runs or what is next to it. That is decided by the layout, the actual position of parts and copper tracks on the board. The schematic is the same, but the whole layout has been redrawn. So look at 3 things: the tracks themselves, how the board is made and the parts that changed.",
   "工程師完成布局後，輸出製造檔，常見的格式叫 Gerber，每一層銅箔都有一個檔案。電路板廠把不要的銅蝕刻掉，留下線路，再鑽孔並在孔內鍍銅，做成空板。接著是組裝：印上錫膏，用機器放零件，送進爐子讓錫膏熔化焊牢，最後檢查和測試。每一步都有做得到的極限，例如線不能太細、孔不能太靠近。先確認設計容不容易製造，叫可製造性設計（design for manufacturing，DFM）。",
   "Once the layout is done, the engineer exports manufacturing files. A common format is Gerber, with one file for each copper layer. The board maker etches away the unwanted copper to leave the tracks, drills holes and plates them with copper. That gives a bare board. Then comes assembly. Solder paste is printed on, machines place the parts, and an oven melts the paste to fix them. Finally the board is inspected and tested. Every step has limits. Tracks can't be too thin, for example, or holes too close together. Checking early that a design is easy to make is called design for manufacturing (DFM).",
   "4 層板常把中間 2 層留給接地和電源，外面 2 層走訊號。接地層是一大片銅，讓電流容易流回電源，也幫忙散熱。改成 2 層後，訊號、電源、接地和零件都要擠在上下兩面。線要換面時，靠導孔（via）連接，也就是鍍銅的小孔。線路變得更擠，接地的銅片也更容易被切開。這會影響壓降、散熱和雜訊。",
   "A 4-layer board often keeps its 2 inner layers for ground and power, with signals on the outside. The ground layer is one large sheet of copper. It gives current an easy way back to the supply and helps spread heat. With only 2 layers, signals, power, ground and parts all have to share the top and bottom. Where a track changes sides, it goes through a via, a small copper-plated hole. Tracks get more crowded, and the ground copper is more easily cut up. That affects voltage drop, cooling and noise.",
   "電路板上的銅線叫走線（trace）。銅很薄，所以走線有電阻。有個簡單的算法：把走線切成一個個正方形。常見厚度的銅箔，每個正方形約 0.5 毫歐姆，不管正方形多大都一樣。走線越長，方塊越多，電阻越大。走線越寬，方塊越少，電阻越小。電流流過電阻，就會用掉一些電壓，跟電路學教的壓降一樣。",
   "A copper line on a board is called a trace. The copper is very thin, so a trace has resistance. There's a simple way to estimate it: cut the trace into squares. With copper of a common thickness, each square is about 0.5 milliohms, whatever its size. A longer trace has more squares and more resistance. A wider one has fewer squares and less. Current flowing through resistance uses up some voltage, just like the voltage drop in Electrical Circuits.",
   "第 2 版空間變小，風扇電源的走線第一次畫成 0.25 毫米寬、100 毫米長。風扇啟動時要 0.50 安培，走線就用掉 0.10 伏特。硬體主管給這段走線的上限是 0.05 伏特，所以不合格。加寬到 1.0 毫米後，壓降只有 0.025 伏特。但是板子正面擠滿零件，這條寬走線只好改走背面。背面原本是一整片接地的銅，線從電源走到風扇接頭，旁邊的銅要讓開，就切出一道缺口。一個問題解決了，可能帶來另一個問題。單元 3 會看到後果。",
   "With less room in version 2, the fan's supply trace was first drawn 0.25 millimetres wide and 100 millimetres long. The fan needs 0.50 amperes to start, so the trace uses up 0.10 volts. The hardware lead allows only 0.05 volts for this trace, so it fails. Widened to 1.0 millimetre, it drops just 0.025 volts. But the front of the board is full of parts, so the wide trace has to go on the back. The back is one sheet of ground copper. The trace runs from the supply to the fan connector, and the copper beside it must keep clear. That cuts a gap. Solving one problem may create another. You'll see the result in lesson 3.",
   "第 2 版的電感換成乙。新零件不能只試裝一次就量產，要經過新件承認（part approval）。本案的步驟是樣品 1 週，電性與尺寸 1 週，可靠度（reliability）測試 4 週，共 6 週。可靠度測試用高溫、低溫和長時間運作，看零件會不會提早失效。4 週是本案的設定，實際時數依公司的測試標準。改板也要 6 週：設計 2、製板 1、組裝 1、驗證 2。承認測的是零件本身，不必等新板子，而且樣品第 1 週就到，第 4 週組裝時用得上。所以兩件事可以同時進行，總共是 6 週，不是 12 週。風險是零件如果沒通過，板子可能要重改，這一點要先讓主管知道。",
   "Version 2 uses inductor B. You can't fit a new part once and go straight to production. It needs part approval. In this case that means 1 week for samples, 1 week for electrical and size checks, and 4 weeks of reliability testing, 6 weeks in all. Reliability tests use heat, cold and long running times to see whether a part fails early. The 4 weeks are set for this case. Real test hours follow each company's own standard. The new board also takes 6 weeks: 2 for design, 1 to make the board, 1 for assembly and 2 for verification. Approval tests the part itself, so it needn't wait for the new board. The samples also arrive in week 1, in time for assembly in week 4. So the 2 jobs can run side by side, and the total is 6 weeks, not 12. The risk is that if the part fails, the board may have to change again. Tell management that in advance.",
   "回答採購：「電路圖沒變，但每一條線的長度、寬度和位置都變了，所以壓降、溫度和雜訊都要重新確認。」問硬體主管：「哪些走線電流最大？壓降和溫度的上限是多少？接地的銅片完整嗎？」問電路板廠：「這個設計有沒有超出你們的製程能力？」問品質主管：「可靠度測試的通過標準是什麼？」硬體主管核定設計，品質主管核定測試結果，PjM 安排可以同時進行的工作。",
   "Tell purchasing, “The schematic hasn't changed, but the length, width and position of every trace have. Voltage drop, temperature and noise all need checking again.” Ask the hardware lead, “Which traces carry the most current? What are the limits for voltage drop and temperature? Is the ground copper unbroken?” Ask the board maker, “Is anything in this design beyond what you can make?” Ask the quality lead, “What counts as a pass in the reliability tests?” The hardware lead approves the design and the quality lead approves the results. The project manager arranges the work that can run side by side.",
   "方塊數 = 長度 ÷ 寬度。0.25 毫米寬：100 ÷ 0.25 = 400 個，400 × 0.5 毫歐姆 = 0.20 歐姆，0.50 安培 × 0.20 歐姆 = 0.10 伏特。1.0 毫米寬：100 ÷ 1.0 = 100 個，電阻 0.05 歐姆，壓降 0.025 伏特。寬度變成 4 倍，壓降就變成 1/4。這只算去程。回程的銅、溫度升高和製造誤差都會增加壓降，所以還要實測。",
   "Number of squares = length ÷ width. At 0.25 millimetres wide, 100 ÷ 0.25 = 400 squares. 400 × 0.5 milliohms = 0.20 ohms, and 0.50 amperes × 0.20 ohms = 0.10 volts. At 1.0 millimetre wide, 100 ÷ 1.0 = 100 squares, which is 0.05 ohms and a drop of 0.025 volts. Make it 4 times as wide and the drop falls to 1/4. This covers only the outward path. The return copper, higher temperature and manufacturing variation all add to the drop, so it still has to be measured."
  ],
  "cards": [
   [
    [
     "電路圖與布局",
     "Schematic and layout"
    ],
    [
     "電路圖相同，兩張板子就一樣嗎？",
     "If the schematic is the same, are 2 boards the same?"
    ],
    [
     "不一樣。布局決定線的長度、寬度、位置和旁邊的東西，這些都會影響表現。",
     "No. The layout sets the length, width and position of each trace and what is next to it. All of these affect performance."
    ]
   ],
   [
    [
     "Gerber 檔",
     "Gerber files"
    ],
    [
     "電路板廠照什麼生產？",
     "What does a board maker work from?"
    ],
    [
     "照 Gerber 這類製造檔，每一層銅箔各有一個檔案。版本送錯，就會做錯整批。",
     "Manufacturing files such as Gerber, with one for each copper layer. Send the wrong revision and the whole batch is wrong."
    ]
   ],
   [
    [
     "導孔",
     "Via"
    ],
    [
     "線要從正面換到背面，怎麼過去？",
     "How does a trace get from the top to the bottom?"
    ],
    [
     "經過導孔，也就是鍍銅的小孔。",
     "Through a via, a small hole plated with copper."
    ]
   ],
   [
    [
     "接地層",
     "Ground layer"
    ],
    [
     "為什麼要留一大片銅給接地？",
     "Why keep a large sheet of copper for ground?"
    ],
    [
     "讓電流容易流回電源，也能幫忙散熱、減少雜訊。",
     "It gives current an easy way back to the supply. It also helps spread heat and reduce noise."
    ]
   ],
   [
    [
     "走線寬度",
     "Trace width"
    ],
    [
     "大電流的走線為什麼要寬？",
     "Why should a high-current trace be wide?"
    ],
    [
     "越寬，電阻越小，壓降和發熱也越少。",
     "Wider means less resistance, so there's less voltage drop and less heat."
    ]
   ],
   [
    [
     "可製造性設計",
     "Design for manufacturing (DFM)"
    ],
    [
     "設計在電腦上沒問題，為什麼還要問工廠？",
     "The design looks fine on screen. Why ask the factory?"
    ],
    [
     "每家工廠能做的線寬、孔徑和間距不同。先確認，可以避免良率低或重做。",
     "Factories differ in the trace widths, hole sizes and spacing they can make. Checking first avoids poor yield and rework."
    ]
   ],
   [
    [
     "可靠度測試",
     "Reliability testing"
    ],
    [
     "新零件今天能用，為什麼還要測幾週？",
     "The new part works today. Why test it for weeks?"
    ],
    [
     "要看它經過高溫、低溫和長時間使用後，會不會提早失效。",
     "To see whether it fails early after heat, cold and long use."
    ]
   ],
   [
    [
     "同時進行",
     "Working in parallel"
    ],
    [
     "改板 6 週、承認 6 週，一定要 12 週嗎？",
     "6 weeks for the board and 6 for approval. Is that 12 weeks?"
    ],
    [
     "不一定。互不等待的工作可以同時做，總時間看最長的那一項。",
     "Not necessarily. Jobs that don't wait for each other can overlap. The longest one sets the total."
    ]
   ]
  ],
  "terms": [
   [
    "布局~Layout",
    "零件和銅線在電路板上的實際位置。~The actual position of parts and copper tracks on a board."
   ],
   [
    "走線~Trace",
    "電路板上的銅線。~A copper line on a circuit board."
   ],
   [
    "導孔~Via",
    "連接不同板層的鍍銅小孔。~A small copper-plated hole that connects board layers."
   ],
   [
    "Gerber 檔~Gerber file",
    "電路板廠使用的製造檔，每一層銅箔一個檔案。~A manufacturing file used by board makers, with one for each copper layer."
   ],
   [
    "可製造性設計~Design for manufacturing (DFM)",
    "先確認設計在工廠做得出來，而且容易做好。~Checking early that a factory can make the design, and make it well."
   ],
   [
    "可靠度~Reliability",
    "產品或零件在規定條件下，能持續正常工作多久。~How long a product or part keeps working under stated conditions."
   ]
  ],
  "quiz": [
   {
    "q": [
     "哪一項資料會告訴你，某條走線有多長、多寬？",
     "Which of these tells you how long and wide a trace is?"
    ],
    "p": [
     [
      "電路圖",
      "The schematic"
     ],
     [
      "電路板布局",
      "The board layout"
     ],
     [
      "方塊圖",
      "The block diagram"
     ]
    ],
    "ans": 1,
    "key": [
     "電路圖和方塊圖只說明怎麼連接。長度和寬度在布局裡。",
     "A schematic and a block diagram only show connections. Length and width are in the layout."
    ]
   },
   {
    "q": [
     "走線長 50 毫米、寬 0.5 毫米，每個方塊 0.5 毫歐姆。電阻是多少？",
     "A trace is 50 mm long and 0.5 mm wide, at 0.5 milliohms per square. What is its resistance?"
    ],
    "p": [
     [
      "0.05 歐姆",
      "0.05 ohms"
     ],
     [
      "0.0125 歐姆",
      "0.0125 ohms"
     ],
     [
      "0.25 歐姆",
      "0.25 ohms"
     ]
    ],
    "ans": 0,
    "key": [
     "50 ÷ 0.5 = 100 個方塊，100 × 0.5 毫歐姆 = 50 毫歐姆，也就是 0.05 歐姆。",
     "50 ÷ 0.5 = 100 squares. 100 × 0.5 milliohms = 50 milliohms, or 0.05 ohms."
    ]
   },
   {
    "q": [
     "走線長度和電流都不變，寬度加倍。壓降會怎麼變？",
     "The length and current of a trace stay the same, but its width doubles. What happens to the voltage drop?"
    ],
    "p": [
     [
      "變成 2 倍",
      "It doubles"
     ],
     [
      "完全不變",
      "It stays the same"
     ],
     [
      "變成一半",
      "It halves"
     ]
    ],
    "ans": 2,
    "key": [
     "寬度加倍，方塊數減半，電阻和壓降也減半。",
     "Double the width and there are half as many squares, so resistance and voltage drop halve too."
    ]
   },
   {
    "q": [
     "走線電阻 0.04 歐姆，電流 1 安培，壓降上限 0.05 伏特。哪個判斷正確？",
     "A trace has 0.04 ohms, carries 1 ampere and is allowed to drop 0.05 volts. Which is correct?"
    ],
    "p": [
     [
      "符合上限，但餘量只有 0.01 伏特",
      "It is within the limit, but with only 0.01 volts to spare"
     ],
     [
      "超過上限 0.01 伏特",
      "It is over the limit by 0.01 volts"
     ],
     [
      "不用計算，因為銅沒有電阻",
      "No need to work it out, because copper has no resistance"
     ]
    ],
    "ans": 0,
    "key": [
     "1 × 0.04 = 0.04 伏特，低於 0.05，但回程和溫度還沒算進去。",
     "1 × 0.04 = 0.04 volts, which is under 0.05. The return path and temperature aren't included yet."
    ]
   },
   {
    "q": [
     "4 層板改成 2 層板，最可能少掉什麼？",
     "You go from a 4-layer board to a 2-layer one. What are you most likely to lose?"
    ],
    "p": [
     [
      "焊接零件的能力",
      "The ability to solder parts"
     ],
     [
      "完整的接地和電源層",
      "Unbroken ground and power layers"
     ],
     [
      "電路圖上的連接關係",
      "The connections in the schematic"
     ]
    ],
    "ans": 1,
    "key": [
     "4 層板常用中間 2 層作接地和電源。改成 2 層後，要和訊號共用空間。",
     "A 4-layer board often uses its 2 inner layers for ground and power. With 2 layers, they share space with the signals."
    ]
   },
   {
    "q": [
     "可製造性設計（DFM）檢查，最好在什麼時候做？",
     "When is the best time for a design for manufacturing (DFM) check?"
    ],
    "p": [
     [
      "量產後，良率變低時",
      "After production starts, once yield drops"
     ],
     [
      "客戶收到產品之後",
      "After the customer receives the product"
     ],
     [
      "送出製造檔之前",
      "Before the manufacturing files are sent"
     ]
    ],
    "ans": 2,
    "key": [
     "越早發現，修改的代價越低。",
     "The earlier you find a problem, the less it costs to fix."
    ]
   },
   {
    "q": [
     "改板要設計 2 週、製板 1 週、組裝 1 週、驗證 2 週。新件承認 5 週，可以同時進行。最快幾週完成？",
     "A new board takes 2 weeks for design, 1 to make, 1 for assembly and 2 for verification. Part approval takes 5 weeks and can run side by side. What is the shortest total?"
    ],
    "p": [
     [
      "5 週",
      "5 weeks"
     ],
     [
      "6 週",
      "6 weeks"
     ],
     [
      "11 週",
      "11 weeks"
     ]
    ],
    "ans": 1,
    "key": [
     "改板共 6 週，承認 5 週。同時進行時，看最長的 6 週。",
     "The board takes 6 weeks and approval takes 5. Side by side, the longer one sets the total: 6."
    ]
   },
   {
    "q": [
     "第 2 版做了 20 台，功能測試全部正常。可以說什麼？",
     "20 units of version 2 all pass the functional tests. What can you say?"
    ],
    "p": [
     [
      "這 20 台在測試條件下功能正常，壓降、溫度和雜訊要看其他測試",
      "These 20 work under the test conditions. Voltage drop, temperature and noise need other tests"
     ],
     [
      "2 層板在各方面都和 4 層板一樣好，可以省略其他測試並直接量產",
      "The 2-layer board is as good as the 4-layer one in every way, so skip the other tests"
     ],
     [
      "電感乙的可靠度已經通過",
      "Inductor B has passed its reliability tests"
     ]
    ],
    "ans": 0,
    "key": [
     "功能測試只回答功能的問題。其他項目要看各自的測試結果。",
     "Functional tests answer only functional questions. Other questions need their own results."
    ]
   }
  ],
  "task": {
   "title": "只是換一張板子？~Just a different board?",
   "intro": [
    "採購希望跳過驗證，直接量產 2 層板。請你整理一頁說明，讓大家知道什麼變了、要重做什麼，以及最快多久。~Purchasing wants to skip verification and put the 2-layer board straight into production. Write one page explaining what has changed, what must be repeated and how soon it can be done."
   ],
   "tables": [
    {
     "title": "兩個版本~The 2 versions",
     "rows": [
      [
       "項目~Item",
       "第 1 版~Version 1",
       "第 2 版~Version 2"
      ],
      [
       "電路圖~Schematic",
       "相同~Same",
       "相同~Same"
      ],
      [
       "板層~Layers",
       "4",
       "2"
      ],
      [
       "板厚~Board thickness",
       "1.6 mm",
       "1.6 mm"
      ],
      [
       "接地~Ground",
       "完整一層~One full layer",
       "與走線共用~Shared with traces"
      ],
      [
       "電感~Inductor",
       "原料~Original",
       "乙~Part B"
      ],
      [
       "風扇線~Fan cable",
       "15 cm",
       "30 cm"
      ]
     ]
    },
    {
     "title": "風扇走線的 3 個寬度~3 widths for the fan trace",
     "rows": [
      [
       "寬度~Width",
       "長度~Length",
       "電流~Current",
       "每方塊電阻~Per square",
       "壓降上限~Limit"
      ],
      [
       "0.25 mm",
       "100 mm",
       "0.50 A",
       "0.5 mΩ",
       "0.05 V"
      ],
      [
       "0.50 mm",
       "100 mm",
       "0.50 A",
       "0.5 mΩ",
       "0.05 V"
      ],
      [
       "1.00 mm",
       "100 mm",
       "0.50 A",
       "0.5 mΩ",
       "0.05 V"
      ]
     ]
    },
    {
     "title": "需要的時間~Time needed",
     "rows": [
      [
       "工作~Work",
       "週數~Weeks"
      ],
      [
       "改板~New board",
       "設計 2、製板 1、組裝 1、驗證 2~Design 2, board 1, assembly 1, verification 2"
      ],
      [
       "新件承認~Part approval",
       "樣品 1、電性與尺寸 1、可靠度 4~Samples 1, electrical and size 1, reliability 4"
      ]
     ]
    }
   ],
   "steps": [
    "電路圖相同，實際上有哪 3 項改變？各會影響什麼？~The schematic is the same. Which 3 things have really changed, and what does each affect?",
    "算出 3 個寬度的壓降，選一個並說明理由。~Work out the voltage drop for all 3 widths. Choose one and explain why.",
    "列出 3 項要重新確認的測試，並寫出各由誰核定。~List 3 tests that must be repeated and say who approves each one.",
    "算出最快幾週完成。如果可靠度測試要多 2 週，會變成幾週？~Find the shortest total time. What if the reliability tests take 2 weeks longer?",
    "用 3 句話回覆採購：為什麼不能直接量產、現在做什麼、何時有結論。~Reply to purchasing in 3 sentences: why you can't go straight to production, what is happening now and when there will be an answer."
   ],
   "hints": [
    "兩欄並排看，有些項目其實沒有改變。~Compare the 2 columns side by side. Some items haven't changed at all.",
    "方塊數是長度除以寬度。記得把毫歐姆換成歐姆。~The number of squares is length divided by width. Convert milliohms to ohms.",
    "剛好等於上限時，還要想到哪些沒算進去？~If a result is exactly on the limit, what hasn't been counted yet?",
    "互不等待的工作可以同時做。看最長的那一條。~Jobs that don't wait for each other can overlap. Look at the longest path.",
    "測試的核定人，不是 PM。~The PM isn't the one who approves the tests."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "基礎：電流怎麼選路~The basics: how current chooses its path",
   "迴路越大，越像天線~The bigger the loop, the more it acts like an antenna",
   "回到案例：接地上的缺口~Back to the case: a gap in the ground",
   "延伸：2 層板本身也會讓迴路變大~Going further: 2 layers also make the loop bigger",
   "去耦電容：放在門口的水桶~Decoupling capacitors: a bucket by the door",
   "誰吵，誰怕吵~Who is noisy, and who is sensitive",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "第 2 版的二氧化碳平均值正確，功能測試也通過了。但工程師發現，讀值原本上下跳動約 20 ppm，現在變成約 60 ppm。韌體和感測器都沒改。硬體主管看著布局圖說：「接地被切斷了，訊號要繞路回來。」PM 聽不懂：「電不是沿著線走就好了嗎？」",
   "The average CO₂ reading in version 2 is right, and the functional tests have passed. But an engineer notices that the reading used to jump by about 20 ppm either way, and now it's about 60. The firmware and the sensor haven't changed. Looking at the layout, the hardware lead says, “The ground has been cut, so the signal has to take a detour back.” The PM is puzzled. “Doesn't electricity just follow the wire?”",
   "電路學教過，電流一定要繞一圈，回到出發的地方。布局圖上很容易看到去的線，卻常忘了回來的路。所以看布局時，每一條重要的線都要問 2 次：電流怎麼去？電流從哪裡回來？",
   "Electrical Circuits showed that current always travels in a loop, back to where it started. On a layout, the outward track is easy to see, but the way back is often forgotten. So for every important line, ask 2 questions. How does the current get there? Where does it come back?",
   "回來的路通常是接地平面（ground plane），也就是一大片銅。變化很慢的電流會散開，走電阻最小的路。變化很快的訊號不一樣，它的回流（return current）會集中在訊號線的正下方，緊貼著走，因為這樣最省力。時脈（clock）就是這種訊號，它讓晶片照同一個節拍工作，每秒變化幾千萬次。",
   "The way back is usually the ground plane, a large sheet of copper. Slowly changing current spreads out and takes the path of least resistance. Fast signals behave differently. Their return current gathers directly under the signal trace and follows it closely, because that is the easiest way. A clock is one of these signals. It keeps the chips working to the same beat and changes tens of millions of times a second.",
   "去的線和回來的路圍成一個迴路（loop）。迴路很小時，兩邊的影響大多互相抵消。迴路變大，就像一支天線，容易把雜訊送出去，也容易接收別人的雜訊。所以好的布局會讓回流緊貼訊號線，讓迴路越小越好。",
   "The outward trace and the way back form a loop. When the loop is small, the effects of the 2 sides mostly cancel out. A bigger loop acts like an antenna. It sends out noise more easily and picks it up more easily too. A good layout keeps the return current close to the signal, so the loop stays as small as possible.",
   "第 1 版的時脈線長 100 毫米，接地平面就在下方 0.2 毫米，迴路面積只有 20 平方毫米。第 2 版為了風扇的寬走線，接地平面被切開一道缺口。缺口從板子邊緣切進來，寬 20 毫米，超過時脈線 9 毫米。時脈線跨過它，回流過不去，只好繞一圈，多出 20 × 9 = 180 平方毫米。這裡先只看缺口，假設離接地的距離不變，總面積就變成 200，是原來的 10 倍。這可以解釋雜訊為什麼可能變大，但電感和風扇線也換了，所以還是假說。要補好缺口再量一次，才能確認。",
   "In version 1, the clock trace is 100 millimetres long with the ground plane just 0.2 millimetres below it. The loop area is only 20 square millimetres. In version 2, the fan's wide trace cuts a gap in the ground plane. It starts at the edge of the board, is 20 millimetres wide and runs 9 millimetres past the clock trace. The return current can't cross it, so it goes round, adding 20 × 9 = 180 square millimetres. Look at the gap alone for now, and assume the distance to ground stays the same. The total is then 200, or 10 times as much. This could explain the extra noise. But the inductor and the fan cable changed too, so it's still a hypothesis. Close the gap and measure again to find out.",
   "剛才只看缺口。實際上，4 層板的接地層就在表面下方，2 層板的接地卻在背面。板子厚 1.6 毫米，中間大約隔 1.5 毫米。所以改成 2 層板，就算接地完整，面積也有 100 × 1.5 = 150 平方毫米，是第 1 版的 7.5 倍。再加上缺口的 180，共 330，是 16.5 倍。補好缺口只會回到 150，回不到 20。所以修改 2 層板能改善多少，要做出樣機再量，不能先當成會恢復原狀。",
   "So far we've looked only at the gap. In fact, a 4-layer board has its ground layer just under the surface, while a 2-layer board has its ground on the back. The board is 1.6 millimetres thick, so the two are about 1.5 millimetres apart. Even with unbroken ground, a 2-layer board gives a loop of 100 × 1.5 = 150 square millimetres, 7.5 times version 1. Add 180 for the gap and it's 330, or 16.5 times. Closing the gap only takes it back to 150, not 20. So don't assume that revising the 2-layer board will put things back as they were. Build one and measure it.",
   "晶片工作時，會突然需要一小股電流。電源太遠，來不及供應，電壓就會抖動。所以在晶片的電源腳旁邊放一顆小電容，先頂一下，這叫去耦電容（decoupling capacitor）。它像放在門口的水桶，放遠了就沒有用。標示值也要小心。案例中標示 10 微法拉（µF）的陶瓷電容，加上 3.3 伏特後只剩約 6 微法拉。很多高容量的陶瓷電容都會這樣，降低多少因型號而異。實際設計常分工：很小的電容緊靠電源腳，像這種較大的可以稍遠一點。",
   "A working chip suddenly needs short bursts of current. The supply is too far away to respond in time, so the voltage shakes. A small capacitor beside the chip's power pin covers the gap. It's called a decoupling capacitor. Think of it as a bucket of water by the door. It's no use if it's far away. Be careful with the label too. In this case, a ceramic capacitor marked 10 microfarads (µF) has only about 6 left at 3.3 volts. Many high-value ceramic capacitors do this, and the loss varies from part to part. Real designs often share the work, with a very small capacitor right at the pin and a larger one like this a little further away.",
   "雜訊不一定要有線相連。兩條線靠得太近，也會互相影響，這叫耦合（coupling）。所以擺零件時，先分 2 組。吵的有切換式穩壓器、電感、時脈和風扇的線。怕吵的有感測器的微弱訊號和無線天線。兩組要分開放，中間留距離，下面保持完整的接地。第 2 版的感測線離電感只有 5 毫米，這也是要追問的地方。",
   "Noise doesn't need a wire. 2 traces that run too close can affect each other. That's called coupling. So when placing parts, sort them into 2 groups. The noisy ones include the switching regulator, its inductor, the clock and the fan cable. The sensitive ones include the sensor's weak signal and the wireless antenna. Keep the groups apart, leave space between them and keep unbroken ground underneath. In version 2, the sensor trace is only 5 millimetres from the inductor. That's another question to raise.",
   "看布局圖時，不用假裝會設計，問 3 個問題就好：「哪些高速訊號跨過接地的缺口？回流從哪裡走？」「去耦電容離晶片多遠？實際電壓下還有多少容量？」「感測線旁邊有哪些會吵的零件？」再問一句：「如果只能先改一個地方，你會改哪裡？改完怎麼證明有效？」怎麼改由硬體主管決定，PM 和 PjM 要記下改了什麼，一次只改一項。",
   "You don't have to pretend you can design a board. Just ask 3 questions about the layout. “Which fast signals cross a gap in the ground, and where does the return current go?” “How far are the decoupling capacitors from the chip, and how much capacitance is left at the real voltage?” “What noisy parts are near the sensor trace?” Then add, “If you could change only one thing first, what would it be, and how would you prove it worked?” The hardware lead decides how to fix it. The PM and project manager record what changed, one thing at a time.",
   "只看缺口。完整接地時：長 100 毫米 × 高 0.2 毫米 = 20 平方毫米。有缺口時，再加上繞路圍出的 20 × 9 = 180 平方毫米，共 200，200 ÷ 20 = 10 倍。再算進 2 層板的距離：150 + 180 = 330，330 ÷ 20 = 16.5 倍。電容：6 ÷ 10 = 60%，少了 40%。讀值跳動從 20 變成 60 ppm，是 3 倍。面積變成 10 倍以上，跳動卻是 3 倍，兩者不會成正比，因為雜訊還受頻率、電流和其他路徑影響。不要用面積去推算雜訊大小。",
   "The gap alone. With unbroken ground: 100 millimetres long × 0.2 high = 20 square millimetres. With the gap, add the detour of 20 × 9 = 180 for a total of 200. 200 ÷ 20 is 10 times. Now include the 2-layer distance: 150 + 180 = 330, and 330 ÷ 20 is 16.5 times. For the capacitor, 6 ÷ 10 = 60%, so 40% is gone. The jump in the reading went from 20 to 60 ppm, or 3 times. The area grew at least 10 times but the jump only 3, so they aren't in proportion. Noise also depends on frequency, current and other paths. Don't use area to predict how much noise you'll get."
  ],
  "cards": [
   [
    [
     "回流",
     "Return current"
    ],
    [
     "訊號送到晶片後，電流去哪裡？",
     "Once a signal reaches the chip, where does the current go?"
    ],
    [
     "一定會回到出發的地方，通常經過接地平面。",
     "It always goes back to where it started, usually through the ground plane."
    ]
   ],
   [
    [
     "高速訊號的回流",
     "Return path of a fast signal"
    ],
    [
     "變化很快的訊號，回流走哪裡？",
     "Where does the return current of a fast signal flow?"
    ],
    [
     "集中在訊號線的正下方。下面的接地被切斷，就要繞路。",
     "Directly under the signal trace. If the ground there is cut, it has to go round."
    ]
   ],
   [
    [
     "迴路面積",
     "Loop area"
    ],
    [
     "為什麼迴路越小越好？",
     "Why is a smaller loop better?"
    ],
    [
     "迴路大，就像天線，容易送出雜訊，也容易接收雜訊。",
     "A large loop acts like an antenna. It sends out noise and picks it up more easily."
    ]
   ],
   [
    [
     "接地平面",
     "Ground plane"
    ],
    [
     "接地平面有缺口，要先看什麼？",
     "The ground plane has a gap. What should you check first?"
    ],
    [
     "看有沒有高速訊號跨過它，再看回流要繞多遠。",
     "See whether any fast signals cross it, and how far the return current has to go round."
    ]
   ],
   [
    [
     "去耦電容",
     "Decoupling capacitor"
    ],
    [
     "為什麼要緊靠晶片的電源腳？",
     "Why must it sit right beside the chip's power pin?"
    ],
    [
     "它負責供應突然需要的電流。離得遠，就來不及。",
     "It supplies sudden bursts of current. Too far away, it can't respond in time."
    ]
   ],
   [
    [
     "電容的實際容量",
     "Real capacitance"
    ],
    [
     "標示 10 µF，用起來就是 10 µF 嗎？",
     "Does a part labelled 10 µF always give 10 µF?"
    ],
    [
     "不一定。很多高容量陶瓷電容加上電壓後，容量會降低。",
     "Not always. Many high-value ceramic capacitors lose capacitance when voltage is applied."
    ]
   ],
   [
    [
     "耦合",
     "Coupling"
    ],
    [
     "沒有接在一起的 2 條線，會互相影響嗎？",
     "Can 2 traces affect each other without touching?"
    ],
    [
     "會。靠得太近，快速變化的訊號會影響旁邊的線。",
     "Yes. If they're too close, a fast-changing signal can disturb the one beside it."
    ]
   ],
   [
    [
     "一次改一項",
     "Change one thing at a time"
    ],
    [
     "同時補缺口、換電感，雜訊變小了。是誰的功勞？",
     "You close the gap and change the inductor, and the noise drops. Which one worked?"
    ],
    [
     "分不出來。一次只改一項，再量一次，才知道哪個有效。",
     "You can't tell. Change one thing, measure again, and you'll know."
    ]
   ]
  ],
  "terms": [
   [
    "接地平面~Ground plane",
    "作為電流回路的一大片銅。~A large sheet of copper that gives current a way back."
   ],
   [
    "回流~Return current",
    "從負載回到電源或訊號源的電流。~Current flowing back to the supply or the signal source."
   ],
   [
    "迴路面積~Loop area",
    "去的線和回來的路圍出的面積。~The area enclosed by the outward trace and the way back."
   ],
   [
    "時脈~Clock",
    "讓各部分照同樣步調工作的固定節拍訊號。~A regular signal that keeps every part working in step."
   ],
   [
    "去耦電容~Decoupling capacitor",
    "放在晶片旁，供應短暫電流、穩定電壓的小電容。~A small capacitor beside a chip that supplies short bursts of current and steadies the voltage."
   ],
   [
    "有效容量~Effective capacitance",
    "電容在實際電壓等條件下真正剩下的容量。~The capacitance actually left under real conditions such as voltage."
   ],
   [
    "耦合~Coupling",
    "沒有直接相連的線路互相影響。~When circuits affect each other without being directly connected."
   ]
  ],
  "quiz": [
   {
    "q": [
     "高速訊號下方有完整的接地平面。回流主要走哪裡？",
     "A fast signal runs over an unbroken ground plane. Where does most of the return current flow?"
    ],
    "p": [
     [
      "平均散在整片接地上",
      "Spread evenly over the whole plane"
     ],
     [
      "訊號線的正下方",
      "Directly under the signal trace"
     ],
     [
      "電路板最外圍",
      "Around the edge of the board"
     ]
    ],
    "ans": 1,
    "key": [
     "變化快的電流會貼著訊號線回來，讓迴路最小。",
     "Fast-changing current comes back close to the signal trace, which keeps the loop small."
    ]
   },
   {
    "q": [
     "走線長 80 毫米，離接地平面 0.2 毫米。另外要繞過 15 × 8 毫米的缺口。迴路面積約是沒有缺口時的幾倍？",
     "A trace is 80 mm long and 0.2 mm above the ground plane. Its return current must also go round a gap of 15 × 8 mm. Roughly how many times larger is the loop than with no gap?"
    ],
    "p": [
     [
      "1.5 倍",
      "1.5 times"
     ],
     [
      "7.5 倍",
      "7.5 times"
     ],
     [
      "8.5 倍",
      "8.5 times"
     ]
    ],
    "ans": 2,
    "key": [
     "沒有缺口是 80 × 0.2 = 16。加上 15 × 8 = 120，共 136，136 ÷ 16 = 8.5。",
     "With no gap, 80 × 0.2 = 16. Add 15 × 8 = 120 to get 136, and 136 ÷ 16 = 8.5."
    ]
   },
   {
    "q": [
     "去耦電容放在哪裡最有效？",
     "Where does a decoupling capacitor work best?"
    ],
    "p": [
     [
      "緊靠晶片的電源腳",
      "Right beside the chip's power pin"
     ],
     [
      "靠近電源插座，方便更換",
      "Near the power socket, for easy replacement"
     ],
     [
      "電路板上任何有空位的地方",
      "Anywhere there is space on the board"
     ]
    ],
    "ans": 0,
    "key": [
     "它要立刻供應晶片突然需要的電流，所以越近越好。",
     "It has to supply sudden bursts of current at once, so closer is better."
    ]
   },
   {
    "q": [
     "採購找到更小、更便宜的陶瓷電容，標示同樣是 22 µF。最該先問什麼？",
     "Purchasing finds a smaller, cheaper ceramic capacitor, also labelled 22 µF. What should you ask first?"
    ],
    "p": [
     [
      "單價可以再低多少？",
      "How much lower can the price go?"
     ],
     [
      "一次最少要買多少顆？",
      "What is the minimum order?"
     ],
     [
      "在產品的電壓下還剩多少容量？",
      "How much is left at the product's voltage?"
     ]
    ],
    "ans": 2,
    "key": [
     "標示相同，實際電壓下的容量可能不同。",
     "Parts with the same label can have different capacitance at the real voltage."
    ]
   },
   {
    "q": [
     "哪一組零件最應該分開放？",
     "Which pair most needs to be kept apart?"
    ],
    "p": [
     [
      "切換式穩壓器的電感和感測器的訊號線",
      "The switching regulator's inductor and the sensor trace"
     ],
     [
      "電源指示燈和它的限流電阻",
      "The power light and its current-limiting resistor"
     ],
     [
      "晶片和它的去耦電容",
      "A chip and its decoupling capacitor"
     ]
    ],
    "ans": 0,
    "key": [
     "電感旁邊容易有雜訊，感測訊號又很微弱。另外 2 組本來就該靠近。",
     "The area near the inductor is noisy and the sensor signal is weak. The other 2 pairs belong close together."
    ]
   },
   {
    "q": [
     "風扇的寬走線切開了接地。下面哪一條線跨過缺口，最需要擔心？",
     "The fan's wide trace has cut the ground. Which line crossing the gap is the biggest worry?"
    ],
    "p": [
     [
      "偶爾才變化一次的按鈕訊號",
      "A button signal that changes only now and then"
     ],
     [
      "每秒變化幾千萬次的時脈",
      "A clock that changes tens of millions of times a second"
     ],
     [
      "一直維持不變的指示燈電源",
      "A steady supply to an indicator light"
     ]
    ],
    "ans": 1,
    "key": [
     "變化越快，回流越需要緊貼訊號線，缺口的影響也越大。",
     "The faster a signal changes, the more its return current needs to stay close, and the more a gap matters."
    ]
   },
   {
    "q": [
     "迴路面積變成 10 倍。可以直接說什麼？",
     "The loop area is 10 times larger. What can you safely say?"
    ],
    "p": [
     [
      "雜訊一定剛好變成 10 倍",
      "The noise must be exactly 10 times higher"
     ],
     [
      "產品一定無法通過法規測試",
      "The product is certain to fail the regulations"
     ],
     [
      "雜訊的風險變高，還要量測",
      "The risk of noise is higher, and it needs measuring"
     ]
    ],
    "ans": 2,
    "key": [
     "面積是線索。實際雜訊還受頻率、電流和其他路徑影響。",
     "Area is a clue. Actual noise also depends on frequency, current and other paths."
    ]
   },
   {
    "q": [
     "工程師同時補好缺口、把感測線移開，讀值變穩了。接下來最好怎麼做，才知道原因？",
     "An engineer closes the gap and moves the sensor trace at the same time, and the reading settles down. What is the best way to find the cause?"
    ],
    "p": [
     [
      "直接寫下「缺口就是原因」並結案，因為問題已經不見了",
      "Record the gap as the cause and close the issue, because the problem has gone"
     ],
     [
      "各自只改一項，分別量測比較",
      "Make each change on its own and compare the results"
     ],
     [
      "再把 2 項一起改回去，量一次就好",
      "Undo both changes together and measure once"
     ]
    ],
    "ans": 1,
    "key": [
     "一次只改一項，才能分辨哪個改變有效。",
     "Changing one thing at a time shows which one worked."
    ]
   }
  ],
  "task": {
   "title": "布局審查提問單~Questions for a layout review",
   "intro": [
    "明天要審查第 2 版的布局。工程師先整理了 5 個觀察。你不用提出設計，但要判斷先問哪一項，以及怎麼確認原因。~The version 2 layout will be reviewed tomorrow. An engineer has listed 5 observations. You don't have to propose a design. Decide what to ask first and how to confirm the cause."
   ],
   "tables": [
    {
     "title": "布局觀察~Layout observations",
     "rows": [
      [
       "編號~No.",
       "位置~Where",
       "觀察~Observation"
      ],
      [
       "1",
       "時脈線~Clock trace",
       "長 100 mm，跨過從板邊切入的接地缺口。缺口寬 20 mm，超過時脈線 9 mm~100 mm long, crosses a gap cut in from the board edge. The gap is 20 mm wide and runs 9 mm past the trace"
      ],
      [
       "2",
       "感測線~Sensor trace",
       "離電感 5 mm~5 mm from the inductor"
      ],
      [
       "3",
       "去耦電容~Decoupling capacitor",
       "離微控制器 25 mm，第 1 版是 3 mm~25 mm from the microcontroller, 3 mm in version 1"
      ],
      [
       "4",
       "風扇走線~Fan trace",
       "寬 1.0 mm，壓降 0.025 V~1.0 mm wide, 0.025 V drop"
      ],
      [
       "5",
       "按鈕線~Button trace",
       "長 90 mm，很少變化~90 mm long, rarely changes"
      ]
     ]
    },
    {
     "title": "量測與計算條件~Measurements and assumptions",
     "rows": [
      [
       "項目~Item",
       "第 1 版~Version 1",
       "第 2 版~Version 2"
      ],
      [
       "時脈線離接地平面（計算時先假設相同）~Clock trace above ground (assumed equal)",
       "0.2 mm",
       "0.2 mm"
      ],
      [
       "讀值跳動~Jump in the reading",
       "約 ±20 ppm~about ±20 ppm",
       "約 ±60 ppm~about ±60 ppm"
      ],
      [
       "平均值~Average",
       "正確~Correct",
       "正確~Correct"
      ]
     ]
    }
   ],
   "steps": [
    "只看缺口的影響，算出時脈線在 2 個版本的迴路面積，以及相差幾倍。~Looking at the gap alone, work out the clock's loop area in both versions and how many times larger it is.",
    "從 5 個觀察中選出最需要先問的 3 項，說明理由。~Choose the 3 observations to raise first and explain why.",
    "為這 3 項各寫 1 個問題給硬體主管。~Write 1 question for the hardware lead on each of them.",
    "設計一個確認方法：先改哪一項、哪些保持不變、量什麼？~Plan a check: what to change first, what to keep the same and what to measure.",
    "用 3 句話向主管說明：已知什麼、還不確定什麼、下一步是什麼。~Brief your manager in 3 sentences: what is known, what isn't certain yet and what comes next."
   ],
   "hints": [
    "繞路圍出的面積要加上原本的面積，不是取代它。~Add the detour to the original loop area. It doesn't replace it.",
    "先看訊號變化快不快，再看訊號強不強、距離近不近。~Look first at how fast a signal changes, then at how weak it is and how close to noise.",
    "有一項本身合格，卻可能是另一項問題的來源。~One item meets its own limit but may be the cause of another problem.",
    "確認原因時，寫清楚哪些條件保持不變。~When you check a cause, state what stays the same.",
    "「可能的原因」和「已確認的原因」要分開寫。~Keep possible causes separate from confirmed ones."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "基礎：不吵人，也不怕吵~The basics: don't disturb, and don't be disturbed",
   "限值要連同條件一起看~A limit comes with conditions",
   "基礎：看懂 dB~The basics: reading dB",
   "線索：為什麼是 168~A clue: why 168?",
   "回到案例：一次改一項~Back to the case: one change at a time",
   "另一面：靜電~The other side: static",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "第 2 版的 20 台功能全部正常。送正式測試前，團隊先花半天做預掃描（pre-scan），也就是非正式的檢查。結果在 168 MHz 量到的雜訊是限值的 2 倍。PM 很意外：「功能都正常，無線模組也有認證，為什麼不能賣？」",
   "All 20 units of version 2 work. Before formal testing, the team spends half a day on a pre-scan, an unofficial check. At 168 MHz, the noise is twice the limit. The PM is surprised. “Everything works, and the wireless module is certified. Why can't we sell it?”",
   "產品自己正常，不代表它不會干擾別人。先問 3 件事：雜訊從哪裡來？經過什麼路徑出去？誰會受到影響？工程師叫它雜訊源、路徑和受害者。3 個缺一個，就不會有問題。所以對策也有 3 種：讓來源變小、把路徑擋住，或讓對方更耐得住。",
   "A product that works may still disturb others. Ask 3 things. Where does the noise come from? What path does it take? Who is affected? Engineers call these the source, the path and the victim. Take away any one and there's no problem. So there are 3 kinds of fix: make the source smaller, block the path or make the victim tougher.",
   "電磁相容（electromagnetic compatibility，EMC）有 2 面。發射（emission）是產品送出去的雜訊，不能太大。抗擾度（immunity）是產品受到干擾時，還能不能正常工作。雜訊有 2 條路。輻射（radiated）從空中傳，傳導（conducted）沿著電線傳。這次超標的是輻射發射。如果產品接市電，還要確認傳導發射。",
   "Electromagnetic compatibility (EMC) has 2 sides. Emission is the noise a product sends out, which mustn't be too high. Immunity is whether it keeps working when something disturbs it. Noise also travels in 2 ways. Radiated noise goes through the air, and conducted noise goes along wires. What exceeded the limit here is radiated emission. A product that runs from the mains must be checked for conducted emission too.",
   "本課用美國 FCC 的規定當例子。家用的數位產品適用較嚴格的 Class B。測試時，天線放在 3 公尺外，量雜訊的電磁場有多強，這叫電磁場強度，簡稱場強（field strength），單位是每公尺幾微伏特（µV/m）。88 到 216 MHz 的限值是 150。換了距離、頻率或產品類別，限值就不同。其他國家也有各自的規定。所以聽到「超標」，要問：哪個市場、哪個類別、哪個頻率、多遠量的？",
   "This course uses the US FCC rules as an example. Digital products for the home fall under the stricter Class B. In the test, an antenna 3 metres away measures how strong the noise is. That's called field strength, and its unit is microvolts per metre (µV/m). Between 88 and 216 MHz, the limit is 150. Change the distance, frequency or class and the limit changes. Other countries have their own rules. So when you hear “over the limit”, ask which market, which class, which frequency and how far away it was measured.",
   "測試報告不寫幾倍，而是寫分貝（dB）。場強只要記 2 個：多 6 dB 約是 2 倍，多 20 dB 是 10 倍。換成報告的寫法，限值 150 µV/m 是 43.5 dBµV/m，第 2 版量到 49.5，超過 6.0 dB，也就是約 2 倍。量測值比限值低多少，叫餘量（margin）。團隊的內部目標是比限值再低 6 dB，也就是 37.5，因為每台產品和每次量測都會有差異。",
   "Test reports don't say how many times. They use decibels (dB). For field strength, remember just 2: 6 dB more is about twice, and 20 dB more is 10 times. In the report's units, the 150 µV/m limit is 43.5 dBµV/m. Version 2 measured 49.5, which is 6.0 dB over, or about twice. How far a result is below the limit is called the margin. The team's own target is 6 dB below the limit, which is 37.5, because units and measurements always vary.",
   "先找來源：哪個訊號一直在快速變化？最明顯的是時脈。本案的時脈每秒變化 24 百萬次，也就是 24 MHz。這個頻率很常見，但不是規定，每個產品不同。這種方正的訊號，除了 24 MHz，還會在它的整數倍留下能量，叫諧波（harmonic）。24 × 7 = 168，剛好對上超標的頻率。這是很好的線索，卻不是證明，因為其他電路也可能在同一個頻率發出雜訊。",
   "Start with the source. Which signal keeps changing fast? The obvious one is the clock. In this case it runs at 24 million cycles a second, or 24 MHz. That's a common figure, not a rule, and it varies from product to product. A square signal like this also leaves energy at whole-number multiples of its frequency, called harmonics. 24 × 7 = 168, exactly where the limit was exceeded. That's a good clue, but it isn't proof. Another circuit could be making noise at the same frequency.",
   "再找路徑：雜訊靠什麼出去？電路板上的線比較短，最長的一條是 30 公分的風扇線，很像一支天線。所以工程師先拿它做實驗。拔掉風扇線，降到 41.5，少了 8.0 dB，可見它很可能就是雜訊出去的路徑。不過，拔掉線，風扇也停了，所以還要分辨是線還是風扇的影響。而且出貨的產品不能沒有風扇。接著把線裝回去，加上導電布和磁環，降到 42.5，低於限值，餘量卻只有 1.0 dB，離目標 37.5 還差 5.0。兩項一起加，所以也不知道各有多少效果。第 1 版沒量過，換回舊電感或短的風扇線也沒試過。而且每項都只測了 1 台。所以現在知道的是「哪些做法有效」，還不是「根本原因是什麼」。",
   "Next, the path. How does the noise get out? Traces on the board are fairly short. The longest wire is the 30-centimetre fan cable, which can act like an antenna. So the engineer tested it first. With the cable unplugged, the result fell to 41.5, down 8.0 dB. It is probably the path the noise takes out. But unplugging it also stopped the fan, so they still have to tell the cable's effect from the fan's. And the product can't ship without a fan. With the cable back in, plus conductive fabric and a ferrite ring, it fell to 42.5. That's under the limit, but with a margin of only 1.0 dB. It's still 5.0 away from the 37.5 target. Both fixes went on together, so nobody knows how much each one did. Version 1 has never been measured, and nobody has tried the old inductor or a short fan cable. Each test also used just 1 unit. So we know what helps, but not yet the root cause.",
   "團隊也試了抗擾度。用 4 千伏特的靜電（electrostatic discharge，ESD），對接頭的金屬部分放電 10 次，有 2 次裝置自己重新開機。塑膠外殼不導電，通常要另外測空氣放電。冬天手摸門把被電到，就是靜電。這和 168 MHz 的發射是 2 個不同的問題，加了導電布也不保證會一起解決。要先訂好標準：可以短暫閃一下嗎？可以自己恢復嗎？還是完全不能受影響？",
   "The team tried immunity too. They applied a 4-kilovolt electrostatic discharge (ESD) to the metal of a connector 10 times, and the device restarted on its own twice. A plastic case doesn't conduct, so it usually needs a separate air-discharge test. ESD is the shock you get from a door handle in winter. This is a separate problem from the emission at 168 MHz, and the conductive fabric may not fix both. Agree the standard first. Is a brief flicker acceptable? May it recover by itself? Or must nothing happen at all?",
   "問硬體主管：「超過幾 dB？在哪個頻率？這個結果測了幾台？」「哪些是實驗證明的，哪些還是假說？」「下一個實驗只改哪一項？」問實驗室：「這是峰值，還是準峰值（quasi-peak）？」限值以準峰值為準，峰值通常較高，兩者不能混著比。問法規人員：「目標市場有哪些發射和抗擾度的要求？」向主管報告時，不要只說「沒過」或「快過了」，要說出餘量、台數和還沒測的項目。是否合規，要看正式測試和法規人員的確認。",
   "Ask the hardware lead, “How many dB over, and at what frequency? How many units were tested?” “What have the experiments shown, and what is still a hypothesis?” “What is the one thing you'll change in the next experiment?” Ask the lab, “Is this a peak or a quasi-peak reading?” The limit is based on quasi-peak. Peak readings are usually higher, so don't mix the 2. Ask regulatory staff, “What do our target markets require for emission and immunity?” When you report to management, don't just say “it failed” or “it nearly passed”. Give the margin, the number of units and what hasn't been tested. Compliance depends on formal testing and confirmation by regulatory staff.",
   "換成 dB：20 × log₁₀(150) ≈ 43.5，20 × log₁₀(300) ≈ 49.5。差距用減的：49.5 − 43.5 = 6.0 dB，也就是 300 ÷ 150 = 2 倍。拔掉風扇線：43.5 − 41.5，餘量 2.0 dB。加對策：43.5 − 42.5，餘量 1.0 dB，離內部目標 42.5 − 37.5 = 5.0 dB。諧波：168 ÷ 24 = 7。log 可以用計算機算，會議上只要記得 6 dB 約 2 倍、20 dB 是 10 倍。",
   "In dB, 20 × log₁₀(150) ≈ 43.5 and 20 × log₁₀(300) ≈ 49.5. Subtract to find the gap: 49.5 − 43.5 = 6.0 dB, which is 300 ÷ 150 = 2 times. Fan cable unplugged: 43.5 − 41.5 leaves a margin of 2.0 dB. With the fixes: 43.5 − 42.5 leaves 1.0 dB, still 42.5 − 37.5 = 5.0 dB from the internal target. Harmonic: 168 ÷ 24 = 7. A calculator can do the logs. In a meeting, just remember that 6 dB is about twice and 20 dB is 10 times."
  ],
  "cards": [
   [
    [
     "發射與抗擾度",
     "Emission and immunity"
    ],
    [
     "EMC 的 2 面是什麼？",
     "What are the 2 sides of EMC?"
    ],
    [
     "發射是不要干擾別人，抗擾度是不怕別人干擾。",
     "Emission is about not disturbing others. Immunity is about not being disturbed."
    ]
   ],
   [
    [
     "雜訊源、路徑、受害者",
     "Source, path and victim"
    ],
    [
     "想減少干擾，可以從哪裡下手？",
     "Where can you step in to reduce interference?"
    ],
    [
     "讓來源變小、擋住路徑，或讓受影響的一方更耐得住。",
     "Make the source smaller, block the path or make the victim tougher."
    ]
   ],
   [
    [
     "輻射與傳導",
     "Radiated and conducted"
    ],
    [
     "雜訊怎麼跑到別的產品？",
     "How does noise reach other products?"
    ],
    [
     "從空中傳是輻射，沿著電線傳是傳導。",
     "Through the air is radiated. Along wires is conducted."
    ]
   ],
   [
    [
     "dB",
     "Decibel (dB)"
    ],
    [
     "場強超過 6 dB，是多多少？",
     "Field strength is 6 dB over. How much is that?"
    ],
    [
     "約是 2 倍。超過 20 dB 是 10 倍。",
     "About twice. 20 dB over is 10 times."
    ]
   ],
   [
    [
     "餘量",
     "Margin"
    ],
    [
     "低於限值 1 dB，可以放心了嗎？",
     "1 dB under the limit. Can you relax?"
    ],
    [
     "還不行。每台產品和每次量測都有差異，餘量太小，下一台可能就超過。",
     "Not yet. Units and measurements vary. With so little margin, the next one may go over."
    ]
   ],
   [
    [
     "諧波",
     "Harmonic"
    ],
    [
     "24 MHz 的時脈，為什麼會在 168 MHz 出現雜訊？",
     "Why does a 24 MHz clock make noise at 168 MHz?"
    ],
    [
     "方正的訊號會在整數倍的頻率留下能量。168 是 24 的 7 倍。",
     "A square signal leaves energy at whole-number multiples. 168 is 7 times 24."
    ]
   ],
   [
    [
     "線材像天線",
     "Cables act like antennas"
    ],
    [
     "為什麼拔掉一條線，雜訊就變小？",
     "Why does unplugging a cable lower the noise?"
    ],
    [
     "長的線容易把雜訊送到空中。它可能是路徑，不一定是來源。",
     "A long cable easily sends noise into the air. It may be the path, not the source."
    ]
   ],
   [
    [
     "靜電放電",
     "Electrostatic discharge (ESD)"
    ],
    [
     "發射合格，就不怕靜電嗎？",
     "If emission passes, is static no longer a worry?"
    ],
    [
     "不一定。靜電屬於抗擾度，要另外測試，也要先訂好怎樣算通過。",
     "Not necessarily. ESD is about immunity. It needs its own test and an agreed pass standard."
    ]
   ]
  ],
  "terms": [
   [
    "發射~Emission",
    "產品送出去的電磁雜訊。~Electromagnetic noise a product sends out."
   ],
   [
    "抗擾度~Immunity",
    "產品受到干擾時，維持正常工作的能力。~A product's ability to keep working when disturbed."
   ],
   [
    "輻射與傳導~Radiated and conducted",
    "雜訊從空中傳是輻射，沿電線傳是傳導。~Noise through the air is radiated. Noise along wires is conducted."
   ],
   [
    "場強~Field strength",
    "電磁場強度的簡稱，在固定距離用天線量到的雜訊有多強，單位是 µV/m。~How strong the noise is when an antenna measures it at a set distance, in µV/m."
   ],
   [
    "分貝~Decibel (dB)",
    "用來表示比值的單位。場強差 6 dB 約 2 倍，差 20 dB 是 10 倍。~A unit for ratios. For field strength, 6 dB is about twice and 20 dB is 10 times."
   ],
   [
    "餘量~Margin",
    "結果離限值還有多遠。~How far a result is from the limit."
   ],
   [
    "準峰值~Quasi-peak",
    "一種量測方式，考慮雜訊出現得多頻繁，結果通常不高於峰值。~A way of measuring that allows for how often the noise occurs. It usually reads no higher than the peak."
   ],
   [
    "諧波~Harmonic",
    "頻率是原訊號整數倍的成分。~A component at a whole-number multiple of a signal's frequency."
   ],
   [
    "預掃描~Pre-scan",
    "正式測試前的內部檢查。~An internal check before formal testing."
   ],
   [
    "磁環~Ferrite ring",
    "套在線材上、減少高頻雜訊的零件。~A part fitted round a cable to reduce high-frequency noise."
   ],
   [
    "靜電放電~Electrostatic discharge (ESD)",
    "累積的靜電突然放出來。~A sudden release of built-up static electricity."
   ]
  ],
  "quiz": [
   {
    "q": [
     "產品受到別的設備干擾時，還能不能正常工作？這是在問什麼？",
     "Does the product keep working when other equipment disturbs it? What is this about?"
    ],
    "p": [
     [
      "發射",
      "Emission"
     ],
     [
      "諧波",
      "Harmonics"
     ],
     [
      "抗擾度",
      "Immunity"
     ]
    ],
    "ans": 2,
    "key": [
     "抗擾度看產品耐不耐得住干擾。發射看它送出多少雜訊。",
     "Immunity is how well a product withstands disturbance. Emission is how much noise it sends out."
    ]
   },
   {
    "q": [
     "限值 40 dBµV/m，量到 46。場強約是限值的幾倍？",
     "The limit is 40 dBµV/m and the result is 46. Roughly how many times the limit is the field strength?"
    ],
    "p": [
     [
      "約 2 倍",
      "About 2 times"
     ],
     [
      "約 6 倍",
      "About 6 times"
     ],
     [
      "約 1.15 倍",
      "About 1.15 times"
     ]
    ],
    "ans": 0,
    "key": [
     "超過 6 dB，場強約是 2 倍。dB 不能直接相除。",
     "It is 6 dB over, which is about twice the field strength. You can't divide dB values."
    ]
   },
   {
    "q": [
     "限值 43.5，3 台分別量到 39.5、41.0、43.0 dBµV/m。最小的餘量是多少？",
     "The limit is 43.5. 3 units measure 39.5, 41.0 and 43.0 dBµV/m. What is the smallest margin?"
    ],
    "p": [
     [
      "4.0 dB",
      "4.0 dB"
     ],
     [
      "0.5 dB",
      "0.5 dB"
     ],
     [
      "2.5 dB",
      "2.5 dB"
     ]
    ],
    "ans": 1,
    "key": [
     "看最差的一台：43.5 − 43.0 = 0.5 dB。",
     "Look at the worst unit: 43.5 − 43.0 = 0.5 dB."
    ]
   },
   {
    "q": [
     "時脈是 25 MHz，在 125 MHz 量到雜訊。最恰當的說法是什麼？",
     "The clock is 25 MHz, and noise is found at 125 MHz. What is the best conclusion?"
    ],
    "p": [
     [
      "時脈就是根本原因，可以結案",
      "The clock is the root cause, so close the issue"
     ],
     [
      "和時脈無關，因為數字不同",
      "It has nothing to do with the clock, because the figures differ"
     ],
     [
      "125 是 25 的 5 倍，時脈是要優先檢查的線索",
      "125 is 5 times 25, so the clock is a clue to check first"
     ]
    ],
    "ans": 2,
    "key": [
     "頻率對得上是線索，還要用實驗確認。",
     "Matching frequencies are a clue. An experiment has to confirm it."
    ]
   },
   {
    "q": [
     "拔掉一條長線後，雜訊明顯變小。這最能說明什麼？",
     "Unplugging a long cable clearly lowers the noise. What does this best show?"
    ],
    "p": [
     [
      "這條線是製造雜訊的來源",
      "The cable creates the noise"
     ],
     [
      "這條線可能是雜訊出去的路徑",
      "The cable may be the path the noise takes out"
     ],
     [
      "產品不需要這條線，可以直接拿掉出貨",
      "The product doesn't need the cable and can ship without it"
     ]
    ],
    "ans": 1,
    "key": [
     "線本身不產生雜訊，但長線像天線。來源要另外找。",
     "A cable doesn't make noise itself, but a long one acts like an antenna. The source still has to be found."
    ]
   },
   {
    "q": [
     "聽到「這台產品超標了」，最該先補問什麼？",
     "You hear, “This product is over the limit.” What should you ask first?"
    ],
    "p": [
     [
      "哪個市場、頻率、類別，以及超過多少 dB？",
      "Which market, frequency and class, and by how many dB?"
     ],
     [
      "是誰負責設計這一塊電路板的？",
      "Who designed this board?"
     ],
     [
      "能不能換一家比較好說話、收費也便宜的實驗室重測？",
      "Can we find a more lenient lab?"
     ]
    ],
    "ans": 0,
    "key": [
     "限值跟著條件走。先知道條件和差距，才能討論對策。",
     "A limit depends on its conditions. Know those and the gap before you discuss a fix."
    ]
   },
   {
    "q": [
     "工程師加了磁環、換了電感，也縮短了風扇線，結果合格了。最大的問題是什麼？",
     "An engineer adds a ferrite ring, changes the inductor and shortens the fan cable. Now it passes. What is the biggest problem?"
    ],
    "p": [
     [
      "不知道哪一項有效，可能多花錢，也可能少做一項就失敗",
      "You don't know which one worked, so you may overspend or drop the one that matters"
     ],
     [
      "完全沒有問題，既然已經合格，量產時 3 項全部照做就好，不用再查",
      "None at all, because it passed"
     ],
     [
      "縮短線材一定違反法規",
      "Shortening a cable always breaks the rules"
     ]
    ],
    "ans": 0,
    "key": [
     "量產時想省掉其中一項，就需要知道哪一項真的有用。",
     "If you want to leave one out in production, you need to know which one really works."
    ]
   },
   {
    "q": [
     "發射測試合格後，靜電測試時裝置自己重新開機。該怎麼看？",
     "Emission passes, but the device restarts on its own during an ESD test. How should you see this?"
    ],
    "p": [
     [
      "一定是發射測試做錯了",
      "The emission test must have been wrong"
     ],
     [
      "這是另一個問題，要照事先訂好的標準判斷",
      "It is a separate problem, to be judged against a standard agreed beforehand"
     ],
     [
      "可以忽略，因為發射比較重要",
      "It can be ignored, because emission matters more"
     ]
    ],
    "ans": 1,
    "key": [
     "發射和抗擾度是 2 面，要分開測試和判斷。",
     "Emission and immunity are 2 sides of EMC. Test and judge them separately."
    ]
   }
  ],
  "task": {
   "title": "預掃描判讀摘要~Summarise the pre-scan",
   "intro": [
    "主管明天要知道能不能送正式測試。請你把預掃描結果整理成一頁，分清楚已知、線索和還沒測的項目。~Your manager needs to know tomorrow whether to go to formal testing. Summarise the pre-scan on one page, separating what is known, what is a clue and what hasn't been tested."
   ],
   "tables": [
    {
     "title": "168 MHz 的結果，距離 3 公尺，每項只測 1 台~Results at 168 MHz, measured at 3 metres, 1 unit each",
     "rows": [
      [
       "狀態~Condition",
       "量測值（dBµV/m）~Result (dBµV/m)"
      ],
      [
       "第 2 版：2 層板、電感乙、30 cm 風扇線~Version 2: 2 layers, inductor B, 30 cm fan cable",
       "49.5"
      ],
      [
       "第 2 版，拔掉風扇線~Version 2, fan cable unplugged",
       "41.5"
      ],
      [
       "第 2 版，加導電布與磁環~Version 2 with conductive fabric and ferrite ring",
       "42.5"
      ],
      [
       "第 2 版，換回原電感~Version 2 with the original inductor",
       "還沒測試~Not tested"
      ],
      [
       "第 2 版，改用 15 cm 風扇線~Version 2 with a 15 cm fan cable",
       "還沒測試~Not tested"
      ],
      [
       "第 1 版：4 層板、原電感、15 cm 風扇線~Version 1: 4 layers, original inductor, 15 cm fan cable",
       "還沒測試~Not tested"
      ]
     ]
    },
    {
     "title": "判斷的基準~Reference values",
     "rows": [
      [
       "項目~Item",
       "數值~Value"
      ],
      [
       "FCC Class B 限值~FCC Class B limit",
       "150 µV/m，43.5 dBµV/m~150 µV/m, 43.5 dBµV/m"
      ],
      [
       "內部目標~Internal target",
       "37.5 dBµV/m"
      ],
      [
       "時脈~Clock",
       "24 MHz"
      ],
      [
       "靜電，接觸放電 4 kV~ESD, 4 kV contact",
       "10 次中有 2 次自己重新開機~2 restarts in 10 discharges"
      ]
     ]
    }
   ],
   "steps": [
    "算出 3 個量測值各比限值高或低多少，以及離內部目標多遠。~Work out how far each of the 3 results is above or below the limit, and from the internal target.",
    "各舉 1 個例子：已知的事實、線索、還沒證實的假說。~Give 1 example each of a known fact, a clue and an unconfirmed hypothesis.",
    "安排接下來的 2 個實驗，每次只改 1 項，並說明想知道什麼。~Plan the next 2 experiments. Change only 1 thing each time and say what you want to learn.",
    "說明靜電的結果要怎麼處理，要先問誰什麼問題。~Explain what to do about the ESD result, and who to ask what first.",
    "用 3 句話回答主管：能不能送測、風險是什麼、建議下一步。~Answer your manager in 3 sentences: whether to go to formal testing, what the risk is and what you suggest next."
   ],
   "hints": [
    "dB 用相減，不用相除。高於限值和低於限值要寫清楚。~Subtract dB values, don't divide them. Say clearly whether each is above or below the limit.",
    "問自己：這句話是量到的，還是推論的？~Ask yourself whether each statement was measured or inferred.",
    "比較 2 種狀態時，數一數有幾項不同。~When you compare 2 conditions, count how many things differ.",
    "標準還沒訂之前，不能說合格或不合格。~Until there is a standard, you can't say pass or fail.",
    "只測了 1 台。這個結論能代表 10,000 台嗎？~Only 1 unit was tested. Can it speak for 10,000?"
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "預掃描，不等於合格~A pre-scan isn't a pass",
   "換一顆料，影響哪些地區~One part, many regions",
   "已經花掉的錢，先放一邊~Set aside money already spent",
   "時間：實驗室和零件都要排隊~Time: labs and parts both have queues",
   "舊料用完，還是報廢~Use up the old parts or scrap them",
   "還有誰會買~Who else will buy?",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "離審查會只剩 3 個工作日。北美客戶要 10,000 台，12 週後出貨。第 2 版在預掃描超標，桌上有 3 個方案：A 外加導電布與磁環，B 修改 2 層板，C 改回 4 層板。採購同時提議，臺灣和歐盟的現有機型也一起改用新電感，量大比較便宜。你要提出一個建議。",
   "The review is in 3 working days. The North American customer wants 10,000 units shipped in 12 weeks. Version 2 went over the limit in the pre-scan, and there are 3 options: A, add conductive fabric and a ferrite ring; B, revise the 2-layer board; C, go back to 4 layers. Purchasing also suggests moving the existing Taiwan and EU models to the new inductor, because a larger order costs less. You have to make a recommendation.",
   "不要先比哪個方案便宜。照順序看 4 件事。證據：現在知道什麼，還缺什麼？合規：要賣到哪裡，誰來確認？時間和錢：接下來要花多少？料和客戶：舊料怎麼辦，還有誰會買？前 4 個單元各給了一部分答案，這裡把它們放在一起。",
   "Don't start with which option is cheapest. Look at 4 things in order. Evidence: what do we know, and what is missing? Compliance: where will it be sold, and who confirms it? Time and money: what will we spend from now on? Parts and customers: what happens to the old parts, and who else will buy? Each of the first 4 lessons gave part of the answer. Here they come together.",
   "預掃描是內部檢查，用來早點發現問題。正式測試要照規定的方法做，留下可以查核的報告。方案 A 的 42.5 只低於限值 1.0 dB，而且只測了 1 台。換一台、換一天或換實驗室，都可能超過。另外，無線模組的認證只涵蓋模組的發射功能。整台產品的時脈、電源和線材，仍然要由整機廠商負責測試。",
   "A pre-scan is an internal check to find problems early. Formal testing follows a set method and leaves a report that can be checked. Option A's 42.5 is only 1.0 dB under the limit, and only 1 unit was tested. Another unit, another day or another lab could push it over. Also, the wireless module's certificate covers only the module's own transmitter. The maker of the whole product must still test the rest, including its clock, power supply and cables.",
   "共用料（shared part）是好幾個機型都在用的料。換掉它，就等於同時改了每一個機型。臺灣和歐盟的機型已經取得認證，所以要先問：報告或零件表裡有沒有這顆料？這項變更要重測、申請變更，還是更新文件就好？各地規定不同，由法規人員確認。還沒確認前，新舊料要用不同料號分開，不能混用。",
   "A shared part is used in several models. Change it and you change every one of them. The Taiwan and EU models are already approved, so ask first: is this part listed in their reports or parts lists? Does the change need a retest, an application or just updated documents? Rules differ by region, and regulatory staff confirm them. Until then, keep the old and new parts under separate part numbers and don't mix them.",
   "開模和第 2 版的改版費已經付了，選哪個方案都拿不回來，這叫沉沒成本（sunk cost）。選擇時只比較接下來要花的錢。A 每台多 NT$35，10,000 台是 NT$350,000。B 是改版 140,000，加上報廢 500 片電路板 22,500，共 NT$162,500。C 除了改版和報廢，每台還多 NT$20，共 NT$392,500。正式測試每次 NT$80,000，第 1 次三案都要付，但沒通過就要再付一次。",
   "The tooling and the version 2 redesign are already paid for. No option gets that money back. It's called a sunk cost. Compare only what you'll spend from now on. Option A adds NT$35 per unit, or NT$350,000 for 10,000 units. Option B costs 140,000 for the redesign plus 22,500 to scrap 500 boards, or NT$162,500. Option C has redesign and scrap costs and adds NT$20 per unit, NT$392,500 in all. Each formal test costs NT$80,000. All 3 options need the first one, but a failure means paying again.",
   "實驗室只有第 3、7、11 週有空檔。A 第 3 週就能測，第 8 週可以出貨。B 和 C 要等第 7 週，第 12 週才能出貨，沒有餘裕。只要第 1 次沒通過，就會遲到。零件也要時間。新電感交期 4 週。A 第 5 週投產，所以第 1 週就要下單，B 和 C 最晚第 5 週下單。兩種情況都要在測試報告出來前，先買 NT$110,000 的料。這是剛好 10,000 顆，實際還要多備一些生產損耗。",
   "The lab has openings only in weeks 3, 7 and 11. Option A can be tested in week 3 and ship in week 8. B and C have to wait for week 7 and ship in week 12, with nothing to spare. One failed test makes them late. Parts take time too. The new inductor has a lead time of 4 weeks. A starts production in week 5, so the order must go out in week 1. B and C must order by week 5. Either way, you buy NT$110,000 of parts before the test report arrives. That covers exactly 10,000 parts. In practice you'd order a few more to allow for production losses.",
   "物管回報，舊電感有庫存 18,000 顆，在途 12,000 顆。臺灣和歐盟每月共用 5,000 顆，約 6 個月用完。其中 3,000 顆已經放了超過 12 個月，品質要先確認還能不能焊。如果現在全部換新，可能報廢 NT$180,000。採購說量大可以從 NT$11 降到 NT$9，北美能省 NT$20,000。但舊料只要 NT$6，臺灣和歐盟換新後，每月反而多花 NT$15,000。決定切換後，生管要排工程變更通知（engineering change notice，ECN）：新版 BOM、從哪張工單開始，以及各地區的生效日。",
   "Material control reports 18,000 old inductors in stock and 12,000 on order. Taiwan and the EU use 5,000 a month between them, so they'll last about 6 months. 3,000 have been there for over 12 months, and quality must check that they can still be soldered. Switching everything now could scrap NT$180,000. Purchasing says a larger order cuts the price from NT$11 to NT$9, saving NT$20,000 on North America. But the old part costs only NT$6, so Taiwan and the EU would pay NT$15,000 more every month. Once a switch is agreed, production planning prepares an engineering change notice (ECN): the new BOM, the first work order to use it and the date for each region.",
   "選 B 時，要賣 10,653 台才不會比當初不改版差，目前還少 653 台。業務有 2 個潛在客戶。丙試過樣機，估計 2,000 台，成交機率 50%。丁剛接觸，1,500 台，機率 20%。乘上機率，期望值是 1,300 台。但期望值不是訂單，真正的結果是有或沒有。推動計畫要寫清楚：下一步是什麼、誰負責、哪一天前完成。",
   "With option B, you must sell 10,653 units to be no worse off than never changing the product. That's 653 more than you have. Sales has 2 possible customers. Customer P has tried a sample and may take 2,000, with a 50% chance. Customer Q has only just been contacted and may take 1,500, with a 20% chance. Multiply by the odds and the expected value is 1,300. But an expected value isn't an order. Each customer either buys or doesn't. A sales plan must state the next step, who is responsible and by when.",
   "好的建議不是「選 B」2 個字。要說清楚：根據哪些證據、還缺什麼、哪一天檢查、沒通過時改走哪條路。也要分清楚誰能決定。硬體主管核定設計，品質主管核定測試與零件，法規人員確認適用的規定，生管與物管安排切換，有權限的主管核定費用和對客戶的承諾。PM 把這些整理成一個建議，PjM 追蹤日期和負責人。",
   "A good recommendation is more than “choose B”. Say what evidence it rests on, what is missing, when you'll check and what you'll do if it fails. Be clear about who can decide as well. The hardware lead approves the design. The quality lead approves tests and parts. Regulatory staff confirm which rules apply. Production planning and material control arrange the switch. A manager with the right authority approves spending and promises to the customer. The PM turns all this into one recommendation, and the project manager tracks dates and owners.",
   "接下來的花費：A 是 35 × 10,000 = 350,000。B 是 140,000 + 500 × 45 = 162,500。C 是 170,000 + 20 × 10,000 + 22,500 = 392,500。方案 B 要賣幾台：不改版賺 2,160,000，加上已花的 NRE 820,000 和 B 的 162,500，共 3,142,500，除以每台賺的 295，約 10,653 台。舊料：(18,000 + 12,000) ÷ 5,000 = 6 個月。共用料：北美省 10,000 × 2 = 20,000，臺灣和歐盟每月多花 5,000 × 3 = 15,000。期望值：2,000 × 50% + 1,500 × 20% = 1,300。",
   "Future cost: A is 35 × 10,000 = 350,000. B is 140,000 + 500 × 45 = 162,500. C is 170,000 + 20 × 10,000 + 22,500 = 392,500. Units needed for B: no change earns 2,160,000. Add the 820,000 of NRE already spent and B's 162,500 for a total of 3,142,500. Divide by the 295 each unit earns and you get about 10,653. Old parts: (18,000 + 12,000) ÷ 5,000 = 6 months. Shared part: North America saves 10,000 × 2 = 20,000, but Taiwan and the EU pay 5,000 × 3 = 15,000 more each month. Expected value: 2,000 × 50% + 1,500 × 20% = 1,300."
  ],
  "cards": [
   [
    [
     "預掃描與正式測試",
     "Pre-scan and formal test"
    ],
    [
     "預掃描過了，可以印上合格標示嗎？",
     "The pre-scan passed. Can you print the compliance mark?"
    ],
    [
     "不行。預掃描只是內部檢查，還要照規定完成測試和文件。",
     "No. A pre-scan is only an internal check. You still need the required tests and documents."
    ]
   ],
   [
    [
     "模組認證",
     "Module certification"
    ],
    [
     "用了有認證的無線模組，整台就不用測了嗎？",
     "With a certified wireless module, can you skip testing the product?"
    ],
    [
     "不行。模組認證只涵蓋模組。整機的其他要求，仍由整機廠商負責。",
     "No. The certificate covers only the module. The maker is still responsible for everything else."
    ]
   ],
   [
    [
     "共用料",
     "Shared part"
    ],
    [
     "換掉一顆共用料，要先查什麼？",
     "What should you check before changing a shared part?"
    ],
    [
     "查哪些機型和地區在用、認證會不會受影響，以及舊料怎麼處理。",
     "Which models and regions use it, whether their approvals are affected and what happens to the old stock."
    ]
   ],
   [
    [
     "沉沒成本",
     "Sunk cost"
    ],
    [
     "模具已經花了 60 萬，所以一定要做下去？",
     "NT$600,000 has gone on tooling. Does that mean you must carry on?"
    ],
    [
     "已花的錢拿不回來，不該影響選擇。只比較接下來的花費和收益。",
     "That money is gone and shouldn't drive the choice. Compare only future costs and benefits."
    ]
   ],
   [
    [
     "庫齡",
     "Stock age"
    ],
    [
     "3,000 顆舊料放了 1 年多，可以直接用嗎？",
     "3,000 old parts have been in stock for over a year. Can you just use them?"
    ],
    [
     "先由品質確認焊接性和外觀，再決定使用或報廢。",
     "Quality should first check that they can be soldered and look sound. Then decide to use or scrap them."
    ]
   ],
   [
    [
     "工程變更通知",
     "Engineering change notice (ECN)"
    ],
    [
     "通知發出去，工廠就知道怎麼做了嗎？",
     "Once the notice is out, does the factory know what to do?"
    ],
    [
     "還要寫明新版 BOM、從哪張工單開始、各地區生效日，以及舊料怎麼處理。",
     "Only if it also gives the new BOM, the first work order, the date for each region and what to do with old parts."
    ]
   ],
   [
    [
     "期望值",
     "Expected value"
    ],
    [
     "期望值 1,300 台，可以當成訂單排產嗎？",
     "The expected value is 1,300 units. Can you plan production on it?"
    ],
    [
     "不行。它是乘上機率的平均，用來比較機會。排產要看確定的訂單。",
     "No. It's an average weighted by the odds, useful for comparing chances. Plan production on confirmed orders."
    ]
   ],
   [
    [
     "備案與檢查點",
     "Fallback and checkpoint"
    ],
    [
     "為什麼建議裡要寫「哪一天檢查」？",
     "Why must a recommendation say when you'll check?"
    ],
    [
     "早點知道行不通，才來得及改走備案。",
     "If it isn't working, you need to find out early enough to switch to the fallback."
    ]
   ]
  ],
  "terms": [
   [
    "正式測試~Formal test",
    "照規定方法進行，並留下可查核報告的測試。~A test that follows a set method and leaves a report that can be checked."
   ],
   [
    "模組認證~Module certification",
    "只針對無線模組本身的核准，不涵蓋整台產品。~Approval of the wireless module itself, not the whole product."
   ],
   [
    "共用料~Shared part",
    "好幾個機型都在用的料。~A part used in several models."
   ],
   [
    "沉沒成本~Sunk cost",
    "已經花掉、拿不回來的錢。~Money already spent that can't be recovered."
   ],
   [
    "在途訂單~Open order",
    "已經下單、還沒到貨的數量。~Parts ordered but not yet received."
   ],
   [
    "工程變更通知~Engineering change notice (ECN)",
    "說明改什麼、從哪裡開始生效、舊料怎麼處理的正式通知。~A formal notice of what changes, where it takes effect and what happens to old parts."
   ],
   [
    "期望值~Expected value",
    "數量乘上機率的平均，用來比較機會。~An average weighted by the odds, used to compare chances."
   ],
   [
    "備案~Fallback",
    "原計畫行不通時改走的路。~What you switch to if the plan doesn't work."
   ]
  ],
  "quiz": [
   {
    "q": [
     "一台樣機的預掃描低於限值 1 dB。最恰當的說法是什麼？",
     "One prototype is 1 dB under the limit in a pre-scan. What is the best conclusion?"
    ],
    "p": [
     [
      "已經合規，可以出貨",
      "It complies in every market, so it can ship to all customers straight away"
     ],
     [
      "這台暫時低於限值，餘量小，還要正式測試",
      "This unit is under the limit for now, but the margin is small and formal testing is needed"
     ],
     [
      "一定會在正式測試失敗",
      "It is certain to fail formal testing"
     ]
    ],
    "ans": 1,
    "key": [
     "結論只能說到測過的那台和條件。餘量小，風險就高。",
     "You can speak only for the unit and conditions tested. A small margin means a higher risk."
    ]
   },
   {
    "q": [
     "產品使用已認證的無線模組。整機廠商還要負責什麼？",
     "A product uses a certified wireless module. What is the product maker still responsible for?"
    ],
    "p": [
     [
      "整機其他適用的測試和文件",
      "Other tests and documents that apply to the whole product"
     ],
     [
      "只要貼上模組的編號就好",
      "Only adding the module's ID number"
     ],
     [
      "什麼都不用，全部由模組廠負責",
      "Nothing, as the module maker is responsible for it all"
     ]
    ],
    "ans": 0,
    "key": [
     "模組認證只涵蓋模組本身，其他部分仍由整機廠商負責。",
     "The certificate covers only the module. The product maker is responsible for the rest."
    ]
   },
   {
    "q": [
     "已經花 500,000 元開模。方案甲還要 200,000 元，方案乙還要 120,000 元，效果和風險相同。應該怎麼選？",
     "NT$500,000 has already gone on tooling. Option X needs another 200,000 and option Y another 120,000, with the same results and risk. Which should you choose?"
    ],
    "p": [
     [
      "選甲，才不會浪費已花的模具費",
      "X, so the tooling money isn't wasted"
     ],
     [
      "兩個都不能選，因為已經花太多錢了",
      "Neither, because too much has been spent already"
     ],
     [
      "選乙，因為只比較接下來的花費",
      "Y, because only future spending counts"
     ]
    ],
    "ans": 2,
    "key": [
     "模具費是沉沒成本，兩案都一樣拿不回來。",
     "The tooling is a sunk cost. Neither option gets it back."
    ]
   },
   {
    "q": [
     "舊料庫存 8,000 顆，在途 4,000 顆，每月用 3,000 顆。約幾個月用完？",
     "There are 8,000 old parts in stock and 4,000 on order. You use 3,000 a month. About how many months will they last?"
    ],
    "p": [
     [
      "約 2.7 個月",
      "About 2.7 months"
     ],
     [
      "4 個月",
      "4 months"
     ],
     [
      "12 個月",
      "12 months"
     ]
    ],
    "ans": 1,
    "key": [
     "(8,000 + 4,000) ÷ 3,000 = 4 個月。在途的也要算進去。",
     "(8,000 + 4,000) ÷ 3,000 = 4 months. Count the parts on order too."
    ]
   },
   {
    "q": [
     "新料量大可以從 10 元降到 8 元。另一個地區的機型現在用 5 元的舊料。讓它一起換新，那個地區每顆會怎樣？",
     "A larger order cuts a new part from NT$10 to NT$8. Another region's model now uses an old part at NT$5. If it switches too, what happens there?"
    ],
    "p": [
     [
      "每顆省 2 元",
      "It saves NT$2 per part"
     ],
     [
      "成本不變",
      "The cost stays the same"
     ],
     [
      "每顆多花 3 元",
      "It pays NT$3 more per part"
     ]
    ],
    "ans": 2,
    "key": [
     "要跟那個地區現在的成本比：8 − 5 = 3 元。還要確認認證。",
     "Compare with what that region pays now: 8 − 5 = NT$3. Approvals must be checked too."
    ]
   },
   {
    "q": [
     "產品第 9 週投產，零件交期 6 週，測試報告第 8 週才出來。這代表什麼？",
     "Production starts in week 9, parts take 6 weeks and the test report arrives in week 8. What does this mean?"
    ],
    "p": [
     [
      "要在報告出來前下單，承擔買錯料的風險",
      "You must order before the report and accept the risk of buying the wrong parts"
     ],
     [
      "等報告出來再下單，時間剛好",
      "You can wait for the report and order just in time"
     ],
     [
      "零件交期和測試時程沒有關係，可以分開管理",
      "Lead time and the test schedule are unrelated, so manage them separately"
     ]
    ],
    "ans": 0,
    "key": [
     "最晚第 3 週要下單，比第 8 週的報告早。要先讓主管知道這筆風險。",
     "The order must go out by week 3, before the report in week 8. Management should know about this risk first."
    ]
   },
   {
    "q": [
     "2 個潛在客戶：1,000 台、機率 60%，2,000 台、機率 10%。期望值是多少？",
     "There are 2 possible customers: 1,000 units at 60% and 2,000 units at 10%. What is the expected value?"
    ],
    "p": [
     [
      "3,000 台",
      "3,000 units"
     ],
     [
      "800 台",
      "800 units"
     ],
     [
      "2,100 台",
      "2,100 units"
     ]
    ],
    "ans": 1,
    "key": [
     "1,000 × 0.6 + 2,000 × 0.1 = 800。這是比較用的平均，不是訂單。",
     "1,000 × 0.6 + 2,000 × 0.1 = 800. It's an average for comparison, not an order."
    ]
   },
   {
    "q": [
     "臺灣和歐盟的已認證機型，要改用新的共用料。第一步最好是什麼？",
     "Approved models in Taiwan and the EU are to use a new shared part. What is the best first step?"
    ],
    "p": [
     [
      "請法規人員確認各地區需要的處理，確認前分開料號",
      "Ask regulatory staff what each region needs, and keep part numbers separate until then"
     ],
     [
      "直接混用新舊料，反正尺寸一樣",
      "Mix old and new parts in every region at once, since they are the same size and fit the same board"
     ],
     [
      "只通知工廠，其他單位之後再說",
      "Tell only the factory and leave the others for later"
     ]
    ],
    "ans": 0,
    "key": [
     "各地區的規定不同。先確認，才能決定要不要換和何時換。",
     "Rules differ by region. Check first, then decide whether and when to switch."
    ]
   }
  ],
  "task": {
   "title": "送測與改版決策備忘錄~The test and redesign decision memo",
   "intro": [
    "3 個工作日後要開審查會。北美客戶要 10,000 台，從審查會起算，12 週後出貨。請你寫一頁備忘錄，建議採用哪個方案，以及共用料怎麼處理。這份備忘錄占課程總分 30%。~The review is in 3 working days. The North American customer wants 10,000 units, shipped 12 weeks after the review. Write a one-page memo recommending an option and what to do about the shared part. The memo counts for 30% of the final mark.",
    "限值 43.5，內部目標 37.5 dBµV/m。實驗室空檔在第 3、7、11 週。正式測試每次 NT$80,000，測試與報告共 2 週，之後生產與出貨準備 3 週。~The limit is 43.5 and the internal target is 37.5 dBµV/m. The lab has openings in weeks 3, 7 and 11. Each formal test costs NT$80,000 and takes 2 weeks with the report, followed by 3 weeks for production and shipping."
   ],
   "tables": [
    {
     "title": "3 個方案~3 options",
     "rows": [
      [
       "項目~Item",
       "A 導電布與磁環~A. Fabric and ferrite",
       "B 修改 2 層板~B. Revise the 2-layer board",
       "C 改回 4 層板~C. Back to 4 layers"
      ],
      [
       "送測週~Test week",
       "3",
       "7",
       "7"
      ],
      [
       "可出貨週~Shipping week",
       "8",
       "12",
       "12"
      ],
      [
       "接下來的花費~Future cost",
       "NT$350,000",
       "NT$162,500",
       "NT$392,500"
      ],
      [
       "要賣幾台才不比不改版差~Units to be no worse off",
       "11,462",
       "10,653",
       "11,537"
      ],
      [
       "現有證據~Evidence",
       "1 台，42.5 dBµV/m~1 unit, 42.5 dBµV/m",
       "還沒有樣機~No prototype yet",
       "第 1 版沒做過預掃描~Version 1 never pre-scanned"
      ]
     ]
    },
    {
     "title": "各單位回報~Reports",
     "rows": [
      [
       "單位~From",
       "內容~Report"
      ],
      [
       "物管~Material control",
       "舊電感庫存 18,000，其中 3,000 超過 12 個月。在途 12,000。臺灣每月用 2,000，歐盟 3,000~18,000 old inductors in stock, 3,000 of them over 12 months old, and 12,000 on order. Taiwan uses 2,000 a month and the EU 3,000"
      ],
      [
       "採購~Purchasing",
       "舊料 NT$6。新料 NT$11，全系列共用可降到 NT$9，交期 4 週，最少 2,000 顆，只有 1 家供應商~Old part NT$6. New part NT$11, or NT$9 if all models use it. 4 weeks' lead time, minimum 2,000, only 1 supplier"
      ],
      [
       "品質~Quality",
       "新電感的可靠度測試還剩 1 週，目前沒有異常。靜電 10 次中有 2 次重新開機，標準未訂~1 week of reliability testing left on the new inductor, no problems so far. 2 restarts in 10 ESD discharges, no standard agreed"
      ],
      [
       "法規~Regulatory",
       "臺灣與歐盟機型已認證。換電感要怎麼處理，還沒確認~Taiwan and EU models are approved. What an inductor change requires isn't confirmed yet"
      ],
      [
       "業務~Sales",
       "丙：2,000 台，50%，已試用樣機。丁：1,500 台，20%，剛接觸~Customer P: 2,000 units, 50%, has tried a sample. Customer Q: 1,500 units, 20%, first contact"
      ]
     ]
    }
   ],
   "steps": [
    "事實與缺口：已經知道什麼？還缺哪 3 項證據？~Facts and gaps: what do you know, and which 3 pieces of evidence are missing?",
    "合規與地區：送測前和換共用料前，各要確認什麼？~Compliance and regions: what must be confirmed before testing, and before changing the shared part?",
    "費用與銷量：比較 3 案接下來的花費，說明哪些錢不該算，並用潛在客戶判斷能不能補回來。~Cost and sales: compare future costs, say which money shouldn't count, and use the possible customers to judge whether you can recover it.",
    "備料與 ECN：新料何時下單？舊料用完還是報廢？各地區何時切換？~Parts and ECN: when to order the new part, whether to use up or scrap the old ones, and when each region switches.",
    "建議、時程與備案：選哪個方案？哪一天檢查？沒通過怎麼辦？~Recommendation, schedule and fallback: which option, when you'll check, and what happens if it fails.",
    "權責：誰核准設計、測試標準、費用和對客戶的承諾？~Responsibilities: who approves the design, test standards, spending and promises to the customer?"
   ],
   "hints": [
    "先把已經花掉的錢圈出來，再比較剩下的。~Mark the money already spent, then compare what's left.",
    "每個方案都要看順利和不順利 2 種情況。~Look at each option both when it goes well and when it doesn't.",
    "新料便宜 2 元，是跟誰比？其他地區現在付多少？~The new part is NT$2 cheaper than what? How much do the other regions pay now?",
    "潛在客戶要寫下一步、負責人和日期，不只寫機率。~For each possible customer, give a next step, an owner and a date, not just the odds.",
    "方案可以分階段，也可以組合。要說明多花的錢買到什麼。~Options can be phased or combined. Explain what the extra money buys.",
    "PM 提出建議。設計、測試標準、法規和費用各有核定人。~The PM recommends. Design, test standards, regulations and spending each have their own approver."
   ]
  }
 }
];
