export const ORG_CONFIG = {
  brandEn: "DISTANCE SKATEBOARDING TAIWAN — LDP",
  brandShort: "TAIWAN LDP",
  brandZh: "台灣長距離滑板聯盟",
  brandEnTitle: "TAIWAN DISTANCE SKATEBOARDING",
  heroHeadline: "探索台灣指標路線，定義滑板耐力極限",
  enHeroHeadline: "Explore Taiwan's Iconic Routes, Redefine Skateboarding Endurance",
  heroDescription:
    "致力於推廣台灣長距離滑板運動（Long Distance Pumping & Pushing）。從 2026 首站南投鳥嘴潭出發，打造純粹、透明且具公信力的長距離滑板賽事與完賽認證體系。",
  enHeroDescription:
    "Dedicated to promoting Long Distance Pumping & Pushing (LDP) in Taiwan. Starting from our 2026 inaugural stop at Niaozuitan, Nantou, we build pure, transparent distance skateboarding events and official finisher records.",
  googleSheetApiUrl:
    "https://script.google.com/macros/s/AKfycby3Mg70DJEc6ZZsnkZyegHcI6ytzSDLBVOaUqIJY9qrXIkA_mh1m6yuA5oG-6PLqDr2/exec",
  social: {
    facebookGroup: "https://www.facebook.com/share/g/1Bwszfb76G/",
    instagram: "https://www.instagram.com/你的IG帳號",
  },
  images: {
    heroBg: "/hero-bg.jpg",
    track1: "https://photos.smugmug.com/photos/i-LQGgBBB/0/L5H6jKbSDD7cFPcTb8n7sS3VrHL4w8Tdvg5T6JTXj/L/IMG_0741-L.jpg",
    track2: "https://photos.smugmug.com/photos/i-wHGmjVF/0/NdSHjSzVThMgDLWXJC2H7VB6ZfmWN8kvC3N8DNrtR/L/IMG_0738-L.jpg",
  },
};

export const IDSA_DIVISIONS = {
  disciplines: [
    { code: "Push-Open", label: "Push-Open（男子組 / 純滑行）", enLabel: "Push-Open (Men / Skate Only)" },
    { code: "Push-Women", label: "Push-Women（女子組 / 純滑行）", enLabel: "Push-Women (Women / Skate Only)" },
    { code: "SUP", label: "SUP（純划槳組 / Paddle Only）", enLabel: "SUP (Land Paddle Only)" },
    { code: "SUP+", label: "SUP+（划槳＋滑行組 / Paddle Push）", enLabel: "SUP+ (Paddle & Push)" },
  ],
  ageCategories: ["14-18", "19-29", "30-39", "40-49", "50-59", "60+"],
};

export const TOUR_STOPS = [
  {
    id: "nzt-6hr-2026",
    stopCode: "2026 SEASON // 創始站",
    region: "CENTRAL",
    regionLabel: "中部 • 南投草屯",
    enRegionLabel: "CENTRAL • Caotun, Nantou",
    status: "OPEN",
    statusLabel: "開放報名中（限額 30 人）",
    enStatusLabel: "OPEN (30 RIDERS CAP)",
    title: "鳥嘴潭 LDP 6HR 自助耐力挑戰賽",
    enTitle: "Niaozuitan 6HR Self-Supported Endurance Challenge",
    tagline: "「沒有拱門、沒有交管、沒有補給站，只有你、滑板，還有無盡的 6 小時。」",
    enTagline: "\"No start arch, no traffic marshals, no aid stations — just you, your board, and 6 relentless hours.\"",
    date: "2026 / 12 / 12 (六) 09:00 起滑",
    enDate: "2026 / 12 / 12 (SAT) 09:00 START",
    timeRange: "09:00 — 15:00（共計 6 小時）",
    enTimeRange: "09:00 — 15:00 (6 Hours Total)",
    targetTimestamp: "2026-12-12T09:00:00+08:00",
    venue: "南投草屯 • 鳥嘴潭人工湖環湖賽道",
    enVenue: "Niaozuitan Artificial Lake Loop • Caotun, Nantou",
    meetingPoint: "鳥嘴潭人工湖管理中心停車場（南投縣草屯鎮玉屏巷1之6號）",
    enMeetingPoint: "Niaozuitan Management Center Parking Lot (No. 1-6, Yuping Ln., Caotun, Nantou)",
    coordinates: "23°58'34.2\"N 120°42'18.5\"E",
    distanceSpec: "單圈 6.0 KM • 限時 6 小時累積里程",
    enDistanceSpec: "6.0 KM Loop • 6-Hour Cumulative Distance",
    surface: "平整環湖柏油車道（A區 0K 與 D區 3.3K 設有飲水機與投幣販賣機）",
    enSurface: "Smooth lakeside asphalt path (Water dispensers & vending machines at Zone A 0K & Zone D 3.3K)",
    sanction: "Official SkateIDSA Supported Event",
    entryFee: "免費（限額 30 名 • 100% 全自助模式）",
    enEntryFee: "Free Entry (30 Riders Max • 100% Self-Supported)",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfm203i8v9PMzONXGKj5RxeS2-f8vMjftT4QZnRppYm5pE83A/viewform?usp=header",
    resultSubmitUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfnBs9sYjbVFFNcANoRHXV6RESdRNTPb79MDtBCn0QQ47PMrA/viewform?usp=dialog",
    routeDownloadUrl:
      "https://drive.google.com/file/d/1k1l0b7aPAs0I97ho1yhQIk3c4JVPMetc/view?usp=drive_link",
    parkingUrl:
      "https://web.wra.gov.tw/niaozueitan/Active_Reg.aspx?n=9042&ss=CC488156C8E64D35",
    description:
      "鳥嘴潭人工湖擁有平整鋪面的環湖車道，是中部絕佳的長距離巡航路線。本次活動採「自助Ultraskate」模式，依循國際長板距離耐力協會（SkateIDSA）官方分組規範計分，挑戰自我耐力極限並貫徹無痕山林精神。",
    enDescription:
      "Featuring smooth lakeside asphalt in central Taiwan, this self-supported Ultraskate follows official SkateIDSA divisions and age categories. Push your endurance limits while practicing Leave No Trace principles.",
    highlights: [
      "Official SkateIDSA Supported Event（採 IDSA 官方分組認證）",
      "限額 30 人 • 免費報名全自助賽制",
      "個人 GPS 6 小時結算",
    ],
    enHighlights: [
      "Official SkateIDSA Supported Event (Official Divisions)",
      "30-Rider Cap • Free Entry & 100% Self-Supported",
      "6-Hour Personal GPS Verification",
    ],
    hasTrackBlueprint: true,
    schedule: [
      {
        time: "08:30 - 08:50",
        activity: "管理中心停車場集結、檢錄與裝置 6 小時目標確認",
        enActivity: "Check-in at Management Center parking lot & verify 6-hour GPS timer setup",
      },
      {
        time: "08:50 - 08:55",
        activity: "安全簡報（安全帽檢查、禮讓行人與禁飛空拍機宣導）",
        enActivity: "Safety briefing (helmet check, pedestrian right-of-way & strict no-drone policy)",
      },
      {
        time: "09:00",
        activity: "準時起滑（按下運動手錶或手機 App 開始 6 小時倒數計時）",
        enActivity: "Official Roll-Out (start your 6-hour GPS watch or mobile app timer)",
      },
      {
        time: "09:00 - 15:00",
        activity: "6 小時環湖耐力巡航（可隨時回停車場後車廂 Pit Stop 補給）",
        enActivity: "6-Hour lakeside endurance cruise (return to your car trunk Pit Stop anytime)",
      },
      {
        time: "15:00",
        activity: "6 小時時間到立即停錶，回傳「總里程數與完整軌跡截圖」結算成績",
        enActivity: "Time's up — stop your GPS immediately and submit total distance & route screenshot",
      },
    ],
    rules: [
      "【SkateIDSA 官方分組規範】推進組別（Discipline）分為：Push-Open（男子組）、Push-Women（女子組）、SUP（純划槳組 Paddle Only）、SUP+（划槳＋滑行組 Paddle Push）；年齡分級（Age Categories）分為：14-18、19-29、30-39、40-49、50-59、60+。",
      "【起滑與計時規則】09:00 準時按下個人具備 GPS 紀錄功能之裝置（Garmin / Apple Watch / COROS / SUUNTO 或手機 App 如 NRC、Strava、Runkeeper），目標設定為「時間：6 小時」，時間一到立即按停並上傳總里程與軌跡截圖（禁止拼接多裝置紀錄）。",
      "【電力與里程認定】手機連續紀錄 6 小時極耗電，請務必攜帶行動電源；手錶請充飽至 100% 並確認 GPS 可連續運作 6 小時以上。若因沒電導致紀錄中斷，一律以最終實際儲存並上傳的里程為唯一依據，恕不憑空補償。",
      "【全自助補給與裝備】現場無官方補給站與帳篷，可將汽機車停放停車場作為專屬後車廂 Pit Stop，或背負水袋背包。不限板型（LDP 專用板、長板、衝浪滑板、飄移板皆可），安全帽為強制裝備。",
      "【最高禮讓原則】賽道為水利署開放性公共空間，非全線封閉，遇散步民眾與家庭請務必減速甚至煞車禮讓，絕對禁止在人群中高速穿梭。",
      "【嚴禁空拍機與明火】鳥嘴潭全區為法定無人機禁航區（水源保護地），活動全程「絕對禁止」升空拍機（僅可使用手持手機、GoPro、Insta360 等運動相機）；場地內亦嚴禁使用卡式爐等明火烹飪，垃圾請全數帶走。",
    ],
    enRules: [
      "[SkateIDSA Official Divisions] Disciplines: Push-Open, Push-Women, SUP (Paddle Only), SUP+ (Paddle Push). Age Categories: 14-18, 19-29, 30-39, 40-49, 50-59, 60+.",
      "[Start & GPS Timing] Start your personal GPS device (Garmin, Apple Watch, COROS, SUUNTO, or Strava/NRC/Runkeeper) promptly at 09:00 with a 6-hour duration target. Stop immediately at 15:00 and upload your total distance & map screenshot (combining multiple logs is prohibited).",
      "[Battery & Distance Verification] Continuous 6-hour GPS tracking drains phone batteries fast — bring a power bank and charge watches to 100%. Only recorded and submitted GPS distance counts; no manual mileage adjustments will be granted for dead batteries.",
      "[Self-Supported Gear & Pit Stop] No official aid stations are provided. Use your parked vehicle as a personal Pit Stop or carry a hydration pack. Any non-motorized board (LDP, longboard, surfskate, freeline) is allowed. Certified helmets are strictly mandatory.",
      "[Pedestrian Right-of-Way] The lakeside path is an open public park, not a closed course. Always slow down or brake for walkers and families; high-speed weaving through pedestrians is strictly forbidden.",
      "[No Drones & Leave No Trace] Niaozuitan is a statutory no-fly zone for drones (water reservoir protection area). Aerial drones are strictly prohibited (handheld action cameras only). Open flames/stoves are banned, and all trash must be packed out.",
    ],
    logistics: {
      parking:
        "開車前來必須於活動前2週內（最遲活動前 3 天，當天無法預約）至「水利署中區水資源分署官網－鳥嘴潭人工湖小客車預約系統」申請，且須同時勾選「上午 (8:30~13:00)」與「下午 (13:00~17:30)」兩個時段！抵達大門報車牌進入（機車與自行車免預約直接放行）。若未預約額滿，汽車僅能停放園區外周邊狹小道路再步行入園。",
      enParking:
        "Drivers MUST book a parking slot online via the Water Resources Agency portal within 2 weeks prior (and at least 3 days before event day; no same-day booking). Select BOTH Morning (08:30–13:00) and Afternoon (13:00–17:30) slots! Motorcycles and bicycles enter freely without reservation.",
      driving:
        "導航搜尋「鳥嘴潭人工湖管理中心」（南投縣草屯鎮玉屏巷1之6號）。國道六號下「東草屯交流道」後，請在第一個紅綠燈迴轉（切勿完全依賴導航盲目行駛，以免被導入難以會車的鄉間小路）。",
      enDriving:
        "Navigate to 'Niaozuitan Management Center' (No. 1-6, Yuping Ln., Caotun, Nantou). Exit Freeway 6 at Dongcaotun Interchange and make a U-turn at the first traffic light (avoid narrow farm lanes suggested by GPS shortcuts).",
      transit:
        "可搭乘巴士至「草屯站」下車後轉乘計程車前往園區（考量滑板裝備與 6 小時補給量，強烈建議自行開車或揪團共乘）。",
      enTransit:
        "Take an intercity bus to 'Caotun Station' and transfer by taxi (~10 mins). Due to boards and 6-hour supplies, carpooling is strongly recommended.",
    },
    watchGuides: [
      {
        brand: "Garmin 手錶",
        enBrand: "Garmin Watch",
        method: "使用「自訂訓練」功能",
        enMethod: "Custom Workout Duration",
        steps:
          "開啟 Garmin Connect App > 訓練與規劃 > 訓練 > 建立訓練 > 選擇「其他」或「跑步」> 持續時間類型設為「時間 (Time)」輸入 06:00:00 > 同步至手錶。時間到時手錶會自動結束紀錄。",
        enSteps:
          "Open Garmin Connect App > Training & Planning > Workouts > Create a Workout > Select 'Other' or 'Run' > Set Duration Type to 'Time' (06:00:00) > Sync to watch. The watch stops automatically at 6 hours.",
      },
      {
        brand: "Apple Watch",
        enBrand: "Apple Watch",
        method: "設定「時間目標」",
        enMethod: "Time Goal Workout",
        steps:
          "開啟「體能訓練」App > 點擊運動項目旁的「...」> 選擇「時間」或「自訂」設定為 6:00:00。達成 6 小時目標時手錶會震動提醒，請立即按停紀錄。",
        enSteps:
          "Open Workout App > Tap '...' next to Outdoor Run/Other > Select 'Time' or 'Custom' and set to 6:00:00. Stop the workout immediately when the 6-hour alert vibrates.",
      },
      {
        brand: "COROS 手錶",
        enBrand: "COROS Watch",
        method: "使用「訓練」模式",
        enMethod: "Structured Workout Mode",
        steps:
          "在 COROS App 進入個人頁面 > 訓練庫 > 建立新訓練 > 新增持續時間為「6 小時」的訓練步驟並同步至手錶，時間到將自動發出停止通知。",
        enSteps:
          "In COROS App go to Profile > Workout Library > Create Workout > Add a 6-hour duration step and sync to watch for automatic completion alerts.",
      },
      {
        brand: "SUUNTO 手錶",
        enBrand: "SUUNTO Watch",
        method: "設定「目標」功能",
        enMethod: "Duration Target Option",
        steps:
          "開始活動前向下捲動至「選項 (Options)」或「目標 (Target)」> 開啟「時間目標」設定為 6 小時，時間到達提醒時按下按鈕儲存。",
        enSteps:
          "Before starting, scroll down to Options > Target > Enable Duration Target and set to 6 hours. Save the log as soon as the target alert triggers.",
      },
      {
        brand: "Nike Run Club",
        enBrand: "Nike Run Club",
        method: "目標時間設定",
        enMethod: "Set a Time Goal",
        steps:
          "主畫面點擊「設定目標 (Set a Goal)」> 選擇「時間 (Time)」手動調整至 6:00:00 > 點擊開始，達成 6 小時目標時手錶會震動提醒，請立即按停紀錄。",
        enSteps:
          "Tap 'Set a Goal' on the main screen > Select 'Time' and dial to 6:00:00 > Start. End the session immediately once the 6-hour mark is reached.",
      },
      {
        brand: "ASICS Runkeeper",
        enBrand: "ASICS Runkeeper",
        method: "目標訓練自動計時",
        enMethod: "Target Duration Workout",
        steps:
          "點擊「選取訓練 (Select Workout)」>「目標訓練 (Target Pace/Duration)」> 選擇「時間目標」並設定為 6 小時。達成 6 小時目標時手錶會震動提醒，請立即按停紀錄。",
        enSteps:
          "Tap 'Select Workout' > 'Target Pace/Duration' > Choose Time Goal and set to 6 hours. Stop recording immediately when alerted.",
      },
    ],
    nutritionTips: [
      {
        title: "水分與電解質（防抽筋關鍵）",
        enTitle: "Hydration & Electrolytes (Cramp Prevention)",
        content:
          "不要只喝純水！建議每小時補充 500ml ~ 800ml 液體，搭配運動飲料、電解質發泡錠或鹽錠（每小時 1~2 顆）。園區 A 區公廁（0K）與 D 區公廁（約 3.3K）設有飲水機及投幣式飲料販賣機（請自備零錢）。",
        enContent:
          "Avoid drinking plain water alone. Aim for 500–800 ml of fluids per hour paired with sports drinks or electrolyte/salt tablets. Water dispensers and coin vending machines are located at Zone A (0K) and Zone D (3.3K).",
      },
      {
        title: "少量多餐能量補充（預防撞牆期）",
        enTitle: "Steady Carb Fueling (Avoid Bonking)",
        content:
          "建議每 45~60 分鐘穩定攝取碳水化合物（能量膠每小時 1 包、果汁糖、蜂蜜、羊羹、香蕉、能量棒或小餐包）。嚴禁食用油膩、難消化或易脹氣食物（如炸雞、大量糯米）。",
        enContent:
          "Consume easily digestible carbs every 45–60 minutes (energy gels, gummies, bananas, energy bars, or small buns). Avoid greasy, heavy, or gas-inducing foods during the 6-hour effort.",
      },
      {
        title: "防曬降溫與配速策略",
        enTitle: "Sun Protection & Pacing Strategy",
        content:
          "鳥嘴潭環湖路段開闊、樹蔭稀少，務必塗抹高係數防曬乳並配戴運動太陽眼鏡、魔術頭巾或涼感袖套。前 2 小時請保持在能輕鬆對話的 Zone 2 有氧配速，若出現頭暈、心悸或異常冷汗請立刻停下休息並向車友求援。",
        enContent:
          "The lakeside loop has minimal shade — wear high-SPF sunscreen, sunglasses, and UV sleeves. Stay in conversational Zone 2 aerobic pace for the first 2 hours, and stop immediately if you feel dizzy or lightheaded.",
      },
    ],
    disclaimer:
      "本活動由劉仲維 (Liu Chung-Wei) 發起並統籌，性質為自助式板友耐力挑戰賽。現場無封路管制，亦無醫療團隊與公共意外險進駐，強烈建議參與者自行投保「個人旅平險」或「特定活動險」。參與者須全程配戴安全帽、遵守園區規範與禮讓行人，任何個人意外、裝備損壞或與他人之糾紛皆由參與者自行承擔完全責任，並同意免除主辦人及協辦人員之法律追訴權與損害賠償責任。",
    enDisclaimer:
      "Organized by Liu Chung-Wei as a self-supported community endurance challenge. There is no road closure, medical staff, or event liability insurance on site; participants are strongly advised to purchase personal travel/sports insurance. Helmets and pedestrian right-of-way rules are mandatory, and each participant assumes full personal responsibility for safety and equipment.",
  },
];

export const FALLBACK_LEADERBOARD = [
  { rank: 1, bib: "BIB-01", name: "劉仲維", event: "Push-Open (30-39)", laps: 0, distance: 0, lastLap: "尚未過線", status: "未出發" },
  { rank: 2, bib: "BIB-02", name: "珍妮佛羅培茲", event: "Push-Women (50-59)", laps: 0, distance: 0, lastLap: "尚未過線", status: "未出發" },
];

export const SEASON_STANDINGS = {
  "2026": {
    year: "2026",
    seasonTitle: "2026 排行榜",
    enSeasonTitle: "2026 Season Standings",
    subtitle: "依 SkateIDSA 官方分組（Push-Open / Push-Women / SUP / SUP+）與年齡分級統計年度累積里程。",
    enSubtitle: "Cumulative annual mileage ranked by official SkateIDSA disciplines and age categories.",
    disciplines: ["ALL", "Push-Open", "Push-Women", "SUP", "SUP+"],
    ageCategories: ["ALL", "14-18", "19-29", "30-39", "40-49", "50-59", "60+"],
    events: [
      { key: "nzt6hr", code: "R1", label: "鳥嘴潭 6HR", enLabel: "Niaozuitan 6HR" },
    ],
    riders: [],
  },
};

export const GLOBAL_6HR_BENCHMARKS = [
  { event: "Singapore 1/4 Ultraskate 2024", athlete: "Honggang Zhang", mileage: "145.00 km" },
  { event: "Dutch Quarter Ultraskate 2024", athlete: "Rick Pronk", mileage: "141.21 km" },
  { event: "Dutch Quarter Ultraskate 2024", athlete: "Lennart van de Peppel", mileage: "141.21 km" },
  { event: "Dutch Quarter Ultraskate 2024", athlete: "Paul McMahon", mileage: "141.21 km" },
  { event: "GoSkate 6h UK 2025", athlete: "Stefan Gransow", mileage: "118.00 km" },
  { event: "GoSkate 6h UK 2025", athlete: "Michael Preedy", mileage: "118.00 km" },
  { event: "Brasil 6 Hour Ultraskate 2024", athlete: "Holger Witzel", mileage: "104.00 km" },
];

export const PARTNERS = [
  {
    name: "SkateIDSA",
    role: "OFFICIAL SANCTIONING / 國際長板距離耐力協會規範認證",
    logoUrl: "/skate_idsa_logo-01.png",
    websiteUrl: "https://www.theidsa.org/",
  },
];

export const GALLERY_ALBUMS = [
  {
    id: "event-01",
    tag: "EVENT // 01",
    title: "20261212 鳥嘴潭 LDP 6HR 自助耐力挑戰賽",
    enTitle: "20261212 Niaozuitan LDP 6HR Self-Supported Endurance Challenge",
    smugmugAlbumUrl: "https://ccpluswei.smugmug.com/2026/20261212-----LDP-6HR--------/n-mSRST4",
    smugmugEmbedUrl: "https://ccpluswei.smugmug.com/frame/slideshow?key=CMc2RL&speed=3&transition=fade&autoStart=1&captions=0&navigation=0&playButton=0&randomize=0&transitionSpeed=2",
  },
  {
    id: "event-02",
    tag: "EVENT // 02",
    title: "Coming SOON",
    enTitle: "Coming SOON",
    smugmugAlbumUrl: "",
    smugmugEmbedUrl: "",
  },
  {
    id: "event-03",
    tag: "EVENT // 03",
    title: "Coming SOON",
    enTitle: "Coming SOON",
    smugmugAlbumUrl: "",
    smugmugEmbedUrl: "",
  },
  {
    id: "event-04",
    tag: "EVENT // 04",
    title: "Coming SOON",
    enTitle: "Coming SOON",
    smugmugAlbumUrl: "",
    smugmugEmbedUrl: "",
  },
  {
    id: "event-05",
    tag: "EVENT // 05",
    title: "Coming SOON",
    enTitle: "Coming SOON",
    smugmugAlbumUrl: "",
    smugmugEmbedUrl: "",
  },
  {
    id: "event-06",
    tag: "EVENT // 06",
    title: "Coming SOON",
    enTitle: "Coming SOON",
    smugmugAlbumUrl: "",
    smugmugEmbedUrl: "",
  },
];
