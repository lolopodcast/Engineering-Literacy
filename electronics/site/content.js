"use strict";
const meta={
 "code": "EL01",
 "store": "el.el.web.01",
 "number": "02",
 "film": "https://youtu.be/9L-jGYZY6Pc",
 "animation": "../animation/Preview.html",
 "title": "電子學~Electronics",
 "lead": "從 5 個工作問題開始~5 questions for your next review",
 "intro": "客戶說：「換個燈就好。」供應商說：「替代料的規格更好。」身為產品或專案經理，你會先問什麼，再答應？~“Just change the light,” says the customer. “The replacement part has better specs,” says the supplier. As a product or project manager, what would you ask before saying yes?",
 "coverAlt": "新機型環境監測器，亮著藍色狀態燈，螢幕顯示二氧化碳濃度與風扇。~New environmental monitor with a blue status light. The screen shows a carbon dioxide reading and a fan.",
 "caseTitle": "同一個產品，兩個決定~One product, 2 decisions",
 "caseIntro": "你負責電路學裡的同一款環境監測器。現有機型已經量產，客戶想換狀態燈。新機型加入自動換氣，卻遇到控制風扇的電晶體缺貨。先讀資料，再決定要問誰。~You manage the same environmental monitor as in Electrical Circuits. The current model is in mass production, and a customer wants a different status light. The new model adds automatic ventilation, but the transistor that controls its fan is out of stock. Read the records, then decide who to ask.",
 "terms": [
  "LED · Light-emitting diode · 發光二極體",
  "MOSFET · Metal-oxide-semiconductor field-effect transistor · 金屬氧化物半導體場效電晶體",
  "BJT · Bipolar junction transistor · 雙極電晶體",
  "ADC · Analogue-to-digital converter · 類比數位轉換器",
  "DAC · Digital-to-analogue converter · 數位類比轉換器",
  "PWM · Pulse-width modulation · 脈波寬度調變",
  "IC · Integrated circuit · 積體電路",
  "BOM · Bill of materials · 物料清單",
  "MRP · Material requirements planning · 物料需求計畫",
  "ppm · Parts per million · 百萬分之一",
  "CSV · Comma-separated values · 逗號分隔值"
 ],
 "lessons": [
  {
   "name": "換燈很簡單？~Just swap the LED?",
   "long": "二極體、LED 與工程變更~Diodes, LEDs and engineering changes",
   "minutes": 120,
   "side": "先看電流能不能通過~Will the current get through?",
   "caseTitle": "客戶要求換燈~The request for a blue light",
   "case": [
    "客戶的要求~The request",
    "狀態燈從紅色改成藍色。產品已經量產，PM 當場答應「沒問題！」，沒有提到費用。~Change the status light from red to blue. The product is in mass production. The PM agreed on the spot, “No problem!”, without mentioning cost.",
    "原本的電路~The original circuit",
    "電源 3.3 伏特，限流電阻 130 歐姆。紅色 LED 的順向電壓約 2.0 伏特，藍色約 3.0 伏特。~The supply is 3.3 volts and the resistor is 130 ohms. The forward voltage is about 2.0 volts for the red LED and 3.0 volts for the blue.",
    "訂單與舊料~The order and old parts",
    "訂單 3,000 台：成品 800、在製品 300、未投產 1,900。紅色 LED 庫存 5,000 顆，在途 10,000 顆。~The order is for 3,000 units: 800 finished, 300 in progress and 1,900 not started. There are 5,000 red LEDs in stock and 10,000 on order."
   ],
   "records": [
    0
   ],
   "fig": 0
  },
  {
   "name": "真的導通了嗎？~Is it fully on?",
   "long": "電晶體：開關、放大與穩壓~Transistors: switching, amplifying and regulating",
   "minutes": 120,
   "side": "小訊號怎麼控制大電流？~How a small signal controls a large current",
   "caseTitle": "兩顆電晶體的規格~The 2 transistors",
   "case": [
    "原料~Original part",
    "額定 3 安培。控制電壓 2.5 伏特時，導通電阻不高於 60 毫歐姆。閾值電壓 0.6–1.2 伏特。缺貨 12 週。~Rated at 3 amperes. On-resistance is at most 60 milliohms at a control voltage of 2.5 volts. Threshold is 0.6–1.2 volts. Out of stock for 12 weeks.",
    "替代料~Replacement part",
    "額定 6 安培。控制電壓 10 伏特時，導通電阻不高於 50 毫歐姆。閾值電壓 2.0–4.0 伏特。有現貨。~Rated at 6 amperes. On-resistance is at most 50 milliohms at a control voltage of 10 volts. Threshold is 2.0–4.0 volts. In stock.",
    "產品條件~The product",
    "控制訊號 3.3 伏特。風扇電源 5 伏特，啟動需要 0.50 安培，而且至少要有 4.5 伏特。~The control signal is 3.3 volts. The fan runs from 5 volts and needs 0.50 amperes and at least 4.5 volts to start.",
    "後來的量測結果（虛構的教學數字）~Later measurements (fictional teaching figures)",
    "正常樣機，25°C：電晶體用掉 0.15 伏特，電流 0.50 安培，風扇得到 4.85 伏特。異常機，10°C：電晶體用掉 1.2 伏特，電流 0.40 安培，風扇得到 3.8 伏特。~Good prototype at 25°C: the transistor takes 0.15 volts at 0.50 amperes, and the fan gets 4.85 volts. Failed unit at 10°C: the transistor takes 1.2 volts at 0.40 amperes, and the fan gets 3.8 volts."
   ],
   "records": [
    1
   ],
   "fig": 0
  },
  {
   "name": "數字夠準嗎？~Can you trust the number?",
   "long": "感測、放大與數位轉換~Sensing, amplifying and converting",
   "minutes": 120,
   "side": "跟著訊號走一遍~Follow the signal",
   "caseTitle": "二氧化碳讀值~The carbon dioxide reading",
   "case": [
    "感測器~The sensor",
    "400–2,000 ppm 對應 4–20 毫伏特，放大 100 倍後是 0.4–2.0 伏特。準確度 ±50 ppm，雜訊約 ±20 ppm。~400–2,000 ppm gives 4–20 millivolts, or 0.4–2.0 volts after a gain of 100. Accuracy is ±50 ppm, with about ±20 ppm of noise.",
    "數位轉換~The conversion",
    "12 位元 ADC，參考電壓 3.3 伏特，每格約 0.8 毫伏特，相當於 0.8 ppm。~A 12-bit ADC with a 3.3-volt reference has steps of about 0.8 millivolts, equal to 0.8 ppm."
   ],
   "records": [
    2
   ],
   "fig": 0
  },
  {
   "name": "規則寫清楚了嗎？~Is the rule complete?",
   "long": "數位邏輯與微控制器~Digital logic and microcontrollers",
   "minutes": 120,
   "side": "把條件變成決定~Turn conditions into a decision",
   "caseTitle": "風扇的動作規則~The fan rule",
   "case": [
    "原本的需求~The original requirement",
    "「二氧化碳太高時，風扇自動開啟。」~“When carbon dioxide is too high, the fan turns on automatically.”",
    "團隊建議的規則~The suggested rule",
    "（濃度過高 AND 感測器正常）OR 手動開啟。達到 1,000 ppm 開啟，降到 800 ppm 關閉。這是產品設定，不是健康標準。~(High level AND sensor working) OR manual on. On at 1,000 ppm and off at 800 ppm. These are product settings, not health limits.",
    "邏輯準位~Logic levels",
    "高於 2.0 伏特算 1，低於 0.8 伏特算 0。~Above 2.0 volts is a 1. Below 0.8 volts is a 0."
   ],
   "records": [
    3
   ],
   "fig": 0
  },
  {
   "name": "可以換料嗎？~Can we use this part?",
   "long": "規格書、個體差異與換料決策~Data sheets, variation and part approval",
   "minutes": 120,
   "side": "規格書先看哪裡？~Where to look in a data sheet",
   "caseTitle": "替代料的測試紀錄~Test records for the replacement",
   "case": [
    "樣機~Prototypes",
    "5 台，25°C，每台啟動 10 次，全部成功。~5 units at 25°C, 10 starts each. All worked.",
    "試產~Pilot run",
    "40 台，10°C，有 3 台的風扇沒有啟動。其中 1 台的風扇只得到 3.8 伏特。~40 units at 10°C. The fan didn't start on 3 of them. On one, the fan received only 3.8 volts.",
    "還沒測試~Not tested",
    "原料在 10°C、那 40 台在 25°C，以及異常機的閾值電壓。~The original part at 10°C, those 40 units at 25°C, and the thresholds of the failed parts."
   ],
   "records": [
    1,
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
   "基礎：半導體與二極體~The basics: semiconductors and diodes",
   "會發光的二極體~A diode that gives off light",
   "回到案例：電流變小~Back to the case: less current",
   "人眼也有影響~Your eyes matter too",
   "不只換一顆燈~It's more than one LED",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "環境監測器已經量產。開會時，主要客戶說：「狀態燈從紅色改成藍色就好。」PM 沒問研發，當場答應：「沒問題！」心裡想，成本應該不用變。2 週後，樣品的藍燈亮度低到幾乎看不見，工廠也來問：做好的成品怎麼辦？",
   "The monitor is already in mass production. In a meeting, a key customer says, “Just change the status light from red to blue.” Without asking R&D, the PM agrees on the spot: “No problem!” The cost shouldn't change, he thinks. 2 weeks later, the blue light on the sample is barely visible. Then the factory asks what to do with the finished units.",
   "這裡有 2 個問題。第 1 個是技術問題：同樣的電路，藍燈為什麼不亮？第 2 個是管理問題：改一顆燈，還會牽動哪些東西？先弄懂第 1 個，才知道要改多少，也才算得出第 2 個的代價。",
   "There are 2 questions here. The first is technical: why is the blue light so dim in the same circuit? The second is managerial: what else does changing one light affect? Answer the first, and you'll know how much has to change. Only then can you work out the cost.",
   "銅很容易導電，塑膠幾乎不導電，矽這類半導體（semiconductor）則介於中間。在半導體裡加入微量的其他元素，可以做出 P 型和 N 型兩種材料。把兩種材料接在一起，就是二極體（diode）。它像單向閥，只讓電流順利往一個方向流。電源轉接器就利用這個特性，把來回變換方向的交流電變成單一方向，這叫整流（rectification）。",
   "Copper conducts easily and plastic hardly at all. Semiconductors such as silicon sit in between. Adding tiny amounts of other elements produces 2 types of material, called P-type and N-type. Join them and you have a diode. It works like a one-way valve, letting current flow easily in only one direction. A power adapter uses this to turn alternating current into current that flows one way. That's called rectification.",
   "LED（light-emitting diode）是會發光的二極體。方向接對後，兩端還要有足夠的電壓，電流才會明顯增加。LED 在指定電流下亮著時，兩端的電壓叫順向電壓（forward voltage）。光的顏色由半導體材料決定，所以換顏色等於換材料，順向電壓也跟著變。電壓只要再高一點，電流就可能大幅增加，因此要串聯一個電阻來限制電流。",
   "An LED is a diode that gives off light. Even the right way round, it needs enough voltage before the current rises noticeably. The voltage across a lit LED at a stated current is its forward voltage. The semiconductor material sets the colour, so a new colour means a new material and a different forward voltage. Beyond that point, a small rise in voltage can cause a large rise in current. That's why a resistor is placed in series to limit it.",
   "電源是 3.3 伏特。紅色 LED 用掉約 2.0 伏特，剩下 1.3 伏特在電阻上。藍色 LED 需要約 3.0 伏特，電阻上只剩 0.3 伏特。電流等於電阻上的電壓除以電阻值。電阻同樣是 130 歐姆，電流就從 10 毫安培降到大約 2.3 毫安培。藍燈本身可能沒有問題，是原本的電路不適合它。",
   "The supply is 3.3 volts. The red LED takes about 2.0 volts, leaving 1.3 volts across the resistor. The blue LED needs about 3.0 volts, leaving only 0.3 volts. The current is the voltage across the resistor divided by its resistance. That is still 130 ohms, so the current falls from 10 milliamperes to about 2.3. The blue LED may be perfectly good. The original circuit just doesn't suit it.",
   "亮不亮，還要看人眼。在明亮的環境裡，人眼對綠光最敏感，對藍光和紅光都比較不敏感。發出相同的光功率時，470 奈米的藍光看起來只有 630 奈米紅光的約 1/3 亮。到了暗處，情況會反過來，人眼對藍光變得比紅光敏感得多，放在臥室的藍燈反而可能刺眼。所以要先問客戶：「裝在哪裡？白天看還是晚上看？離多遠？」再到相同的環境裡確認亮度。",
   "Brightness also depends on the human eye. In bright surroundings, our eyes are most sensitive to green and less sensitive to blue and red. For the same optical power, blue light at 470 nanometres looks only about 1/3 as bright as red light at 630 nanometres. In the dark, it's the other way round. Our eyes become far more sensitive to blue than to red, so a blue light in a bedroom may be glaring. So ask the customer first, “Where will it be used? By day or at night? From how far away?” Then check the brightness in the same conditions.",
   "量產前改設計，通常叫設計變更（design change）。量產後再改，就要走工程變更（engineering change），影響大得多。成品和做到一半的在製品（work in progress）要不要重新修改，也就是重工（rework）？紅色 LED 的庫存和在途訂單怎麼處理？別的產品能不能用？藍色 LED 是不是共用料？如果要特別採購，交期多長、最少要買多少？物料清單（BOM）從哪一版、哪一天開始換？如果物料需求計畫（MRP）還照舊版跑，工廠就會繼續買紅燈。",
   "A change before mass production is usually called a design change. After that, it becomes an engineering change, and far more is affected. Do finished units and work in progress need rework? What about the red LEDs in stock and on order? Can other products use them? Is the blue LED a part you already share across products? If it's a special purchase, how long will it take and what is the minimum order? Which revision of the bill of materials (BOM) applies, and from what date? If material requirements planning (MRP) still runs on the old BOM, the factory will keep buying red LEDs.",
   "客戶提出要求時，先別說「可以」，也別說「免費」。你可以這樣回：「了解。請問產品會放在什麼環境使用？我們會評估電路、庫存、交期和費用，3 個工作日內回覆。」接著問研發：「電路要改嗎？哪些測試要重做？」再請生管、採購和工廠列出受影響的數量。技術主管核定設計，有權限的主管核定價格，PM 和 PjM 負責把答案湊齊。",
   "When a customer asks for a change, don't say yes yet, and don't say it's free. Try this: “Thank you. Where will the product be used? We'll review the circuit, stock, lead time and cost, and reply within 3 working days.” Then ask R&D, “Does the circuit need to change? Which tests must be repeated?” Ask production planning, purchasing and the factory how many units and parts are affected. The technical lead approves the design. A manager with pricing authority approves the price. The PM and project manager bring the answers together.",
   "先用電源電壓減去順向電壓，再除以電阻。紅色是 (3.3 − 2.0) ÷ 130 = 0.010 A，也就是 10 mA。藍色是 (3.3 − 3.0) ÷ 130 ≈ 0.0023 A，約 2.3 mA。這裡把順向電壓當成固定值來估算。實際上它會隨電流、溫度和每顆元件而不同，要用實測確認。",
   "Subtract the forward voltage from the supply voltage, then divide by the resistance. For red, (3.3 − 2.0) ÷ 130 = 0.010 A, or 10 mA. For blue, (3.3 − 3.0) ÷ 130 ≈ 0.0023 A, or about 2.3 mA. This estimate treats forward voltage as fixed. In practice it varies with current, temperature and the individual part, so check it with a measurement."
  ],
  "cards": [
   [
    [
     "半導體",
     "Semiconductor"
    ],
    [
     "它和銅、塑膠有什麼不同？",
     "How does it differ from copper and plastic?"
    ],
    [
     "導電能力介於兩者之間，而且可以用微量的其他元素來調整。二極體和電晶體都用它製作。",
     "It conducts better than plastic but not as well as copper, and tiny amounts of other elements can adjust this. Diodes and transistors are made from it."
    ]
   ],
   [
    [
     "二極體與整流",
     "Diodes and rectification"
    ],
    [
     "電源轉接器為什麼需要二極體？",
     "Why does a power adapter need diodes?"
    ],
    [
     "二極體只讓電流順利往一個方向流，可以把交流電變成單一方向，這叫整流。",
     "A diode conducts easily in only one direction, so it can turn alternating current into one-way current. That's rectification."
    ]
   ],
   [
    [
     "順向電壓",
     "Forward voltage"
    ],
    [
     "看到「3.0 伏特」，還要問什麼？",
     "The data sheet says 3.0 volts. What else should you ask?"
    ],
    [
     "要問是在多少電流和溫度下量的，以及最小值和最大值。3.0 伏特可能只是典型值。",
     "Ask what current and temperature it was measured at, and what the minimum and maximum are. 3.0 volts may only be a typical value."
    ]
   ],
   [
    [
     "限流電阻",
     "Current-limiting resistor"
    ],
    [
     "LED 旁邊為什麼要串聯一個電阻？",
     "Why put a resistor in series with an LED?"
    ],
    [
     "用來限制電流。沒有適當的限流，電壓只差一點，電流就可能太大，讓 LED 過熱或損壞。",
     "It limits the current. Without a suitable limit, a small voltage change could drive too much current and overheat or damage the LED."
    ]
   ],
   [
    [
     "人眼的敏感度",
     "The eye's sensitivity"
    ],
    [
     "光功率相同，藍光和綠光看起來一樣亮嗎？",
     "At the same optical power, do blue and green look equally bright?"
    ],
    [
     "不一樣。在明亮的環境裡，人眼對綠光最敏感，藍光看起來暗得多。到了暗處，人眼對藍光會變得比較敏感，所以要先問客戶的使用情境。",
     "No. In bright surroundings, our eyes are most sensitive to green, so blue looks much dimmer. In the dark, they become more sensitive to blue, so ask where the customer will use it."
    ]
   ],
   [
    [
     "設計變更與工程變更",
     "Design change and engineering change"
    ],
    [
     "為什麼量產後才改，代價比較高？",
     "Why does a change cost more after mass production starts?"
    ],
    [
     "這時已經有成品、在製品、庫存和在途訂單，都要決定怎麼處理。各公司的名稱和流程可能不同。",
     "By then there are finished units, work in progress, stock and open orders to deal with. Names and procedures vary between companies."
    ]
   ],
   [
    [
     "共用料",
     "Shared part"
    ],
    [
     "舊料用不完，一定要報廢嗎？",
     "Must you scrap leftover parts?"
    ],
    [
     "不一定。如果別的產品也用同一顆料，就能繼續消化。先問料號有哪些產品在用。",
     "Not always. If another product uses the same part, it can use up the stock. Ask which products share that part number."
    ]
   ],
   [
    [
     "BOM 版本與生效點",
     "BOM revision and effective point"
    ],
    [
     "新版 BOM 發布了，工廠就會用新料嗎？",
     "The new BOM is out. Will the factory use the new part?"
    ],
    [
     "還要指定從哪一天、哪張工單或哪個序號開始生效，並確認 MRP 已改用新版。",
     "Only if you also set the date, work order or serial number it applies from, and check that MRP is using the new revision."
    ]
   ]
  ],
  "terms": [
   [
    "半導體~Semiconductor",
    "導電能力介於銅和塑膠之間的材料，例如矽。可以用微量的其他元素來調整。~A material, such as silicon, that conducts less well than copper but better than plastic. Tiny amounts of other elements change how it behaves."
   ],
   [
    "二極體~Diode",
    "只讓電流順利往一個方向流的元件，像單向閥。~A component that lets current flow easily in only one direction, like a one-way valve."
   ],
   [
    "發光二極體~Light-emitting diode (LED)",
    "會發光的二極體。~A diode that gives off light."
   ],
   [
    "順向電壓~Forward voltage",
    "LED 或二極體在指定電流下導通時，兩端的電壓。規格書常寫作 VF。~The voltage across an LED or diode while it carries a stated current. Data sheets often write it as VF."
   ],
   [
    "限流電阻~Current-limiting resistor",
    "和 LED 串聯，避免電流過大的電阻。~A resistor in series with an LED that keeps the current from getting too high."
   ],
   [
    "整流~Rectification",
    "把來回變換方向的交流電，變成單一方向的電流。~Turning alternating current into current that flows one way."
   ],
   [
    "設計變更~Design change",
    "本課指量產前修改設計。各公司的用語可能不同。~In this course, a change made before mass production. Companies may use the term differently."
   ],
   [
    "工程變更~Engineering change",
    "本課指量產後修改設計，會牽動庫存、在製品、採購和 BOM。~In this course, a change made after mass production starts. It affects stock, work in progress, purchasing and the BOM."
   ],
   [
    "在製品~Work in progress (WIP)",
    "已經投入生產，但還沒完成的產品。~Units that have entered production but aren't finished."
   ],
   [
    "重工~Rework",
    "把已經做好或做到一半的產品重新修改，讓它符合新要求。~Changing finished or part-built units so they meet the new requirement."
   ],
   [
    "物料清單~Bill of materials (BOM)",
    "列出做一台產品需要哪些料、各要多少的清單，有版本之分。~The list of parts and quantities needed to build one unit. It has revisions."
   ],
   [
    "物料需求計畫~Material requirements planning (MRP)",
    "依訂單、庫存和 BOM，算出要買什麼、買多少、何時買。~A calculation of what to buy, how many and when, based on orders, stock and the BOM."
   ]
  ],
  "quiz": [
   {
    "q": [
     "二極體為什麼可以把交流電變成單一方向的電流？",
     "Why can diodes turn alternating current into one-way current?"
    ],
    "p": [
     [
      "它會把電壓提高，讓電流變大",
      "They raise the voltage to increase the current"
     ],
     [
      "它只讓電流順利往一個方向流",
      "They conduct easily in only one direction"
     ],
     [
      "它會儲存能量，再慢慢放出來",
      "They store energy and release it slowly"
     ]
    ],
    "ans": 1,
    "key": [
     "二極體像單向閥。交流電的方向來回變換，經過二極體後只剩單一方向。",
     "A diode acts like a one-way valve. Alternating current keeps changing direction, but only one direction gets through."
    ]
   },
   {
    "q": [
     "電源 3.3 V，LED 順向電壓 2.1 V，串聯電阻 120 Ω。電流大約多少？",
     "The supply is 3.3 V, the LED's forward voltage is 2.1 V and the series resistor is 120 Ω. What is the approximate current?"
    ],
    "p": [
     [
      "27.5 mA",
      "27.5 mA"
     ],
     [
      "17.5 mA",
      "17.5 mA"
     ],
     [
      "10 mA",
      "10 mA"
     ]
    ],
    "ans": 2,
    "key": [
     "先算電阻上的電壓：3.3 − 2.1 = 1.2 V。再除以 120 Ω，得到 0.010 A，也就是 10 mA。",
     "First find the voltage across the resistor: 3.3 − 2.1 = 1.2 V. Divide by 120 Ω to get 0.010 A, or 10 mA."
    ]
   },
   {
    "q": [
     "電源和電阻都沒變，改用順向電壓較高的 LED。電流通常會怎麼變？",
     "The supply and resistor stay the same, but the new LED has a higher forward voltage. What usually happens to the current?"
    ],
    "p": [
     [
      "變小，因為留給電阻的電壓變少了",
      "It falls, because less voltage is left for the resistor"
     ],
     [
      "變大，因為 LED 需要的電壓比較高，會拉進更多電流",
      "It rises, because an LED that needs more voltage pulls in more current"
     ],
     [
      "不變，因為電阻沒有換",
      "It stays the same, because the resistor is the same"
     ]
    ],
    "ans": 0,
    "key": [
     "LED 用掉的電壓變多，電阻上的電壓就變少。電阻值不變，電流也跟著變小。",
     "The LED takes more of the voltage, so the resistor gets less. With the same resistance, the current falls."
    ]
   },
   {
    "q": [
     "規格書上的 LED 亮度是在 20 mA 時量的，產品只給它 2.3 mA。可以直接用這個亮度寫進產品規格嗎？",
     "The data sheet gives the LED's brightness at 20 mA. Your product supplies only 2.3 mA. Can you use that brightness figure in the product specification?"
    ],
    "p": [
     [
      "可以，同一顆 LED 的亮度不會因為電流不同而改變",
      "Yes, the same LED has the same brightness at any current"
     ],
     [
      "不行，測試條件和使用條件不同",
      "No, the test and operating conditions differ"
     ],
     [
      "可以，2.3 mA 沒有超過上限",
      "Yes, 2.3 mA is within the limit"
     ]
    ],
    "ans": 1,
    "key": [
     "電流變小，亮度通常也會降低。要查 2.3 mA 時的資料，或在產品上實測。",
     "Brightness usually falls with current. Look for data at 2.3 mA or measure it on the product."
    ]
   },
   {
    "q": [
     "在明亮的展場，藍色和紅色 LED 發出相同的光功率。藍燈看起來會怎樣？",
     "In a bright exhibition hall, a blue LED (470 nm) and a red LED (630 nm) give off the same optical power. How does the blue one look?"
    ],
    "p": [
     [
      "比較暗，因為人眼對這種藍光比較不敏感",
      "Dimmer, because our eyes are less sensitive to this blue"
     ],
     [
      "一樣亮，因為光功率相同",
      "Equally bright, because the optical power is the same"
     ],
     [
      "比較亮，因為藍色 LED 的順向電壓比紅色高",
      "Brighter, because a blue LED has a higher forward voltage"
     ]
    ],
    "ans": 0,
    "key": [
     "在明亮環境中，470 nm 藍光看起來約只有 630 nm 紅光的 1/3 亮。",
     "In bright surroundings, blue light at 470 nm looks only about 1/3 as bright as red light at 630 nm."
    ]
   },
   {
    "q": [
     "量產後，客戶要求更換 LED 顏色。PM 第一步該怎麼做？",
     "The product is in mass production and a customer asks for a different LED colour. What should the PM do first?"
    ],
    "p": [
     [
      "先答應客戶，再請研發想辦法配合交期",
      "Say yes, then ask R&D to find a way to meet the date"
     ],
     [
      "直接拒絕，因為量產後不能再改",
      "Refuse, because nothing can change after mass production starts"
     ],
     [
      "先收下要求，評估影響後再回覆",
      "Acknowledge the request, assess the impact, then reply"
     ]
    ],
    "ans": 2,
    "key": [
     "先不要承諾可行、交期或免費。請研發、生管、採購和工廠評估後，再由有權限的人核定。",
     "Don't promise feasibility, dates or a free change yet. Get input from R&D, production planning, purchasing and the factory, then have the right people approve it."
    ]
   },
   {
    "q": [
     "倉庫還有 5,000 顆紅色 LED，在途訂單有 10,000 顆。另一個產品每月用 3,000 顆同樣的料。最多還要幾個月才用得完？",
     "There are 5,000 red LEDs in stock and 10,000 on order. Another product uses 3,000 of the same part each month. How many months will it take to use them all?"
    ],
    "p": [
     [
      "約 1.7 個月",
      "About 1.7 months"
     ],
     [
      "5 個月",
      "5 months"
     ],
     [
      "3.3 個月",
      "3.3 months"
     ]
    ],
    "ans": 1,
    "key": [
     "合計 15,000 顆，除以每月 3,000 顆，就是 5 個月。還要確認另一個產品的需求會不會變。",
     "The total is 15,000. At 3,000 a month, that takes 5 months. Check whether demand for the other product might change."
    ]
   },
   {
    "q": [
     "新版 BOM 已改成藍色 LED，但 MRP 仍使用舊版。最可能發生什麼事？",
     "The new BOM lists the blue LED, but MRP still uses the old revision. What is most likely to happen?"
    ],
    "p": [
     [
      "系統會自動把紅燈換成藍燈，不需要另外處理",
      "The system swaps red for blue automatically, so no action is needed"
     ],
     [
      "藍燈會變暗",
      "The blue light gets dimmer"
     ],
     [
      "繼續採購紅色 LED，藍色 LED 卻缺料",
      "Red LEDs keep being bought while blue ones run short"
     ]
    ],
    "ans": 2,
    "key": [
     "MRP 依照 BOM 計算要買什麼。版本沒切換，就會買錯料。",
     "MRP works out what to buy from the BOM. If the revision isn't switched, it orders the wrong part."
    ]
   }
  ],
  "task": {
   "title": "一顆藍燈的代價~The price of a blue light",
   "intro": [
    "PM 已經答應客戶「沒問題」，沒有提到費用，心裡以為成本不會變。主管請你在 3 個工作日內整理影響，重新回覆客戶。以下是各部門給你的資料。~The PM has already told the customer, “No problem,” without mentioning cost. He assumed it wouldn't change. Your manager gives you 3 working days to assess the impact and send a proper reply. Here is what each team has told you.",
    "目標電流約 10 mA，上限 20 mA。同型號藍色 LED 的順向電壓在 2.8–3.2 V 之間。~Target current about 10 mA, limit 20 mA. This blue LED's forward voltage ranges from 2.8 to 3.2 V."
   ],
   "tables": [
    {
     "title": "研發：3 個方案~R&D: 3 options",
     "rows": [
      [
       "方案~Option",
       "2.8 V",
       "3.0 V",
       "3.2 V",
       "要改電路板嗎？~New board?"
      ],
      [
       "A 只換 LED，3.3 V、130 Ω~A Swap the LED only",
       "3.8 mA",
       "2.3 mA",
       "0.8 mA",
       "不用~No"
      ],
      [
       "B 換 LED 與電阻，3.3 V、30 Ω~B Change the LED and resistor",
       "16.7 mA",
       "10 mA",
       "?",
       "不用~No"
      ],
      [
       "C 改接 5 V，電阻 200 Ω~C Move to 5 V with a 200 Ω resistor",
       "11 mA",
       "10 mA",
       "?",
       "要~Yes"
      ]
     ]
    },
    {
     "title": "生管、採購與工廠~Production planning, purchasing and factory",
     "rows": [
      [
       "項目~Item",
       "數值~Figure"
      ],
      [
       "這張訂單~This order",
       "3,000 台：成品 800、在製品 300、未投產 1,900~3,000 units: 800 finished, 300 in progress, 1,900 not started"
      ],
      [
       "方案 B 的重工費~Rework cost, option B",
       "成品每台 NT$60，在製品每台 NT$25~NT$60 per finished unit, NT$25 per unit in progress"
      ],
      [
       "工程與重測~Engineering and retesting",
       "NT$34,500"
      ],
      [
       "紅色 LED~Red LED",
       "庫存 5,000 顆，在途 10,000 顆，每顆 NT$1.0~5,000 in stock, 10,000 on order, NT$1.0 each"
      ],
      [
       "另一個產品~Another product",
       "每月使用 3,000 顆同樣的紅色 LED~Uses 3,000 of the same red LED each month"
      ],
      [
       "藍色 LED~Blue LED",
       "不是共用料，每顆 NT$2.5，交期 6 週，最少買 4,000 顆~Not a shared part, NT$2.5 each, 6-week lead time, minimum order 4,000"
      ]
     ]
    }
   ],
   "steps": [
    "算出 2 個空格。B 和 C 哪個電流比較穩定？為什麼？~Fill in the 2 missing values. Which gives a steadier current, B or C? Why?",
    "假設採用方案 B，3,000 台全部改成藍燈。算出重工、工程與重測的總費用，再平均到每台。~Assume option B with blue lights on all 3,000 units. Find the total cost of rework, engineering and retesting, then the cost per unit.",
    "紅色和藍色 LED 各要怎麼處理？列出 2 件要向採購確認的事，再寫 1 個問題確認客戶的使用情境。~What should happen to the red and blue LEDs? List 2 points to check with purchasing, and write 1 question about where the customer will use the product.",
    "提出一個能降低費用的生效方式。~Suggest when the change should take effect to reduce the cost.",
    "寫一段 4 句話以內的回覆給客戶。~Write a reply to the customer in no more than 4 sentences."
   ],
   "hints": [
    "用「電源電壓 − 順向電壓」算出留給電阻的電壓。留得越多，個體差異的影響越小。~Subtract forward voltage from the supply voltage. The more that's left for the resistor, the less part-to-part differences matter.",
    "成品和在製品的重工費不同，要分開算。再想想，有沒有必要 3,000 台全部重工？~Rework costs differ for finished units and work in progress, so work them out separately. Do all 3,000 units really need it?",
    "舊料先問能不能給別的產品用。新料先看最少訂購量和交期。~For old parts, ask whether another product can use them. For new ones, check the minimum order and lead time.",
    "回覆客戶時，先更正之前的承諾，再提建議和回覆日期。價格要由有權限的主管核定。~Correct the earlier promise first, then give your proposal and a date. Someone with pricing authority must approve the price."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "基礎：電晶體是什麼~The basics: what a transistor does",
   "開關、放大與穩壓~Switching, amplifying and regulating",
   "剛開始導通，不等於完全導通~Starting to turn on isn't fully on",
   "回到案例：每一顆都不一樣~Back to the case: every part is different",
   "從電阻到風扇~From resistance to the fan",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "新機型的風扇由一顆電晶體控制，這顆料缺貨，要等 12 週。供應商推薦替代料：「外形和腳位都一樣，額定電流 6 A，比原本的 3 A 還高，導通電阻也更低。」聽起來更好又有現貨，可以直接換嗎？",
   "A transistor controls the fan in the new model, but it's out of stock for 12 weeks. The supplier suggests a replacement: “Same package, same pins. It's rated for 6 amperes instead of 3, and its on-resistance is lower.” It sounds better, and it's available now. Can you just switch?",
   "先認識 2 個名詞。導通電阻（on-resistance）是電晶體導通後，本身剩下的電阻，越低越好。控制電壓（control voltage）是加在電晶體控制腳上的電壓，用來決定它開或關。接著別只看數字大小，要看後面那一欄的測試條件。同樣寫「導通電阻」，一顆是在控制電壓 2.5 伏特時量的，另一顆是在 10 伏特時量的。廠商只保證在那個條件下做得到。條件不同，兩個數字就不能直接比。",
   "Start with 2 terms. On-resistance is the resistance left in a transistor once it's on, so lower is better. Control voltage is the voltage on its control pin, which turns it on or off. Now look beyond the figures to the column beside them: the test conditions. Both data sheets list on-resistance, but one was measured with 2.5 volts on the control pin and the other with 10 volts. The maker guarantees each figure only under its own condition, so you can't compare them directly.",
   "電晶體（transistor）有 3 隻腳，用其中 1 隻的小訊號，控制另外 2 隻之間的大電流，就像用手指轉動水龍頭。常見的有兩類。MOSFET 的控制腳叫閘極（gate），加在閘極上的就是控制電壓，規格書寫作 VGS。穩定導通時，閘極幾乎不需要電流。雙極電晶體（BJT）用基極（base）的小電流控制。微控制器（microcontroller）是執行產品程式的小晶片，它只送出控制訊號，推不動風扇。推動風扇的電流來自 5 伏特電源，先經過風扇，再經過電晶體，最後回到電源。電晶體在這裡只是開關。",
   "A transistor has 3 terminals. A small signal at one controls a much larger current between the other 2, much as a finger on a tap controls the flow of water. There are 2 common types. The control pin of a MOSFET is called the gate. The voltage on it is the control voltage, written as VGS in data sheets. The gate needs almost no current once the transistor is on. A bipolar transistor (BJT) is controlled by a small current into its base. A microcontroller is the small chip that runs the product's program. It only sends the control signal and can't drive a fan. The fan's current comes from the 5-volt supply, passes through the fan and then the transistor, and returns to the supply. Here the transistor is just a switch.",
   "全開或全關時，電晶體是開關，這時浪費的電最少。停在中間時，輸出會跟著輸入的小變化而變，可以用來放大訊號，但也比較容易發熱。穩壓也用得到電晶體。線性穩壓器（linear regulator）把多出來的電壓變成熱，簡單、雜訊低。切換式穩壓器（switching regulator）則快速開關，通常比較省電，但零件較多，也會產生切換雜訊。",
   "Fully on or fully off, a transistor is a switch and wastes the least power. Held in between, its output follows small changes at the input. That lets it amplify a signal, but it also gets warmer. Transistors regulate voltage too. A linear regulator turns the extra voltage into heat. It's simple and quiet. A switching regulator turns on and off very quickly. It usually wastes less power, but it needs more parts and creates switching noise.",
   "閾值電壓（threshold voltage）是 MOSFET 剛開始導通時的控制電壓，規格書寫作 VGS(th)。「閾」讀作「玉」，意思是門檻。規格書通常在很小的電流下量它，例如 0.25 毫安培。風扇啟動需要 500 毫安培，是它的 2,000 倍。要讓大電流順利通過，控制電壓必須比閾值高出不少。導通電阻那一行寫的控制電壓，才是廠商保證的條件。",
   "Threshold voltage is the control voltage at which a MOSFET only just starts to conduct. Data sheets write it as VGS(th). They usually measure it at a tiny current, such as 0.25 milliamperes. The fan needs 500 milliamperes to start, which is 2,000 times more. For a large current to pass easily, the control voltage must be well above the threshold. The voltage listed beside on-resistance is the condition the manufacturer actually guarantees.",
   "產品的控制電壓是 3.3 伏特。原料的閾值是 0.6–1.2 伏特，3.3 伏特高出很多，每一顆都打得開，而且在 2.5 伏特時就保證導通電阻不高於 60 毫歐姆。替代料的閾值是 2.0–4.0 伏特，不但較高，也比較寬，結果要看是哪一顆。3.3 伏特高出閾值越多，開得越大，剩下的電阻越小。只高出一點，就只開一點。閾值高過 3.3 伏特的，就打不開。控制電路沒有改，所以換料時一定要比對 2 項：閾值電壓，以及保證導通電阻的控制電壓。",
   "The product's control voltage is 3.3 volts. The original's threshold is 0.6–1.2 volts. 3.3 is well above that, so every part opens, and its on-resistance is guaranteed to be no more than 60 milliohms at 2.5 volts. The replacement's threshold is 2.0–4.0 volts, both higher and wider, so the result depends on the part. The further 3.3 is above the threshold, the wider the part opens and the less resistance is left. If it's only just above, the part opens only a little. If the threshold is higher than 3.3, it won't open. The control circuit hasn't changed, so always compare 2 things: the threshold voltage, and the control voltage at which on-resistance is guaranteed.",
   "這裡有 2 種電壓，不要混在一起。3.3 伏特是控制訊號，只負責打開電晶體。推動風扇的是另一條路上的 5 伏特。電晶體剩下的電阻越大，用掉的電壓越多，風扇得到的就越少。在案例的量測中，正常樣機的電晶體用掉 0.15 伏特，風扇得到 4.85 伏特。有一台異常機用掉 1.2 伏特，風扇只剩 3.8 伏特，低於啟動需要的 4.5 伏特。這台可能閾值較高，但還沒量，所以仍是假說。電路學提到的 4.75 伏特，是整台監測器電源輸入的一般下限，4.5 伏特則是風扇的規格，兩者不同。",
   "There are 2 voltages here, so keep them apart. The 3.3 volts is the control signal, and it only turns the transistor on. The fan runs on a separate 5 volts. The more resistance is left in the transistor, the more voltage it takes and the less the fan gets. In the case measurements, the transistor in a good prototype takes 0.15 volts, so the fan gets 4.85. In one failed unit it takes 1.2 volts, leaving the fan 3.8, below the 4.5 it needs to start. That part may have a higher threshold, but nobody has measured it, so this is still a hypothesis. The 4.75 volts in Electrical Circuits is the usual minimum at the monitor's power input. The 4.5 volts here is the fan's own specification.",
   "問供應商：「我們的控制電壓維持 3.3 伏特。這顆料的閾值最高是多少？3.3 伏特時，導通電阻最大是多少？低溫時呢？請給書面資料。」再問硬體主管：「風扇啟動時，電晶體兩端的壓降和溫度是多少？」有了答案，才能談能不能換。核准替代料是硬體主管的權責，PM 和 PjM 負責把條件問清楚。",
   "Ask the supplier, “Our control voltage stays at 3.3 volts. What is this part's highest threshold? What is its maximum on-resistance at 3.3 volts, and at low temperature? Please confirm in writing.” Then ask the hardware lead, “When the fan starts, what are the voltage drop and temperature of the transistor?” Only then can you discuss a switch. The hardware lead approves replacement parts. The PM and project manager make sure the conditions are clear.",
   "電流乘以電阻，就是電晶體上的壓降。原料：0.50 A × 0.06 Ω = 0.03 V。壓降乘以電流就是發熱：0.03 V × 0.50 A = 0.015 W。再用案例的量測結果反推電阻。正常樣機是 0.15 V ÷ 0.50 A = 0.3 Ω，異常機是 1.2 V ÷ 0.40 A = 3 Ω。整條路的電阻變大，電流也跟著變小。異常機的發熱是 1.2 V × 0.40 A = 0.48 W，風扇只剩 5 − 1.2 = 3.8 V。替代料在 10 V 時的上限是 0.05 Ω，正常樣機卻有 0.3 Ω，是它的 6 倍，因為產品只提供 3.3 V。再看線性穩壓器：把 5 V 降到 3.3 V，供應 0.2 A，會發熱 (5 − 3.3) × 0.2 = 0.34 W。",
   "Multiply current by resistance to get the voltage drop across the transistor. For the original part, 0.50 A × 0.06 Ω = 0.03 V. Multiply the drop by the current to get the heat: 0.03 V × 0.50 A = 0.015 W. Now work back to the resistance from the case measurements. The good prototype has 0.15 V ÷ 0.50 A = 0.3 Ω. The failed unit has 1.2 V ÷ 0.40 A = 3 Ω. With more resistance in the path, the current falls too. The failed unit's heat is 1.2 V × 0.40 A = 0.48 W, and its fan gets only 5 − 1.2 = 3.8 V. The replacement's limit is 0.05 Ω at 10 V. Even the good prototype has 0.3 Ω, 6 times that, because the product supplies only 3.3 V. Now take a linear regulator that drops 5 V to 3.3 V and supplies 0.2 A. It gives off (5 − 3.3) × 0.2 = 0.34 W."
  ],
  "cards": [
   [
    [
     "電晶體",
     "Transistor"
    ],
    [
     "微控制器為什麼不能直接推動風扇？",
     "Why can't a microcontroller drive the fan directly?"
    ],
    [
     "它的腳位只能提供很小的電流。電晶體用這個小訊號，控制風扇需要的大電流。",
     "Its pins supply only a small current. A transistor uses that small signal to control the larger current the fan needs."
    ]
   ],
   [
    [
     "MOSFET 與 BJT",
     "MOSFET and BJT"
    ],
    [
     "兩種電晶體的控制方式有什麼不同？",
     "How are the 2 types controlled?"
    ],
    [
     "MOSFET 主要看閘極的電壓，BJT 需要持續給基極一點電流。",
     "A MOSFET responds mainly to its control voltage, applied to the gate. A BJT needs a small, steady current into its base."
    ]
   ],
   [
    [
     "閾值電壓",
     "Threshold voltage"
    ],
    [
     "超過閾值電壓，就完全導通了嗎？",
     "Above the threshold, is it fully on?"
    ],
    [
     "還沒有，只是剛開始導通。要看導通電阻是在多少控制電壓下保證的。",
     "No, it has only started to conduct. Check the control voltage at which on-resistance is guaranteed."
    ]
   ],
   [
    [
     "導通電阻",
     "On-resistance"
    ],
    [
     "為什麼越低越好？",
     "Why is lower better?"
    ],
    [
     "電流通過時，壓降和發熱都比較小。比較時，控制電壓和溫度要相同。",
     "It means a smaller voltage drop and less heat. Compare parts at the same control voltage and temperature."
    ]
   ],
   [
    [
     "開關與放大",
     "Switching and amplifying"
    ],
    [
     "同一顆電晶體，為什麼能做兩種工作？",
     "How can one transistor do 2 jobs?"
    ],
    [
     "全開或全關是開關。停在中間，輸出跟著輸入變化，就能放大訊號。",
     "Fully on or off, it's a switch. Held in between, its output follows the input and can amplify a signal."
    ]
   ],
   [
    [
     "穩壓器",
     "Voltage regulator"
    ],
    [
     "5 伏特的電源，怎麼供應 3.3 伏特的晶片？",
     "How does a 5-volt supply power a 3.3-volt chip?"
    ],
    [
     "用穩壓器降壓並保持穩定。線性式簡單但較熱，切換式較省電但零件較多。",
     "A regulator lowers the voltage and keeps it steady. Linear types are simple but run warmer. Switching types waste less power but need more parts."
    ]
   ],
   [
    [
     "額定電流",
     "Current rating"
    ],
    [
     "額定 6 A，任何情況都能通過 6 A 嗎？",
     "Can a part rated for 6 A always carry 6 A?"
    ],
    [
     "不一定。額定值有條件，例如控制電壓、散熱和溫度。條件不夠，能力就會下降。",
     "Not always. The rating depends on conditions such as control voltage, cooling and temperature."
    ]
   ],
   [
    [
     "腳位相容",
     "Pin-compatible"
    ],
    [
     "外形和腳位相同，就能互換嗎？",
     "Same package and pins. Are they interchangeable?"
    ],
    [
     "只代表裝得上去。電氣特性、測試條件和可靠度還要另外確認。",
     "It only means the part fits. Electrical behaviour, test conditions and reliability still need checking."
    ]
   ]
  ],
  "terms": [
   [
    "電晶體~Transistor",
    "用小訊號控制大電流的元件，可以當開關，也可以放大訊號。~A component that uses a small signal to control a larger current. It can act as a switch or an amplifier."
   ],
   [
    "MOSFET~Metal-oxide-semiconductor field-effect transistor",
    "用閘極電壓控制的電晶體。本課的風扇開關就是這一種。~A transistor controlled by the voltage on its gate. The fan switch in this course is one."
   ],
   [
    "雙極電晶體~Bipolar junction transistor (BJT)",
    "用基極的小電流控制的電晶體。~A transistor controlled by a small current into its base."
   ],
   [
    "閘極~Gate",
    "MOSFET 的控制腳。~The control pin of a MOSFET."
   ],
   [
    "控制電壓~Control voltage",
    "加在閘極上的電壓，用來開關電晶體。也叫閘極電壓，規格書寫作 VGS，是閘極和源極之間的電壓。本產品是 3.3 伏特。~The voltage applied to the gate to turn the transistor on or off. It is also called gate voltage. Data sheets write it as VGS, measured between the gate and the source. This product supplies 3.3 volts."
   ],
   [
    "閾值電壓~Threshold voltage",
    "MOSFET 剛開始導通時的控制電壓。「閾」讀作「玉」，意思是門檻。規格書寫作 VGS(th)。達到閾值，不等於完全導通。~The control voltage at which a MOSFET only just starts to conduct. Data sheets call it VGS(th). Reaching it doesn't mean the part is fully on."
   ],
   [
    "導通電阻~On-resistance",
    "電晶體導通後，本身剩下的電阻。越低，壓降和發熱越少。規格書寫作 RDS(on)，要連同測試時的控制電壓一起看。~The resistance left in the transistor once it's on. Lower means a smaller voltage drop and less heat. Data sheets call it RDS(on). Always read it with the control voltage used in the test."
   ],
   [
    "額定電流~Current rating",
    "在規定條件下，元件可以承受的電流。條件不同，能承受的電流也不同。~The current a part can carry under stated conditions. Change the conditions and the limit changes too."
   ],
   [
    "壓降~Voltage drop",
    "電流通過元件時，元件兩端的電壓，也就是被它用掉的電壓。~The voltage across a component while current flows through it. That voltage is no longer available to the rest of the circuit."
   ],
   [
    "微控制器~Microcontroller",
    "執行產品程式的小晶片，負責讀取感測器和送出控制訊號。~A small chip that runs the product's program. It reads sensors and sends control signals."
   ],
   [
    "穩壓器~Voltage regulator",
    "讓輸出電壓保持穩定的電路。分為線性式和切換式。~A circuit that keeps its output voltage steady. There are linear and switching types."
   ]
  ],
  "quiz": [
   {
    "q": [
     "微控制器的腳位和風扇之間，為什麼要加一顆電晶體？",
     "Why put a transistor between a microcontroller pin and the fan?"
    ],
    "p": [
     [
      "用小訊號控制風扇的大電流",
      "To let a small signal control the fan's larger current"
     ],
     [
      "把直流電變成交流電，讓風扇轉動",
      "To turn DC into AC so the fan can spin"
     ],
     [
      "讓風扇不需要電源",
      "So the fan needs no power supply"
     ]
    ],
    "ans": 0,
    "key": [
     "微控制器只送出控制訊號，風扇的電流由電源供應，電晶體負責開關。",
     "The microcontroller only sends the signal. The supply provides the fan's current, and the transistor switches it."
    ]
   },
   {
    "q": [
     "MOSFET 的閾值電壓是 2.0 V，控制訊號是 2.1 V。下列哪個說法正確？",
     "A MOSFET's threshold is 2.0 V and the control signal is 2.1 V. Which statement is right?"
    ],
    "p": [
     [
      "已經完全導通，可以通過額定電流",
      "It is fully on and can carry its rated current"
     ],
     [
      "才剛開始導通，不保證能通過大電流",
      "It has only started to conduct and may not carry a large current"
     ],
     [
      "一定會燒壞",
      "It will certainly burn out"
     ]
    ],
    "ans": 1,
    "key": [
     "閾值電壓是在很小的電流下定義的，不代表完全導通。",
     "Threshold is defined at a very small current. It doesn't mean fully on."
    ]
   },
   {
    "q": [
     "甲料的導通電阻是 60 mΩ（控制電壓 2.5 V），乙料是 50 mΩ（控制電壓 10 V）。產品的控制電壓是 3.3 V。哪一顆有規格保證？",
     "Part 1 lists 60 mΩ at a control voltage of 2.5 V. Part 2 lists 50 mΩ at 10 V. Your product supplies 3.3 V. Which part's rating covers your product?"
    ],
    "p": [
     [
      "乙料，因為電阻比較低",
      "Part 2, because its resistance is lower"
     ],
     [
      "兩顆都有，因為都低於 100 mΩ",
      "Both, because both are below 100 mΩ"
     ],
     [
      "甲料，因為 3.3 V 高於它的測試電壓",
      "Part 1, because 3.3 V is above its test voltage"
     ]
    ],
    "ans": 2,
    "key": [
     "甲料在 2.5 V 就有保證，3.3 V 足夠。乙料只保證 10 V，3.3 V 時的表現不確定。",
     "Part 1 is guaranteed at 2.5 V, so 3.3 V is enough. Part 2 is guaranteed only at 10 V, so its behaviour at 3.3 V is unknown."
    ]
   },
   {
    "q": [
     "導通電阻 0.06 Ω，通過 0.50 A。電晶體上的壓降是多少？",
     "On-resistance is 0.06 Ω and the current is 0.50 A. What is the voltage drop across the transistor?"
    ],
    "p": [
     [
      "0.03 V",
      "0.03 V"
     ],
     [
      "0.12 V",
      "0.12 V"
     ],
     [
      "8.3 V",
      "8.3 V"
     ]
    ],
    "ans": 0,
    "key": [
     "0.50 × 0.06 = 0.03 V。",
     "0.50 × 0.06 = 0.03 V."
    ]
   },
   {
    "q": [
     "風扇至少要 4.5 V 才能啟動。電源是 5 V，電晶體上量到 1.2 V。會怎樣？",
     "The fan needs at least 4.5 V to start. The supply is 5 V and the transistor drops 1.2 V. What happens?"
    ],
    "p": [
     [
      "能正常啟動，因為電源有 5 V",
      "It starts normally, because the supply is 5 V"
     ],
     [
      "可能轉不起來，因為只得到 3.8 V",
      "It may not start, because it gets only 3.8 V"
     ],
     [
      "轉得更快，因為電晶體多給了 1.2 V",
      "It spins faster, because the transistor adds 1.2 V"
     ]
    ],
    "ans": 1,
    "key": [
     "5 − 1.2 = 3.8 V，低於 4.5 V。電晶體用掉的電壓，風扇就得不到。",
     "5 − 1.2 = 3.8 V, which is below 4.5 V. Voltage dropped across the transistor never reaches the fan."
    ]
   },
   {
    "q": [
     "電晶體停在半開的狀態，同時有電流通過。最需要注意什麼？",
     "A transistor is held half on while current flows. What should you watch for most?"
    ],
    "p": [
     [
      "訊號會變成數位",
      "The signal turns digital"
     ],
     [
      "電池會自己充電，讓電壓升高",
      "The battery charges itself and the voltage rises"
     ],
     [
      "發熱會明顯增加",
      "It gives off noticeably more heat"
     ]
    ],
    "ans": 2,
    "key": [
     "兩端有壓降，又有電流通過，兩者相乘就是發熱。",
     "It has both a voltage drop and a current. Multiply them and you get heat."
    ]
   },
   {
    "q": [
     "線性穩壓器把 5 V 降到 3.3 V，供應 0.2 A。大約發熱多少？",
     "A linear regulator drops 5 V to 3.3 V and supplies 0.2 A. Roughly how much heat does it give off?"
    ],
    "p": [
     [
      "0.66 W",
      "0.66 W"
     ],
     [
      "0.34 W",
      "0.34 W"
     ],
     [
      "1.0 W",
      "1.0 W"
     ]
    ],
    "ans": 1,
    "key": [
     "多出來的 1.7 V 乘以 0.2 A，得到 0.34 W。這裡忽略穩壓器本身的小電流。",
     "The extra 1.7 V times 0.2 A gives 0.34 W. This ignores the small current the regulator itself uses."
    ]
   },
   {
    "q": [
     "供應商說替代料「外形、腳位相同，規格更好」。PM 接下來最該做什麼？",
     "The supplier says the replacement has “the same package and pins, and better specs”. What should the PM do next?"
    ],
    "p": [
     [
      "請硬體主管依實際使用條件評估",
      "Ask the hardware lead to assess it under actual operating conditions"
     ],
     [
      "立刻下單，避免庫存被其他公司搶走",
      "Order at once before another company takes the stock"
     ],
     [
      "要求供應商再降價",
      "Ask the supplier for a lower price"
     ]
    ],
    "ans": 0,
    "key": [
     "裝得上不代表用得了。先確認 3.3 V 和低溫條件下的表現，再由硬體主管核准。",
     "A part that fits may still not work. Check its behaviour at 3.3 V and at low temperature, then have the hardware lead approve it."
    ]
   }
  ],
  "task": {
   "title": "替代料的條件對照~Compare the conditions",
   "intro": [
    "採購希望今天就訂替代料。請你在會議前整理一張條件對照表，讓硬體主管知道要確認什麼。~Purchasing wants to order the replacement today. Before the meeting, prepare a comparison that shows the hardware lead what needs checking."
   ],
   "tables": [
    {
     "title": "",
     "rows": [
      [
       "項目~Item",
       "原料~Original",
       "替代料~Replacement",
       "產品條件~Product"
      ],
      [
       "額定電流~Current rating",
       "3 A",
       "6 A",
       "啟動 0.50 A~0.50 A to start"
      ],
      [
       "導通電阻上限~Maximum on-resistance",
       "60 mΩ",
       "50 mΩ",
       "—"
      ],
      [
       "量測時的控制電壓~Control voltage in the test",
       "2.5 V",
       "10 V",
       "3.3 V"
      ],
      [
       "閾值電壓~Threshold voltage",
       "0.6–1.2 V",
       "2.0–4.0 V",
       "3.3 V"
      ],
      [
       "規格的測試溫度~Test temperature",
       "25°C",
       "25°C",
       "10–35°C"
      ]
     ]
    }
   ],
   "steps": [
    "哪 2 個數字讓替代料看起來比較好？~Which 2 figures make the replacement look better?",
    "哪個條件讓這些數字不能直接比？說明原因。~Which condition means you can't compare them directly? Explain.",
    "算出原料在風扇啟動時的最大壓降與發熱。~Find the original part's maximum voltage drop and heat when the fan starts.",
    "寫 3 個問題，並註明問供應商還是硬體主管。~Write 3 questions and say who should answer each one.",
    "用 3 句話回覆採購：現在能不能訂、還缺什麼、何時能決定。~Reply to purchasing in 3 sentences: whether to order now, what is missing and when a decision can be made."
   ],
   "hints": [
    "看起來比較好的數字，後面都有條件。把控制電壓那一列並排看。~Every better-looking figure comes with a condition. Compare the control-voltage row side by side.",
    "壓降是電流乘以電阻，發熱是壓降乘以電流。記得先把毫歐姆換成歐姆。~Voltage drop is current times resistance. Heat is voltage drop times current. Convert milliohms to ohms first.",
    "好問題會寫明條件，例如「3.3 伏特、10°C 時的最大值是多少？」~A good question names its conditions, such as “What is the maximum at 3.3 volts and 10°C?”",
    "回覆採購時，可以區分「量產下單」和「先買樣品」。~When you reply to purchasing, separate a production order from buying samples."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "基礎：類比與數位~The basics: analogue and digital",
   "放大、濾波與取樣~Amplifying, filtering and sampling",
   "解析度不等於準確度~Resolution isn't accuracy",
   "回到案例~Back to the case",
   "延伸：在規格內，就沒有差異嗎？~Going further: within spec, so no difference?",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "行銷同事看到樣機顯示「1,003 ppm」，很興奮：「我們的二氧化碳讀值精準到個位數，可以寫進廣告！」隔壁的參考儀器卻顯示 1,040。兩台差了 37。螢幕顯示到個位數，就表示準到個位數嗎？",
   "A marketing colleague sees “1,003 ppm” on the prototype. “Our carbon dioxide reading is precise to the last digit,” she says. “Let's put that in the ad!” But the reference instrument beside it shows 1,040. The 2 readings differ by 37. If a display shows single digits, is it accurate to a single digit?",
   "沿著訊號走一遍：空氣中的濃度 → 感測器 → 放大 → 濾波 → 轉成數字 → 螢幕。每一站都可能帶來誤差。最後的數字再漂亮，也不會比前面的感測器更準。",
   "Follow the signal from start to finish: gas in the air → sensor → amplifier → filter → conversion to a number → display. Each step can add error. However neat the final number looks, it can't be more accurate than the sensor at the start.",
   "溫度、聲音和氣體濃度都是連續變化的，這類訊號叫類比（analogue）。電腦只處理一格一格的數字，這叫數位（digital）。感測器先把濃度變成電壓，類比數位轉換器（ADC）再把電壓變成數字。反過來，把數字變回電壓的叫數位類比轉換器（DAC），例如播放音樂時就會用到。",
   "Temperature, sound and gas levels change continuously. Signals like these are analogue. Computers work in separate steps, which is digital. A sensor turns the gas level into a voltage. An analogue-to-digital converter (ADC) then turns the voltage into a number. A digital-to-analogue converter (DAC) does the reverse. Your phone uses one to play music.",
   "感測器的訊號常常很小，要先放大。放大的倍數叫增益（gain），例如 4 毫伏特放大 100 倍，就是 0.4 伏特。不過，雜訊（noise）也會一起放大。濾波器（filter）用來減少不要的快速變動，電容就常用在這裡。取樣（sampling）是隔一段時間讀一次。讀得太慢，可能漏掉變化。讀得太快，會增加耗電和資料量。",
   "Sensor signals are often tiny, so they're amplified first. The number of times larger is called the gain. Amplify 4 millivolts by 100 and you get 0.4 volts. But the noise gets larger too. A filter reduces unwanted rapid changes, often with the help of a capacitor. Sampling means taking a reading at set intervals. Sample too slowly and you may miss a change. Sample too fast and you use more power and store more data.",
   "解析度（resolution）是能分辨的最小一格。準確度（accuracy）是讀值離真實值多近。想像一支刻度畫到 0.1 公分的尺，但整支印歪了，少了 1 公分。刻度很細，量出來還是錯的。12 位元 ADC 把 3.3 伏特分成 4,096 格，每格約 0.8 毫伏特。這是解析度，不代表感測器準。",
   "Resolution is the smallest step you can tell apart. Accuracy is how close a reading is to the true value. Picture a ruler marked every 0.1 centimetres but printed 1 centimetre short. The marks are fine, but every measurement is wrong. A 12-bit ADC divides 3.3 volts into 4,096 steps of about 0.8 millivolts each. That's resolution. It says nothing about how accurate the sensor is.",
   "放大後的訊號，每 1 毫伏特代表 1 ppm，所以 ADC 每格約 0.8 ppm，顯示個位數沒有問題。但感測器的準確度是 ±50 ppm。螢幕寫 1,003，真實值可能在 953 到 1,053 之間。參考儀器的 1,040 就在這個範圍裡，所以差 37 仍然符合規格。此外，讀值還會因雜訊上下跳動約 20 ppm。",
   "After amplification, 1 millivolt represents 1 ppm, so each ADC step is about 0.8 ppm. Showing single digits is no problem. But the sensor is accurate only to ±50 ppm. When the display says 1,003, the true value could be anywhere from 953 to 1,053. The reference reading of 1,040 falls within that range, so a difference of 37 is still within the specification. Noise also makes the reading jump by about 20 ppm either way.",
   "符合規格，不等於沒有差異。只讀 1 次，分不出是雜訊還是固定偏差。同一個位置重複讀 5 次，得到 1,012、988、1,005、995 和 1,000，每一次都比 1,040 低，就不太像碰巧。品質工程師會用統計檢定（statistical test）判斷這種差異，也會抽樣（sampling）多測幾台，看看整批產品是不是都這樣。你不必會算，但可以問：「量了幾次、幾台？參考儀器最近校正過嗎？」",
   "Meeting the specification doesn't mean there is no difference. One reading can't tell noise from a constant offset. Take 5 readings at the same spot and you get 1,012, 988, 1,005, 995 and 1,000. Every one is below 1,040, so chance looks unlikely. Quality engineers use a statistical test to judge a difference like this. They also test a sample of several units to see whether the whole batch behaves the same way. You don't need to do the maths, but you can ask, “How many readings, and how many units? When was the reference instrument last calibrated?”",
   "問研發：「準確度是多少？在什麼溫度和濃度範圍內成立？多久要和可靠的參考值比對、修正一次，也就是校正（calibration）？」再跟行銷討論：「客戶需要的是準，還是看起來準？」顯示可以改成每 10 ppm 一格，廣告改寫準確度和適用條件。數字寫得比實際能力好，之後會變成客訴。",
   "Ask R&D, “What is the accuracy? Over what temperature and concentration range? How often does it need calibration, meaning a check and correction against a reliable reference?” Then ask marketing, “Does the customer need accuracy, or just the look of it?” The display could round to the nearest 10 ppm, and the ad could state the accuracy and conditions. Promise more than the product can do, and you'll hear about it in complaints.",
   "12 位元有 2 的 12 次方，也就是 4,096 格。3,300 mV ÷ 4,096 ≈ 0.8 mV，約等於 0.8 ppm。換成 16 位元有 65,536 格，每格約 0.05 mV。格子細了 16 倍，感測器的 ±50 ppm 卻沒有改變。再看平均：1,012、988、1,005、995、1,000 的平均是 1,000。平均能減少跳動，但如果參考值是 1,040，仍然少了 40。固定的偏差要靠校正。",
   "12 bits give 2 to the power of 12, or 4,096 steps. 3,300 mV ÷ 4,096 ≈ 0.8 mV, or about 0.8 ppm. With 16 bits there are 65,536 steps of about 0.05 mV. The steps are 16 times finer, but the sensor is still ±50 ppm. Now try averaging. The mean of 1,012, 988, 1,005, 995 and 1,000 is 1,000. Averaging reduces the jumping, but if the reference is 1,040, you're still 40 too low. A constant offset needs calibration."
  ],
  "cards": [
   [
    [
     "類比與數位",
     "Analogue and digital"
    ],
    [
     "溫度變化和螢幕上的數字，差在哪裡？",
     "How does a changing temperature differ from the number on a screen?"
    ],
    [
     "溫度連續變化，是類比。螢幕上的數字一格一格跳，是數位。",
     "Temperature changes continuously, so it's analogue. The number moves in steps, so it's digital."
    ]
   ],
   [
    [
     "ADC",
     "ADC"
    ],
    [
     "感測器的電壓，怎麼變成螢幕上的數字？",
     "How does a sensor's voltage become a number on screen?"
    ],
    [
     "類比數位轉換器把電壓分成許多格，再回報落在第幾格。",
     "An analogue-to-digital converter divides the voltage range into steps and reports which step it falls on."
    ]
   ],
   [
    [
     "增益",
     "Gain"
    ],
    [
     "訊號放大 100 倍，雜訊呢？",
     "Amplify the signal by 100. What about the noise?"
    ],
    [
     "一起被放大。所以要先從源頭減少雜訊，再考慮放大多少。",
     "It's amplified too. Reduce noise at the source before deciding how much gain to use."
    ]
   ],
   [
    [
     "濾波",
     "Filtering"
    ],
    [
     "讀值一直抖動，有什麼方法？",
     "The reading keeps jittering. What can you do?"
    ],
    [
     "用濾波或平均減少快速變動。代價是反應會慢一點。",
     "Filter or average it to reduce rapid changes. The cost is a slightly slower response."
    ]
   ],
   [
    [
     "解析度",
     "Resolution"
    ],
    [
     "12 位元代表什麼？",
     "What does 12-bit mean?"
    ],
    [
     "把範圍分成 4,096 格。格子越細，能分辨的變化越小，但不保證準。",
     "The range is divided into 4,096 steps. Finer steps show smaller changes, but they don't guarantee accuracy."
    ]
   ],
   [
    [
     "準確度",
     "Accuracy"
    ],
    [
     "準確度 ±50 ppm，讀值 1,000 代表什麼？",
     "With an accuracy of ±50 ppm, what does a reading of 1,000 mean?"
    ],
    [
     "在規格條件下，真實值大約在 950 到 1,050 之間。",
     "Under the stated conditions, the true value is roughly between 950 and 1,050."
    ]
   ],
   [
    [
     "校正",
     "Calibration"
    ],
    [
     "每次都固定少 40，怎麼辦？",
     "The reading is always 40 too low. What now?"
    ],
    [
     "跟可靠的參考值比對，再修正這個固定偏差。平均再多次也沒有用。",
     "Compare it with a trusted reference and correct the offset. More averaging won't fix it."
    ]
   ],
   [
    [
     "取樣",
     "Sampling"
    ],
    [
     "多久讀一次才夠？",
     "How often should you take a reading?"
    ],
    [
     "看變化有多快。室內二氧化碳變化慢，聲音變化快，需要的取樣速度差很多。",
     "It depends on how fast things change. Indoor carbon dioxide changes slowly and sound changes quickly, so they need very different rates."
    ]
   ]
  ],
  "terms": [
   [
    "類比~Analogue",
    "連續變化的訊號，例如溫度和聲音。~A signal that changes continuously, such as temperature or sound."
   ],
   [
    "數位~Digital",
    "用一格一格的數字表示的訊號。~A signal represented by numbers in separate steps."
   ],
   [
    "感測器~Sensor",
    "把溫度、濃度等物理量變成電訊號的元件。~A component that turns something physical, such as temperature or gas level, into an electrical signal."
   ],
   [
    "類比數位轉換器~Analogue-to-digital converter (ADC)",
    "把電壓變成數字的電路。~A circuit that turns a voltage into a number."
   ],
   [
    "增益~Gain",
    "訊號放大的倍數。~How many times larger a signal becomes."
   ],
   [
    "雜訊~Noise",
    "混進訊號裡、讓讀值上下跳動的不要的變化。~Unwanted variation that makes a reading jump up and down."
   ],
   [
    "濾波器~Filter",
    "減少不要的訊號變動的電路或計算。~A circuit or calculation that reduces unwanted changes in a signal."
   ],
   [
    "取樣~Sampling",
    "隔一段時間讀一次訊號。~Reading a signal at set intervals."
   ],
   [
    "解析度~Resolution",
    "能分辨的最小一格。~The smallest step that can be told apart."
   ],
   [
    "準確度~Accuracy",
    "讀值離真實值有多近。~How close a reading is to the true value."
   ],
   [
    "抽樣~Sampling (of units)",
    "從一批產品中抽出幾台來測，用來推估整批的狀況。和訊號的「取樣」不同。~Testing a few units from a batch to judge the whole batch. This is not the same as sampling a signal."
   ],
   [
    "統計檢定~Statistical test",
    "用資料判斷差異是碰巧，還是真的存在。常見的有 t 檢定。~A way to use data to judge whether a difference is real or just chance. The t-test is a common one."
   ],
   [
    "校正~Calibration",
    "拿可靠的參考值來比對，並修正固定的偏差。~Comparing with a reliable reference and correcting a consistent error."
   ],
   [
    "ppm~Parts per million (ppm)",
    "百萬分之一，用來表示氣體濃度。~A measure of concentration, such as the amount of a gas in air."
   ]
  ],
  "quiz": [
   {
    "q": [
     "ADC 的功用是什麼？",
     "What does an ADC do?"
    ],
    "p": [
     [
      "把數字變成聲音",
      "Turns numbers into sound"
     ],
     [
      "把電壓變成數字",
      "Turns a voltage into a number"
     ],
     [
      "把交流電變成直流電，再供應給感測器",
      "Turns AC into DC to power the sensor"
     ]
    ],
    "ans": 1,
    "key": [
     "ADC 是類比數位轉換器，把連續變化的電壓轉成數字。",
     "An ADC is an analogue-to-digital converter. It turns a continuously changing voltage into a number."
    ]
   },
   {
    "q": [
     "感測器輸出 4 mV，經過 100 倍放大後是多少？",
     "A sensor puts out 4 mV. What is it after a gain of 100?"
    ],
    "p": [
     [
      "0.4 V",
      "0.4 V"
     ],
     [
      "4 V",
      "4 V"
     ],
     [
      "0.04 V",
      "0.04 V"
     ]
    ],
    "ans": 0,
    "key": [
     "4 mV × 100 = 400 mV = 0.4 V。",
     "4 mV × 100 = 400 mV = 0.4 V."
    ]
   },
   {
    "q": [
     "10 位元 ADC 把 3.3 V 分成 1,024 格。每格大約多少？",
     "A 10-bit ADC divides 3.3 V into 1,024 steps. About how large is each step?"
    ],
    "p": [
     [
      "0.8 mV",
      "0.8 mV"
     ],
     [
      "33 mV",
      "33 mV"
     ],
     [
      "3.2 mV",
      "3.2 mV"
     ]
    ],
    "ans": 2,
    "key": [
     "3,300 mV ÷ 1,024 ≈ 3.2 mV。12 位元的格子更細，約 0.8 mV。",
     "3,300 mV ÷ 1,024 ≈ 3.2 mV. A 12-bit ADC has finer steps of about 0.8 mV."
    ]
   },
   {
    "q": [
     "感測器準確度為 ±50 ppm，螢幕顯示 1,020 ppm。哪個說法最恰當？",
     "The sensor is accurate to ±50 ppm and the display shows 1,020 ppm. Which statement is best?"
    ],
    "p": [
     [
      "真實值就是 1,020 ppm，因為螢幕顯示到個位數",
      "The true value is 1,020 ppm, because the display shows single digits"
     ],
     [
      "真實值大約在 970 到 1,070 ppm 之間",
      "The true value is roughly between 970 and 1,070 ppm"
     ],
     [
      "感測器故障了",
      "The sensor is faulty"
     ]
    ],
    "ans": 1,
    "key": [
     "顯示到個位數是解析度，±50 ppm 才是準確度。",
     "Showing single digits is resolution. The ±50 ppm is accuracy."
    ]
   },
   {
    "q": [
     "為了讓讀值更準，團隊提議把 12 位元 ADC 換成 16 位元，感測器維持 ±50 ppm。效果如何？",
     "To make readings more accurate, the team proposes a 16-bit ADC instead of 12-bit. The sensor stays at ±50 ppm. What will happen?"
    ],
    "p": [
     [
      "格子變細，準確度仍受感測器限制",
      "The steps get finer, but the sensor still limits accuracy"
     ],
     [
      "準確度提高 16 倍，因為格數變成 16 倍",
      "Accuracy improves 16 times, because there are 16 times as many steps"
     ],
     [
      "讀值會變慢，所以更準",
      "Readings get slower and therefore more accurate"
     ]
    ],
    "ans": 0,
    "key": [
     "最弱的一環是感測器。只提高解析度，不能修正感測器的誤差。",
     "The sensor is the weakest link. Better resolution alone can't correct its error."
    ]
   },
   {
    "q": [
     "同一個位置連續讀 100 次再平均，結果仍比參考值少 40 ppm。最可能需要什麼？",
     "You average 100 readings at the same spot, but the result is still 40 ppm below the reference. What is most likely needed?"
    ],
    "p": [
     [
      "再多讀 900 次",
      "Another 900 readings"
     ],
     [
      "更大的螢幕",
      "A larger display"
     ],
     [
      "校正",
      "Calibration"
     ]
    ],
    "ans": 2,
    "key": [
     "平均能減少隨機跳動，不能消除固定偏差。",
     "Averaging reduces random jumping but can't remove a constant offset."
    ]
   },
   {
    "q": [
     "濾波設得很強，讀值變得很平穩。可能的代價是什麼？",
     "Heavy filtering makes the reading very smooth. What might it cost you?"
    ],
    "p": [
     [
      "濃度快速上升時，螢幕反應變慢",
      "The display responds more slowly when the level rises quickly"
     ],
     [
      "感測器的準確度會自動提高，因此不需要校正",
      "The sensor becomes more accurate by itself, so calibration isn't needed"
     ],
     [
      "解析度變成 0",
      "Resolution drops to 0"
     ]
    ],
    "ans": 0,
    "key": [
     "平穩和反應速度常常要取捨。先問使用情境能接受多慢。",
     "Smoothness and speed often trade off. Ask how slow a response the use case can accept."
    ]
   },
   {
    "q": [
     "廣告想寫「讀值精準到 1 ppm」。產品的準確度為 ±50 ppm。PM 該怎麼做？",
     "The ad says “accurate to 1 ppm”. The product's accuracy is ±50 ppm. What should the PM do?"
    ],
    "p": [
     [
      "同意，因為螢幕真的能顯示 1 ppm 的變化",
      "Approve it, because the display really can show a change of 1 ppm"
     ],
     [
      "刪掉所有數字，不提準確度",
      "Remove every number and say nothing about accuracy"
     ],
     [
      "改寫成準確度與適用條件",
      "Rewrite it to state the accuracy and conditions"
     ]
    ],
    "ans": 2,
    "key": [
     "「顯示到 1 ppm」和「準確到 1 ppm」是兩回事。寫清楚準確度與條件，才不會誤導客戶。",
     "“Displays to 1 ppm” and “accurate to 1 ppm” are different claims. State the accuracy and conditions so customers aren't misled."
    ]
   }
  ],
  "task": {
   "title": "這句廣告可以用嗎？~Can we print this claim?",
   "intro": [
    "行銷準備了一句文案：「專業級二氧化碳監測，精準到 1 ppm。」有人建議換成 16 位元 ADC 來佐證這個說法。首批生產 3,000 台，請你在 2 個工作日內提出建議。~Marketing has drafted this line: “Professional carbon dioxide monitoring, accurate to 1 ppm.” Someone suggests a 16-bit ADC to back it up. The first run is 3,000 units. You have 2 working days to make a recommendation."
   ],
   "tables": [
    {
     "title": "",
     "rows": [
      [
       "資料~Data",
       "內容~Detail"
      ],
      [
       "感測器準確度~Sensor accuracy",
       "±50 ppm"
      ],
      [
       "目前的 ADC~Current ADC",
       "12 位元，每格約 0.8 ppm~12-bit, about 0.8 ppm per step"
      ],
      [
       "同一位置連續 5 次讀值~5 readings at one spot",
       "1,012、988、1,005、995、1,000 ppm"
      ],
      [
       "參考儀器~Reference instrument",
       "1,040 ppm"
      ],
      [
       "方案 A~Option A",
       "換 16 位元 ADC，每台加 NT$12，每格約 0.05 ppm~16-bit ADC, NT$12 more per unit, about 0.05 ppm per step"
      ],
      [
       "方案 B~Option B",
       "出廠前逐台校正，每台加 NT$8，預估準確度改善到 ±30 ppm，尚待驗證~Calibrate each unit, NT$8 more per unit, estimated accuracy ±30 ppm, not yet verified"
      ]
     ]
    }
   ],
   "steps": [
    "算出 5 次讀值的平均，以及與參考儀器的差距。~Find the average of the 5 readings and its difference from the reference.",
    "這個差距來自雜訊，還是固定偏差？平均能解決嗎？~Is the difference noise or a constant offset? Can averaging fix it?",
    "比較 A 和 B：3,000 台各要多少錢？各改善什麼？~Compare A and B. What does each cost for 3,000 units, and what does it improve?",
    "列出 2 個還要向研發確認的條件。~List 2 conditions to check with R&D.",
    "改寫文案，讓它誠實又吸引人。~Rewrite the line so it's honest and still appealing."
   ],
   "hints": [
    "先算平均，再跟參考儀器比。讀值跳動和固定少一截，是兩種不同的問題。~Find the average, then compare it with the reference. Jumping around and always reading low are 2 different problems.",
    "問自己：這個方案改善的是格子細不細，還是準不準？~Ask yourself whether each option improves the fineness of the steps or the accuracy.",
    "參考儀器也要校正。只量一個位置，還不能代表所有情況。~The reference instrument needs calibration too. One location can't represent every situation.",
    "還沒驗證的數字，不能寫進廣告。~Don't put an unverified figure in an advertisement."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "基礎：0 與 1~The basics: 0s and 1s",
   "邏輯閘：把規則變成電路~Logic gates: turning rules into circuits",
   "記憶、時脈與微控制器~Memory, clocks and microcontrollers",
   "回到案例：為什麼一直開關~Back to the case: why it keeps switching",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "需求文件只有一句：「二氧化碳太高時，風扇自動開啟。」韌體照做了，樣機的風扇卻每隔幾秒就開開關關。測試人員說壞了，韌體工程師說：「我完全照需求寫的。」誰說得對？",
   "The requirement is a single line: “When carbon dioxide is too high, the fan turns on automatically.” The firmware does exactly that, yet the prototype's fan switches on and off every few seconds. The tester says it's broken. The firmware engineer says, “I built what the requirement said.” Who's right?",
   "兩個人都沒錯，是需求少寫了。「太高」是多少？降到多少才停？感測器故障時怎麼辦？使用者按了手動鍵，又聽誰的？韌體（firmware）是裝在產品裡、控制硬體的程式，只會照寫好的規則做決定。規則沒寫到的地方，工程師只能猜。",
   "Neither is wrong. The requirement is incomplete. How high is “too high”? When should the fan stop? What if the sensor fails? If someone presses the manual button, which one wins? Firmware is the program inside a product that controls its hardware. It follows only the rules it's given. Where the rules are silent, the engineer has to guess.",
   "數位電路只分 2 種狀態：1 和 0。本產品中，高於 2.0 伏特算 1，低於 0.8 伏特算 0，中間的電壓不保證判讀成哪一個。一個 0 或 1 叫 1 位元（bit），8 個位元是 1 位元組（byte），可以表示 256 種組合。電壓有一點雜訊，1 還是 1，這就是數位訊號比較不怕干擾的原因。",
   "Digital circuits use just 2 states, 1 and 0. In this product, anything above 2.0 volts counts as 1 and anything below 0.8 volts counts as 0. In between, there's no guarantee which it will be. A single 0 or 1 is a bit. 8 bits make a byte, which has 256 possible combinations. Add a little noise and a 1 is still a 1. That's why digital signals cope better with interference.",
   "電晶體組合起來，就能做出邏輯閘（logic gate）。AND 是「全部成立才算」，OR 是「有一個成立就算」，NOT 是「反過來」。例如「濃度過高，而且感測器正常」用 AND，「或者有人按手動鍵」用 OR。把每一種輸入組合和結果列成表，叫真值表（truth table）。3 個輸入有 8 種組合，漏掉哪一種，一看就知道。",
   "Combine transistors and you can build logic gates. AND means every condition must be true. OR means at least one must be. NOT reverses the input. “The level is high and the sensor is working” uses AND. “Or someone presses the manual button” uses OR. List the result for every combination of inputs and you have a truth table. With 3 inputs there are 8 combinations, so it's easy to see if one is missing.",
   "有些決定要記得之前的狀態，例如風扇現在是開還是關。能保存狀態的電路叫記憶（memory）。時脈（clock）像節拍器，讓各部分照同樣的步調工作。微控制器把運算、記憶和輸入輸出放在一顆晶片裡，韌體就是它執行的程式。它也能用很快的開關來調整風扇的平均功率，叫脈波寬度調變（PWM）。開一半、關一半的時間，平均電壓就約為一半。",
   "Some decisions depend on what happened before, such as whether the fan is already on. Circuits that hold a state are called memory. A clock works like a metronome, keeping every part in step. A microcontroller puts processing, memory, inputs and outputs on one chip, and firmware is the program it runs. It can also control the fan's average power by switching very quickly. That's pulse-width modulation (PWM). On for half the time and off for half, and the average voltage is about half.",
   "韌體用 1,000 ppm 當唯一的門檻（threshold）。讀值因為雜訊，在 990、1,010、995、1,005、985 之間跳動，風扇就切換了 4 次。解法是用 2 個門檻：達到 1,000 才開，降到 800 才關，中間維持原狀。這叫遲滯（hysteresis）。同樣的 5 筆讀值，風扇只會開 1 次。",
   "The firmware uses a single threshold of 1,000 ppm. Noise makes the reading jump between 990, 1,010, 995, 1,005 and 985, so the fan switches 4 times. The answer is to use 2 thresholds: on at 1,000, off at 800, and no change in between. That's called hysteresis. With the same 5 readings, the fan turns on once and stays on.",
   "寫需求時，用「當……而且……就……」的句子，再補上 4 件事：何時開始、何時停止、異常時怎麼做、誰優先。問韌體工程師：「剛開機、斷電後恢復，或感測器沒有回應時，風扇是什麼狀態？」這些答案要寫進需求和測試計畫，不要只留在對話裡。",
   "Write requirements as “when… and… then…”, and cover 4 more points: when it starts, when it stops, what happens if something fails and what takes priority. Ask the firmware engineer, “What does the fan do at start-up, after a power cut, or when the sensor doesn't respond?” Put the answers in the requirement and the test plan, not just in a chat.",
   "位元數決定有多少種組合。3 個輸入是 2 × 2 × 2 = 8 種，所以真值表有 8 列。1 位元組是 2 的 8 次方，也就是 256 種。PWM 的平均電壓等於電源電壓乘以開啟時間的比例。風扇電源 5 V，開啟 60% 的時間，平均約 5 × 0.6 = 3 V。",
   "The number of bits sets the number of combinations. 3 inputs give 2 × 2 × 2 = 8, so the truth table has 8 rows. A byte has 2 to the power of 8, or 256. With PWM, the average voltage is the supply voltage multiplied by the share of time it's on. For a 5 V fan supply that is on 60% of the time, the average is about 5 × 0.6 = 3 V."
  ],
  "cards": [
   [
    [
     "位元與位元組",
     "Bit and byte"
    ],
    [
     "1 位元組可以表示幾種組合？",
     "How many combinations can a byte represent?"
    ],
    [
     "8 個位元，每個有 0 和 1 兩種，共 256 種。",
     "It has 8 bits, each either 0 or 1, which gives 256 combinations."
    ]
   ],
   [
    [
     "邏輯準位",
     "Logic level"
    ],
    [
     "2.9 伏特算 1 還是 0？",
     "Is 2.9 volts a 1 or a 0?"
    ],
    [
     "在本產品中，高於 2.0 伏特算 1。換一顆晶片，要重新查規格。",
     "In this product, anything above 2.0 volts is a 1. For another chip, check its data sheet."
    ]
   ],
   [
    [
     "AND 與 OR",
     "AND and OR"
    ],
    [
     "「濃度過高，而且感測器正常」用哪一個？",
     "Which one fits “the level is high and the sensor is working”?"
    ],
    [
     "用 AND，2 個條件都成立才算。只要 1 個成立就算的是 OR。",
     "AND, because both conditions must be true. With OR, one is enough."
    ]
   ],
   [
    [
     "真值表",
     "Truth table"
    ],
    [
     "怎麼確認規則沒有漏洞？",
     "How do you check that no case is missing?"
    ],
    [
     "列出每一種輸入組合和結果。3 個輸入就有 8 列，一列都不能空著。",
     "List the result for every combination of inputs. 3 inputs need 8 rows, and none may be blank."
    ]
   ],
   [
    [
     "記憶與狀態",
     "Memory and state"
    ],
    [
     "濃度 900，風扇該開還是該關？",
     "The level is 900. Should the fan be on or off?"
    ],
    [
     "要看它原本的狀態。產品必須記得風扇現在是開還是關。",
     "It depends on what the fan was doing. The product has to remember whether it was on or off."
    ]
   ],
   [
    [
     "微控制器與韌體",
     "Microcontroller and firmware"
    ],
    [
     "改風扇的門檻，一定要換零件嗎？",
     "Must you change a part to change the fan's threshold?"
    ],
    [
     "通常改韌體就可以，但還是要管控版本並重新測試。",
     "Usually a firmware change is enough, but you still need version control and new tests."
    ]
   ],
   [
    [
     "PWM",
     "PWM"
    ],
    [
     "怎麼讓風扇轉慢一點？",
     "How can the fan run more slowly?"
    ],
    [
     "快速開關，縮短開啟時間的比例，平均功率就會降低。前提是風扇支援這種控制。",
     "Switch it rapidly and shorten the share of time it's on, which lowers the average power. The fan must support this kind of control."
    ]
   ],
   [
    [
     "遲滯",
     "Hysteresis"
    ],
    [
     "為什麼開和關要用不同的門檻？",
     "Why use different thresholds for on and off?"
    ],
    [
     "避免讀值在門檻附近跳動時，產品一直切換。",
     "It stops the product from switching back and forth when readings hover near a threshold."
    ]
   ]
  ],
  "terms": [
   [
    "韌體~Firmware",
    "裝在產品裡、控制硬體的程式。~The program inside a product that controls its hardware."
   ],
   [
    "位元與位元組~Bit and byte",
    "一個 0 或 1 是 1 位元，8 個位元是 1 位元組。~A single 0 or 1 is a bit. 8 bits make a byte."
   ],
   [
    "邏輯閘~Logic gate",
    "依規則把輸入的 0 和 1 變成一個輸出的電路，例如 AND、OR、NOT。~A circuit that turns input 0s and 1s into one output by a rule, such as AND, OR or NOT."
   ],
   [
    "真值表~Truth table",
    "列出所有輸入組合和對應結果的表。~A table of every input combination and its result."
   ],
   [
    "門檻~Threshold",
    "產品做決定的界線，例如 1,000 ppm。英文和閾值電壓一樣用 threshold，但這裡是產品設定，不是元件特性。~The level at which the product acts, such as 1,000 ppm. This is a product setting, not the threshold voltage of a transistor."
   ],
   [
    "遲滯~Hysteresis",
    "開和關用不同的門檻，中間維持原狀，避免反覆切換。~Using different thresholds to turn on and off, with no change in between. It prevents repeated switching."
   ],
   [
    "記憶~Memory",
    "能保存先前狀態的電路。~Circuits that hold a previous state."
   ],
   [
    "時脈~Clock",
    "讓各部分照同樣步調工作的固定節拍訊號。~A regular signal that keeps every part working in step."
   ],
   [
    "脈波寬度調變~Pulse-width modulation (PWM)",
    "很快地開關，用開啟時間的比例來控制平均功率。~Switching very quickly and controlling average power by the share of time spent on."
   ]
  ],
  "quiz": [
   {
    "q": [
     "4 個位元可以表示幾種組合？",
     "How many combinations can 4 bits represent?"
    ],
    "p": [
     [
      "8 種",
      "8"
     ],
     [
      "4 種",
      "4"
     ],
     [
      "16 種",
      "16"
     ]
    ],
    "ans": 2,
    "key": [
     "2 × 2 × 2 × 2 = 16。",
     "2 × 2 × 2 × 2 = 16."
    ]
   },
   {
    "q": [
     "需求：「門關好，而且水位足夠，才能啟動。」用哪一種邏輯？",
     "“Start only if the door is closed and there is enough water.” Which logic is this?"
    ],
    "p": [
     [
      "AND",
      "AND"
     ],
     [
      "OR",
      "OR"
     ],
     [
      "NOT",
      "NOT"
     ]
    ],
    "ans": 0,
    "key": [
     "2 個條件都要成立，所以用 AND。",
     "Both conditions must be true, so it's AND."
    ]
   },
   {
    "q": [
     "規則是「（濃度過高 AND 感測器正常）OR 手動開啟」。濃度過高、感測器故障、沒有按手動鍵時，風扇會怎樣？",
     "The rule is “(high level AND sensor working) OR manual on”. The level reads high, the sensor has failed and nobody has pressed the button. What does the fan do?"
    ],
    "p": [
     [
      "開啟，因為濃度過高",
      "It turns on, because the level is high"
     ],
     [
      "不開啟",
      "It stays off"
     ],
     [
      "每隔幾秒開關一次，因為條件互相矛盾",
      "It switches every few seconds, because the conditions conflict"
     ]
    ],
    "ans": 1,
    "key": [
     "AND 的 2 個條件只成立 1 個，手動也沒開，所以結果是 0。這樣安不安全，要由團隊決定。",
     "Only one of the 2 AND conditions is true and the manual button is off, so the result is 0. The team must decide whether that is safe."
    ]
   },
   {
    "q": [
     "有 3 個輸入的規則，完整的真值表要有幾列？",
     "How many rows does a complete truth table need for 3 inputs?"
    ],
    "p": [
     [
      "8 列",
      "8"
     ],
     [
      "6 列",
      "6"
     ],
     [
      "9 列",
      "9"
     ]
    ],
    "ans": 0,
    "key": [
     "每個輸入有 2 種可能，2 × 2 × 2 = 8。",
     "Each input has 2 possible values, so 2 × 2 × 2 = 8."
    ]
   },
   {
    "q": [
     "達到 1,000 ppm 開風扇，降到 800 ppm 關風扇。風扇原本開著，現在讀值是 900。風扇會怎樣？",
     "The fan turns on at 1,000 ppm and off at 800 ppm. It is already on and the reading is now 900. What happens?"
    ],
    "p": [
     [
      "關閉，因為已經低於 1,000 ppm，不需要再換氣",
      "It turns off, because the level is below 1,000 ppm"
     ],
     [
      "進入錯誤狀態",
      "It goes into an error state"
     ],
     [
      "繼續開著",
      "It stays on"
     ]
    ],
    "ans": 2,
    "key": [
     "900 在兩個門檻之間，所以維持原本的狀態。",
     "900 lies between the 2 thresholds, so the fan keeps its current state."
    ]
   },
   {
    "q": [
     "風扇電源是 5 V，PWM 開啟 40% 的時間。平均電壓大約多少？",
     "The fan supply is 5 V and PWM keeps it on for 40% of the time. What is the approximate average voltage?"
    ],
    "p": [
     [
      "3 V",
      "3 V"
     ],
     [
      "2 V",
      "2 V"
     ],
     [
      "4 V",
      "4 V"
     ]
    ],
    "ans": 1,
    "key": [
     "5 × 0.4 = 2 V。實際能不能用這種方式調速，要看風扇規格。",
     "5 × 0.4 = 2 V. Whether the fan can be controlled this way depends on its specification."
    ]
   },
   {
    "q": [
     "微控制器的輸出是 3.3 V。它能被判讀成「1」，就代表能讓替代電晶體完全導通嗎？",
     "A microcontroller's output is 3.3 V. It counts as a 1. Does that mean it will turn the replacement transistor fully on?"
    ],
    "p": [
     [
      "能，因為 1 就代表開",
      "Yes, because 1 means on"
     ],
     [
      "能，只要 3.3 V 高於 2.0 V，所有電晶體都會完全導通",
      "Yes, any transistor is fully on once the signal is above 2.0 V"
     ],
     [
      "不一定，兩者的條件不同",
      "Not necessarily, because the conditions differ"
     ]
    ],
    "ans": 2,
    "key": [
     "邏輯準位只決定晶片怎麼判讀訊號。電晶體是否完全導通，要看它自己的規格。",
     "Logic levels only decide how a chip reads a signal. Whether a transistor is fully on depends on its own specification."
    ]
   },
   {
    "q": [
     "下列哪一句需求最清楚？",
     "Which requirement is clearest?"
    ],
    "p": [
     [
      "濃度達 1,000 ppm 時開啟，降到 800 ppm 時關閉",
      "Turn on at 1,000 ppm and turn off at 800 ppm"
     ],
     [
      "空氣品質不好的時候，風扇要能夠聰明地自動開啟",
      "The fan should turn on intelligently when the air quality is poor"
     ],
     [
      "濃度過高時開啟，正常時關閉",
      "Turn on when the level is too high and off when it is normal"
     ]
    ],
    "ans": 0,
    "key": [
     "有明確的開始與停止條件，才能實作和測試。還要另外寫清楚異常時的處理。",
     "Clear start and stop conditions can be built and tested. You still need to say what happens if something fails."
    ]
   }
  ],
  "task": {
   "title": "把需求寫清楚~Close the gaps",
   "intro": [
    "目前的需求只有一句：「二氧化碳太高時，風扇自動開啟。」韌體團隊 2 天後要開始修改，請你先補完需求。團隊建議的規則如下。~The current requirement is one line: “When carbon dioxide is too high, the fan turns on automatically.” The firmware team starts work in 2 days, so complete the requirement first. The team suggests this rule:",
    "風扇 =（濃度過高 AND 感測器正常）OR 手動開啟~Fan = (high level AND sensor working) OR manual on"
   ],
   "tables": [
    {
     "title": "",
     "rows": [
      [
       "列~Row",
       "濃度過高~High level",
       "感測器正常~Sensor working",
       "手動開啟~Manual on",
       "風扇~Fan"
      ],
      [
       "1",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "2",
       "0",
       "0",
       "1",
       "?"
      ],
      [
       "3",
       "0",
       "1",
       "0",
       "0"
      ],
      [
       "4",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "5",
       "1",
       "0",
       "0",
       "?"
      ],
      [
       "6",
       "1",
       "0",
       "1",
       "1"
      ],
      [
       "7",
       "1",
       "1",
       "0",
       "?"
      ],
      [
       "8",
       "1",
       "1",
       "1",
       "1"
      ]
     ]
    }
   ],
   "steps": [
    "填完 3 個空格。~Fill in the 3 missing results.",
    "第 5 列的結果可以接受嗎？說明風險，並提出處理方式。~Is the result in row 5 acceptable? Explain the risk and suggest what to do.",
    "寫出開啟與停止的條件，讓風扇不會反覆切換。~Write start and stop conditions that keep the fan from switching repeatedly.",
    "再找 2 種需求沒寫到的情況。~Find 2 more situations the requirement doesn't cover.",
    "為你的需求寫 2 個測試項目，要有輸入與預期結果。~Write 2 test cases for your requirement, each with inputs and an expected result."
   ],
   "hints": [
    "一列一列代入規則。先看 AND，再看 OR。~Work through the rule row by row. Do AND first, then OR.",
    "感測器故障時，讀值還可信嗎？使用者怎麼知道出了問題？~When the sensor fails, can you trust the reading? How will the user know something is wrong?",
    "開始與停止用不同的門檻，並寫清楚中間該怎麼做。~Use different thresholds to start and stop, and say what happens in between.",
    "測試項目要寫起始狀態。讀值同樣是 900，風扇原本開著或關著，結果就不同。~State the starting condition in each test. At a reading of 900, the result depends on whether the fan was already on."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~The question in the meeting",
   "從哪裡看起~Where to look",
   "基礎：怎麼讀規格書~The basics: how to read a data sheet",
   "IC 與封裝~ICs and packages",
   "每一顆都不一樣，溫度也會改變它~No two parts are alike, and temperature changes them",
   "回到案例~Back to the case",
   "帶回會議室~Take it to the meeting",
   "動手算算看~Work it out"
  ],
  "body": [
   "5 台樣機都裝上替代料，每台啟動 10 次，50 次全部成功。採購說：「測了 50 次都沒問題，可以下單了吧？」接著試產 40 台，在 10°C 的房間裡，有 3 台風扇轉不起來。3 個工作日後要決定：等原料、改電路，還是另找料？",
   "5 prototypes were fitted with the replacement part. Each was started 10 times, and all 50 starts worked. “50 tests and no problems,” says purchasing. “Can we order now?” Then came a pilot run of 40 units. In a room at 10°C, 3 fans wouldn't start. In 3 working days you must decide: wait for the original part, change the circuit or find another part?",
   "先把兩次測試並排。樣機是 5 台、25°C。試產是 40 台、10°C。台數不同，溫度也不同，所以不能只看成功次數。再回到規格書，確認廠商保證到什麼條件。最後才比較方案。",
   "Put the 2 tests side by side. The prototypes were 5 units at 25°C. The pilot was 40 units at 10°C. Both the number of units and the temperature changed, so counting successes isn't enough. Then go back to the data sheet and see what the manufacturer guarantees. Only then compare the options.",
   "規格書（data sheet）先看 4 個地方。絕對最大額定值（absolute maximum ratings）是不能超過的極限，不是建議使用的條件。建議操作條件（recommended operating conditions）才是正常使用的範圍。接著看最小、典型、最大 3 欄，典型值（typical value）不是保證。最後看每一行的測試條件和註腳。版本和日期也要記下來，因為規格書會更新。",
   "Check 4 places in a data sheet. Absolute maximum ratings are limits you mustn't exceed, not recommended conditions. Recommended operating conditions show the normal range. Then look at the minimum, typical and maximum columns. A typical value isn't a guarantee. Finally, read the test conditions and footnotes for each line. Note the revision and date too, because data sheets get updated.",
   "積體電路（IC）把許多電晶體和其他元件做在一小片晶片上，再裝進封裝（package）。封裝提供腳位、保護和散熱。同一種封裝裡，可以裝完全不同的晶片。所以「外形和腳位相同」只代表焊得上去，不代表電氣特性、溫度範圍和可靠度也相同。",
   "An integrated circuit (IC) puts many transistors and other components on a small chip, which is then placed in a package. The package provides the pins, protection and a path for heat. Completely different chips can come in the same package. So “same package and pins” means the part can be soldered on. It doesn't mean the electrical behaviour, temperature range or reliability is the same.",
   "同型號的元件也有個體差異（part-to-part variation），所以規格寫的是範圍。替代料的閾值電壓在 2.0 到 4.0 伏特之間，產品只給 3.3 伏特。閾值 2.2 伏特的可能還行，3.8 伏特的根本還沒導通，但兩顆都是合格品。溫度降低時，閾值電壓還會升高。設計要用最差的組合來檢查，不能只用典型值。電源也要算進去：如果電源降到一般下限 4.75 伏特，連正常樣機的風扇也只得到 4.75 − 0.15 = 4.60 伏特，只比需要的 4.5 伏特多 0.10 伏特。",
   "Parts with the same number still vary, so specifications give a range. The replacement's threshold can be anywhere from 2.0 to 4.0 volts, and the product supplies only 3.3. A part at 2.2 volts may work. One at 3.8 volts hasn't even started to conduct. Yet both meet the specification. Threshold also rises as temperature falls. A design has to be checked against the worst combination, not the typical value. Include the supply too. If it drops to its usual minimum of 4.75 volts, even a good prototype's fan gets only 4.75 − 0.15 = 4.60 volts, just 0.10 above the 4.5 it needs.",
   "50 次成功，其實只測了 5 台。同一台再測 10 次，也看不出別台的差異。3 台異常機中，有 1 台的電晶體用掉 1.2 伏特。5 伏特減掉 1.2，風扇只得到 3.8 伏特，低於啟動需要的 4.5 伏特。「低溫讓閾值升高」是合理的假說（hypothesis），但還沒證實。原料沒在 10°C 測過，那 40 台也沒在 25°C 測過，異常機的閾值電壓也還沒量。",
   "Those 50 successes came from only 5 units. Starting the same unit 10 times tells you nothing about the others. One of the 3 failed units lost 1.2 volts across the transistor. 5 minus 1.2 leaves the fan only 3.8 volts. It needs 4.5 to start. “Low temperature raised the threshold” is a reasonable hypothesis, but it isn't confirmed. Nobody has tested the original part at 10°C or those 40 units at 25°C, and nobody has measured the threshold of the failed parts.",
   "把問題分開問。硬體：「控制電路沒改，新料的閾值和保證條件比對過了嗎？3.3 伏特、10°C 時，最差的一顆能不能啟動風扇？」品質：「要測幾台、幾個批次，標準是什麼？」採購：「原料的交期有書面確認嗎？」業務：「客戶的出貨日有沒有彈性？」替代料要經過核准，也要更新 BOM、檢驗標準和庫存，跟單元 1 的工程變更一樣。技術主管核准料，專案主管重排時程。",
   "Ask each team its own question. Hardware: “The control circuit hasn't changed. Have we compared the new part's threshold and guaranteed condition? At 3.3 volts and 10°C, will the worst part still start the fan?” Quality: “How many units, from how many batches, and against what standard?” Purchasing: “Do we have the original part's delivery date in writing?” Sales: “Is there any flexibility in the customer's date?” A replacement needs approval. It also means updating the BOM, the inspection standard and stock, just like the engineering change in lesson 1. The technical lead approves the part. The project lead reschedules the work.",
   "試產的比例是 3 ÷ 40 = 7.5%。假設每台出問題的機率真的是 7.5%，而且互不影響，那麼抽 5 台全部正常的機率是 0.925 × 0.925 × 0.925 × 0.925 × 0.925，約 68%。也就是說，即使有這個問題，5 台樣機仍有大約 2/3 的機會完全看不出來。這是教學估算，因為兩次測試的溫度並不相同。",
   "In the pilot, 3 ÷ 40 = 7.5% failed. Suppose each unit really has a 7.5% chance of failing, independent of the others. The chance that 5 units all work is 0.925 × 0.925 × 0.925 × 0.925 × 0.925, or about 68%. So even with this problem, 5 prototypes would show nothing about 2/3 of the time. This is a teaching estimate, because the 2 tests were run at different temperatures."
  ],
  "cards": [
   [
    [
     "絕對最大額定值",
     "Absolute maximum rating"
    ],
    [
     "可以把它當作平常使用的目標嗎？",
     "Can you treat it as a normal operating target?"
    ],
    [
     "不行。它是不能超過的極限，平常要用建議操作條件。",
     "No. It's a limit you mustn't exceed. For normal use, follow the recommended operating conditions."
    ]
   ],
   [
    [
     "典型值",
     "Typical value"
    ],
    [
     "典型值算得過，為什麼還不夠？",
     "The typical value works. Why isn't that enough?"
    ],
    [
     "典型值不是保證。量產會遇到範圍兩端的元件，要用最小值和最大值檢查。",
     "A typical value isn't a guarantee. Production will include parts at both ends of the range, so check the minimum and maximum."
    ]
   ],
   [
    [
     "封裝",
     "Package"
    ],
    [
     "同樣的外形，裡面一樣嗎？",
     "Same shape outside. Same chip inside?"
    ],
    [
     "不一定。封裝只提供腳位、保護和散熱，裡面的晶片可以完全不同。",
     "Not necessarily. The package only provides pins, protection and a path for heat. The chip can be completely different."
    ]
   ],
   [
    [
     "個體差異",
     "Part-to-part variation"
    ],
    [
     "都是合格品，為什麼表現不同？",
     "All the parts passed. Why do they behave differently?"
    ],
    [
     "規格允許一個範圍。範圍內的每一顆都合格，但在你的條件下可能一顆能用、一顆不能用。",
     "The specification allows a range. Every part inside it passes, but under your conditions one may work and another may not."
    ]
   ],
   [
    [
     "最差條件",
     "Worst case"
    ],
    [
     "設計檢查時，要用哪一組數值？",
     "Which values should a design check use?"
    ],
    [
     "用對產品最不利的組合，例如最高的閾值、最低的控制電壓和最低的溫度。",
     "The combination that is hardest on the product, such as the highest threshold, the lowest control voltage and the lowest temperature."
    ]
   ],
   [
    [
     "樣本數與測試次數",
     "Sample size and test count"
    ],
    [
     "5 台各測 10 次，等於測了 50 台嗎？",
     "5 units tested 10 times each. Is that the same as 50 units?"
    ],
    [
     "不等於。重複測試看的是同一台穩不穩定，台數才看得出每台的差異。",
     "No. Repeating a test shows whether one unit is consistent. You need more units to see how they differ."
    ]
   ],
   [
    [
     "替代料核准",
     "Replacement approval"
    ],
    [
     "誰可以決定換料？",
     "Who can approve a replacement part?"
    ],
    [
     "由技術主管依證據核准。PM 和 PjM 負責找齊資料、時程和影響範圍。",
     "The technical lead approves it on the evidence. The PM and project manager gather the data, schedule and impact."
    ]
   ],
   [
    [
     "假說與證據",
     "Hypothesis and evidence"
    ],
    [
     "低溫時出問題，就是低溫造成的嗎？",
     "It failed when cold. Did the cold cause it?"
    ],
    [
     "還不能確定。要在其他條件都相同時，只改變溫度來比較。",
     "Not proven yet. Change only the temperature, keep everything else the same and compare."
    ]
   ]
  ],
  "terms": [
   [
    "規格書~Data sheet",
    "廠商說明元件特性、極限和測試條件的文件。~The manufacturer's document giving a part's characteristics, limits and test conditions."
   ],
   [
    "絕對最大額定值~Absolute maximum ratings",
    "不能超過的極限，超過可能損壞，不是建議的使用條件。~Limits you mustn't exceed, or the part may be damaged. They aren't recommended conditions."
   ],
   [
    "建議操作條件~Recommended operating conditions",
    "廠商建議的正常使用範圍。~The normal range the manufacturer recommends."
   ],
   [
    "典型值~Typical value",
    "一般情況下常見的數值，不是保證。~A value seen in ordinary conditions. It isn't a guarantee."
   ],
   [
    "測試條件~Test conditions",
    "廠商得到這個數值時的電壓、電流和溫度。條件不同，數值也會不同。~The voltage, current and temperature behind a stated value. Change them and the value changes."
   ],
   [
    "積體電路~Integrated circuit (IC)",
    "把許多電晶體和其他元件做在同一片晶片上。~Many transistors and other components made on one chip."
   ],
   [
    "封裝~Package",
    "包住晶片的外殼，提供腳位、保護和散熱。~The case around a chip. It provides pins, protection and a path for heat."
   ],
   [
    "個體差異~Part-to-part variation",
    "同型號的每一顆，特性都略有不同。~The small differences between parts with the same number."
   ],
   [
    "替代料~Replacement part",
    "用來取代原料的另一顆料，要經過核准才能使用。~A different part used in place of the original. It needs approval first."
   ],
   [
    "試產~Pilot run",
    "量產前先小量生產，用來發現問題。~A small production run before mass production, used to find problems."
   ],
   [
    "假說~Hypothesis",
    "合理但還沒證實的解釋。~A reasonable explanation that hasn't been confirmed."
   ]
  ],
  "quiz": [
   {
    "q": [
     "規格書寫「絕對最大額定電壓 20 V」。產品設計成平常使用 20 V，合適嗎？",
     "The data sheet lists an absolute maximum of 20 V. Is it sensible to run the product at 20 V all the time?"
    ],
    "p": [
     [
      "不合適，那是極限，不是操作條件",
      "No, that is a limit, not an operating condition"
     ],
     [
      "合適，因為沒有超過廠商規定的數字",
      "Yes, because it doesn't exceed the manufacturer's figure"
     ],
     [
      "合適，只要溫度低一點",
      "Yes, as long as it's kept cool"
     ]
    ],
    "ans": 0,
    "key": [
     "極限值沒有留下任何餘裕。平常使用要看建議操作條件。",
     "Running at the limit leaves no margin. For normal use, follow the recommended operating conditions."
    ]
   },
   {
    "q": [
     "替代料的閾值電壓是 2.0–4.0 V，產品的控制電壓是 3.3 V。一顆閾值 3.8 V 的料會怎樣？",
     "The replacement's threshold is 2.0–4.0 V and the product supplies 3.3 V. What happens with a part whose threshold is 3.8 V?"
    ],
    "p": [
     [
      "不合格，應該退貨",
      "It is out of specification and should be returned"
     ],
     [
      "合格，但在這個產品裡可能無法導通",
      "It meets the specification but may not conduct in this product"
     ],
     [
      "合格，所以一定能正常使用",
      "It meets the specification, so it will certainly work"
     ]
    ],
    "ans": 1,
    "key": [
     "3.8 V 在規格範圍內，是合格品。問題在產品的控制電壓不夠。",
     "3.8 V is within the range, so the part is good. The product's control voltage is too low for it."
    ]
   },
   {
    "q": [
     "5 台樣機各啟動 10 次，全部成功。最恰當的結論是什麼？",
     "5 prototypes each start 10 times without failure. What is the best conclusion?"
    ],
    "p": [
     [
      "50 台都沒有問題",
      "50 units have no problem"
     ],
     [
      "量產的不良率是 0%，可以直接下單",
      "The failure rate in production is 0%, so you can order"
     ],
     [
      "這 5 台在該測試條件下沒有失敗",
      "These 5 units didn't fail under those test conditions"
     ]
    ],
    "ans": 2,
    "key": [
     "結論只能說到測過的台數和條件。",
     "You can only speak for the units and conditions you tested."
    ]
   },
   {
    "q": [
     "試產 40 台，有 3 台異常。比例是多少？",
     "In a pilot run of 40 units, 3 failed. What percentage is that?"
    ],
    "p": [
     [
      "3%",
      "3%"
     ],
     [
      "7.5%",
      "7.5%"
     ],
     [
      "13.3%",
      "13.3%"
     ]
    ],
    "ans": 1,
    "key": [
     "3 ÷ 40 = 0.075，也就是 7.5%。",
     "3 ÷ 40 = 0.075, or 7.5%."
    ]
   },
   {
    "q": [
     "若每台有 10% 的機率出問題，而且互不影響，5 台全部正常的機率約是多少？",
     "If each unit has a 10% chance of failing, independent of the others, what is the approximate chance that all 5 work?"
    ],
    "p": [
     [
      "90%",
      "90%"
     ],
     [
      "50%",
      "50%"
     ],
     [
      "59%",
      "59%"
     ]
    ],
    "ans": 2,
    "key": [
     "0.9 連乘 5 次約為 0.59。所以少量樣機全部正常，不代表沒有問題。",
     "Multiply 0.9 by itself 5 times and you get about 0.59. A few good prototypes don't prove there is no problem."
    ]
   },
   {
    "q": [
     "樣機在 25°C 正常，試產機在 10°C 有 3 台異常。要確認是不是溫度造成的，最好先做什麼？",
     "Prototypes worked at 25°C, but 3 pilot units failed at 10°C. What is the best first step to check whether temperature is the cause?"
    ],
    "p": [
     [
      "讓同一批試產機在 25°C 和 10°C 各測一次",
      "Test the same pilot units at both 25°C and 10°C"
     ],
     [
      "把 3 台異常機換掉，再出貨其他 37 台",
      "Replace the 3 failed units and ship the other 37"
     ],
     [
      "再做 5 台新樣機，在 25°C 測試",
      "Build 5 new prototypes and test them at 25°C"
     ]
    ],
    "ans": 0,
    "key": [
     "同一批機器，只改變溫度，才能看出溫度的影響。",
     "Use the same units and change only the temperature. That shows its effect."
    ]
   },
   {
    "q": [
     "供應商說兩顆料「封裝相同」。這能證明什麼？",
     "The supplier says the 2 parts have “the same package”. What does that prove?"
    ],
    "p": [
     [
      "電氣特性相同",
      "Their electrical behaviour is the same"
     ],
     [
      "裝得上同一個位置",
      "They fit the same position on the board"
     ],
     [
      "可靠度與溫度範圍都相同，可以直接替換",
      "Their reliability and temperature range match, so they're interchangeable"
     ]
    ],
    "ans": 1,
    "key": [
     "封裝只說明外形與腳位。其他特性要另外查證。",
     "A package describes only the shape and pins. Everything else needs checking."
    ]
   },
   {
    "q": [
     "硬體主管核准替代料後，專案還要做什麼？",
     "The hardware lead approves the replacement. What else must the project do?"
    ],
    "p": [
     [
      "更新 BOM、檢驗標準，並決定生效點",
      "Update the BOM and inspection standard, and set the effective point"
     ],
     [
      "不需要再做任何事，因為技術已經核准了",
      "Nothing, because the technical approval is complete"
     ],
     [
      "把舊的測試紀錄刪除",
      "Delete the old test records"
     ]
    ],
    "ans": 0,
    "key": [
     "換料也是工程變更。工廠要知道從哪一批開始用新料。",
     "Changing a part is an engineering change. The factory needs to know which batch starts using it."
    ]
   }
  ],
  "task": {
   "title": "換料決策備忘錄~The replacement decision memo",
   "intro": [
    "3 個工作日後要開審查會。首批 10,000 台答應客戶在 8 週後出貨。請你寫一頁備忘錄，建議採用哪個方案。這份備忘錄占課程總分 30%。~The review is in 3 working days. You've promised the customer 10,000 units in 8 weeks. Write a one-page memo recommending an option. The memo counts for 30% of the final mark."
   ],
   "tables": [
    {
     "title": "測試結果~Test results",
     "rows": [
      [
       "料件與溫度~Part and temperature",
       "風扇未啟動~Fans that didn't start"
      ],
      [
       "替代料，25°C~Replacement at 25°C",
       "5 台中 0 台，每台測 10 次~0 of 5 units, 10 starts each"
      ],
      [
       "替代料，10°C~Replacement at 10°C",
       "40 台中 3 台~3 of 40 units"
      ],
      [
       "原料，10°C~Original at 10°C",
       "還沒測試~Not tested"
      ],
      [
       "試產的 40 台，25°C~The 40 pilot units at 25°C",
       "還沒測試~Not tested"
      ]
     ]
    },
    {
     "title": "3 個方案~3 options",
     "rows": [
      [
       "方案~Option",
       "預估時程（含驗證）~Estimated time, including tests",
       "預估費用~Estimated cost",
       "已知風險~Known risk"
      ],
      [
       "A 等原料~Wait for the original",
       "12 週~12 weeks",
       "不增加料費~No extra part cost",
       "比承諾晚 4 週，交期還沒有書面確認~4 weeks late, date not confirmed in writing"
      ],
      [
       "B 用替代料並修改控制電路~Use the replacement and change the control circuit",
       "6 週~6 weeks",
       "工程與重測 NT$60,000~NT$60,000 for engineering and tests",
       "要改電路板，低溫表現待驗證~Needs a new board, low-temperature results pending"
      ],
      [
       "C 另找在 2.5 V 或 3.3 V 有保證規格的料~Find a part guaranteed at 2.5 V or 3.3 V",
       "4 週~4 weeks",
       "每顆 NT$4，比原料多 NT$1~NT$4 each, NT$1 more than the original",
       "還沒選定料號與供應商~Part and supplier not yet chosen"
      ]
     ]
    }
   ],
   "steps": [
    "事實：目前知道什麼？寫出台數、溫度與結果。~Facts: what do you know? State the units, temperature and results.",
    "資料缺口：還缺哪 3 項資料？~Data gaps: which 3 pieces of information are missing?",
    "分類：分清楚事實、假說與假設，各舉 1 個例子。~Classification: separate facts, hypotheses and assumptions, with 1 example of each.",
    "驗證計畫：下一步測什麼？怎樣算通過？~Test plan: what will you test next, and what counts as a pass?",
    "時程與建議：建議哪個方案？備案是什麼？~Schedule and recommendation: which option, and what is the fallback?",
    "權責：誰核准料、誰核准時程、誰通知客戶？~Responsibilities: who approves the part, who approves the schedule and who tells the customer?"
   ],
   "hints": [
    "分清楚台數和次數。5 台各測 10 次，仍然只有 5 台。~Separate units from tests. 5 units tested 10 times each are still only 5 units.",
    "兩次測試有幾項條件不同？驗證計畫一次只改變一項。~How many conditions differed between the 2 tests? Change only one at a time in your test plan.",
    "事實可以查證，假說等待驗證，假設是估算的前提。~Facts can be checked, hypotheses need testing and assumptions support an estimate.",
    "每個方案都有風險。寫明檢查日期、備案，以及誰承擔風險。~Every option carries risk. Give a checkpoint date, a fallback and who accepts the risk.",
    "PM 和專案經理可以建議，但料件由技術主管核准。~The PM and project manager can recommend, but the technical lead approves the part."
   ]
  }
 }
];
