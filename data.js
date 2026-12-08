export const tripDays = [
  {
    id: "2026-12-09", short: "09", weekday: "週三", english: "WEDNESDAY", title: "淺草・抵達日",
    noteTitle: "入境預留彈性",
    note: "13:30 降落後，入境審查、領行李與買票／換票可能需 45–90 分鐘；順利時預計 15:00–15:30 搭 Access 特快，約 16:30 到飯店。若排隊或班次延誤，就搭下一班。仲見世先逛、記下想買的店，12/13 再採買；今天不安排跑步。",
    mapCaption: "成田機場 T2 → 淺草周邊・日式手繪動線示意圖",
    mapLegend: ["機場快線（Access 特快）", "淺草步行散策"],
    mapStops: [
      { label: "成田機場 T2", sub: "13:30 降落・Access 特快", color: "#3f5189" },
      { label: "星野 OMO3 淺草", sub: "約 16:30 抵達 Check-in", color: "#3c6e59" },
      { label: "淺草寺・松本清", sub: "傍晚散步・晚上藥妝", color: "#c8624a" }
    ],
    rainPlan: {
      note: "照原定入境與搭車緩衝，不要為了追行程趕車；抵達飯店先換乾衣服。雨勢大就取消戶外夜拍，改去室內展望台。",
      activities: [
        { time: "17:00–18:30", title: "新仲見世商店街室內散策", place: "淺草", note: "有屋頂，可逛店、吃炸物與先看伴手禮。" },
        { time: "18:30–19:30", title: "淺草寺夜間點燈・快速拍照", place: "淺草寺／雷門", note: "僅在雨勢不大時短暫停留；大雨改去淺草文化觀光中心 8F 展望台，出發前確認開放時間。" },
        { time: "19:30", title: "飯店附近晚餐・早點休息", place: "星野 OMO3 淺草周邊", note: "回住宿附近用餐，避免雨天長時間戶外步行。" }
      ]
    }
  },
  {
    id: "2026-12-10", short: "10", weekday: "週四", english: "THURSDAY", title: "哈利波特影城・池袋",
    noteTitle: "指定時段門票",
    note: "成人票約 ¥6,600–¥7,300；提前確認官方日期與時段，建議提早 20 分鐘到。遲到可能無法入場，規則以票券公告為準。影城全室內；早起日不跑步。",
    mapCaption: "淺草 ↔ 豐島園 ↔ 池袋・日式手繪動線示意圖",
    mapLegend: ["去程（往豐島園）", "回程（經池袋）"],
    mapStops: [
      { label: "淺草・OMO3", sub: "07:35 出發／晚上回程", color: "#3c6e59" },
      { label: "哈利波特影城", sub: "09:00 豐島園站", color: "#3f5189" },
      { label: "池袋（藍瓶・Tabio）", sub: "14:00 下午行程", color: "#c8624a" }
    ],
    rainPlan: {
      note: "原行程已有哈利波特影城指定時段，且影城全室內，優先保留已購門票；以下上野方案只適用於影城尚未訂票或已取消的情況，不要和影城行程硬塞在同一天。",
      activities: [
        { time: "09:30–12:30", title: "東京國立博物館・本館＋平成館", place: "上野公園", note: "週四開館、週一休館；特展是否需預約、當日開館資訊請先查官方公告。" },
        { time: "12:30–13:30", title: "博物館內用餐", place: "東京國立博物館", note: "依館內餐飲營業狀況安排，避免雨天外出找餐廳。" },
        { time: "13:30–16:00", title: "上野站・阿美橫町有遮棚路段", place: "上野", note: "挑有遮棚店家採買藥妝、零食；路段仍可能有淋雨空隙。" },
        { time: "16:00–18:00", title: "上野站周邊百貨補買保暖用品", place: "上野", note: "室內購物；晚餐後回淺草休息。" }
      ]
    }
  },
  {
    id: "2026-12-11", short: "11", weekday: "週五", english: "FRIDAY", title: "銀杏・原宿・新宿購物・澀谷",
    noteTitle: "新宿一站式購足",
    note: "新宿南口一路逛到東口（藍瓶 → mont-bell → Tabio → Alpen）不走回頭路，最重的補給品放最後買並帶護照辦免稅。若往返淺草與新宿，搭銀座線／丸之內線於「赤坂見附站」平行同月台轉乘最省力。",
    mapCaption: "淺草 → 外苑原宿 → 新宿一站式購物 → 澀谷・日式手繪動線示意圖",
    mapLegend: ["上午（銀座線往西）", "新宿順路購物＆澀谷點燈"],
    mapStops: [
      { label: "淺草・OMO3", sub: "09:00 銀座線出發", color: "#3c6e59" },
      { label: "外苑銀杏・原宿", sub: "09:30 銀杏大道・表參道", color: "#b08135" },
      { label: "新宿南口→東口", sub: "藍瓶・mont-bell・Tabio・Alpen", color: "#c8624a" },
      { label: "澀谷青之洞窟", sub: "17:00 點燈・銀座線回淺草", color: "#3f5189" }
    ],
    rainPlan: {
      note: "此豐洲方案會取代原本戶外散步與部分購物行程；teamLab Planets 必須先預約指定時段，確認有票並決定改行程後再採用。",
      activities: [
        { time: "10:00–12:30", title: "teamLab Planets TOKYO", place: "豐洲", note: "先預約入場時段；赤腳涉水，穿可捲至膝蓋的褲子，裙裝較不方便。" },
        { time: "12:30–14:00", title: "豐洲市場／千客萬來午餐", place: "豐洲", note: "依當日營業與人潮選擇餐廳，移動時仍備好雨具。" },
        { time: "14:00–16:30", title: "豐洲萬葉俱樂部泡湯", place: "豐洲", note: "確認入場規則與毛巾供應；準備換洗衣物與乾襪子。" },
        { time: "17:00", title: "回淺草休息・附近晚餐", place: "淺草／晴空塔一帶擇一", note: "雨天不再加排遠距離戶外景點；濕鞋後換乾襪。" }
      ]
    }
  },
  {
    id: "2026-12-12", short: "12", weekday: "週六", english: "SATURDAY", title: "東大・小網神社・銀座・點燈馬拉松",
    noteTitle: "冷雨日・購物主力",
    note: "依序走東大、小網神社（週六建議 09:00 前後抵達較少排隊，記得帶御朱印帳）、銀座、丸之內、東京車站、六本木。若雨勢轉小，六本木可多留 30 分鐘；活動時間以現場公告為準。",
    mapCaption: "東大 → 小網神社 → 銀座 → 丸之內／東京車站 → 六本木・日式手繪動線示意圖",
    mapLegend: ["白天順行（北往南）", "晚間回淺草（地鐵）"],
    mapStops: [
      { label: "東大本鄉銀杏", sub: "07:30 淺草出發約 25 分", color: "#b08135" },
      { label: "小網神社", sub: "09:00 人形町 A5 出口步行 7 分", color: "#3c6e59" },
      { label: "銀座（Polène）", sub: "下午逛街・GINZA SIX", color: "#c8624a" },
      { label: "丸之內・東京車站", sub: "16:00 聖誕燈飾・伴手禮", color: "#417b98" },
      { label: "六本木點燈", sub: "18:30 櫸坂・轉銀座線回淺草", color: "#3f5189" }
    ],
    rainPlan: {
      note: "週六人潮較多，晴空塔與室內景點提早入場；展望台能見度差時，可取消上塔，把時間留給 Solamachi、水族館或天文館。門票與營業時間依官方公告確認。",
      activities: [
        { time: "10:00–12:00", title: "晴空塔 350m 展望台・345m 郵局（視能見度決定）", place: "東京晴空塔", note: "可上 350m 展望台、到 345m 郵局寄明信片；下雨雲霧可能遮擋視野，能見度不佳就改逛塔下設施，不必勉強買票上塔。" },
        { time: "12:00–15:30", title: "東京 Solamachi 逛街・午餐", place: "東京晴空塔城", note: "全程以室內商場為主，可安排用餐與購物。" },
        { time: "15:30–17:30", title: "墨田水族館／KONICA MINOLTA 天文館", place: "東京晴空塔城", note: "可擇一或安排兩者；留意各場次、票券與最後入場時間，週六建議預先確認。" },
        { time: "18:00", title: "Solamachi 晚餐・看晴空塔點燈", place: "東京晴空塔城", note: "依天氣與體力決定是否外出看燈，之後搭地鐵回淺草。" }
      ]
    }
  },
  {
    id: "2026-12-13", short: "13", weekday: "週日", english: "SUNDAY", title: "淺草・回程",
    noteTitle: "10:00 從飯店出發去成田",
    note: "建議 10:00 從飯店出發，預計 11:00–11:30 抵達成田第 2 航廈，確保 12:00 前到機場，並保留班距及交通緩衝。09:30–09:45 快速完成仲見世最後採買，09:45 回飯店取行李、退房；10:00 搭 Access 特快。",
    mapCaption: "淺草 OMO3・仲見世通 → 成田機場 T2・日式手繪動線示意圖",
    mapLegend: ["淺草最後採買", "Access 特快往機場"],
    mapStops: [
      { label: "星野 OMO3 淺草", sub: "09:00 早餐・09:45 退房", color: "#3c6e59" },
      { label: "仲見世通", sub: "09:30 最後採買・步行 1 分", color: "#c8624a" },
      { label: "成田機場 T2", sub: "10:00 出發・14:35 起飛", color: "#3f5189" }
    ],
    rainPlan: {
      note: "保留 10:00 從 OMO3 出發、目標 12:00 前抵達成田 T2。12:00 才從東京站出發，無法符合 12:00 前到機場的目標；東京站地下街伴手禮已安排在 12/12，當天不建議再繞去東京站。",
      activities: [
        { time: "09:00", title: "早餐・整理退房", place: "星野 OMO3 淺草", note: "提早確認隨身物品與行李。" },
        { time: "09:45", title: "取行李・退房", place: "星野 OMO3 淺草", note: "若下雨，縮短仲見世採買，避免延誤出發。" },
        { time: "10:00", title: "搭 Access 特快前往成田 T2", place: "淺草站 → 成田機場", note: "預留班距；目標 11:00–11:30 抵達，12:00 前進入機場。" },
        { time: "抵達後", title: "機場室內用餐・報到託運", place: "成田機場第 2 航廈", note: "留在機場辦理報到、退稅及登機準備，14:35 搭乘 CI0101。" }
      ]
    }
  }
];

export const backupPlaces = [
  {
    name: "藍瓶咖啡",
    note: "依當天動線選一間即可，尚未確定前不排入正式行程。",
    options: [
      {
        name: "池袋店",
        address: "〒171-0022 東京都豊島区南池袋2-23-7",
        landmark: "南池袋公園對面",
        facts: [
          { label: "營業時間", value: "每日 08:00–20:00" },
          { label: "年末年初", value: "2026/12/31–2027/01/01 公休" }
        ],
        access: ["池袋站步行約 3–5 分鐘"]
      },
      {
        name: "銀座店",
        address: "〒104-0061 東京都中央區銀座 6-10-1 GINZA SIX B2F",
        facts: [
          { label: "營業時間", value: "每日 08:00–20:30" },
          { label: "年末年初", value: "2026/12/31 08:00–18:00；2027/01/01–01/02 公休" }
        ],
        entry: "從 GINZA SIX 館內前往，可走右側玻璃門（07:00 開放），搭手扶梯至 2 樓，再轉電梯下至 B2；出電梯後左轉。也可從銀座站連通道前往。",
        access: [
          "銀座站：A2 或 A3 出口旁地下連通道直通 GINZA SIX 地下樓層，雨天也方便。",
          "東銀座站：A1 出口步行前往。",
          "銀座一丁目站：9 號出口步行前往。",
          "有樂町站：銀座口步行前往。"
        ]
      }
    ]
  },
  {
    name: "Aminovito 補給品",
    note: "前往新宿或上野時，可依當天動線選一間補給店；未提供的營業時間請出發前再確認。",
    options: [
      {
        name: "Alpen TOKYO",
        address: "〒160-0022 東京都新宿區新宿3丁目23-7 ユニカビル（Unika 大樓，B2F～8F）",
        access: [
          "從 JR 新宿站東口步行約 1 分鐘。",
          "也可經地下街「新宿 Subnade」直通。"
        ]
      },
      {
        name: "アートスポーツ 本店",
        address: "東京都台東区上野3-25-10 松坂屋パークプレイス24 1F＆2F",
        access: ["JR「御徒町駅」步行約 1 分鐘。"]
      },
      {
        name: "SPORTS ZYUEN Benex Shop",
        address: "〒110-0005 東京都台東区上野6-9-3",
        facts: [
          { label: "營業時間", value: "每日 10:30–20:00" },
          { label: "公休日", value: "全年無休" }
        ],
        access: [
          "從 JR 御徒町站步行約 1–3 分鐘。",
          "從都營大江戶線上野御徒町站步行約 1 分鐘。"
        ]
      }
    ]
  },
  {
    name: "Tabio（靴下屋）",
    note: "依行程地點選擇池袋、六本木或銀座分店；出發前可再確認百貨樓層與營業資訊。",
    options: [
      {
        name: "Tabio 東武池袋店",
        address: "〒171-0021 東京都豊島区西池袋1-1-25 東武百貨店池袋店",
        facts: [
          { label: "女裝商品", value: "1F 婦人服飾雜貨區" },
          { label: "男裝商品", value: "5F 3番地 靴下・ハンカチ売場" }
        ],
        access: [
          "JR、東武東上線及東京 Metro 各線「池袋站」直結。",
          "西武池袋線「池袋站」步行約 5 分鐘。"
        ]
      },
      {
        name: "Tabio 六本木ヒルズ店",
        address: "〒106-6108 東京都港区六本木6-10-1 六本木ヒルズ 森タワー ウエストウォーク3F",
        access: [
          "東京 Metro 日比谷線「六本木站」1C 出口直結。",
          "都營地下鐵大江戶線「六本木站」3 號出口步行約 4 分鐘。"
        ]
      },
      {
        name: "Tabio Japan GINZA SIX店",
        address: "〒104-0061 東京都中央区銀座6-10-1 GINZA SIX 4階4-24区画",
        access: [
          "東京 Metro「銀座站」A3 出口步行約 2 分鐘。",
          "東京 Metro「東銀座站」A1 出口步行約 3 分鐘。"
        ]
      }
    ]
  },
  {
    name: "Polène 包包",
    note: "可依表參道或銀座行程選擇門市；南青山店位於巷弄內，建議使用地圖導航。",
    options: [
      {
        name: "Polène 南青山店",
        address: "東京都港區南青山 5-3-18",
        facts: [
          { label: "營業時間", value: "每日 11:00–19:00" },
          { label: "年末年初", value: "2026/12/31–2027/01/02 公休" }
        ],
        access: [
          "最近車站：東京 Metro 銀座線、半藏門線、千代田線「表參道站」，建議走南青山方向出口；店鋪位於巷弄內，建議搭配地圖導航。",
          "從澀谷搭銀座線約 2 分鐘至表參道站。",
          "從銀座搭銀座線約 13 分鐘至表參道站。",
          "從新宿搭 JR 山手線至原宿站後步行，或轉乘千代田線至表參道站，約 16 分鐘。"
        ]
      },
      {
        name: "GINZA SIX 門市（銀座）",
        address: "東京都中央區銀座 6-10-1 GINZA SIX 1F",
        facts: [
          { label: "營業時間", value: "商場一般店鋪每日 10:30–20:30" }
        ],
        access: [
          "東京 Metro 銀座線、丸之內線、日比谷線「銀座站」A3 出口步行約 2 分鐘；也可走地下通道直通 B2。",
          "東京 Metro 日比谷線、都營淺草線「東銀座站」A1 出口步行約 3 分鐘。"
        ]
      }
    ]
  },
  {
    name: "mont-bell",
    note: "可依行程選擇新宿南口店或東京京橋店；東京京橋店離 Day 4 銀座／東京車站很近。",
    options: [
      {
        name: "mont-bell 新宿南口店",
        address: "〒151-0053 東京都渋谷区代々木2-4-9 NMF新宿南口ビル 1階",
        access: [
          "靠近 JR 新宿站南口。"
        ]
      },
      {
        name: "mont-bell 東京京橋店",
        address: "〒104-0031 東京都中央區京橋 3 丁目 1 番 1 號 東京廣場花園（TOKYO SQUARE GARDEN）1、2 樓",
        facts: [
          { label: "營業時間", value: "11:00–21:00" }
        ],
        access: [
          "東京 Metro 銀座線「京橋站」3 號出口直達。",
          "從 JR 東京車站（八重洲側）步行約 6 分鐘。"
        ]
      }
    ]
  },
  {
    name: "淺草周邊超市",
    note: "皆從星野 OMO3 淺草步行約 7–9 分鐘可達，適合買水果、零食、宵夜或隔天早餐。",
    options: [
      {
        name: "Ozeki Asakusa Kaminarimon Store（大關 淺草雷門店）",
        address: "淺草雷門附近（OMO3 往南約 500 公尺）",
        facts: [
          { label: "營業時間", value: "09:30–21:00" },
          { label: "特色", value: "觀光客評價最高，水果蔬菜很新鮮（草莓、葡萄、柿子常被推薦），價格比觀光區實惠，適合買回飯店吃。" }
        ],
        access: [
          "從星野 OMO3 淺草往南步行約 7 分鐘（約 500 公尺）。"
        ]
      },
      {
        name: "Seiyu Asakusa Rox（西友 淺草 ROX 店）",
        address: "淺草 ROX 大樓 B1F（OMO3 往西約 600 公尺）",
        facts: [
          { label: "特色", value: "在地大型超市、品項最齊全（零食、飲料、熟食、泡麵多），且提供免稅，想一次買齊伴手禮零食與宵夜最方便。" }
        ],
        access: [
          "從星野 OMO3 淺草往西步行約 8 分鐘（約 600 公尺）。"
        ]
      },
      {
        name: "Maruetsu（淺草 4 丁目）",
        address: "淺草 4 丁目（OMO3 往北約 700 公尺）",
        facts: [
          { label: "營業時間", value: "09:00–22:00" },
          { label: "特色", value: "正統在地超市、營業最晚，生鮮、便當與熟食選擇多，適合晚上回飯店前買晚餐或隔天早餐。" }
        ],
        access: [
          "從星野 OMO3 淺草往北步行約 9 分鐘（約 700 公尺）。"
        ]
      }
    ]
  },
  {
    name: "淺草周邊餐廳",
    note: "皆在淺草站與星野 OMO3 淺草步行範圍內，可依當天排隊人潮與想吃的口味挑選。",
    options: [
      {
        name: "淺草文字燒 鐵板大吉",
        address: "東京都台東區淺草 1-14-2",
        access: [
          "從地鐵淺草站步行約 6 分鐘。"
        ]
      },
      {
        name: "とんかつ とお山",
        address: "東京都台東区花川戸 1-6-8",
        facts: [
          { label: "營業時間", value: "11:00–21:30（平日午餐時段至 16:00）" }
        ],
        access: [
          "東武淺草站北口外。",
          "東京 Metro 銀座線淺草站步行約 1 分鐘。",
          "都營淺草線淺草站步行約 2 分鐘。"
        ]
      },
      {
        name: "淺草炸牛排",
        address: "東京都台東區雷門 2-17-10 上村ビル B1F",
        facts: [
          { label: "營業時間", value: "週一至週日 11:00–23:00" },
          { label: "評價參考", value: "Google 4.8 分（10,918 則）、Tabelog 3.47 分（353 則）" }
        ],
        access: [
          "雷門對面周邊，從淺草站步行即可抵達。"
        ]
      },
      {
        name: "浅草 ASA虎（海鮮・壽司居酒屋）",
        address: "〒111-0033 東京都台東区花川戸 1-8-11",
        facts: [
          { label: "營業時間", value: "週一至五 16:00–24:00；週六 13:00–24:00；週日 12:00–24:00（L.O. 23:30，實際依現場公告）" }
        ],
        access: [
          "各線「淺草站」步行約 1–3 分鐘。",
          "與星野 OMO3 淺草同在花川戶 1 丁目，步行即可抵達。"
        ]
      }
    ]
  }
];

export const dailyTransport = {
  "2026-12-09": [
    { origin: "Narita Airport Terminal 2", destination: "Asakusa Station Tokyo", from: "成田機場 → 淺草", line: "京成 Access 特快，直通都營淺草線", duration: "約 60 分", fare: 1400, mode: "transit" }
  ],
  "2026-12-10": [
    { origin: "Asakusa Station Tokyo", destination: "Toshimaen Station Tokyo", from: "淺草 → 豐島園", line: "銀座線到上野，轉 JR 山手線至新宿，再轉都營大江戶線", duration: "約 50–55 分", fare: 650, mode: "transit" },
    { origin: "Toshimaen Station Tokyo", destination: "Ikebukuro Station Tokyo", from: "豐島園 → 池袋", line: "西武豐島線到練馬，轉西武池袋線", duration: "約 17 分", fare: 360, mode: "transit" },
    { origin: "Ikebukuro Station Tokyo", destination: "Asakusa Station Tokyo", from: "池袋 → 淺草", line: "JR 山手線至上野，轉東京 Metro 銀座線", duration: "約 30–35 分", fare: 360, mode: "transit" }
  ],
  "2026-12-11": [
    { origin: "Asakusa Station Tokyo", destination: "Aoyama-itchome Station Tokyo", from: "淺草 → 外苑銀杏大道", line: "東京 Metro 銀座線直達青山一丁目，步行約 5 分（若直接去新宿：銀座線至赤坂見附同月台轉丸之內線，約 30 分）", duration: "約 30–35 分", fare: 260, mode: "transit" },
    { origin: "Meiji Jingu Gaien", destination: "Meiji Shrine Tokyo", from: "外苑 → 原宿／明治神宮", line: "步行串聯景點", duration: "約 15–20 分", fare: 0, mode: "walking" },
    { origin: "Harajuku Station Tokyo", destination: "Shinjuku Station Tokyo", from: "原宿 → 新宿南口", line: "JR 山手線 2 站直達新宿站南口（或明治神宮前搭副都心線至新宿三丁目）", duration: "約 5–10 分", fare: 150, mode: "transit" },
    { origin: "NEWoMan Shinjuku", destination: "Alpen Tokyo Shinjuku", from: "新宿南口 → 新宿東口（一站式購物）", line: "步行 5–10 分串聯藍瓶 → mont-bell → Tabio → Alpen TOKYO，不走回頭路", duration: "步行 5–10 分", fare: 0, mode: "walking" },
    { origin: "Shinjuku Station Tokyo", destination: "Shibuya Station Tokyo", from: "新宿 → 澀谷", line: "JR 山手線或東京 Metro 副都心線直達（若直接回淺草：走 Metro Promenade 至新宿三丁目／新宿搭丸之內線至赤坂見附同月台轉銀座線，約 30 分／¥260）", duration: "約 7–10 分", fare: 170, mode: "transit" },
    { origin: "Shibuya Station Tokyo", destination: "Asakusa Station Tokyo", from: "澀谷 → 淺草", line: "東京 Metro 銀座線直達淺草站", duration: "約 35 分", fare: 260, mode: "transit" }
  ],
  "2026-12-12": [
    { origin: "Asakusa Station Tokyo", destination: "Hongo-sanchome Station Tokyo", from: "淺草 → 東京大學本鄉校區", line: "銀座線到上野，步行轉都營大江戶線至本鄉三丁目", duration: "約 20–25 分", fare: 330, mode: "transit" },
    { origin: "Hongo-sanchome Station Tokyo", destination: "Koami Shrine Tokyo", from: "本鄉 → 小網神社（人形町）", line: "搭都營大江戶線或丸之內線轉淺草線／日比谷線至人形町站，A5 出口步行約 7 分", duration: "約 18–22 分", fare: 220, mode: "transit" },
    { origin: "Ningyocho Station Tokyo", destination: "Ginza Station Tokyo", from: "小網神社（人形町）→ 銀座", line: "東京 Metro 日比谷線直達銀座站（A2／A3 出口連通 GINZA SIX）", duration: "約 5–10 分", fare: 180, mode: "transit" },
    { origin: "Ginza Station Tokyo", destination: "Tokyo Station Tokyo", from: "銀座 → 東京車站", line: "丸之內線一站，或步行", duration: "約 5–15 分", fare: 180, mode: "transit" },
    { origin: "Tokyo Station Tokyo", destination: "Roppongi Station Tokyo", from: "東京車站 → 六本木", line: "丸之內線到霞關，轉日比谷線", duration: "約 20–25 分", fare: 210, mode: "transit" },
    { origin: "Roppongi Station Tokyo", destination: "Asakusa Station Tokyo", from: "六本木 → 淺草", line: "東京 Metro 日比谷線至銀座，轉東京 Metro 銀座線至淺草", duration: "約 35–40 分", fare: 260, mode: "transit" }
  ],
  "2026-12-13": [
    { origin: "Asakusa Station Tokyo", destination: "Narita Airport Terminal 2", from: "淺草 → 成田機場", line: "京成 Access 特快，直通都營淺草線", duration: "約 60 分", fare: 1400, mode: "transit" }
  ]
};

export const initialWeatherForecast = {
  updatedAt: "2026-12-05T21:18:00+08:00",
  forecasts: [
    { date: "2026-12-09", code: 51, high: 13.3, low: 10.6, rain: 72 },
    { date: "2026-12-10", code: 80, high: 10.6, low: 7.9, rain: 80 },
    { date: "2026-12-11", code: 51, high: 10.6, low: 6.9, rain: 39 },
    { date: "2026-12-12", code: 51, high: 10.8, low: 6.8, rain: 67 },
    { date: "2026-12-13", code: 51, high: 13.9, low: 6.3, rain: 60 }
  ]
};

export const lodging = {
  name: "星野 OMO3 淺草",
  address: "1-15-5 Hanakawado, Taito-ku, Tokyo 111-0033",
  directions: [
    { line: "步行景點", destination: "淺草寺", duration: "步行約 1 分鐘" },
    { line: "東京地鐵銀座線", destination: "淺草站 7 號出口", duration: "步行約 4 分鐘" },
    { line: "都營淺草線", destination: "淺草站 A5 號出口", duration: "步行約 6 分鐘" }
  ]
};

export const flights = [
  { direction: "去程", flightNumber: "CI0100", date: "12月09日・週三", departureTime: "09:30", departureAirport: "TPE", arrivalTime: "13:30", arrivalAirport: "NRT", naritaTerminal: "第 2 航廈（T2）", terminalInfoUrl: "https://www.narita-airport.jp/en/flight/airline-search/cal/" },
  {
    direction: "回程",
    flightNumber: "CI0101",
    date: "12月13日・週日",
    departureTime: "14:35",
    departureAirport: "NRT",
    arrivalTime: "17:45",
    arrivalAirport: "TPE",
    naritaTerminal: "第 2 航廈（T2）",
    airportArriveBy: "12:00 前",
    checkInDeadline: "13:35 前（起飛前 60 分）",
    gateArrivalBy: "13:55 前（起飛前 40 分）",
    baggageAllowance: "經濟艙短程線：特惠／基本 1 件 × 23 kg；標準／靈活 2 件 × 23 kg。其他艙等或票面另有標示時，以電子機票免費額度為準。",
    terminalInfoUrl: "https://www.narita-airport.jp/en/flight/airline-search/cal/",
    checkInInfoUrl: "https://www.china-airlines.com/tw/zh/prepare-for-the-fly/information/check-in/online-check-in.html",
    boardingInfoUrl: "https://www.china-airlines.com/tw/zh/prepare-for-the-fly/information/boarding-requirements/boarding-and-transfer.html",
    baggageInfoUrl: "https://www.china-airlines.com/tw/zh/itinerary-booking/ticket-information/fare-family/economy-class.html"
  }
];

export const runningRoutes = [
  {
    id: "imperial-palace",
    accessLabel: "皇居・搭車前往",
    name: "皇居外苑經典環線",
    area: "皇居・東京車站一帶",
    distance: "約 5 km 一圈",
    steps: ["搭車到皇居周邊，先確認入口與步道狀況", "沿皇居外圍步道逆時針跑一圈", "可到 ASICS RUN TOKYO MARUNOUCHI 租鞋、寄物、淋浴"],
    note: "路線依現場跑者規範行進；ASICS 服務與費用先確認。大雨就取消。",
    gpxFile: "./routes/imperial-palace.gpx",
    mapQuery: "皇居 ランニングコース"
  },
  {
    id: "asakusa-cat",
    accessLabel: "淺草・備選路線",
    name: "淺草小貓路線",
    area: "淺草周邊",
    distance: "約 8.1 km",
    steps: ["依完整 GPS 線跡跑完全程，起終點都在淺草一帶", "全長約 8.1 km；起點與終點相距約 12 公尺", "先確認體力、天氣及沿途人行空間，再決定是否出發"],
    note: "GPX 檔名為「子猫（浅草）」；路線名稱依檔案命名，實際路線請看地圖上的 GPS 線跡。",
    gpxFile: "./routes/cat-asakusa.gpx",
    mapQuery: "Asakusa Tokyo"
  },
  {
    id: "skytree",
    accessLabel: "晴空塔・備選長距離",
    name: "晴空塔 GPX 長距離路線",
    area: "墨田區・押上／晴空塔周邊",
    distance: "約 9.8 km",
    steps: ["沿完整 GPS 線跡前往晴空塔周邊", "起點位於晴空塔南側約 3.8 km，先安排交通至起點", "終點距起點約 64 m，依現場步道與路況調整"],
    note: "GPX 檔名為「天空樹副本」；全程約 9.8 km，請依地圖線跡跑，並確認沿途行人動線。",
    gpxFile: "./routes/skytree.gpx",
    mapQuery: "Tokyo Skytree"
  },
  {
    id: "sumida-river",
    accessLabel: "隅田川・備選長距離",
    name: "隅田川河岸長距離路線",
    area: "隅田川・淺草周邊",
    distance: "約 13.1 km",
    steps: ["沿完整 GPX 線跡往返隅田川河岸", "起點與終點相距約 6 公尺", "路線較長，依體力調整距離並留意河岸出入口與橋上動線"],
    note: "GPX 檔名為「隅田川的副本」；全程約 13.1 km，請依地圖 GPS 線跡行進，預留時間與補水。",
    gpxFile: "./routes/sumida-river.gpx",
    mapQuery: "Sumida River Tokyo"
  },
];

export const initialState = {
  selectedDay: "2026-12-09",
  itineraryVersion: 22,
  activities: [
    { id: "a1", day: "2026-12-09", time: "13:30", title: "CI0100 降落成田", place: "成田機場 NRT", kind: "航班", note: "降落時間；入境審查、領行李與買票／換票另預留 45–90 分鐘，依現場排隊狀況調整。" },
    { id: "a2", day: "2026-12-09", time: "14:30–15:00", title: "入境審查・領行李・買票／換票", place: "成田機場 NRT", kind: "入境", note: "順利時預計在此時段完成；若入境或行李延誤，不要趕車，改搭下一班 Access 特快。" },
    { id: "a3", day: "2026-12-09", time: "15:00–15:30", title: "搭乘 Access 特快前往淺草", place: "成田機場 → 淺草站", kind: "交通", note: "預留買票與等車彈性；直通都營淺草線，車程約 60 分鐘，班次及實際到站時間出發前確認。", illustration: "plane" },
    { id: "a42", day: "2026-12-09", time: "16:30 左右", title: "抵達 OMO3・Check-in 放行李", place: "星野 OMO3 淺草", kind: "住宿", note: "依搭到的 Access 特快班次與交通狀況調整抵達時間。" },
    { id: "a4", day: "2026-12-09", time: "17:00", title: "淺草寺 → 仲見世通 → 奧淺草", place: "飯店周邊", kind: "散步", note: "Check-in 後再出發；傍晚可拍雷門。仲見世先逛不買，記下 12/13 想買的品項。", illustration: "temple" },
    { id: "a53", day: "2026-12-09", time: "18:30", title: "晚餐：淺草文字燒 鐵板大吉", place: "東京都台東區淺草 1-14-2（地鐵淺草站步行約 6 分鐘）", kind: "美食", note: "淺草文字燒晚餐；距離淺草寺與飯店步行可達。" },
    { id: "a5", day: "2026-12-09", time: "晚上", title: "松本清淺草店・先買藥妝", place: "淺草周邊（步行可達）", kind: "購物", note: "購買合利他命、痠痛貼布、面膜；第一天不買伴手禮。" },
    { id: "a6", day: "2026-12-09", time: "20:30", title: "OMO Base 夜景・宵夜", place: "OMO3 淺草 13 樓", kind: "休息", note: "免費落語之夜、江戶屋台導覽依飯店當晚公告與場次參加。" },
    { id: "a7", day: "2026-12-10", time: "07:00", title: "起床・外出買早餐", place: "淺草周邊／沿途超商或店家", kind: "早餐", note: "不在飯店 13 樓吃早餐，改在外面買東西吃。" },
    { id: "a8", day: "2026-12-10", time: "07:35", title: "淺草出發前往豐島園", place: "淺草 → 上野 → 新宿 → 豐島園", kind: "交通", note: "銀座線到上野，轉 JR 山手線至新宿，再轉都營大江戶線；約 50–55 分鐘。" },
    { id: "a9", day: "2026-12-10", time: "08:30", title: "抵達豐島園站・影城入口拍照", place: "車站步行約 2 分鐘", kind: "交通", note: "比開門時間提早約 30 分鐘到場，確認入口與票券。" },
    { id: "a10", day: "2026-12-10", time: "09:00", title: "大禮堂・Magical Winter", place: "東京華納兄弟哈利波特影城", kind: "景點", note: "先看巨大聖誕樹與約 400 顆漂浮蠟燭，早到較有機會拍到空景；佈置依當期展示為準。", illustration: "castle" },
    { id: "a11", day: "2026-12-10", time: "09:30", title: "移動樓梯・魔藥教室・海格小屋", place: "影城片場", kind: "景點", note: "依建議動線順序參觀。" },
    { id: "a12", day: "2026-12-10", time: "10:15", title: "禁忌森林・斜角巷・古靈閣", place: "影城片場", kind: "景點", note: "留意禁忌森林冬季飄雪效果；季節場景與特效以當期展示為準。" },
    { id: "a13", day: "2026-12-10", time: "11:15", title: "9¾ 月台・霍格華茲特快車", place: "影城片場", kind: "景點" },
    { id: "a14", day: "2026-12-10", time: "11:30", title: "霍格華茲城堡模型", place: "影城片場", kind: "景點" },
    { id: "a15", day: "2026-12-10", time: "12:00", title: "Food Hall 午餐", place: "影城餐飲區", kind: "美食", note: "可試熱／冷奶油啤酒；依當日供應為準。" },
    { id: "a16", day: "2026-12-10", time: "13:00–13:30", title: "影城商店最後採買・離場", place: "東京華納兄弟哈利波特影城", kind: "購物", note: "學院袍、魔杖、冬季限定、奶油啤酒馬克杯；成人票約 ¥6,600–¥7,300，指定日期時段，建議提前 20 分鐘到；遲到 30 分鐘可能無法入場，規則依官方票券公告。", illustration: "shopping" },
    { id: "a17", day: "2026-12-10", time: "13:30", title: "豐島園 → 池袋", place: "西武線經練馬轉乘", kind: "交通", note: "車程約 17 分鐘。" },
    { id: "a45", day: "2026-12-10", time: "14:00", title: "藍瓶咖啡 池袋店", place: "南池袋公園對面（池袋站步行 3–5 分）", kind: "美食", note: "每日 08:00–20:00；影城行程結束後到池袋喝咖啡休息。" },
    { id: "a46", day: "2026-12-10", time: "15:00", title: "Tabio（靴下屋）東武池袋店", place: "東武百貨店池袋店 1F（女裝）／5F（男裝）", kind: "購物", note: "池袋站直結，逛完直接搭車回淺草。", illustration: "shopping" },
    { id: "a19", day: "2026-12-10", time: "晚上", title: "回淺草吃晚餐・早點休息", place: "池袋 → 淺草", kind: "休息", note: "今天早起，不安排跑步。" },
    { id: "a20", day: "2026-12-11", time: "09:00", title: "飯店出發", place: "淺草 → 外苑", kind: "交通" },
    { id: "a21", day: "2026-12-11", time: "09:30", title: "明治神宮外苑銀杏大道", place: "青山一丁目站步行約 5 分鐘", kind: "散步", note: "約 300 公尺銀杏大道，早上光線較適合拍照；外苑聖誕市集若當日開放可順遊。", illustration: "city" },
    { id: "a23", day: "2026-12-11", time: "11:00", title: "原宿散步", place: "明治神宮 → 竹下通 → 表參道", kind: "散步", note: "表參道點燈時間依現場公告。" },
    { id: "a49", day: "2026-12-11", time: "12:30", title: "藍瓶咖啡 新宿店", place: "NEWoMan SHINJUKU 1F（新宿站南口）", kind: "美食", note: "營業 08:00–21:00（週日至 20:30）；喝杯手沖咖啡、買咖啡豆或周邊，開啟新宿由南向北一站式購物動線。" },
    { id: "a50", day: "2026-12-11", time: "13:15", title: "mont-bell 新宿南口店", place: "NMF 新宿南口ビル 1F（NEWoMan 過馬路步行約 3 分）", kind: "購物", note: "營業 10:00–21:00；樓層寬敞、登山與戶外機能服飾齊全，試穿舒適。", illustration: "shopping" },
    { id: "a51", day: "2026-12-11", time: "14:00", title: "Tabio 靴下屋（馬拉松五指襪）", place: "LUMINE 2 4F／LUMINE EST 3F（新宿南口→東口）", kind: "購物", note: "營業 11:00–21:00；先逛南口 LUMINE 2 4F（Tabio chaussette），穿過車站通道步行 3–5 分至東口 LUMINE EST 3F 找更齊全的 Tabio Sports Racing Run 五指中筒襪。", illustration: "shopping" },
    { id: "a52", day: "2026-12-11", time: "15:00", title: "Alpen TOKYO・aminoVITAL 補給品", place: "新宿東口旗艦店 B2F–8F（LUMINE EST 東口步行約 2 分）", kind: "購物", note: "平日 11:00–22:00；跑步專區買 aminoVITAL 能量果凍、BCAA 粉末包（金裝／藍裝）與跑鞋裝備，放最後一站最省力（帶護照正本辦免稅）。旁有地下連通道 Metro Promenade 直通地鐵新宿三丁目／新宿站，搭丸之內線至赤坂見附同月台轉銀座線即可輕鬆回淺草。", illustration: "shopping" },
    { id: "a27", day: "2026-12-11", time: "17:00", title: "澀谷青之洞窟開幕", place: "澀谷・PARCO・109", kind: "活動", note: "預計 17:00–22:00；雨天反光效果佳，穿防水外套。開幕時間及人流依主辦公告。", illustration: "lights" },
    { id: "a28", day: "2026-12-12", time: "07:30", title: "東京大學本鄉校區銀杏", place: "本鄉三丁目站步行約 8 分鐘", kind: "散步", note: "校園銀杏狀況依當日落葉與天氣而異，順路看看，不為銀杏額外繞行。", illustration: "city" },
    { id: "a54", day: "2026-12-12", time: "09:00", title: "小網神社（強運厄除・洗錢）", place: "東京都中央区日本橋小網町 16-23（都營淺草線人形町站 A5 出口步行約 7 分）", kind: "景點", note: "步行路線：A5 出口出來往右直走 → 第一個紅綠燈過馬路到左側 → 看到右手邊「なか卯」左轉 → 第一個十字路口右轉直走，右前方即見神社神樂殿。週六建議 09:00 前後抵達較少排隊，記得帶御朱印帳。", illustration: "temple" },
    { id: "a31", day: "2026-12-12", time: "下午", title: "銀座逛街・聖誕禮盒", place: "銀座三越・GINZA SIX", kind: "購物", note: "購物主力日；可找 Press Butter Sand、Yoku Moku 聖誕包裝。", illustration: "shopping" },
    { id: "a48", day: "2026-12-12", time: "下午", title: "Polène 包包（GINZA SIX 門市）", place: "GINZA SIX 1F（銀座站 A3 出口步行約 2 分）", kind: "購物", note: "每日 10:30–20:30；就在 GINZA SIX 內，逛街順路且全室內不怕下雨。", illustration: "shopping" },
    { id: "a32", day: "2026-12-12", time: "16:00", title: "丸之內聖誕樹・香檳金燈飾", place: "丸之內", kind: "活動", note: "燈飾範圍與點燈時間以現場公告為準。", illustration: "lights" },
    { id: "a34", day: "2026-12-12", time: "18:00", title: "東京車站一番街・東京禮物調色盤買伴手禮", place: "東京車站一番街 1F（JR 八重洲北口改札外左側・免進站）", kind: "購物", note: "Tokyo Gift Palette 平日 09:30–20:30、週末例假日 09:00–20:30（約 35–40 間名產店）；集中採買 BRULEE MERIZE、Butter Butler、PISTA & TOKYO、NEWYORK PERFECT CHEESE、neko chef、VANILLABEANS、茶織屋 CHAORI-YA，熱門品項售完為止。", illustration: "station" },
    { id: "a35", day: "2026-12-12", time: "18:30", title: "六本木櫸坂・東京中城點燈", place: "六本木櫸坂・東京鐵塔・東京中城", kind: "活動", note: "看櫸坂燈海與東京鐵塔，再看東京中城泡泡燈光秀；泡泡燈光秀資訊及 12/20 結束日期請以主辦公告為準。若雨勢轉小可多留 30 分鐘。", illustration: "lights" },
    { id: "a38", day: "2026-12-13", time: "09:00", title: "最後一次飯店早餐・晨景", place: "OMO3 淺草 13 樓", kind: "早餐", note: "欣賞淺草寺與晴空塔晨景。" },
      { id: "a39", day: "2026-12-13", time: "09:30–09:45", title: "仲見世通最後採買", place: "仲見世通・淺草周邊", kind: "購物", note: "快速購買已選定的小店商品；09:45 回飯店取行李、退房。", illustration: "temple" },
      { id: "a43", day: "2026-12-13", time: "09:45", title: "回飯店取行李・退房", place: "星野 OMO3 淺草", kind: "住宿", note: "最後確認房間與行李，再前往淺草站。" },
      { id: "a40", day: "2026-12-13", time: "10:00", title: "從飯店出發搭 Access 特快去成田", place: "OMO3 淺草 → 淺草站 → 成田機場", kind: "交通", note: "步行至淺草站後搭乘京成 Access 特快，車程約 60 分鐘；預計 11:00–11:30 抵達成田第 2 航廈，確保 12:00 前到機場並保留交通緩衝。" },
      { id: "a44", day: "2026-12-13", time: "11:00–11:30", title: "抵達成田第 2 航廈・報到託運", place: "成田機場 T2", kind: "機場", note: "目標 12:00 前抵達，距離 14:35 起飛至少約 2 小時 35 分；確認報到櫃檯與登機門資訊。" },
    { id: "a41", day: "2026-12-13", time: "14:35", title: "CI0101 成田起飛", place: "NRT T2 → TPE", kind: "航班", note: "華航網路報到最晚於起飛前 60 分鐘截止；至少於起飛前 40 分鐘抵達登機門。實際櫃檯截止及登機門關閉時間依登機證與現場公告，預計 17:45 抵達桃園機場。" }
  ],
  expenses: [],
  shopping: [
    { id: "s2", day: "2026-12-09", store: "松本清淺草店", title: "合利他命", checked: false },
    { id: "s3", day: "2026-12-09", store: "松本清淺草店", title: "痠痛貼布", checked: false },
    { id: "s4", day: "2026-12-09", store: "松本清淺草店", title: "面膜", checked: false },
    { id: "s5", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "學院袍", checked: false },
    { id: "s6", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "魔杖", checked: false },
    { id: "s7", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "冬季限定商品", checked: false },
    { id: "s8", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "奶油啤酒馬克杯", checked: false },
    { id: "s34", day: "2026-12-11", store: "藍瓶咖啡 新宿店", title: "手沖咖啡／咖啡豆或周邊", checked: false },
    { id: "s35", day: "2026-12-11", store: "mont-bell 新宿南口店", title: "登山／戶外機能服飾", checked: false },
    { id: "s36", day: "2026-12-11", store: "Tabio 靴下屋（LUMINE 2／LUMINE EST）", title: "Tabio Sports 馬拉松五指中筒襪（Racing Run 五本指）", checked: false },
    { id: "s37", day: "2026-12-11", store: "Alpen TOKYO 新宿東口", title: "aminoVITAL 能量果凍／BCAA 粉末包（金裝／藍裝）", checked: false },
    { id: "s38", day: "2026-12-11", store: "Alpen TOKYO 新宿東口", title: "跑鞋或跑步裝備（帶護照正本辦免稅）", checked: false },
    { id: "s39", day: "2026-12-12", store: "東京車站一番街（東京禮物調色盤 1F）", title: "PISTA & TOKYO 開心果夾心餅乾（開心果奶油內餡搭烘烤碎粒）", checked: false },
    { id: "s40", day: "2026-12-12", store: "東京車站一番街（東京禮物調色盤 1F）", title: "BRULEE MERIZE 生布蕾塔／焦糖布蕾奶油塔（八重洲北口改札外 1F）", checked: false },
    { id: "s41", day: "2026-12-12", store: "東京車站一番街（東京禮物調色盤 1F）", title: "Butter Butler 奶油千層酥／奶油費南雪（東京禮物調色盤限定款＋熱銷費南雪）", checked: false },
    { id: "s45", day: "2026-12-12", store: "東京車站一番街（東京禮物調色盤 1F）", title: "NEWYORK PERFECT CHEESE 起司奶油脆餅", checked: false },
    { id: "s42", day: "2026-12-12", store: "東京車站一番街（東京禮物調色盤 1F）", title: "neko chef 貓咪費南雪（貓咪鐵盒可愛，送禮討喜）", checked: false },
    { id: "s43", day: "2026-12-12", store: "東京車站一番街（東京禮物調色盤 1F）", title: "VANILLABEANS 巧克力夾心餅乾（濃郁不膩、精品紙袋包裝）", checked: false },
    { id: "s44", day: "2026-12-12", store: "東京車站一番街（東京禮物調色盤 1F）", title: "茶織屋 CHAORI-YA（焙茶／抹茶米果、焙茶千層酥，不愛太甜首選）", checked: false },
    { id: "s26", day: "2026-12-13", store: "淺草周邊小店", title: "前幾天記下的店家與商品", checked: false }
  ],
  packing: [
    { id: "p1", category: "重要文件", title: "護照", checked: false },
    { id: "p2", category: "重要文件", title: "機票與住宿確認資料", checked: false },
    { id: "p3", category: "重要文件", title: "旅遊保險資料", checked: false },
    { id: "p4", category: "重要文件", title: "信用卡與少量日圓現金", checked: false },
    { id: "p31", category: "重要文件", title: "華航信用卡", checked: false },
    { id: "p28", category: "重要文件", title: "Visit Japan Web 申請", checked: false },
    { id: "p32", category: "重要文件", title: "國際漫遊", checked: false },
    { id: "p5", category: "隨身用品", title: "手機與充電線", checked: false },
    { id: "p6", category: "隨身用品", title: "行動電源（放在獨立塑膠袋中）", checked: false },
    { id: "p7", category: "隨身用品", title: "交通 IC 卡", checked: false },
    { id: "p25", category: "隨身用品", title: "御朱印（御朱印帳）", checked: false },
    { id: "p8", category: "隨身用品", title: "常備藥品", checked: false },
    { id: "p9", category: "衣物配件", title: "保暖外套與圍巾", checked: false },
    { id: "p10", category: "衣物配件", title: "好走的鞋", checked: false },
    { id: "p11", category: "衣物配件", title: "襪子與換洗衣物", checked: false },
    { id: "p12", category: "衣物配件", title: "摺疊傘 1 支（若未自備，第一天到成田先買；超商有售）", checked: false },
    { id: "p18", category: "衣物配件", title: "輕便雨衣 1 件", checked: false },
    { id: "p19", category: "衣物配件", title: "防水鞋或防水噴霧（二選一，淺草雨天地面濕滑）", checked: false },
    { id: "p20", category: "衣物配件", title: "發熱衣（12/10–12/12 濕冷日，體感約 5–7°C）", checked: false },
    { id: "p21", category: "衣物配件", title: "手套 1 副（12/10–12/12 濕冷日，體感約 5–7°C）", checked: false },
    { id: "p22", category: "衣物配件", title: "額外襪子 2 雙（雨天替換）", checked: false },
    { id: "p23", category: "隨身用品", title: "夾鏈袋 1 個（收濕口罩／票券）", checked: false },
    { id: "p24", category: "其他", title: "大塑膠袋 1 個（隔開濕衣服與濕傘）", checked: false },
    { id: "p30", category: "其他", title: "購物袋", checked: false },
    { id: "p13", category: "跑步用品", title: "速乾跑步上衣與運動褲", checked: false },
    { id: "p14", category: "跑步用品", title: "已穿合腳的跑鞋", checked: false },
    { id: "p15", category: "跑步用品", title: "運動襪", checked: false },
    { id: "p16", category: "跑步用品", title: "輕便防風外套與手套（清晨保暖）", checked: false },
    { id: "p26", category: "跑步用品", title: "脖圍", checked: false },
    { id: "p27", category: "跑步用品", title: "一般帽子與毛帽", checked: false },
    { id: "p29", category: "跑步用品", title: "薄外套", checked: false },
    { id: "p17", category: "跑步用品", title: "手機腰包、運動毛巾與替換衣物", checked: false }
  ]
};

export const categories = ["重要文件", "隨身用品", "衣物配件", "跑步用品", "其他"];
export const tripBudget = 80000;
