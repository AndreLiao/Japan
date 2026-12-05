export const tripDays = [
  { id: "2026-12-09", short: "09", weekday: "週三", english: "WEDNESDAY", title: "淺草・抵達日", noteTitle: "先休息，不扛伴手禮", note: "仲見世先逛、記下想買的店，12/13 再採買。晚上可看 OMO Base 當日公告，確認落語或江戶屋台導覽場次；今天不安排跑步。" },
  { id: "2026-12-10", short: "10", weekday: "週四", english: "THURSDAY", title: "哈利波特影城・池袋", noteTitle: "指定時段門票", note: "成人票約 ¥6,600–¥7,300；提前確認官方日期與時段，建議提早 20 分鐘到。遲到可能無法入場，規則以票券公告為準。影城全室內；早起日不跑步。" },
  { id: "2026-12-11", short: "11", weekday: "週五", english: "FRIDAY", title: "銀杏・原宿・晴空塔・澀谷", noteTitle: "電器先核對電壓", note: "外苑銀杏與原宿順遊；代代木公園 5 km 跑步遇雨取消。日本 100V，購買前確認標示 100–240V；日本版 Dyson 不適合直接帶回台灣，重型電鍋可考慮日本 Amazon 寄送。" },
  { id: "2026-12-12", short: "12", weekday: "週六", english: "SATURDAY", title: "東大銀杏・皇居・點燈馬拉松", noteTitle: "冷雨日・購物主力", note: "依序走東大、皇居、築地、銀座、丸之內、東京車站、六本木。皇居跑步逆時針；大雨時取消戶外跑步，晚上可搭計程車回淺草。若雨勢轉小，六本木可多留 30 分鐘；活動時間以現場公告為準。" },
  { id: "2026-12-13", short: "13", weekday: "週日", english: "SUNDAY", title: "淺草・回程", noteTitle: "採買與機場留緩衝", note: "隅田川 3–5 km 輕鬆跑只在無雨且提早起床時安排；若維持 09:00 起床就跳過跑步，避免壓縮仲見世採買與 11:30 出發。Access 特快班次請當天確認。" }
];

export const dailyTransport = {
  "2026-12-09": [
    { origin: "Narita Airport Terminal 1", destination: "Asakusa Station Tokyo", from: "成田機場 → 淺草", line: "京成 Access 特快，直通都營淺草線", duration: "約 60 分", fare: 1400, mode: "transit" }
  ],
  "2026-12-10": [
    { origin: "Asakusa Station Tokyo", destination: "Toshimaen Station Tokyo", from: "淺草 → 豐島園", line: "銀座線到上野，轉 JR 山手線至新宿，再轉都營大江戶線", duration: "約 50–55 分", fare: 650, mode: "transit" },
    { origin: "Toshimaen Station Tokyo", destination: "Ikebukuro Station Tokyo", from: "豐島園 → 池袋", line: "西武豐島線到練馬，轉西武池袋線", duration: "約 17 分", fare: 360, mode: "transit" },
    { origin: "Ikebukuro Station Tokyo", destination: "Asakusa Station Tokyo", from: "池袋 → 淺草", line: "JR 山手線至上野，轉東京 Metro 銀座線", duration: "約 30–35 分", fare: 360, mode: "transit" }
  ],
  "2026-12-11": [
    { origin: "Asakusa Station Tokyo", destination: "Aoyama-itchome Station Tokyo", from: "淺草 → 外苑銀杏大道", line: "東京 Metro 銀座線直達青山一丁目，步行約 5 分", duration: "約 30–35 分", fare: 260, mode: "transit" },
    { origin: "Meiji Jingu Gaien", destination: "Meiji Shrine Tokyo", from: "外苑 → 原宿／代代木公園", line: "步行串聯景點", duration: "約 15–20 分", fare: 0, mode: "walking" },
    { origin: "Harajuku Station Tokyo", destination: "Oshiage Station Tokyo", from: "原宿 → 晴空塔／押上", line: "JR 山手線至澀谷，轉東京 Metro 半藏門線", duration: "約 30–35 分", fare: 400, mode: "transit" },
    { origin: "Oshiage Station Tokyo", destination: "Akihabara Station Tokyo", from: "晴空塔／押上 → 秋葉原", line: "都營淺草線到淺草橋，轉 JR 總武線", duration: "約 15–20 分", fare: 330, mode: "transit" },
    { origin: "Akihabara Station Tokyo", destination: "Ueno Station Tokyo", from: "秋葉原 → 上野", line: "JR 山手線或京濱東北線", duration: "約 4 分", fare: 150, mode: "transit" },
    { origin: "Ueno Station Tokyo", destination: "Shibuya Station Tokyo", from: "上野 → 澀谷", line: "東京 Metro 銀座線直達", duration: "約 30 分", fare: 260, mode: "transit" }
  ],
  "2026-12-12": [
    { origin: "Asakusa Station Tokyo", destination: "Hongo-sanchome Station Tokyo", from: "淺草 → 東京大學本鄉校區", line: "銀座線到上野，步行轉都營大江戶線至本鄉三丁目", duration: "約 20–25 分", fare: 330, mode: "transit" },
    { origin: "Hongo-sanchome Station Tokyo", destination: "Imperial Palace Tokyo", from: "本鄉 → 皇居", line: "東京 Metro 丸之內線至霞關，步行到皇居跑步入口", duration: "約 15–20 分", fare: 180, mode: "transit" },
    { origin: "Kasumigaseki Station Tokyo", destination: "Tsukiji Station Tokyo", from: "皇居 → 築地", line: "日比谷線由霞關直達築地", duration: "約 15 分", fare: 180, mode: "transit" },
    { origin: "Tsukiji Outer Market Tokyo", destination: "Ginza Six Tokyo", from: "築地 → 銀座", line: "步行", duration: "約 15 分", fare: 0, mode: "walking" },
    { origin: "Ginza Station Tokyo", destination: "Tokyo Station Tokyo", from: "銀座 → 東京車站", line: "丸之內線一站，或步行", duration: "約 5–15 分", fare: 180, mode: "transit" },
    { origin: "Tokyo Station Tokyo", destination: "Roppongi Station Tokyo", from: "東京車站 → 六本木", line: "丸之內線到霞關，轉日比谷線", duration: "約 20–25 分", fare: 210, mode: "transit" },
    { origin: "Roppongi Hills Tokyo", destination: "OMO3 Asakusa Tokyo", from: "六本木 → 淺草", line: "大雨時建議搭計程車", duration: "約 25 分", fare: "依跳表", mode: "driving" }
  ],
  "2026-12-13": [
    { origin: "Asakusa Station Tokyo", destination: "Narita Airport Terminal 1", from: "淺草 → 成田機場", line: "京成 Access 特快，直通都營淺草線", duration: "約 60 分", fare: 1400, mode: "transit" }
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
  { direction: "去程", flightNumber: "CI0100", date: "12月09日・週三", departureTime: "09:30", departureAirport: "TPE", arrivalTime: "13:30", arrivalAirport: "NRT" },
  { direction: "回程", flightNumber: "CI0101", date: "12月13日・週日", departureTime: "14:35", departureAirport: "NRT", arrivalTime: "17:45", arrivalAirport: "TPE" }
];

export const runningRoutes = [
  {
    id: "imperial-palace",
    accessLabel: "12/12・搭車前往",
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
  itineraryVersion: 4,
  activities: [
    { id: "a1", day: "2026-12-09", time: "13:30", title: "抵達成田機場・入境", place: "成田機場 NRT", kind: "航班", note: "搭乘 CI0100；入境與領行李預留約 40–60 分鐘。" },
    { id: "a2", day: "2026-12-09", time: "14:30", title: "Access 特快前往淺草", place: "成田機場 → 淺草站", kind: "交通", note: "直通都營淺草線，車程約 60 分鐘；先確認班次與乘車月台。", illustration: "plane" },
    { id: "a3", day: "2026-12-09", time: "15:30–16:00", title: "OMO3 Check-in・放行李", place: "星野 OMO3 淺草", kind: "住宿" },
    { id: "a4", day: "2026-12-09", time: "16:30", title: "淺草寺 → 仲見世通 → 奧淺草", place: "飯店周邊", kind: "散步", note: "傍晚光線適合拍雷門；仲見世先逛不買，記下 12/13 想買的品項。", illustration: "temple" },
    { id: "a5", day: "2026-12-09", time: "晚上", title: "唐吉訶德淺草店・先買藥妝", place: "飯店步行約 5 分鐘", kind: "購物", note: "購買 EVE、合利他命、痠痛貼布、面膜；第一天不買伴手禮。" },
    { id: "a6", day: "2026-12-09", time: "20:30", title: "OMO Base 夜景・宵夜", place: "OMO3 淺草 13 樓", kind: "休息", note: "免費落語之夜、江戶屋台導覽依飯店當晚公告與場次參加。" },
    { id: "a7", day: "2026-12-10", time: "07:00", title: "起床・13 樓早餐", place: "OMO3 淺草", kind: "早餐" },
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
    { id: "a18", day: "2026-12-10", time: "下午", title: "Sunshine City・Pokémon Center／Animate", place: "池袋 Sunshine City", kind: "購物", note: "順路逛即可，不用特別跑其他區。", illustration: "shopping" },
    { id: "a19", day: "2026-12-10", time: "晚上", title: "回淺草吃晚餐・早點休息", place: "池袋 → 淺草", kind: "休息", note: "今天早起，不安排跑步。" },
    { id: "a20", day: "2026-12-11", time: "09:00", title: "飯店出發", place: "淺草 → 外苑", kind: "交通" },
    { id: "a21", day: "2026-12-11", time: "09:30", title: "明治神宮外苑銀杏大道", place: "青山一丁目站步行約 5 分鐘", kind: "散步", note: "約 300 公尺銀杏大道，早上光線較適合拍照；外苑聖誕市集若當日開放可順遊。", illustration: "city" },
    { id: "a22", day: "2026-12-11", time: "10:00", title: "代代木公園 5 km 輕鬆跑（可選）", place: "代代木公園・Runtrip BASE", kind: "跑步", note: "泥土路；Runtrip BASE 可寄物、淋浴，服務依當日營業與規定。下雨就取消。", illustration: "city" },
    { id: "a23", day: "2026-12-11", time: "11:00", title: "原宿散步", place: "明治神宮 → 竹下通 → 表參道", kind: "散步", note: "表參道點燈時間依現場公告。" },
    { id: "a24", day: "2026-12-11", time: "12:30", title: "東京晴空塔城", place: "東京晴空塔", kind: "景點", note: "晴空塔 5 樓查看東京香蕉寶可夢聯名與晴空塔限定零食；伴手禮主力依購物清單留到 12/12。", illustration: "tower" },
    { id: "a25", day: "2026-12-11", time: "下午", title: "秋葉原 Bic Camera AKIBA", place: "秋葉原", kind: "購物", note: "美容家電與 3C；先存優惠券，確認折扣能否與退稅併用。日本 100V，確認商品標示 100–240V；日本版 Dyson 不建議帶回台灣，重型電鍋可考慮 Amazon JP 寄送；不要在機場買電器。", illustration: "shopping" },
    { id: "a26", day: "2026-12-11", time: "下午", title: "上野阿美橫町補藥妝", place: "上野", kind: "購物", note: "補 KOSE 定妝噴霧、&honey 洗護及藥妝；退稅請帶護照。" },
    { id: "a27", day: "2026-12-11", time: "17:00", title: "澀谷青之洞窟開幕", place: "澀谷・PARCO・109", kind: "活動", note: "預計 17:00–22:00；雨天反光效果佳，穿防水外套。開幕時間及人流依主辦公告。", illustration: "lights" },
    { id: "a28", day: "2026-12-12", time: "07:30", title: "東京大學本鄉校區銀杏", place: "本鄉三丁目站步行約 8 分鐘", kind: "散步", note: "校園銀杏狀況依當日落葉與天氣而異，順路看看，不為銀杏額外繞行。", illustration: "city" },
    { id: "a29", day: "2026-12-12", time: "08:30", title: "皇居外苑 5 km 逆時針跑（可選）", place: "皇居周邊・ASICS RUN TOKYO MARUNOUCHI", kind: "跑步", note: "依現場跑道規範逆時針；ASICS 可租鞋、寄物、淋浴，服務與費用先確認。雨勢大就取消。" },
    { id: "a30", day: "2026-12-12", time: "10:30", title: "築地場外市場早午餐", place: "都營淺草線至東銀座，再步行", kind: "美食", note: "由淺草搭都營淺草線到東銀座約 15 分鐘，再步行前往。", illustration: "market" },
    { id: "a31", day: "2026-12-12", time: "下午", title: "銀座逛街・聖誕禮盒", place: "銀座三越・GINZA SIX", kind: "購物", note: "購物主力日；可找 Press Butter Sand、Yoku Moku 聖誕包裝。", illustration: "shopping" },
    { id: "a32", day: "2026-12-12", time: "16:00", title: "丸之內聖誕樹・香檳金燈飾", place: "丸之內", kind: "活動", note: "燈飾範圍與點燈時間以現場公告為準。", illustration: "lights" },
    { id: "a33", day: "2026-12-12", time: "16:15", title: "哈利波特聖誕快閃", place: "新丸之內大樓 3F", kind: "購物", note: "飛天車、活點地圖、時光器、海格生日蛋糕吊飾；滿 ¥7,700 贈托特包，依現場活動規則。", illustration: "castle" },
    { id: "a34", day: "2026-12-12", time: "18:00", title: "東京車站一番街・集中買伴手禮", place: "東京車站", kind: "購物", note: "NewYork Perfect Cheese、Press Butter Sand、東京香蕉寶可夢聯名、N.Y.C. SAND、Yoku Moku；熱門品項售完為止。", illustration: "station" },
    { id: "a35", day: "2026-12-12", time: "18:30", title: "六本木櫸坂・東京中城點燈", place: "六本木櫸坂・東京鐵塔・東京中城", kind: "活動", note: "看櫸坂燈海與東京鐵塔，再看東京中城泡泡燈光秀；泡泡燈光秀資訊及 12/20 結束日期請以主辦公告為準。若雨勢轉小可多留 30 分鐘。", illustration: "lights" },
    { id: "a36", day: "2026-12-12", time: "晚上", title: "大雨時搭計程車回淺草", place: "六本木 → OMO3 淺草", kind: "交通", note: "車程約 25 分鐘，依路況與跳表計價。" },
    { id: "a37", day: "2026-12-13", time: "07:30", title: "隅田川 3–5 km 輕鬆跑（可選）", place: "櫻橋 ↔ 吾妻橋", kind: "跑步", note: "飯店步行約 1 分鐘到河濱；無雨再跑。若維持 09:00 起床，請跳過此跑步以免壓縮退房與採買。" },
    { id: "a38", day: "2026-12-13", time: "09:00", title: "最後一次飯店早餐・晨景", place: "OMO3 淺草 13 樓", kind: "早餐", note: "欣賞淺草寺與晴空塔晨景；若要跑步需提前起床。" },
    { id: "a39", day: "2026-12-13", time: "09:30–11:00", title: "仲見世通最後採買", place: "仲見世通・淺草周邊", kind: "購物", note: "買淺草限定燒與前幾天記下的小店；11:00 回飯店拿行李。", illustration: "temple" },
    { id: "a40", day: "2026-12-13", time: "11:30", title: "Access 特快前往成田", place: "淺草站 → 成田機場 NRT", kind: "交通", note: "車程約 60 分鐘，約 12:30 抵達；實際班次與車程出發前確認。" },
    { id: "a41", day: "2026-12-13", time: "14:35", title: "CI0101 成田起飛", place: "NRT → TPE", kind: "航班", note: "預計 17:45 抵達桃園機場。" }
  ],
  expenses: [],
  shopping: [
    { id: "s1", day: "2026-12-09", store: "唐吉訶德淺草店", title: "EVE 止痛藥", checked: false },
    { id: "s2", day: "2026-12-09", store: "唐吉訶德淺草店", title: "合利他命", checked: false },
    { id: "s3", day: "2026-12-09", store: "唐吉訶德淺草店", title: "痠痛貼布", checked: false },
    { id: "s4", day: "2026-12-09", store: "唐吉訶德淺草店", title: "面膜", checked: false },
    { id: "s5", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "學院袍", checked: false },
    { id: "s6", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "魔杖", checked: false },
    { id: "s7", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "冬季限定商品", checked: false },
    { id: "s8", day: "2026-12-10", store: "東京華納兄弟哈利波特影城", title: "奶油啤酒馬克杯", checked: false },
    { id: "s9", day: "2026-12-10", store: "池袋 Sunshine City", title: "Pokémon Center", checked: false },
    { id: "s10", day: "2026-12-10", store: "池袋 Sunshine City", title: "Animate", checked: false },
    { id: "s12", day: "2026-12-11", store: "東京晴空塔城", title: "晴空塔限定零食", checked: false },
    { id: "s13", day: "2026-12-11", store: "秋葉原 Bic Camera AKIBA", title: "Panasonic 美容儀（確認 100–240V）", checked: false },
    { id: "s14", day: "2026-12-11", store: "秋葉原 Bic Camera AKIBA", title: "SALONIA 吹風機／直髮夾（確認電壓）", checked: false },
    { id: "s15", day: "2026-12-11", store: "上野阿美橫町", title: "一般藥妝補貨（帶護照退稅）", checked: false },
    { id: "s16", day: "2026-12-12", store: "銀座三越／GINZA SIX", title: "聖誕限定禮盒", checked: false },
    { id: "s17", day: "2026-12-12", store: "新丸之內大樓 3F", title: "飛天車吊飾", checked: false },
    { id: "s18", day: "2026-12-12", store: "新丸之內大樓 3F", title: "活點地圖吊飾", checked: false },
    { id: "s19", day: "2026-12-12", store: "新丸之內大樓 3F", title: "時光器吊飾", checked: false },
    { id: "s20", day: "2026-12-12", store: "新丸之內大樓 3F", title: "海格生日蛋糕吊飾", checked: false },
    { id: "s21", day: "2026-12-12", store: "新丸之內大樓 3F", title: "滿 ¥7,700 贈托特包（確認活動條件）", checked: false },
    { id: "s22", day: "2026-12-12", store: "東京車站一番街", title: "NewYork Perfect Cheese", checked: false },
    { id: "s23", day: "2026-12-12", store: "東京車站一番街", title: "Press Butter Sand 聖誕包裝", checked: false },
    { id: "s24", day: "2026-12-12", store: "東京車站一番街", title: "N.Y.C. SAND", checked: false },
    { id: "s11", day: "2026-12-12", store: "東京車站一番街", title: "東京香蕉寶可夢聯名", checked: false },
    { id: "s25", day: "2026-12-13", store: "仲見世通", title: "淺草限定燒", checked: false },
    { id: "s26", day: "2026-12-13", store: "淺草周邊小店", title: "前幾天記下的店家與商品", checked: false },
    { id: "s27", day: "2026-12-11", store: "秋葉原 Bic Camera AKIBA", title: "DJI Osmo Pocket 4 Pro（先確認型號與上市）", checked: false },
    { id: "s28", day: "2026-12-11", store: "秋葉原 Bic Camera AKIBA", title: "Zojirushi 象印保溫瓶", checked: false },
    { id: "s29", day: "2026-12-11", store: "秋葉原 Bic Camera AKIBA", title: "存優惠券（依品類可能最高 7%）；確認能否與退稅併用", checked: false },
    { id: "s30", day: "2026-12-11", store: "秋葉原 Bic Camera AKIBA", title: "辦理免稅時帶護照", checked: false },
    { id: "s31", day: "2026-12-11", store: "上野阿美橫町", title: "KOSE 定妝噴霧", checked: false },
    { id: "s32", day: "2026-12-11", store: "上野阿美橫町", title: "&honey 洗護用品", checked: false },
    { id: "s33", day: "2026-12-12", store: "東京車站一番街", title: "Yoku Moku 聖誕包裝", checked: false }
  ],
  packing: [
    { id: "p1", category: "重要文件", title: "護照", checked: false },
    { id: "p2", category: "重要文件", title: "機票與住宿確認資料", checked: false },
    { id: "p3", category: "重要文件", title: "旅遊保險資料", checked: false },
    { id: "p4", category: "重要文件", title: "信用卡與少量日圓現金", checked: false },
    { id: "p5", category: "隨身用品", title: "手機與充電線", checked: false },
    { id: "p6", category: "隨身用品", title: "行動電源", checked: false },
    { id: "p7", category: "隨身用品", title: "交通 IC 卡", checked: false },
    { id: "p8", category: "隨身用品", title: "常備藥品", checked: false },
    { id: "p9", category: "衣物配件", title: "保暖外套與圍巾", checked: false },
    { id: "p10", category: "衣物配件", title: "好走的鞋", checked: false },
    { id: "p11", category: "衣物配件", title: "襪子與換洗衣物", checked: false },
    { id: "p12", category: "衣物配件", title: "折疊傘", checked: false },
    { id: "p13", category: "跑步用品", title: "速乾跑步上衣與運動褲", checked: false },
    { id: "p14", category: "跑步用品", title: "已穿合腳的跑鞋", checked: false },
    { id: "p15", category: "跑步用品", title: "運動襪", checked: false },
    { id: "p16", category: "跑步用品", title: "輕便防風外套與手套（清晨保暖）", checked: false },
    { id: "p17", category: "跑步用品", title: "手機腰包、運動毛巾與替換衣物", checked: false }
  ]
};

export const categories = ["重要文件", "隨身用品", "衣物配件", "跑步用品", "其他"];
export const tripBudget = 80000;
