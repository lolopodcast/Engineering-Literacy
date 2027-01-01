"use strict";
const meta={
 "code": "EC01",
 "store": "el.ec.integration.03",
 "number": "01",
 "film": "https://youtu.be/6ZZEsR9hIvA",
 "animation": "../animation/Preview.html",
 "title": "電路學~Electrical Circuits",
 "lead": "從 5 個工作問題開始~5 questions for your next review",
 "intro": "展示時，螢幕突然暗了，裝置自己重新開機。3 個工作日後要開審查會。身為產品或專案經理，你會先問工程師什麼？~The screen goes dark during a demo. The device restarts on its own. With 3 working days until the review, what would you ask the engineers as a product or project manager?",
 "coverAlt": "桌上型環境監測器，螢幕顯示溫度與濕度。~Desktop environmental monitor showing temperature and humidity.",
 "caseTitle": "裝置為什麼會自己重新開機？~Why did the device restart on its own?",
 "caseIntro": "你負責一台能顯示室內環境資訊的小裝置。展示時，螢幕暗了一下，裝置接著自己重新開機。3 個工作日後要開審查會。先讀團隊交給你的資料，想想還需要問什麼。~Your environmental monitor briefly goes dark and restarts on its own during a demonstration. The review is in 3 working days. Read the team’s records and consider what to ask next.",
 "terms": [
  "SI · International System of Units · 國際單位制",
  "DC · Direct current · 直流",
  "AC · Alternating current · 交流",
  "RC · Resistor–capacitor · 電阻電容",
  "RMS · Root mean square · 均方根值",
  "CSV · Comma-separated values · 逗號分隔值"
 ],
 "lessons": [
  {
   "name": "讀懂規格~Read ratings",
   "long": "電學基本量與規格判讀~Electrical quantities and ratings",
   "minutes": 90,
   "side": "先看懂標籤，再看數字~Read the label before the figures",
   "caseTitle": "先讀懂 3 份資料~Read the 3 records",
   "case": [
    "產品需求｜要符合什麼？~Requirement · What is needed?",
    "裝置需要 5 伏特的供電，允許 4.75 到 5.25 伏特。一般使用時，預計需要 400 毫安培的電流。~The device needs 5 volts, with an allowed range of 4.75 to 5.25 volts. Normal draw is estimated at 400 milliamperes.",
    "電源標籤｜能提供多少？~Supply label · What can it provide?",
    "標籤寫著 5 伏特、1 安培。1 安培是電源在特定條件下可供應的電流。供應商還沒附上這些條件。~The label reads 5 volts and 1 ampere. The supplier still needs to specify when the supply can deliver 1 ampere.",
    "測試紀錄｜實際量到多少？~Test log · What was measured?",
    "測試員記錄了 0.40 安培，等於 400 毫安培。紀錄沒寫當時的工作模式，也沒寫量的是整台裝置或某個模組。~The tester recorded 0.40 amperes, or 400 milliamperes. The mode and whether the reading covers one module or the whole device are missing."
   ],
   "records": [
    0
   ],
   "fig": 2
  },
  {
   "name": "電流怎麼走~Trace the path",
   "long": "電路結構與基本定律~Circuit structure and laws",
   "minutes": 120,
   "side": "追蹤螢幕的供電路徑~Trace the power path to the display",
   "caseTitle": "電流走哪些路？~Where does current flow?",
   "case": [
    "4 個模組共用同一個電源~4 modules share a supply",
    "電源分成 4 路，分別供電給感測、控制、顯示和無線傳輸模組。電流最後沿著共用的線路回到電源。~The supply feeds 4 branches, one each for the sensor, controller, display and radio. All share a return wire.",
    "一般使用時的電流~Current in normal use",
    "感測 40、控制 120、顯示 180、無線傳輸 60，單位都是毫安培。~Sensor 40, controller 120, display 180 and radio 60, all in milliamperes.",
    "假設 4 個模組同時最忙~If all 4 peak together",
    "感測 60、控制 180、顯示 250、無線傳輸 410，單位都是毫安培。這是估算用的假設。~Sensor 60, controller 180, display 250 and radio 410 milliamperes. Simultaneous peaks are an assumption."
   ],
   "records": [
    0,
    1
   ],
   "fig": 2
  },
  {
   "name": "電夠用嗎？~Enough power?",
   "long": "功率、能量與設計裕度~Power, energy and margins",
   "minutes": 120,
   "side": "還能不能調亮螢幕？~Can the display get brighter?",
   "caseTitle": "調亮螢幕的影響~A brighter display",
   "case": [
    "想讓畫面更亮~A brighter display",
    "顯示模組最忙時會從 250 增加到 310 毫安培。無線傳輸次數也會變成原來的 2 倍。~The display peak rises from 250 to 310 milliamperes. The radio will send data twice as often (×2).",
    "還缺哪些資訊？~What is missing?",
    "我們暫時沿用原本 410 毫安培的無線傳輸峰值。每次傳輸多久？與螢幕最耗電的時段有沒有重疊？一般使用時的需求也還不知道。~For now, assume the radio still peaks at 410 milliamperes. How long does each burst last? Does it overlap peak display use? Revised normal demand is unknown."
   ],
   "records": [
    0,
    1,
    2
   ],
   "fig": 0
  },
  {
   "name": "看懂波形~Read a trace",
   "long": "時間特性與波形判讀~How signals change over time",
   "minutes": 120,
   "side": "放大看這 2 毫秒~Zoom in on those 2 milliseconds",
   "caseTitle": "電壓變化紀錄~Voltage event log",
   "case": [
    "電源端和裝置端的電壓~Supply and device voltages",
    "電源端為 5.00 伏特。裝置端在一般模式量到 4.90 伏特，最忙時穩定後為 4.78 伏特。這些是改設計前的紀錄。~The source is at 5.00 volts. The original device sees 4.90 volts in normal use and 4.78 volts after settling at peak demand.",
    "電壓變化紀錄~Voltage event log",
    "從電壓降到 4.75 伏特開始計時。過了 0.7 毫秒，最低量到 4.65 伏特。到第 2 毫秒才回升到 4.75 伏特。~Start when voltage falls to 4.75 volts. It reaches 4.65 volts at 0.7 milliseconds and returns to 4.75 volts at 2 milliseconds.",
    "還不能確定什麼？~What remains uncertain?",
    "無線傳輸和裝置重新開機的紀錄來自不同系統，兩邊沒有先對時，也還沒取得完整波形與暫態規格。~Radio and restart logs are not synchronised. The full trace and transient limits are missing."
   ],
   "records": [
    0,
    1,
    2,
    3
   ],
   "fig": 3
  },
  {
   "name": "能結案嗎？~Close the issue?",
   "long": "工程證據與問題驗收~Evidence and issue closure",
   "minutes": 150,
   "side": "改善之後，可以結案嗎？~Can we close the issue?",
   "caseTitle": "修改前後的測試~Before and after the changes",
   "case": [
    "修改前｜舊供電零件、舊韌體~First round · Old power component and old firmware",
    "團隊測試了 20 次，其中有 3 次遇到裝置自己重新開機的情況。這裡說的韌體，就是控制裝置運作的程式。~The device restarted on its own in 3 of 20 tests. Firmware is the software that controls the device.",
    "修改後｜新供電零件、新韌體~Second round · New power component and new firmware",
    "換了供電零件，也更新了韌體。團隊又測了 10 次，裝置都沒再自己重新開機。究竟是哪一項改動有幫助？目前還無法判斷。~No restarts were observed in 10 tests. Both the power component and the firmware changed, so we cannot isolate which change helped.",
    "再過 3 個工作日就要審查~Review in 3 working days",
    "請硬體、韌體及測試人員補齊資料。技術主管確認是否符合規格，專案主管決定後續時程。~Ask hardware, firmware and test leads for evidence. Technical leads assess compliance. Project leads decide timing."
   ],
   "records": [
    0,
    1,
    2,
    3,
    4
   ],
   "fig": 2
  }
 ]
};
const course=[
 {
  "heads": [
   "會議上的問題~At the meeting",
   "從哪裡看起？~Where to start",
   "工程師在說什麼？~What the terms mean",
   "回到這台裝置~Back to the device",
   "帶回會議室~At the next review",
   "動手算算看~Work it out"
  ],
  "body": [
   "會議上，工程師說：「電源標示可以供應 1 安培，但裝置只用了 0.40 安培。」數字不一樣，需要重測嗎？先看看標籤和測試紀錄各自代表什麼。",
   "An engineer tells you the supply is rated for 1 ampere, but the device draws only 0.40 amperes. Do you need to repeat the test? First ask what each number means.",
   "先分清楚手上的 3 份資料。產品需求說明裝置需要什麼，電源標籤列出電源在指定條件下能提供什麼，測試紀錄則告訴你當時量到什麼。",
   "Start with the 3 records. The requirements tell you what the device needs. The label tells you what the supply can deliver under specified conditions. The log tells you what the tester measured.",
   "電壓是兩點之間的電位差，單位是伏特（V）。電流表示電荷流動的快慢，單位是安培（A）。標籤上的 5 V 是電源的標示電壓，1 A 則是它在指定條件下能供應的電流。",
   "Voltage is the electrical potential difference between two points, measured in volts (V). Current is the rate of charge flow, measured in amperes (A). The label gives an output voltage of 5 V and a current rating of 1 A under specified conditions.",
   "一般使用時，裝置預計需要 400 毫安培。測試人員記下的 0.40 安培，換算後正好是 400 毫安培。不過，當時裝置可能正在待機。得先查清楚工作模式，才知道能不能拿這筆紀錄來比。",
   "The expected draw in normal use is 400 milliamperes. The log shows 0.40 amperes, which equals 400 milliamperes. But the device might have been on standby. Check the operating mode before comparing the figures.",
   "「當時螢幕有開嗎？量的是整台裝置，還是只有螢幕？」先問清楚這兩件事，再決定要不要補測。",
   "“Was the screen on? Did you measure the whole device or just the display?” Use those answers to decide whether another test is needed.",
   "1 安培等於 1,000 毫安培（mA）。把 400 除以 1,000，就知道 400 mA 等於 0.40 A。再看電壓，5 V ±5% 表示可以比 5 伏特高或低 0.25 伏特（5 × 0.05）。所以容許範圍是 4.75 到 5.25 伏特。",
   "1 ampere equals 1,000 milliamperes (mA). Divide 400 by 1,000 to convert 400 mA to 0.40 A. For a rating of 5 V ±5%, the voltage may differ from 5 volts by 0.25 volts (5 × 0.05) in either direction. The allowed range is 4.75 to 5.25 volts."
  ],
  "extra": "先認得兩個容易混淆的單位。瓦特（W）說明用電有多快，瓦特小時（Wh）說明一段時間總共用多少。穩定直流下，5 伏特乘 0.4 安培就是 2 瓦特，持續 1 小時共用 2 瓦特小時。~Watts (W) measure how fast energy is used. Watt-hours (Wh) measure the total over time. With steady direct current, 5 volts times 0.4 amperes is 2 watts, using 2 watt-hours in 1 hour.",
  "cards": [
   [
    [
     "電壓",
     "Voltage"
    ],
    [
     "看到 5 伏特，還要問什麼？",
     "What else should you ask about 5 volts?"
    ],
    [
     "電壓是兩點間的電位差，單位是伏特（V）。記錄時，請寫清楚量的是哪兩點。",
     "Voltage is the potential difference between two points, measured in volts (V). Name both points."
    ]
   ],
   [
    [
     "電流",
     "Current"
    ],
    [
     "螢幕開啟後，什麼可能增加？",
     "What might increase when the screen turns on?"
    ],
    [
     "電流表示電荷通過的快慢，單位是安培（A）。螢幕開啟後，電流可能增加。",
     "Current measures the rate of charge flow in amperes (A). Switching on a display may increase it."
    ]
   ],
   [
    [
     "電阻",
     "Resistance"
    ],
    [
     "為什麼導線會影響電流？",
     "Why might wiring affect current?"
    ],
    [
     "電阻表示電流通過時受到的阻礙，單位是歐姆（Ω）。在電壓相同的情況下，電阻越大，流過的電流越小。",
     "Resistance is measured in ohms (Ω). For the same voltage, greater resistance means less current."
    ]
   ],
   [
    [
     "功率",
     "Power"
    ],
    [
     "哪個數字表示用電的快慢？",
     "What describes how fast energy is used?"
    ],
    [
     "功率描述用電的快慢，單位是瓦特（W）。想像兩台裝置同時開機，功率高的那台每秒用掉更多能量。",
     "Power measures the rate of energy use in watts (W). A device with higher power uses more energy each second."
    ]
   ],
   [
    [
     "能量",
     "Energy"
    ],
    [
     "怎麼知道 3 小時用了多少電？",
     "How much energy does the device use in 3 hours?"
    ],
    [
     "把用電時間也算進去。持續使用 2 瓦特，3 小時就用了 6 瓦特小時（Wh）。",
     "Include duration. A constant 2 watts over 3 hours uses 6 watt-hours (Wh)."
    ]
   ],
   [
    [
     "標示值與容許範圍",
     "Rated value and tolerance"
    ],
    [
     "標示 5 伏特就得剛好是 5 伏特嗎？",
     "If the label says 5 volts, must the reading be exactly 5 volts?"
    ],
    [
     "5 伏特是標示的目標值。還要看規格允許多少偏差，以及在哪些條件下適用。",
     "5 volts is a nominal target. Check the allowed variation and the conditions that apply."
    ]
   ]
  ],
  "terms": [
   [
    "電壓~Voltage",
    "兩點之間的電位差，單位是伏特（V）。~The difference in electrical potential between 2 points, measured in volts (V)."
   ],
   [
    "電流~Current",
    "電荷流動的快慢，單位是安培（A）。1 安培等於 1,000 毫安培（mA）。~How fast electric charge flows, measured in amperes (A). 1 ampere is 1,000 milliamperes (mA)."
   ],
   [
    "電阻~Resistance",
    "電流通過時受到的阻礙，單位是歐姆（Ω）。~How strongly a part opposes current, measured in ohms (Ω)."
   ],
   [
    "功率~Power",
    "用電的快慢，單位是瓦特（W）。~How fast energy is used, measured in watts (W)."
   ],
   [
    "能量~Energy",
    "一段時間總共用了多少電，常用瓦特小時（Wh）表示。~The total used over a period of time, often given in watt-hours (Wh)."
   ],
   [
    "標示值~Rated value",
    "標籤或規格列出的數值，只在指定條件下成立。~A figure on a label or data sheet. It applies only under the stated conditions."
   ],
   [
    "容許範圍~Tolerance",
    "實際數值可以偏離目標值多少，例如 ±5%。~How far the actual value may differ from the target, such as ±5%."
   ],
   [
    "工作模式~Operating mode",
    "裝置當時在做什麼，例如待機、螢幕開啟或傳送資料。~What the device is doing at the time, such as standing by, showing a screen or sending data."
   ]
  ],
  "quiz": [
   {
    "q": [
     "工程師說要分別記錄電壓和電流。應依序用哪兩個單位？",
     "Which units should you use for voltage and current, in that order?"
    ],
    "p": [
     [
      "A / V",
      "A / V"
     ],
     [
      "V / A",
      "V / A"
     ],
     [
      "W / A",
      "W / A"
     ]
    ],
    "ans": 1,
    "key": [
     "電壓用伏特（V），電流用安培（A）。",
     "Use volts (V) for voltage and amperes (A) for current."
    ]
   },
   {
    "q": [
     "將 500 mA 換算為 A。",
     "Convert 500 mA to A."
    ],
    "p": [
     [
      "0.05 A",
      "0.05 A"
     ],
     [
      "5 A",
      "5 A"
     ],
     [
      "0.5 A",
      "0.5 A"
     ]
    ],
    "ans": 2,
    "key": [
     "1 A 等於 1,000 mA，所以 500 mA 等於 0.5 A。",
     "There are 1,000 mA in 1 A, so 500 mA equals 0.5 A."
    ]
   },
   {
    "q": [
     "記錄用掉多少能量，應該用 W 還是 Wh？",
     "Should energy use be recorded in W or Wh?"
    ],
    "p": [
     [
      "Wh",
      "Wh"
     ],
     [
      "W",
      "W"
     ],
     [
      "A",
      "A"
     ]
    ],
    "ans": 0,
    "key": [
     "用 Wh 記錄耗能。功率維持不變時，把瓦數乘以小時數即可。",
     "Use Wh for energy. For constant power, multiply watts by hours."
    ]
   },
   {
    "q": [
     "穩定直流為 5 V、0.4 A，功率多少？",
     "What is the power at a steady 5 V and 0.4 A DC?"
    ],
    "p": [
     [
      "12.5 W",
      "12.5 W"
     ],
     [
      "0.08 W",
      "0.08 W"
     ],
     [
      "2 W",
      "2 W"
     ]
    ],
    "ans": 2,
    "key": [
     "把電壓乘以電流。5 V × 0.4 A = 2 W。",
     "Multiply voltage by current. 5 V × 0.4 A = 2 W."
    ]
   },
   {
    "q": [
     "5 V ±5% 的下限與上限各是多少？",
     "Find the lower and upper limits for 5 V ±5%."
    ],
    "p": [
     [
      "4.95–5.05 V",
      "4.95–5.05 V"
     ],
     [
      "4.75–5.25 V",
      "4.75–5.25 V"
     ],
     [
      "4.5–5.5 V",
      "4.5–5.5 V"
     ]
    ],
    "ans": 1,
    "key": [
     "5 V 的 5% 是 0.25 V。上下各允許偏差 0.25 V，範圍就是 4.75–5.25 V。",
     "5% of 5 V is 0.25 V. Allowing 0.25 V either way gives 4.75–5.25 V."
    ]
   },
   {
    "q": [
     "測試紀錄寫著 0.40 安培，但沒寫當時在做什麼。能證明這是一般使用時的電流嗎？",
     "The log shows 0.40 amperes without an operating mode. Does that establish normal current?"
    ],
    "p": [
     [
      "否，未記模式",
      "No, mode missing"
     ],
     [
      "是，數字相符",
      "Yes, figures match"
     ],
     [
      "是，低於額定",
      "Yes, below rating"
     ]
    ],
    "ans": 0,
    "key": [
     "不能。紀錄裡沒有寫明當時啟用了哪些功能。",
     "No. The log doesn’t say which features were active."
    ]
   }
  ],
  "task": {
   "title": "你的任務~Your task",
   "intro": [
    "同事說：「量到的數字跟預估一樣，可以通過了吧？」請你回覆同事，並寫出還想確認的 2 件事。~A colleague says the reading matches the estimate. How would you respond? Name 2 things to check."
   ],
   "tables": [],
   "steps": [],
   "hints": [
    "先比較 2 個數字的意思：一個是估計，一個是量到的。~Compare what the 2 figures mean. One is an estimate and the other a reading.",
    "把測試紀錄從頭讀一遍。要重做這次測試，還缺哪些說明？~Read the test log from start to finish. What else would you need to repeat the test?",
    "先肯定相同的部分，再說還缺什麼，並寫明要問誰。~Start with what matches, then say what is missing and who you would ask."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~At the meeting",
   "從哪裡看起？~Where to start",
   "工程師在說什麼？~What the terms mean",
   "回到這台裝置~Back to the device",
   "帶回會議室~At the next review",
   "動手算算看~Work it out"
  ],
  "body": [
   "螢幕熄了，感測器卻還在回報資料。這有可能嗎？先請工程師在圖上指給你看，螢幕和感測器各自從哪裡取電。",
   "The screen is dark, but the sensor is still reporting. Is that possible? Ask the engineer to trace how each part gets power.",
   "從圖上的電源正端出發，沿線經過螢幕，再沿著共用的線路回到負端。這樣走完一圈，就是一條迴路。電流分開或會合的地方叫節點。從節點分出去的路徑叫電路分支，工程師也會說「支路」。這裡只要讀圖，不用動手接線。",
   "Trace the path from the positive terminal through the display and along the shared return to the negative terminal. That complete path is a loop. A junction where current splits or rejoins is a node. Each path leading away from it is a branch. Just follow the diagram. No wiring is needed.",
   "4 個模組分別接在同一對供電點上，這種接法叫並聯。即使切斷螢幕的供電，其他模組仍有各自的供電路徑。假如 2 個元件前後相接，中間沒有分岔，這種接法叫串聯。",
   "All 4 modules connect across the same supply points in parallel. Disconnecting the display leaves the other paths intact. When 2 components connect end to end with no junction in between, they are in series.",
   "一般使用時，整台裝置需要 400 毫安培，螢幕占 180 毫安培。切斷螢幕的供電，若其他模組用電不變，總電流應該降到 220 毫安培。你可以請團隊拿實測值跟這個估計比較。",
   "In normal use the device draws 400 milliamperes, including 180 milliamperes for the display. Disconnecting the display should leave 220 milliamperes if the other modules draw the same current. Ask the team to compare that estimate with the measurement.",
   "「只有螢幕的供電線路中斷，還是大家共用的供電線也有問題？」答案會影響哪些團隊要一起查，也會影響排程。",
   "“Is the fault confined to the display branch, or is the shared supply affected?” The answer tells you who needs to investigate and what work may be delayed.",
   "電阻表示元件阻礙電流的程度，單位是歐姆（Ω）。電阻固定時，用電壓除以電阻就能算出電流。把 2 個 3 Ω 的電阻串聯，總電阻為 6 Ω，接上 6 V 電源，電流為 1 A。改成並聯，每個電阻兩端都有 6 V，各流過 2 A，合計 4 A。",
   "Resistance measures opposition to current in ohms (Ω). For a fixed resistance, divide voltage by resistance to get current. With 2 resistors of 3 Ω each in series, the total is 6 Ω. A 6 V supply gives 1 A. In parallel, each resistor sees 6 V and draws 2 A, for a total of 4 A."
  ],
  "extra": "電流分流後，各路加起來等於原本流進來的電流。電壓也可以分段檢查，像 5 伏特送出，若配線上降了 0.22 伏特，裝置兩端就剩 4.78 伏特。~The currents leaving a junction add up to the current entering it. For voltage, a 5-volt supply with 0.22 volts lost on the wiring leaves 4.78 volts at the device.",
  "cards": [
   [
    [
     "電源和負載",
     "Source and load"
    ],
    [
     "誰提供能量？誰使用能量？",
     "Who supplies energy and who uses it?"
    ],
    [
     "電源供應能量。螢幕、感測器等用電的部分，工程師稱為負載。",
     "The source supplies energy. Parts that use it, such as the display and sensor, are loads."
    ]
   ],
   [
    [
     "節點",
     "Node"
    ],
    [
     "看圖時，怎麼找到電流分開的地方？",
     "Where does the current split?"
    ],
    [
     "沿線找到分岔處，這裡就是幾條供電路徑交會的節點。",
     "Follow the line to a junction. This node connects the branches."
    ]
   ],
   [
    [
     "電路分支與迴路",
     "Branch and loop"
    ],
    [
     "分出去的那條路，本身就是完整的迴路嗎？",
     "Does a branch return to its starting point?"
    ],
    [
     "電路分支連接的是 2 個節點。沿完整路徑回到起點，才叫迴路。",
     "A branch connects 2 nodes. A loop follows a complete path back to its starting point."
    ]
   ],
   [
    [
     "串聯",
     "Series"
    ],
    [
     "2 個元件前後相接，中間沒有分岔，什麼相同？",
     "What stays the same across 2 components connected in series?"
    ],
    [
     "流過 2 個元件的電流相同。如果其中一處斷開，這條路就不通了。",
     "The same current flows through the 2 components. A break anywhere opens the path."
    ]
   ],
   [
    [
     "並聯",
     "Parallel"
    ],
    [
     "為什麼關掉螢幕，感測器還能工作？",
     "Why can the sensor work with the display off?"
    ],
    [
     "它們分別接在同一對供電點上。兩端電壓相同，各有自己的電流路徑。",
     "Both branches share the same voltage, but each has its own current path."
    ]
   ],
   [
    [
     "開路和短路",
     "Open and short"
    ],
    [
     "線路中斷和意外接通有什麼不同？",
     "How do an open and a short differ?"
    ],
    [
     "開路是原本的路徑斷了。短路是意外形成低電阻的路徑，可能造成過大的電流。",
     "An open breaks a path. A short creates a low-resistance connection that may carry excessive current."
    ]
   ],
   [
    [
     "歐姆定律",
     "Ohm’s law"
    ],
    [
     "電阻固定，電壓變成 2 倍，電流呢？",
     "What if the voltage across a fixed resistor increases to 2 times its original value?"
    ],
    [
     "電流也變成 2 倍。要先確認能把這個元件當作固定電阻。",
     "Current also rises to 2 times its original value. Check that a fixed resistance is a good model for the component."
    ]
   ],
   [
    [
     "檢查電流和電壓的加總",
     "Checking current and voltage totals"
    ],
    [
     "讀電路圖時，怎麼檢查數字是否合理？",
     "How can you check a circuit diagram?"
    ],
    [
     "在分岔點，流進和流出的總電流相等。繞一圈，電壓升高和降低的合計應互相抵消。",
     "At a junction, total inflow equals total outflow. Around a loop, voltage rises balance drops."
    ]
   ]
  ],
  "terms": [
   [
    "負載~Load",
    "電路中使用能量的部分，例如螢幕和感測器。~A part of the circuit that uses energy, such as a display or sensor."
   ],
   [
    "節點~Node",
    "電流分開或會合的地方。~A point where current divides or joins."
   ],
   [
    "支路~Branch",
    "從節點分出去的一條路徑，也叫電路分支。~One of the paths that leave a node."
   ],
   [
    "迴路~Loop",
    "從起點出發，最後回到起點的完整路徑。~A complete path that returns to where it started."
   ],
   [
    "串聯~Series",
    "元件前後相接，中間沒有分岔，流過的電流相同。~Parts joined end to end with no branches, so the same current flows through each."
   ],
   [
    "並聯~Parallel",
    "元件接在同一對供電點上，兩端電壓相同，各有自己的電流路徑。~Parts connected across the same 2 points. They share the same voltage, and each has its own path for current."
   ],
   [
    "開路~Open circuit",
    "路徑中斷，電流無法通過。~A break in the path that stops the current."
   ],
   [
    "短路~Short circuit",
    "意外形成低電阻的路徑，可能造成過大的電流。~An unintended low-resistance path that can carry too much current."
   ],
   [
    "歐姆定律~Ohm’s law",
    "電阻固定時，電流等於電壓除以電阻。~When resistance is fixed, current equals voltage divided by resistance."
   ]
  ],
  "quiz": [
   {
    "q": [
     "電流經過螢幕後，從哪裡回到電源？",
     "How does current return to the supply after passing through the display?"
    ],
    "p": [
     [
      "沿共用回線回到負端",
      "Along the shared return to the negative terminal"
     ],
     [
      "回到正端",
      "Back to the positive terminal"
     ],
     [
      "一定先經過感測器",
      "It must pass through the sensor first"
     ]
    ],
    "ans": 0,
    "key": [
     "各模組共用回到電源負端的路徑，電流不必先經過其他模組。",
     "The modules share a return path to the negative terminal. Current need not pass through the other modules."
    ]
   },
   {
    "q": [
     "原本總電流為 400 毫安培，螢幕使用 180 毫安培。如果只關掉螢幕，其他模組不變，還剩下多少電流？",
     "Total draw is 400 mA, including 180 mA for the display. What remains if only the display turns off?"
    ],
    "p": [
     [
      "180 mA",
      "180 mA"
     ],
     [
      "400 mA",
      "400 mA"
     ],
     [
      "220 mA",
      "220 mA"
     ]
    ],
    "ans": 2,
    "key": [
     "扣掉螢幕用的電流，其他模組合計需要 400 mA − 180 mA = 220 mA。",
     "Subtract the display current. The other modules draw 400 mA − 180 mA = 220 mA."
    ]
   },
   {
    "q": [
     "如果正負端之間意外多了一條電阻很低的路，形成短路，可能發生什麼事？",
     "What might happen if a low-resistance path accidentally connects the supply terminals?"
    ],
    "p": [
     [
      "一定為零",
      "Always zero current"
     ],
     [
      "過電流或保護動作",
      "Excess current or protection"
     ],
     [
      "等同開路",
      "Same as an open"
     ]
    ],
    "ans": 1,
    "key": [
     "電流可能過大，也可能觸發電源的保護功能。實際情況取決於電源如何限制電流。",
     "Current may rise too high or trigger protection, depending on how the supply limits current."
    ]
   },
   {
    "q": [
     "10 Ω 固定電阻兩端為 5 V，電流多少？",
     "What current flows through a fixed 10 Ω resistor with 5 V across it?"
    ],
    "p": [
     [
      "2 A",
      "2 A"
     ],
     [
      "0.5 A",
      "0.5 A"
     ],
     [
      "50 A",
      "50 A"
     ]
    ],
    "ans": 1,
    "key": [
     "依歐姆定律，把電壓除以電阻。5 V ÷ 10 Ω = 0.5 A。",
     "By Ohm’s law, divide voltage by resistance. 5 V ÷ 10 Ω = 0.5 A."
    ]
   },
   {
    "q": [
     "2 Ω 與 3 Ω 串聯的等效電阻是多少？",
     "What is the equivalent resistance of 2 Ω and 3 Ω in series?"
    ],
    "p": [
     [
      "1.2 Ω",
      "1.2 Ω"
     ],
     [
      "6 Ω",
      "6 Ω"
     ],
     [
      "5 Ω",
      "5 Ω"
     ]
    ],
    "ans": 2,
    "key": [
     "串聯的電阻可以直接相加。2 Ω + 3 Ω = 5 Ω。",
     "Add the resistances in series. 2 Ω + 3 Ω = 5 Ω."
    ]
   },
   {
    "q": [
     "2 個模組並聯在 4.90 V 的電源上，各自的電壓是多少？",
     "2 modules are connected in parallel across a 4.90 V supply. What voltage does each receive?"
    ],
    "p": [
     [
      "4.90 V",
      "4.90 V"
     ],
     [
      "2.45 V",
      "2.45 V"
     ],
     [
      "9.80 V",
      "9.80 V"
     ]
    ],
    "ans": 0,
    "key": [
     "並聯的元件接在相同的供電點上，所以各自量到 4.90 V。",
     "Both components connect across the same points, so each has 4.90 V across it."
    ]
   },
   {
    "q": [
     "總電流 400 毫安培分成 4 路，其中 3 路分別為 40、120、180 毫安培。剩下那一路的電流是多少？",
     "Of the 400 mA entering 4 branches, 3 branches draw 40, 120 and 180 mA. How much does the remaining branch draw?"
    ],
    "p": [
     [
      "80 mA",
      "80 mA"
     ],
     [
      "60 mA",
      "60 mA"
     ],
     [
      "160 mA",
      "160 mA"
     ]
    ],
    "ans": 1,
    "key": [
     "從總電流扣掉已知的分支電流。400 − 40 − 120 − 180 = 60，單位都是 mA。",
     "Subtract the known branch currents from the total. 400 − 40 − 120 − 180 = 60, all in mA."
    ]
   },
   {
    "q": [
     "假設電源提供 5.00 V，只有配線造成 0.22 V 的壓降。裝置端還有多少電壓？",
     "A supply provides 5.00 V. If the only loss is a 0.22 V drop in the wiring, what voltage reaches the device?"
    ],
    "p": [
     [
      "5.22 V",
      "5.22 V"
     ],
     [
      "4.78 V",
      "4.78 V"
     ],
     [
      "0.22 V",
      "0.22 V"
     ]
    ],
    "ans": 1,
    "key": [
     "扣掉配線上的壓降，裝置端還有 5.00 V − 0.22 V = 4.78 V。",
     "Subtract the wiring drop to get the device voltage. 5.00 V − 0.22 V = 4.78 V."
    ]
   }
  ],
  "task": {
   "title": "你的任務~Your task",
   "intro": [
    "找出螢幕的電流從哪裡來、從哪裡回去。如果螢幕熄了，你會先問哪 3 個問題？~Trace the current through the display. What 3 questions would you ask if it went dark?"
   ],
   "tables": [],
   "steps": [],
   "hints": [
    "從電源正端出發，沿線走一圈，回到負端才算完成。~Start at the positive terminal and follow the line. You are done only when you reach the negative terminal.",
    "其他模組是否正常，能幫你排除哪些可能？~If the other modules still work, what does that rule out?",
    "好的問題可以用量測結果或紀錄來回答。~A good question can be answered with a reading or a record."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~At the meeting",
   "從哪裡看起？~Where to start",
   "工程師在說什麼？~What the terms mean",
   "回到這台裝置~Back to the device",
   "帶回會議室~At the next review",
   "動手算算看~Work it out"
  ],
  "body": [
   "產品團隊想把螢幕調亮。供應商說電源「還有餘裕」，你會怎麼確認？可以先問：「平常夠用，那螢幕最亮、裝置又在傳送資料的時候呢？」",
   "The team wants a brighter display. The supplier says there’s capacity to spare. Ask, “Will there still be enough when the screen is at its brightest and the device is transmitting?”",
   "先列出同一個電源要供應哪些模組，再比較它們在不同情況下需要多少電。這就是編製功率預算的起點。每個模組用電最多的時刻稱為尖峰，這些尖峰未必會同時出現。",
   "List the modules that share the supply and compare how much power they need in different operating modes. That’s the start of a power budget. Each module has a peak demand, and those peaks may occur at different times.",
   "功率描述用電的快慢，單位是瓦特（W）。能量描述一段時間總共用了多少，常用瓦特小時（Wh）。就像會議要分清楚「每小時的費用」和「整場的費用」。",
   "Power measures the rate of energy use in watts (W). Energy tells you how much was used over time, often in watt-hours (Wh). Think of an hourly rate compared with the total bill.",
   "先假設 4 個模組同時達到用電高峰。原本估計需要 900 毫安培，調亮後增加到 960 毫安培。電源額定可供應 1,000 毫安培，剩餘容量就從 100 毫安培（10%）降到 40 毫安培（4%）。",
   "Assume all 4 modules peak together. The estimated current rises from 900 to 960 milliamperes with the brighter display. With a supply rated for 1,000 milliamperes, spare capacity falls from 100 milliamperes (10%) to 40 milliamperes (4%).",
   "「請把調亮前後的電流放在同一時間軸上，並標出無線傳輸的時段。」取得這張圖後，再決定變更是否需要多留測試時間。",
   "“Please compare current before and after the brightness change on the same timescale and mark the radio bursts.” Use that comparison to plan any extra testing.",
   "先算剩餘比例。40 ÷ 1,000 = 4%。穩定直流下，伏特乘安培得到瓦特，所以 5 × 0.96 = 4.8 W。若固定使用 2 W，持續 3 小時就是 6 Wh。導線也有電阻，造成電壓降低。以 0.8 A、0.25 Ω 為例，壓降為 0.8 × 0.25 = 0.20 V，損耗為 0.8 × 0.20 = 0.16 W。",
   "Divide 40 by 1,000 to get 4%. For steady direct current, volts times amperes give watts, so 5 × 0.96 gives 4.8 W. A constant 2 W over 3 hours uses 6 Wh. Wiring resistance also causes a voltage drop. At 0.8 A through 0.25 Ω, the drop is 0.8 × 0.25 = 0.20 V and the loss is 0.8 × 0.20 = 0.16 W."
  ],
  "extra": "有些報告會把電流寫成毫安培。代入以安培計算的公式前，先除以 1,000。~If a report gives milliamperes, divide by 1,000 to calculate in amperes.",
  "cards": [
   [
    [
     "額定容量",
     "Rating"
    ],
    [
     "電源標示的 1 A 代表什麼？",
     "What does the 1 A rating mean?"
    ],
    [
     "在指定條件下，電源可以供應 1 A。裝置實際用多少，取決於當時啟用的功能。",
     "The supply can deliver 1 A under specified conditions. Actual demand depends on which features are active."
    ]
   ],
   [
    [
     "工作電流",
     "Operating current"
    ],
    [
     "為什麼要記錄當時的操作模式？",
     "Why record the operating mode?"
    ],
    [
     "螢幕亮度和無線傳輸狀態都會影響電流。先確認模式，才知道能否比較。",
     "Screen brightness and radio activity affect current. Check the mode before comparing readings."
    ]
   ],
   [
    [
     "峰值電流",
     "Peak current"
    ],
    [
     "知道最高電流後，還要問什麼？",
     "What should you ask about a current peak?"
    ],
    [
     "高峰持續多久？出現得多頻繁？其他模組會同時用電嗎？",
     "How long does it last? How often does it recur? Do other modules draw power at the same time?"
    ]
   ],
   [
    [
     "功率預算",
     "Power budget"
    ],
    [
     "什麼時候能把各模組的電流加起來？",
     "When can you add the module currents?"
    ],
    [
     "先確認它們共用同一供電點，再比較同一時段、同一使用情境的電流。",
     "Check that the modules share a supply point. Use currents for the same time and operating conditions."
    ]
   ],
   [
    [
     "電壓降",
     "Voltage drop"
    ],
    [
     "怎麼估算配線讓電壓降了多少？",
     "How can you estimate the voltage drop in the wiring?"
    ],
    [
     "假設電流穩定，把電流乘以來回配線的總電阻。",
     "For steady current, multiply the current by the total resistance of the outgoing and return wires."
    ]
   ],
   [
    [
     "裕度",
     "Margin"
    ],
    [
     "還有 10% 的容量，就能通過審查嗎？",
     "Is 10% spare capacity enough for approval?"
    ],
    [
     "還要看規格怎麼訂，以及需求突然增加時，裝置端的電壓是否仍符合要求。",
     "Check the requirements and verify the device voltage when demand rises suddenly."
    ]
   ]
  ],
  "terms": [
   [
    "額定容量~Rated capacity",
    "電源在指定條件下能供應的最大電流或功率。~The most current or power a supply can deliver under stated conditions."
   ],
   [
    "工作電流~Operating current",
    "裝置在某個工作模式下實際使用的電流。~The current a device actually draws in a given mode."
   ],
   [
    "峰值電流~Peak current",
    "短時間內出現的最高電流。還要問持續多久、多常出現。~The highest current reached for a short time. Ask how long it lasts and how often it happens."
   ],
   [
    "功率預算~Power budget",
    "列出共用同一電源的模組各需要多少電，再和電源的供應能力比較。~A list of what each module on a shared supply needs, compared with what the supply can deliver."
   ],
   [
    "電壓降~Voltage drop",
    "電流通過有電阻的導線或零件時，損失的電壓。~The voltage lost when current passes through a wire or part with resistance."
   ],
   [
    "設計裕度~Design margin",
    "供應能力或規格上限，與實際需求之間保留的空間。~The room left between what is needed and what the supply or limit allows."
   ]
  ],
  "quiz": [
   {
    "q": [
     "電源標示可供應 1 安培，裝置平常只需要 0.4 安培。電源會強迫裝置用滿 1 安培嗎？",
     "Will a supply rated for 1 ampere force the device to draw 1 ampere if it normally needs only 0.4 amperes?"
    ],
    "p": [
     [
      "是，固定 1 A",
      "Yes, always 1 A"
     ],
     [
      "是，每個模組各用 1 安培",
      "Yes, 1 A per branch"
     ],
     [
      "否，取決於負載",
      "No, draw depends on load"
     ]
    ],
    "ans": 2,
    "key": [
     "不會。裝置在這個模式下需要 0.4 A，電源標示的 1 A 是指定條件下的供電能力。",
     "No. The device draws 0.4 A in this mode. The 1 A rating describes what the supply can deliver under specified conditions."
    ]
   },
   {
    "q": [
     "一般使用時，4 個模組各需要 40、120、180 和 60 毫安培。合計是多少？",
     "The 4 modules normally draw 40, 120, 180 and 60 mA. What is the total?"
    ],
    "p": [
     [
      "400 mA",
      "400 mA"
     ],
     [
      "900 mA",
      "900 mA"
     ],
     [
      "220 mA",
      "220 mA"
     ]
    ],
    "ans": 0,
    "key": [
     "把同一時間各模組需要的電流加起來。40 + 120 + 180 + 60 = 400，單位都是 mA。",
     "Add the currents drawn at the same time. 40 + 120 + 180 + 60 = 400, all in mA."
    ]
   },
   {
    "q": [
     "裝置最忙時預估需要 0.9 安培。若用 5 伏特估算，功率是多少？",
     "Assume the busiest moment requires 0.9 amperes at 5 volts. What is the estimated power?"
    ],
    "p": [
     [
      "2 W",
      "2 W"
     ],
     [
      "5 W",
      "5 W"
     ],
     [
      "4.5 W",
      "4.5 W"
     ]
    ],
    "ans": 2,
    "key": [
     "假設各模組同時最忙，估計功率為 5 V × 0.9 A = 4.5 W。",
     "If all modules peak together, estimated power is 5 V × 0.9 A = 4.5 W."
    ]
   },
   {
    "q": [
     "電源額定電流是 1 A，還有 0.1 A 可用。剩下的容量占額定值的百分之多少？",
     "With 0.1 A spare, what percentage of the 1 A rating remains?"
    ],
    "p": [
     [
      "90%",
      "90%"
     ],
     [
      "10%",
      "10%"
     ],
     [
      "11.11%",
      "11.11%"
     ]
    ],
    "ans": 1,
    "key": [
     "把剩下的電流和額定值相比。0.1 A ÷ 1 A = 10%。",
     "Compare the spare capacity with the rating. 0.1 A ÷ 1 A = 10%."
    ]
   },
   {
    "q": [
     "在獨立算例中，0.8 A 穩定直流通過 0.25 Ω 電阻，壓降多少？",
     "In a separate example, what is the drop across 0.25 Ω at a steady 0.8 A?"
    ],
    "p": [
     [
      "0.20 V",
      "0.20 V"
     ],
     [
      "0.16 V",
      "0.16 V"
     ],
     [
      "3.20 V",
      "3.20 V"
     ]
    ],
    "ans": 0,
    "key": [
     "把電流乘以電阻。0.8 A × 0.25 Ω = 0.20 V。",
     "Multiply current by resistance. 0.8 A × 0.25 Ω = 0.20 V."
    ]
   },
   {
    "q": [
     "穩定直流 0.8 A 通過 0.25 Ω 電阻，功率損耗多少？",
     "What power does a 0.25 Ω resistor dissipate at a steady 0.8 A?"
    ],
    "p": [
     [
      "0.16 W",
      "0.16 W"
     ],
     [
      "0.20 W",
      "0.20 W"
     ],
     [
      "0.64 W",
      "0.64 W"
     ]
    ],
    "ans": 0,
    "key": [
     "配線損耗等於電流乘以壓降。0.8 A × 0.20 V = 0.16 W。",
     "Multiply current by the wiring drop to find the power lost. 0.8 A × 0.20 V = 0.16 W."
    ]
   },
   {
    "q": [
     "固定 2 W 運作 3 小時，耗能多少 Wh？",
     "How many Wh are used at a constant 2 W for 3 hours?"
    ],
    "p": [
     [
      "6 W",
      "6 W"
     ],
     [
      "0.67 Wh",
      "0.67 Wh"
     ],
     [
      "6 Wh",
      "6 Wh"
     ]
    ],
    "ans": 2,
    "key": [
     "功率不變時，2 W × 3 h = 6 Wh。",
     "At constant power, 2 W × 3 h = 6 Wh."
    ]
   },
   {
    "q": [
     "打算調亮螢幕並增加無線傳輸次數。只知道估計用電還沒超過額定值，可以直接批准嗎？",
     "Brightness and transmission frequency will increase. Can the change be approved just because estimated demand is below the rating?"
    ],
    "p": [
     [
      "是，仍低於額定",
      "Yes, below rating"
     ],
     [
      "否，需時序證據",
      "No, timing missing"
     ],
     [
      "是，次數無關",
      "Yes, frequency is irrelevant"
     ]
    ],
    "ans": 1,
    "key": [
     "還不能。請先確認無線傳輸時電流如何變化、用電高峰是否重疊，並重新估算一般使用時的需求。",
     "Not yet. Check how current varies during transmission, whether peaks overlap and how much current normal use now requires."
    ]
   }
  ],
  "task": {
   "title": "你的任務~Your task",
   "intro": [
    "產品團隊想調亮螢幕。請用一句話說明剩多少供電空間，再說明希望先排入哪項測試。~The team wants a brighter screen. Describe spare capacity and the test you would schedule first."
   ],
   "tables": [],
   "steps": [],
   "hints": [
    "先確認百分比的分母是什麼，再比較調亮前後。~Check what the percentage is based on, then compare before and after the change.",
    "估算時，有沒有把某些高峰當成同時發生？哪項測試能確認？~Did the estimate treat some peaks as happening together? Which test would confirm it?",
    "分清楚已知的數字和估算的假設。~Separate the known figures from the assumptions."
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~At the meeting",
   "從哪裡看起？~Where to start",
   "工程師在說什麼？~What the terms mean",
   "回到這台裝置~Back to the device",
   "帶回會議室~At the next review",
   "動手算算看~Work it out"
  ],
  "body": [
   "測試報告說：「平均電壓在規格範圍內。」可是裝置偶爾還是會自己重新開機。這兩件事可能同時發生嗎？把時間軸放大，看看平均值裡藏了什麼。",
   "The report says the average voltage is within limits, yet the device occasionally restarts on its own. Can both be true? Zoom in on the timeline to see what the average might hide.",
   "把電壓隨時間的變化畫出來，就得到電壓波形。橫軸是時間，縱軸是電壓。1 毫秒（ms）等於 0.001 秒。找出最低點，再看看電壓何時低於下限，又在何時回升到下限。",
   "A voltage waveform shows time along the horizontal axis and voltage on the vertical axis. 1 millisecond (ms) equals 0.001 seconds. Find the minimum, then check when the voltage fell below the limit and when it recovered.",
   "短暫的變動稱為暫態。穩定後的讀值叫穩態值。電容器和電感器都是能儲存能量的元件，會影響電路在切換時的反應。先記住電容要看電壓，電感要看電流。",
   "A short-lived response is a transient. A settled reading is a steady-state value. Capacitors and inductors store energy and affect how circuits respond to switching. Track voltage for a capacitor and current for an inductor.",
   "原設計一般下限是 4.75 伏特。這次最低量到 4.65 伏特，低於下限約 2 毫秒。紀錄顯示電壓曾短暫下降。要判定這次下降是否能接受，仍要查產品允許多低、能持續多久。",
   "The general lower limit is 4.75 volts. The minimum was 4.65 volts, with about 2 milliseconds below the limit. To judge acceptability we still need the permitted depth and duration.",
   "「量電壓的儀器和記錄裝置重新開機時間的系統，有沒有先對時？」若兩份紀錄沒有對時，連哪件事先發生都還不確定。",
   "“Did the voltage and restart logs share a clock?” Without aligned clocks, even the order of events is uncertain.",
   "波形重複 1 次所需的時間叫週期。每秒重複的次數是頻率，單位為赫茲（Hz）。週期為 1 毫秒，頻率就是 1,000 Hz。純正弦波若以 0 伏特為中心，整個週期的平均值為 0，有效值為峰值除以 √2。再看簡單的電阻電容充電電路，電阻乘以電容量就是時間常數。從 0 伏特開始，接上固定電壓後，經過 1 個時間常數就會達到最終電壓的 63.2% 左右。",
   "A period is the time for 1 cycle. Frequency counts cycles per second in hertz (Hz). A period of 1 millisecond gives 1,000 Hz. A pure sine centred on 0 volts averages 0 over a full cycle. Its effective value is the peak divided by √2. In a simple charging circuit, resistance times capacitance gives the time constant. Starting at 0 volts with a constant supply, the capacitor reaches about 63.2% of its final voltage after 1 time constant."
  ],
  "extra": "正弦波是一種平滑、規律起伏的波形。有效值用來比較在同一電阻上產生相同平均熱功率的直流電壓。電容量的單位是法拉，1 微法拉等於 0.000001 法拉。~A sine wave rises and falls smoothly. Effective voltage gives the same average heating in a fixed resistor as the equivalent direct voltage. Capacitance is measured in farads. 1 microfarad equals 0.000001 farads.",
  "cards": [
   [
    [
     "直流",
     "Direct current"
    ],
    [
     "電流方向不變，大小也一定不變嗎？",
     "If current flows in the same direction, is it constant?"
    ],
    [
     "不一定。即使方向不變，電流大小仍可能改變。",
     "No. The amount of current can vary even when its direction stays the same."
    ]
   ],
   [
    [
     "交流",
     "Alternating current"
    ],
    [
     "圖中哪些起伏屬於交流成分？",
     "Which part of the waveform is the AC component?"
    ],
    [
     "把平均值扣掉，剩下繞著 0 V 上下擺動的部分就是圖中的交流成分。",
     "Subtract the average. What remains is the part that swings around 0 V."
    ]
   ],
   [
    [
     "電容器",
     "Capacitor"
    ],
    [
     "電容器兩端的電壓會立刻跳變嗎？",
     "Can the voltage jump instantly?"
    ],
    [
     "在理想模型中，電流有限時，改變電容器的電壓需要時間。",
     "In an ideal model with finite current, changing the capacitor voltage takes time."
    ]
   ],
   [
    [
     "電感器",
     "Inductor"
    ],
    [
     "電感器中的電流會立刻跳變嗎？",
     "Can the current jump instantly?"
    ],
    [
     "在理想模型中，電壓有限時，改變電感器的電流需要時間。",
     "In an ideal model with finite voltage, changing the inductor current takes time."
    ]
   ],
   [
    [
     "頻率與週期",
     "Frequency and period"
    ],
    [
     "如果每次重複所需的時間變成 2 倍呢？",
     "What if each cycle takes 2 times as long?"
    ],
    [
     "每秒重複的次數就只剩一半，也就是頻率減半。",
     "There are half as many cycles per second, so the frequency halves."
    ]
   ],
   [
    [
     "峰值和有效值",
     "Peak and effective value"
    ],
    [
     "為什麼最高點不能直接當成有效值？",
     "Why distinguish peak and effective voltage?"
    ],
    [
     "峰值是波形的最高幅度。有效值讓你比較在相同電阻上產生相同平均熱功率的直流電壓。",
     "Peak describes amplitude. The effective value gives the direct voltage with the same average heating in a fixed resistor."
    ]
   ],
   [
    [
     "穩態與暫態",
     "Steady and transient"
    ],
    [
     "切換功能時，該看哪段紀錄？",
     "Which part of the record matters when a feature switches on?"
    ],
    [
     "先看剛切換時的短暫變化，再看穩定後的數值。只看後者可能漏掉問題。",
     "Look at the brief transition and then the settled reading. The latter alone can hide a problem."
    ]
   ],
   [
    [
     "漣波與驟降",
     "Ripple and dip"
    ],
    [
     "漣波和電壓驟降有什麼不同？",
     "How does ripple differ from a voltage dip?"
    ],
    [
     "漣波是反覆出現的小幅起伏。電壓驟降是短時間內明顯下降，要記下最低點和持續時間。",
     "Ripple is a small recurring variation. A dip is a brief drop. Record its minimum and duration."
    ]
   ]
  ],
  "terms": [
   [
    "直流~Direct current (DC)",
    "方向不變的電流，大小仍可能改變。~Current that flows in one direction. Its size may still vary."
   ],
   [
    "交流~Alternating current (AC)",
    "方向會來回變換的電流。圖中繞著平均值上下擺動的部分，叫交流成分。~Current that changes direction back and forth. On a graph, the part that swings around the average is the AC component."
   ],
   [
    "波形~Waveform",
    "電壓或電流隨時間變化的圖形。~A graph of voltage or current over time."
   ],
   [
    "暫態~Transient",
    "切換或變動時出現的短暫變化。~A short-lived change when something switches or varies."
   ],
   [
    "穩態~Steady state",
    "短暫變化結束後的穩定狀態。~The settled condition after the short-lived change is over."
   ],
   [
    "電容器~Capacitor",
    "儲存能量的元件。電流有限時，兩端電壓不能瞬間跳變。~A part that stores energy. With finite current, the voltage across it cannot jump."
   ],
   [
    "電感器~Inductor",
    "儲存能量的元件。兩端電壓有限時，流過的電流不能瞬間跳變。~A part that stores energy. With finite voltage, the current through it cannot jump."
   ],
   [
    "週期與頻率~Period and frequency",
    "週期是波形重複 1 次的時間。頻率是每秒重複的次數，單位是赫茲（Hz）。~Period is the time for one full cycle. Frequency is the number of cycles per second, measured in hertz (Hz)."
   ],
   [
    "有效值~Root mean square (RMS)",
    "在相同電阻上，能產生相同平均熱功率的直流電壓或電流。~The direct voltage or current that gives the same average heating in the same resistor."
   ],
   [
    "時間常數~Time constant",
    "電阻乘以電容量。從 0 伏特充電時，經過 1 個時間常數，約達到最終電壓的 63.2%。~Resistance multiplied by capacitance. Charging from 0 volts reaches about 63.2% of the final voltage after 1 time constant."
   ],
   [
    "漣波~Ripple",
    "反覆出現的小幅電壓起伏。~Small, repeated changes in voltage."
   ],
   [
    "電壓驟降~Voltage dip",
    "電壓在短時間內明顯下降。要記下最低點和持續時間。~A sharp, short fall in voltage. Record the lowest point and how long it lasts."
   ]
  ],
  "quiz": [
   {
    "q": [
     "電壓在 5 伏特上下規律擺動，正負偏差在一個週期內抵消。平均值是多少？",
     "A voltage varies around 5 V. Its deviations cancel over a full cycle. What is the average?"
    ],
    "p": [
     [
      "0 V",
      "0 V"
     ],
     [
      "5 V",
      "5 V"
     ],
     [
      "2.5 V",
      "2.5 V"
     ]
    ],
    "ans": 1,
    "key": [
     "正負偏差剛好抵消，所以平均值仍為 5 V。",
     "The deviations cancel, leaving an average of 5 V."
    ]
   },
   {
    "q": [
     "週期 1 ms 的頻率是多少？",
     "What frequency corresponds to a period of 1 ms?"
    ],
    "p": [
     [
      "1 Hz",
      "1 Hz"
     ],
     [
      "1 MHz",
      "1 MHz"
     ],
     [
      "1 kHz",
      "1 kHz"
     ]
    ],
    "ans": 2,
    "key": [
     "週期是 1 ms，每秒就是 1,000 次。1,000 Hz 也可以寫成 1 kHz。",
     "The pattern repeats once every 1 ms, or 1,000 times per second. That’s 1,000 Hz, also written as 1 kHz."
    ]
   },
   {
    "q": [
     "理想電容器需要累積電荷才能改變電壓。如果流入的電流有限，電壓能在一瞬間跳到另一個值嗎？",
     "An ideal capacitor stores charge. Can its voltage jump instantly when the current is finite?"
    ],
    "p": [
     [
      "否，有限電流無法瞬間轉移非零電荷",
      "No, finite current cannot transfer charge instantly"
     ],
     [
      "能，電壓會瞬跳",
      "Yes, voltage jumps"
     ],
     [
      "能，若電容很小",
      "Yes, for small capacitance"
     ]
    ],
    "ans": 0,
    "key": [
     "不能。電流有限時，累積或釋放電荷都需要時間。",
     "No. With finite current, adding or removing charge takes time."
    ]
   },
   {
    "q": [
     "理想電感器會限制電流改變的速度。若兩端電壓有限，電流能在一瞬間跳到另一個值嗎？",
     "An ideal inductor limits the rate of current change. If its voltage is finite, can the current jump instantly?"
    ],
    "p": [
     [
      "能，電流會瞬跳",
      "Yes, current jumps"
     ],
     [
      "否，電流變化率有限",
      "No, finite rate of change"
     ],
     [
      "能，若電感很小",
      "Yes, for small inductance"
     ]
    ],
    "ans": 1,
    "key": [
     "不能。電壓有限時，電感器中的電流需要時間才能改變。",
     "No. With finite voltage, the current through an inductor takes time to change."
    ]
   },
   {
    "q": [
     "充電練習。電阻為 1,000 歐姆，電容量為 1 微法拉，也就是 0.000001 法拉。電容從 0 V 開始充電，一個時間常數有多久？電壓會達到終值的多少？",
     "A capacitor starts at 0 V and charges through 1,000 ohms. Its capacitance is 1 microfarad, or 0.000001 farads. How long is the time constant, and what percentage of the final voltage is reached then?"
    ],
    "p": [
     [
      "1 ms · 100%",
      "1 ms · 100%"
     ],
     [
      "1 ms · 63.2%",
      "1 ms · 63.2%"
     ],
     [
      "1 s · 36.8%",
      "1 s · 36.8%"
     ]
    ],
    "ans": 1,
    "key": [
     "1,000 × 0.000001 秒 = 0.001 秒，也就是 1 毫秒。此時電壓約達最終值的 63.2%。",
     "1,000 × 0.000001 seconds = 0.001 seconds, or 1 millisecond. The voltage then reaches about 63.2% of its final value."
    ]
   },
   {
    "q": [
     "正弦波以 0 V 為中心，峰值為 10 V。完整週期的平均值和有效值各是多少？",
     "A sine wave is centred on 0 V and peaks at 10 V. What are its average and effective values over a full cycle?"
    ],
    "p": [
     [
      "0 V · 5 V",
      "0 V · 5 V"
     ],
     [
      "5 V · 10 V",
      "5 V · 10 V"
     ],
     [
      "0 V · 7.07 V",
      "0 V · 7.07 V"
     ]
    ],
    "ans": 2,
    "key": [
     "正負半週互相抵消，平均值為 0 V。峰值 10 V 除以 √2，得到的有效值約為 7.07 V。",
     "The halves cancel for an average of 0 V. Divide the 10 V peak by √2 to get an effective value of about 7.07 V."
    ]
   },
   {
    "q": [
     "查看「電壓變化紀錄」。最低電壓是多少？低於 4.75 伏特多久？",
     "Read the voltage event log. What was the minimum, and how long was it below 4.75 V?"
    ],
    "p": [
     [
      "4.65 V · 2 ms",
      "4.65 V · 2 ms"
     ],
     [
      "4.75 V · 2 ms",
      "4.75 V · 2 ms"
     ],
     [
      "4.65 V · 0.7 ms",
      "4.65 V · 0.7 ms"
     ]
    ],
    "ans": 0,
    "key": [
     "最低為 4.65 V。從跌破 4.75 V 到回升至這條線，約經過 2 ms。",
     "The minimum was 4.65 V. The voltage spent about 2 ms below 4.75 V."
    ]
   },
   {
    "q": [
     "電壓下降和裝置自己重新開機的時間很接近，這就能確定原因嗎？",
     "A voltage dip and restart occurred close in time. Does that establish the cause?"
    ],
    "p": [
     [
      "是，時間接近",
      "Yes, close in time"
     ],
     [
      "是，最低值低",
      "Yes, low minimum"
     ],
     [
      "否，紀錄時間未同步",
      "No, clocks not aligned"
     ]
    ],
    "ans": 2,
    "key": [
     "不能。兩份紀錄的時間還沒同步，也缺少在相同條件下的比較。",
     "No. The clocks weren’t synchronised, and we lack a comparison under matching conditions."
    ]
   }
  ],
  "task": {
   "title": "你的任務~Your task",
   "intro": [
    "請向沒有看到波形的同事說明，電壓降到多低、持續多久，以及還缺什麼資料。~Describe the lowest voltage, duration and missing evidence to a colleague who cannot see the trace."
   ],
   "tables": [],
   "steps": [],
   "hints": [
    "同事看不到圖，所以每個數字都要有單位，並說明和什麼相比。~Your colleague can't see the trace, so give each figure a unit and say what it is compared with.",
    "一般下限能直接用來判斷短暫的下降嗎？~Can the general limit be used to judge a brief dip?",
    "兩份紀錄要放在一起比較，還需要什麼條件？~What would you need before comparing the 2 records?"
   ]
  }
 },
 {
  "heads": [
   "會議上的問題~At the meeting",
   "從哪裡看起？~Where to start",
   "工程師在說什麼？~What the terms mean",
   "回到這台裝置~Back to the device",
   "帶回會議室~At the next review",
   "動手算算看~Work it out"
  ],
  "body": [
   "工程師說：「換了供電零件後，我們連續測了 10 次，裝置都沒再自己重新開機。」這是好消息。下一句可以問：「除了供電零件，還改了什麼？」",
   "An engineer says, “We changed a power component and ran 10 tests. The device didn’t restart on its own in any of them.” That’s encouraging. Now ask, “What else changed?”",
   "這次換的是供電零件，也就是供應或穩定電壓的零件。裝置裡也有控制它如何工作的程式，稱為韌體。前一輪用的是舊供電零件和舊韌體，後一輪把供電零件和韌體都換新了。這讓我們很難知道改善是由哪一項改變帶來的。",
   "The part we changed is a power component, which supplies or stabilises voltage. The software that controls the device is called firmware. The first round used the old power component and old firmware. The second changed both. We cannot tell which change made the difference.",
   "「最低量到 4.65 伏特」是測試紀錄中的事實。「電壓下降導致裝置自己重新開機」是要驗證的假說。「估算時先當作所有模組同時達到用電高峰」則是計算時採用的假設。分清楚這 3 種說法，才知道還缺什麼證據。",
   "The recorded minimum of 4.65 volts is a fact about the test. A dip causing the device to restart is a hypothesis to investigate. Treating all peaks as simultaneous is an assumption in the estimate. Distinguishing these 3 statements helps the team identify missing evidence.",
   "修改前做了 20 次測試，其中有 3 次裝置自己重新開機。修改後又測了 10 次，沒有再發生。這 10 次的結果值得參考，但還不足以證明問題已經解決。",
   "The device restarted on its own in 3 of 20 tests before the changes. It ran through 10 tests afterwards without restarting. Those 10 results are useful, but they don’t prove the problem is solved.",
   "「能否先固定韌體，只換供電零件比較？誰負責提供結果，哪一天能拿到？如果來不及，哪一項決策得等？」讓工程主管確認技術證據，專案主管決定時程。",
   "“Can we keep the firmware fixed and compare the power components? Who will report by what date? Which decision must wait if the result is late?” Technical reviewers assess the evidence. Project leads decide scheduling.",
   "量測值也有不確定性。獨立練習中，若 4.76 伏特的讀值上下各留 0.02 伏特，可能的判讀區間是 4.74 到 4.78 伏特。若事先約定整段都要達到 4.75 伏特，就無法依這條規則通過。這條練習用的規則，不能拿來判定前面提到的短暫壓降是否合格。",
   "Measurements have uncertainty. In a separate exercise, 4.76 volts with an interval of ±0.02 volts spans 4.74 to 4.78 volts. If the entire interval must reach 4.75 volts, this fails that rule. The exercise does not set a transient limit for the restart case."
  ],
  "extra": "先查團隊事先同意的判定方式，再比較數字。請勿用練習門檻直接判定真實產品。~Agree on the decision rule first. The practice threshold does not qualify a real product.",
  "cards": [
   [
    [
     "量測點",
     "Measurement point"
    ],
    [
     "報告寫著 5 V，還要問什麼？",
     "What should you ask about a 5 V reading?"
    ],
    [
     "請指出量測的 2 個位置，包括拿來當作基準的那一端。",
     "Identify the 2 measurement points, including the reference point."
    ]
   ],
   [
    [
     "條件",
     "Conditions"
    ],
    [
     "重測前要核對哪些條件？",
     "What should match when you repeat a test?"
    ],
    [
     "先核對零件、韌體版本、操作模式、環境和量測方式。",
     "Check the part, firmware version, operating mode, environment and measurement method."
    ]
   ],
   [
    [
     "不確定度",
     "Uncertainty"
    ],
    [
     "讀值接近規格下限，能直接判定嗎？",
     "Can you decide from a reading near the lower limit?"
    ],
    [
     "先確認量測可能有多少誤差，再依事先約定的規則判讀。",
     "Check the measurement uncertainty and apply the agreed decision rule."
    ]
   ],
   [
    [
     "假說",
     "Hypothesis"
    ],
    [
     "怎麼檢驗對原因的猜測？",
     "How can you test a possible explanation?"
    ],
    [
     "先問什麼結果會推翻這個解釋，再安排可以比較的測試。",
     "Ask what result would rule out the explanation, then plan a comparison that could reveal it."
    ]
   ],
   [
    [
     "假設",
     "Assumption"
    ],
    [
     "估算時暫時採用的條件，要怎麼記？",
     "How should you document an assumption?"
    ],
    [
     "寫清楚先假定了什麼，以及條件不成立時，哪個決定可能要改。",
     "State what you assumed and which decision might change if the assumption is wrong."
    ]
   ],
   [
    [
     "根本原因",
     "Root cause"
    ],
    [
     "問題改善了，就找到原因了嗎？",
     "Does an improvement identify the cause?"
    ],
    [
     "還要說明問題怎麼發生，並用對照測試排除其他可能的解釋。",
     "Explain how the problem occurs and use controlled comparisons to rule out other explanations."
    ]
   ],
   [
    [
     "驗證",
     "Verification"
    ],
    [
     "工程師說驗證完成，可以看哪些資料？",
     "What should you request after verification?"
    ],
    [
     "請工程師列出每項規格、對應的測試條件與實際結果。",
     "Ask for each requirement, the test conditions and the actual result."
    ]
   ],
   [
    [
     "驗收標準",
     "Acceptance criteria"
    ],
    [
     "什麼時候該談通過條件？",
     "When should you agree on acceptance criteria?"
    ],
    [
     "在看結果之前，先約定怎麼測、怎樣算通過，以及誰負責核定。",
     "Before reviewing results, agree on how to test, what counts as a pass and who signs off."
    ]
   ]
  ],
  "terms": [
   [
    "韌體~Firmware",
    "裝在裝置裡、控制裝置運作的程式。~The program inside a device that controls how it works."
   ],
   [
    "量測點~Measurement point",
    "量測時接觸的 2 個位置，包括拿來當基準的那一端。~The 2 places where a reading is taken, including the reference point."
   ],
   [
    "量測不確定度~Measurement uncertainty",
    "量測結果可能的誤差範圍，例如 ±0.02 伏特。~The range within which a reading may be off, such as ±0.02 volts."
   ],
   [
    "假說~Hypothesis",
    "對原因的解釋，還需要用證據檢驗。~A possible explanation that still has to be tested against evidence."
   ],
   [
    "假設~Assumption",
    "分析或估算時，先當作成立的條件。~A condition treated as true for an analysis or estimate."
   ],
   [
    "對照測試~Controlled comparison",
    "其他條件保持相同，一次只改變一項，再比較結果。~A test that changes one thing at a time and keeps everything else the same."
   ],
   [
    "根本原因~Root cause",
    "真正引發問題的原因，要能說明問題怎麼發生，並排除其他解釋。~What actually caused the problem. It must explain how the problem happened and rule out other explanations."
   ],
   [
    "驗證~Verification",
    "用測試或其他證據，確認是否符合規格。~Using tests or other evidence to confirm that a specification is met."
   ],
   [
    "驗收標準~Acceptance criteria",
    "看結果之前先約定的通過條件。~The conditions for passing, agreed before the results are known."
   ]
  ],
  "quiz": [
   {
    "q": [
     "電源端量到 5.00 伏特，裝置端量到 4.78 伏特。這兩筆資料一定互相矛盾嗎？",
     "Must 5.00 volts at the source conflict with 4.78 volts at the device?"
    ],
    "p": [
     [
      "是，電壓必須相同",
      "Yes, must be identical"
     ],
     [
      "否，量測位置不同",
      "No, different points"
     ],
     [
      "是，電源必然故障",
      "Yes, source failure"
     ]
    ],
    "ans": 1,
    "key": [
     "不一定。量測位置不同。先確認時間和操作模式一致，才能判斷差值是否來自配線。",
     "No. The readings come from different points. Check timing and operating mode before attributing the difference to wiring."
    ]
   },
   {
    "q": [
     "比較前後兩輪測試，產品改了哪些地方？",
     "What changed in the product between the two rounds of testing?"
    ],
    "p": [
     [
      "供電零件與韌體",
      "Power component and firmware"
     ],
     [
      "只換供電零件",
      "Power component only"
     ],
     [
      "只換韌體",
      "Firmware only"
     ]
    ],
    "ans": 0,
    "key": [
     "供電零件和韌體都換了，還無法判斷哪項改變有幫助。",
     "Both the power component and the firmware changed. We can’t tell which change helped."
    ]
   },
   {
    "q": [
     "獨立算例的量測區間為 4.76 ±0.02 V。規則要求整個區間都要 ≥4.75 V。可以通過嗎？下界是多少？",
     "A separate measurement interval is 4.76 ±0.02 V. The entire interval must be ≥4.75 V. Does it pass, and what is the lower bound?"
    ],
    "p": [
     [
      "不通過 · 4.74 V",
      "Fail · 4.74 V"
     ],
     [
      "通過 · 4.76 V",
      "Pass · 4.76 V"
     ],
     [
      "通過 · 4.78 V",
      "Pass · 4.78 V"
     ]
    ],
    "ans": 0,
    "key": [
     "下限是 4.76 V − 0.02 V = 4.74 V，低於 4.75 V。依這條規則不能通過，但不代表實際電壓一定低於規格。",
     "The lower bound is 4.76 V − 0.02 V = 4.74 V, below 4.75 V. This fails the rule but doesn’t prove the actual voltage was below the limit."
    ]
   },
   {
    "q": [
     "估算時先當作尖峰同時出現，另外懷疑電壓下降讓裝置自己重新開機。這兩句話依序屬於哪一類？",
     "We treat peaks as simultaneous for an estimate and suspect a dip caused the restart. How should we classify these statements in order?"
    ],
    "p": [
     [
      "假說 → 假設",
      "Hypothesis → assumption"
     ],
     [
      "事實 → 事實",
      "Fact → fact"
     ],
     [
      "假設 → 假說",
      "Assumption → hypothesis"
     ]
    ],
    "ans": 2,
    "key": [
     "同時達到高峰是估算用的假設。電壓下降導致裝置自己重新開機，則是待驗證的假說。",
     "Simultaneous peaks are an assumption for the estimate. A dip causing the device to restart is a hypothesis to test."
    ]
   },
   {
    "q": [
     "更換供電零件並更新韌體後，測了 10 次，裝置都沒再自己重新開機。這能證明是原本的供電零件造成問題嗎？",
     "After a power component change and a firmware update, the device ran through 10 tests without restarting on its own. Does that prove the old power component caused the problem?"
    ],
    "p": [
     [
      "能，因為這次沒再發生",
      "Yes, no restarts"
     ],
     [
      "不能，兩個因素改變",
      "No, two changes"
     ],
     [
      "能，因為換了供電零件就有改善",
      "Yes, replacement helped"
     ]
    ],
    "ans": 1,
    "key": [
     "不能。測試次數有限，韌體也換了，還無法單獨判斷供電零件的影響。",
     "No. The trial count is limited and the firmware changed too, so we can’t isolate the effect of the power component."
    ]
   },
   {
    "q": [
     "如果想知道換供電零件有沒有幫助，怎麼比較才公平？",
     "How can you fairly compare the two power components?"
    ],
    "p": [
     [
      "兩者都變更",
      "Change both"
     ],
     [
      "固定韌體比較供電零件",
      "Match firmware, vary power component"
     ],
     [
      "只測新供電零件",
      "Test new power component only"
     ]
    ],
    "ans": 1,
    "key": [
     "保持韌體和其他條件相同，只換供電零件，再比較時間對齊的紀錄。",
     "Keep the firmware and other conditions the same. Change only the power component and compare time-aligned records."
    ]
   },
   {
    "q": [
     "審查會前拿不到測試結果，應該怎麼通知團隊？",
     "What should you communicate if results will miss the review?"
    ],
    "p": [
     [
      "等待下次會議",
      "Wait for next meeting"
     ],
     [
      "僅更新完成百分比",
      "Update percentage only"
     ],
     [
      "通知兩方核定人，交代影響與日期",
      "Both approvers, impact and date"
     ]
    ],
    "ans": 2,
    "key": [
     "通知專案與技術核定人，說明哪項決策會延後，以及預計何時能提供結果。",
     "Tell the project and technical leads which decision will be delayed and when to expect results."
    ]
   },
   {
    "q": [
     "還缺暫態規格，也沒有在同樣條件下比較過兩個供電零件。建議現在就結案嗎？",
     "Transient limits and matched tests are missing. Should the issue close now?"
    ],
    "p": [
     [
      "暫緩，補規格與對照",
      "Hold for limits and controls"
     ],
     [
      "結案，已有改善",
      "Close on improvement"
     ],
     [
      "結案，之後補測",
      "Close and test later"
     ]
    ],
    "ans": 0,
    "key": [
     "先不要結案。請團隊確認短暫電壓下降的允許範圍，再補上同條件的比較與同步紀錄。",
     "Keep the issue open. Confirm how far and how long the voltage may dip, then get synchronised records from comparable tests."
    ]
   }
  ],
  "task": {
   "title": "你的任務~Your task",
   "intro": [
    "3 個工作日後要開會。你會建議結案嗎？請說明理由、誰來補資料，以及資料來不及時，哪個決定要等。~The review is in 3 working days. Would you close the issue? Give reasons, owners and the decision that may need to wait."
   ],
   "tables": [],
   "steps": [],
   "hints": [
    "比較前後兩輪測試。改了幾項？這會影響你能下什麼結論？~Compare the 2 rounds of tests. How many things changed, and what does that let you conclude?",
    "每一項待補資料都要有負責人與日期。~Give each missing item an owner and a date.",
    "如果資料到期還沒來，哪些決定可以先做，哪些要等？~If the evidence is late, which decisions can go ahead and which must wait?",
    "你可以提出建議，但是否符合規格由技術主管判定。~You can recommend, but the technical lead decides whether the specification is met."
   ]
  }
 }
];
