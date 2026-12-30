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

// 只有收到該場賽事的正式支持確認，才可設為 APPROVED。
export function isIdsaSupported(race) {
  return race?.idsaSupportStatus === "APPROVED";
}

export const TOUR_STOPS = [
  {
    id: "nzt-6hr-2026",
    stopCode: "2026 SEASON // 創始站",
    region: "CENTRAL",
    regionLabel: "中部 • 南投草屯",
    enRegionLabel: "CENTRAL • Caotun, Nantou",
    status: "COMPLETED",
    statusLabel: "已圓滿完賽（官方成績結算）",
    enStatusLabel: "COMPLETED (OFFICIAL RESULTS)",
    title: "鳥嘴潭 LDP 6HR 自助耐力挑戰賽",
    enTitle: "Niaozuitan 6HR Self-Supported Endurance Challenge",
    tagline: "「沒有拱門、沒有交管、沒有補給站，只有你、滑板，還有無盡的 6 小時。」",
    enTagline: "\"No start arch, no traffic marshals, no aid stations — just you, your board, and 6 relentless hours.\"",
    date: "2026 / 12 / 12 (六) 09:00 起滑",
    enDate: "2026 / 12 / 12 (SAT) 09:00 START",
    timeRange: "09:00 — 15:00（共計 6 小時）",
    enTimeRange: "09:00 — 15:00 (6 Hours Total)",
    targetTimestamp: "2026-12-12T09:00:00+08:00",
    dateConfirmed: true,
    durationHours: 6,
    metrics: {
      seasonYear: "2026",
      seasonTag: "VOL.01",
      formatShort: "6HR LOOP",
      telemetryMain: "NFC LIVE",
      telemetrySub: "(測試中)",
      enTelemetrySub: "(BETA)",
      distanceLabel: "CIRCUIT // 單圈里程",
      enDistanceLabel: "CIRCUIT // LAP DISTANCE",
      distanceValue: "6.00",
      distanceUnit: "KM",
    },
    venue: "南投草屯 • 鳥嘴潭人工湖環湖賽道",
    enVenue: "Niaozuitan Artificial Lake Loop • Caotun, Nantou",
    meetingPoint: "鳥嘴潭人工湖管理中心停車場（南投縣草屯鎮玉屏巷1之6號）",
    enMeetingPoint: "Niaozuitan Management Center Parking Lot (No. 1-6, Yuping Ln., Caotun, Nantou)",
    coordinates: "23°58'34.2\"N 120°42'18.5\"E",
    distanceSpec: "單圈 6.0 KM • 限時 6 小時累積里程",
    enDistanceSpec: "6.0 KM Loop • 6-Hour Cumulative Distance",
    surface: "平整環湖柏油車道（A區 0K 與 D區 3.3K 設有飲水機與投幣販賣機）",
    enSurface: "Smooth lakeside asphalt path (Water dispensers & vending machines at Zone A 0K & Zone D 3.3K)",
    idsaSupportStatus: "APPROVED",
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
      "SkateIDSA 支持活動（2026 創始站）",
      "限額 30 人 • 免費報名全自助賽制",
      "個人 GPS 6 小時結算",
    ],
    enHighlights: [
      "SkateIDSA Supported Event (2026 Inaugural Stop)",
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
      { key: "nzt6hr", raceId: "nzt-6hr-2026", code: "R1", label: "鳥嘴潭 6HR", enLabel: "Niaozuitan 6HR", durationHours: 6, resultsFrozen: true, snapshotDate: "2026-12-30" },
    ],
    riders: [
      {
        "id": "nzt6hr-2026-1",
        "name": "李雲迪",
        "chineseName": "李雲迪",
        "englishName": "Wan Tik Li",
        "city": "Hongkong",
        "discipline": "Push-Open",
        "ageCategory": "19-29",
        "results": {
          "nzt6hr": 121.54
        }
      },
      {
        "id": "nzt6hr-2026-2",
        "name": "李哲宇",
        "chineseName": "李哲宇",
        "englishName": "Je Yu Li",
        "city": "Taiwan Taipei",
        "discipline": "Push-Open",
        "ageCategory": "30-39",
        "results": {
          "nzt6hr": 87.52
        }
      },
      {
        "id": "nzt6hr-2026-3",
        "name": "洪宗銘",
        "chineseName": "洪宗銘",
        "englishName": "Tsung Ming Hung",
        "city": "Taiwan New Taipei",
        "discipline": "Push-Open",
        "ageCategory": "40-49",
        "results": {
          "nzt6hr": 79.31
        }
      },
      {
        "id": "nzt6hr-2026-4",
        "name": "劉仲維",
        "chineseName": "劉仲維",
        "englishName": "Chung Wei Liu",
        "city": "Taiwan Taichung",
        "discipline": "Push-Open",
        "ageCategory": "30-39",
        "results": {
          "nzt6hr": 78.02
        }
      },
      {
        "id": "nzt6hr-2026-5",
        "name": "林君澄",
        "chineseName": "林君澄",
        "englishName": "Jun Chang Lin",
        "city": "Taiwan New Taipei",
        "discipline": "Push-Open",
        "ageCategory": "14-18",
        "results": {
          "nzt6hr": 56.66
        }
      },
      {
        "id": "nzt6hr-2026-6",
        "name": "林宗翰",
        "chineseName": "林宗翰",
        "englishName": "Tsung Han Lin",
        "city": "Taiwan Yunlin",
        "discipline": "Push-Open",
        "ageCategory": "30-39",
        "results": {
          "nzt6hr": 50.1
        }
      }
    ],
  },
};

export const GLOBAL_6HR_BENCHMARKS = [
  { event: "Singapore 1/4 Ultraskate 2024", athlete: "Honggang Zhang", mileage: "145.00 km" },
  { event: "Dutch Quarter Ultraskate 2024", athlete: "Rick Pronk", mileage: "141.21 km" },
  { event: "Dutch Quarter Ultraskate 2024", athlete: "Lennart van de Peppel", mileage: "141.21 km" },
  { event: "Dutch Quarter Ultraskate 2024", athlete: "Paul McMahon", mileage: "141.21 km" },
  { event: "6hr Dutch Ultraskate 2026 (NL)", athlete: "Shumie Loo (Push-Open)", mileage: "119.00 km" },
  { event: "6hr Dutch Ultraskate 2026 (NL)", athlete: "Tim Verschoor (Push-Open)", mileage: "119.00 km" },
  { event: "GoSkate 6h UK 2025", athlete: "Stefan Gransow", mileage: "118.00 km" },
  { event: "GoSkate 6h UK 2025", athlete: "Michael Preedy", mileage: "118.00 km" },
  { event: "6hr Dutch Ultraskate 2026 (NL)", athlete: "Viola Weinert (Push-Women)", mileage: "116.00 km" },
  { event: "Brasil 6 Hour Ultraskate 2024", athlete: "Holger Witzel", mileage: "104.00 km" },
];

export const PARTNERS = [
  {
    name: "SkateIDSA",
    role: "2026 鳥嘴潭 6HR 活動支持紀錄",
    enRole: "2026 Niaozuitan 6HR Event Support (Archive)",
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

export const PILOT_STOPS_2027 = [
  {
    id: "east-longitudinal-50k-2027",
    code: "01｜SCENIC CRUISE · 風景速度站",
    enCode: "01｜SCENIC CRUISE · VALLEY SPEED",
    stopCode: "2027 PILOT // STAGE 01",
    region: "EAST",
    regionLabel: "東部 • 花蓮玉里 ➔ 台東關山",
    enRegionLabel: "EAST • Yuli, Hualien ➔ Guanshan, Taitung",
    status: "COMING_SOON",
    statusLabel: "COMING SOON",
    enStatusLabel: "COMING SOON",
    title: "花東縱谷中距離挑戰賽",
    enTitle: "East Longitudinal Valley Mid-Distance",
    tagline: "「沒有補給帳篷、沒有封路交管，只有你、滑板，還有無邊際的金色縱谷。」",
    enTagline: "\"No aid tents, no road closures — just you, your board, and the endless golden valley.\"",
    date: "COMING_SOON",
    enDate: "COMING_SOON",
    timeRange: "COMING_SOON",
    enTimeRange: "COMING_SOON",
    targetTimestamp: null, // 正式日期公告後更新
    dateConfirmed: false,
    liveApiUrl: "", // 設定本場賽事專用 API 後才會連線
    durationHours: 6,
    metrics: {
      seasonYear: "2027",
      seasonTag: "PILOT 01",
      formatShort: "50K POINT-TO-POINT",
      telemetryMain: "GPS + CHECKPOINT",
      telemetrySub: "(簡章草案)",
      enTelemetrySub: "(DRAFT)",
      distanceLabel: "DISTANCE // 總里程",
      enDistanceLabel: "DISTANCE // TOTAL",
      distanceValue: "~50.0",
      distanceUnit: "KM",
    },
    venue: "花蓮玉里車站 ➔ 池上伯朗大道 ➔ 台東關山車站",
    enVenue: "Yuli Station ➔ Chishang Brown Blvd ➔ Guanshan Station",
    meetingPoint: "臺鐵玉里車站前廣場（花蓮縣玉里鎮康樂街39號）",
    enMeetingPoint: "TRA Yuli Station Plaza (No. 39, Kangle St., Yuli Township, Hualien)",
    coordinates: "23°19'53.8\"N 121°18'42.1\"E",
    spec: "~50 KM ｜ 玉里 ➔ 富里 ➔ 池上 ➔ 關山",
    enSpec: "~50 KM ｜ Yuli ➔ Fuli ➔ Chishang ➔ Guanshan",
    distanceSpec: "~50 KM ｜ 玉里 ➔ 富里 ➔ 池上 ➔ 關山",
    enDistanceSpec: "~50 KM ｜ Yuli ➔ Fuli ➔ Chishang ➔ Guanshan",
    surface: "玉富自行車道、池上農路及關山親水綠廊（途經玉里、富里、池上超商與車站補給點）",
    enSurface: "Yufu Bikeway, Chishang farm roads & Guanshan Greenway (Convenience stores & stations along route)",
    idsaSupportStatus: "PENDING", // 尚未收到正式支持確認
    entryFee: "全自助模式（詳細報名辦法待公告）",
    enEntryFee: "Self-Supported Mode (Registration details TBA)",
    registrationUrl: "",
    resultSubmitUrl: "",
    routeDownloadUrl: "",
    parkingUrl: "",
    description:
      "視覺天花板。自玉里車站起划，經過菲律賓板塊與歐亞板塊的交界，池上大坡池，穿越無邊際金色稻浪的伯朗大道與天堂路，銜接關山親水綠廊與 197 縣道河谷線，一路順滑至關山車站，享受包場級的縱谷巡航體驗。",
    enDescription:
      "The visual pinnacle of the tour. Roll out from Yuli Station across the tectonic boundary between the Philippine Sea Plate and the Eurasian Plate, passing Chishang Dapo Pond and gliding through the endless golden rice fields of Brown Boulevard and Paradise Road. Connecting onto the Guanshan Riverside Greenway and the County Rd 197 valley route, enjoy a seamless, crowd-free cruise all the way down to Guanshan Station.",
    highlights: [
      "~50 KM 縱谷點對點巡航・臺鐵雙端車站無縫接駁",
      "跨越歐亞與菲律賓海板塊交界・穿越池上金色稻浪",
      "參考 SkateIDSA 分組規範・個人 GPS 全程驗證",
    ],
    enHighlights: [
      "~50 KM point-to-point valley cruise with TRA rail access at both ends",
      "Cross tectonic plate boundary & Chishang golden rice fields",
      "SkateIDSA-inspired divisions & full GPS track verification",
    ],
    hasTrackBlueprint: false,
    schedule: [
      {
        time: "07:00 - 07:20",
        activity: "臺鐵玉里車站前廣場集結、裝備檢錄與 GPX 路線確認",
        enActivity: "Gather at TRA Yuli Station plaza, gear check & GPX route verification",
      },
      {
        time: "07:20 - 07:25",
        activity: "安全簡報（農路機具禮讓、板塊交界伸縮縫提醒與無痕山林宣導）",
        enActivity: "Safety briefing (farm vehicle right-of-way, bridge expansion joints & Leave No Trace)",
      },
      {
        time: "07:30",
        activity: "準時起滑（啟動個人 GPS 運動手錶或手機 App 開始紀錄）",
        enActivity: "Official Roll-Out (start personal GPS watch or mobile tracking app)",
      },
      {
        time: "07:30 - 13:30",
        activity: "玉里 ➔ 池上 ➔ 關山縱谷巡航（沿線可利用超商與車站自行補給）",
        enActivity: "Yuli ➔ Chishang ➔ Guanshan valley cruise (self-refuel at convenience stores & stations)",
      },
      {
        time: "13:30",
        activity: "關山車站終點關門，回傳「完整 GPS 軌跡截圖與完賽時間」認證成績",
        enActivity: "Finish cutoff at Guanshan Station — submit full GPS track & finish time",
      },
    ],
    rules: [
      "【競賽分組（參考 SkateIDSA）】推進組別（Discipline）分為：Push-Open（男子組）、Push-Women（女子組）、SUP（純划槳組 Paddle Only）、SUP+（划槳＋滑行組 Paddle Push）；年齡分級（Age Categories）分為：14-18、19-29、30-39、40-49、50-59、60+。",
      "【點對點軌跡與完賽認定】本場為 A 點進、B 點出之點對點路線，完賽時須上傳「起點玉里車站至終點關山車站」之完整連續 GPS 軌跡圖（GPX / Strava / Garmin Connect 截圖），嚴禁搭乘任何交通工具或拼接多段紀錄。",
      "【全自助補給與交通接駁】沿線無官方補給站與回收車，請隨身攜帶水袋、現金與行動電源，善用玉里、富里、池上與關山市區便利商店補給；完賽後可直接於關山車站搭乘臺鐵區間車或自強號返回玉里。",
      "【農路與觀光區禮讓原則】玉富自行車道、伯朗大道與關山親水公園為開放性觀光與農務共用道路，遇農用機具、電動輔助車及步行遊客請務必減速禮讓，切勿在人群中高速穿梭。",
      "【強制安全裝備與天候應變】安全帽為全程強制裝備，建議加戴護掌與太陽眼鏡；花東縱谷午後易有陣雨或逆風，出發前請備妥輕便風雨衣。",
    ],
    enRules: [
      "[Competition Divisions (Based on SkateIDSA)] Disciplines: Push-Open, Push-Women, SUP (Paddle Only), SUP+ (Paddle Push). Age Categories: 14-18, 19-29, 30-39, 40-49, 50-59, 60+.",
      "[Point-to-Point GPS Verification] Participants must submit a single continuous GPS log from Yuli Station to Guanshan Station. Drafting vehicles, hitching rides, or combining split logs will result in disqualification.",
      "[Self-Supported Fueling & Rail Transfer] No official aid stations or sag wagons are provided. Carry hydration, cash, and a power bank, and resupply at convenience stores in Yuli, Fuli, Chishang, and Guanshan. Return via TRA trains from Guanshan Station.",
      "[Farm & Tourist Path Etiquette] Yufu Bikeway, Brown Boulevard, and Guanshan Greenway are shared with farm machinery, e-bikes, and pedestrians. Always yield right-of-way and avoid high-speed weaving.",
      "[Mandatory Safety Gear] Certified helmets are mandatory at all times; wrist guards, sunglasses, and a lightweight wind/rain shell are strongly recommended.",
    ],
    logistics: {
      parking:
        "開車前來者建議將車輛停放於「臺鐵玉里車站周邊收費停車場」或「關山車站周邊停車場（先搭火車至玉里起滑，完賽直接開車返程）」。",
      enParking:
        "Drivers are advised to park near TRA Yuli Station or park at Guanshan Station and take a morning train to Yuli so your car awaits you at the finish.",
      driving:
        "行駛台 9 線花東縱谷公路至花蓮玉里鎮或台東關山鎮；由於起終點相距約 50 公里，強烈建議採用「雙鐵（臺鐵＋滑板）」或「兩車接駁」模式。",
      enDriving:
        "Follow Provincial Highway 9 to Yuli or Guanshan. Since start and finish are ~50 km apart, rail-plus-skate or two-car shuttle logistics are recommended.",
      transit:
        "搭乘臺鐵東部幹線至「玉里站」下車即達起點；完賽後於「關山站」搭乘臺鐵北上或南下返程，全線接駁極為便利。",
      enTransit:
        "Take TRA Eastern Trunk Line to Yuli Station (start). After finishing at Guanshan Station, board northbound or southbound TRA trains directly home.",
    },
    watchGuides: [
      {
        brand: "GPS 路線匯入（Garmin / COROS）",
        enBrand: "GPX Navigation (Garmin / COROS)",
        method: "預先匯入官方 GPX 路線檔",
        enMethod: "Pre-load Official GPX Route",
        steps:
          "賽前將官方釋出的花東縱谷 GPX 檔案匯入 Garmin Connect 或 COROS App 並同步至手錶，滑行時開啟路線導航提示，即可在農路岔路口提前獲得轉彎提醒。",
        enSteps:
          "Import the official GPX file into Garmin Connect or COROS App before race day and enable turn-by-turn route navigation on your watch.",
      },
      {
        brand: "手機 App（Strava / Runkeeper）",
        enBrand: "Mobile Apps (Strava / Runkeeper)",
        method: "全程開啟戶外紀錄與省電模式",
        enMethod: "Continuous Outdoor Tracking",
        steps:
          "開啟 Strava 或 Runkeeper 選擇戶外運動模式，建議將螢幕亮度調低並隨身攜帶行動電源，確保 50 公里全程軌跡不中斷。",
        enSteps:
          "Start an outdoor activity in Strava or Runkeeper, lower screen brightness, and carry a power bank to ensure uninterrupted 50 km GPS recording.",
      },
    ],
    nutritionTips: [
      {
        title: "縱谷日照防護與電解質補給",
        enTitle: "Valley Sun Protection & Electrolytes",
        content:
          "花東縱谷田間路段幾乎無樹蔭遮蔽，建議每 45 分鐘補充含電解質飲品或鹽錠，並配戴抗 UV 太陽眼鏡、袖套與高係數防曬乳。",
        enContent:
          "Open rice paddy roads offer almost zero shade. Take electrolytes or salt tablets every 45 minutes and wear UV sunglasses, arm sleeves, and high-SPF sunscreen.",
      },
      {
        title: "善用池上與沿線超商中繼站",
        enTitle: "Convenience Store Resupply Strategy",
        content:
          "約 20K 富里市區與 30K 池上市區皆有連鎖便利商店，可快速補充香蕉、飯糰、運動飲料與冰塊降溫，無需背負過重水袋。",
        enContent:
          "Convenience stores in Fuli (~20K) and Chishang (~30K) provide quick access to bananas, rice balls, sports drinks, and ice without carrying excessive pack weight.",
      },
    ],
    disclaimer:
      "本活動為台灣長距離滑板聯盟發起之自助式板友耐力挑戰賽（2027 試辦賽季草案）。現場無封路管制、無醫療團隊與公共意外險，參與者須自行投保個人旅平險或特定活動險，全程配戴安全帽並遵守交通法規與禮讓行人，自負全責。",
    enDisclaimer:
      "Organized by Taiwan Distance Skateboarding as a self-supported endurance challenge (2027 Pilot Series Draft). No road closures, medical staff, or event insurance are provided; helmets and personal insurance are required, and riders assume full responsibility.",
  },

  {
    id: "tri-river-100k-2027",
    code: "02｜CENTURY MARK · 破百認證站",
    enCode: "02｜CENTURY MARK · 100K QUALIFIER",
    stopCode: "2027 PILOT // STAGE 02",
    region: "NORTH",
    regionLabel: "北部 • 新北五堵 ➔ 雙北河濱 ➔ 鶯歌",
    enRegionLabel: "NORTH • Wudu ➔ Taipei Riverside ➔ Yingge",
    status: "COMING_SOON",
    statusLabel: "COMING SOON",
    enStatusLabel: "COMING SOON",
    title: "雙北三川匯流 100K 認證賽",
    enTitle: "Taipei Tri-River 100K",
    tagline: "「零紅綠燈、零一般道路，串聯基隆河、新店溪與大漢溪的百公里純水岸試煉。」",
    enTagline: "\"Zero traffic lights, zero public roads — a 100 km pure riverside benchmark across three rivers.\"",
    date: "COMING SOON",
    enDate: "COMING SOON",
    timeRange: "06:30 — 16:30（限時 10 小時關門）",
    enTimeRange: "06:30 — 16:30 (10-Hour Cutoff)",
    targetTimestamp: null, // 正式日期公告後更新
    dateConfirmed: false,
    liveApiUrl: "", // 設定本場賽事專用 API 後才會連線
    durationHours: 10,
    metrics: {
      seasonYear: "2027",
      seasonTag: "PILOT 02",
      formatShort: "100K RIVER GREENWAY",
      telemetryMain: "GPS + CHECKPOINT",
      telemetrySub: "(簡章草案)",
      enTelemetrySub: "(DRAFT)",
      distanceLabel: "DISTANCE // 破百認證",
      enDistanceLabel: "DISTANCE // CENTURY",
      distanceValue: "100.1",
      distanceUnit: "KM",
    },
    venue: "新北五堵車站 ➔ 社子島半島 ➔ 新店溪 ➔ 鶯歌車站",
    enVenue: "Wudu Station ➔ Shezidao Peninsula ➔ Xindian River ➔ Yingge Station",
    meetingPoint: "臺鐵五堵車站河濱出口廣場（新北市汐止區長安路17號）",
    enMeetingPoint: "TRA Wudu Station Riverside Plaza (No. 17, Chang'an Rd., Xizhi, New Taipei)",
    coordinates: "25°04'38.4\"N 121°40'03.2\"E",
    spec: "100.1 KM ｜ 純平路水岸綠廊",
    enSpec: "100.1 KM ｜ Flat Riverside Greenway",
    distanceSpec: "100.1 KM ｜ 純平路水岸綠廊",
    enDistanceSpec: "100.1 KM ｜ Flat Riverside Greenway",
    surface: "雙北高灘地柏油自行車專用道（沿線設有多處公廁、飲水機與河濱租借站補給點）",
    enSurface: "Taipei & New Taipei paved riverside bikeways (Public restrooms, water fountains & bike rental kiosks)",
    idsaSupportStatus: "PENDING", // 尚未收到正式支持確認
    entryFee: "全自助模式（詳細報名辦法待公告）",
    enEntryFee: "Self-Supported Mode (Registration details TBA)",
    registrationUrl: "",
    resultSubmitUrl: "",
    routeDownloadUrl: "",
    parkingUrl: "",
    description:
      "水岸破百檢定。串聯基隆河、社子島半島堤頂、新店溪雙岸與大漢溪左岸，起終點皆緊鄰臺鐵縱貫線，為每一位長板玩家寫下單日百公里的里程碑。",
    enDescription:
      "The ultimate riverside century benchmark. Connecting the Keelung River, the Shezidao peninsula levee, both banks of the Xindian River, and the left bank of the Dahan River—with both start and finish right next to the TRA Western Trunk Line—this route sets a single-day 100 km milestone for every distance skater.",
    highlights: [
      "100.1 KM 零紅綠燈純水岸綠廊・單日破百里程碑",
      "起點五堵站、終點鶯歌站・臺鐵縱貫線一線直達",
      "可作為 Taiwan LDP 年度終極遠征站（嘉南大圳）之資格認證依據",
    ],
    enHighlights: [
      "100.1 KM traffic-light-free riverside greenway century milestone",
      "Direct TRA Western Line access at Wudu (start) & Yingge (finish)",
      "Taiwan LDP qualifier for the Chianan Canal Ultra Expedition",
    ],
    hasTrackBlueprint: false,
    schedule: [
      {
        time: "06:00 - 06:20",
        activity: "臺鐵五堵車站河濱廣場集結、裝備檢錄與照明燈具檢查",
        enActivity: "Check-in at TRA Wudu Station riverside plaza, gear & safety light inspection",
      },
      {
        time: "06:20 - 06:25",
        activity: "安全簡報（河濱自行車速限、橋下視線死角與跨橋引道提醒）",
        enActivity: "Safety briefing (bikeway etiquette, under-bridge blind spots & bridge ramps)",
      },
      {
        time: "06:30",
        activity: "準時起滑（啟動個人 GPS 裝置開始 100.1 KM 破百挑戰）",
        enActivity: "Official Roll-Out (start personal GPS device for the 100.1 KM century attempt)",
      },
      {
        time: "06:30 - 16:30",
        activity: "基隆河 ➔ 社子島 ➔ 新店溪 ➔ 大漢溪百公里水岸巡航",
        enActivity: "Keelung River ➔ Shezidao ➔ Xindian River ➔ Dahan River 100K cruise",
      },
      {
        time: "16:30",
        activity: "鶯歌車站終點關門，上傳「百公里完整 GPS 軌跡截圖」核發破百認證",
        enActivity: "Cutoff at Yingge Station — submit full 100K GPS log for Century verification",
      },
    ],
    rules: [
      "【競賽分組（參考 SkateIDSA）】推進組別（Discipline）分為：Push-Open（男子組）、Push-Women（女子組）、SUP（純划槳組 Paddle Only）、SUP+（划槳＋滑行組 Paddle Push）；年齡分級（Age Categories）分為：14-18、19-29、30-39、40-49、50-59、60+。",
      "【百公里完整軌跡規定】須依照官方指定 GPX 路線完成基隆河、社子島繞行、新店溪雙岸及大漢溪左岸之完整路徑（總長約 100.1 公里），不得抄捷徑跳過社子島或新店溪折返段，完賽須上傳完整連續 GPS 軌跡截圖。",
      "【河濱共用道安全規範】雙北河濱公園假日單車與跑步人潮眾多，全線靠右滑行、超車前務必口頭或鈴鐺示意；經過橋墩轉彎盲區與上下引道坡度時，請減速控板並禮讓行人。",
      "【燈具與高能見度裝備】安全帽為強制裝備；考量清晨出發與傍晚進站光線變化，安全帽或背包後方須加裝紅色警示尾燈，並建議攜帶頭燈或板前燈。",
      "【全自助補給原則】沿線可利用大佳、社子島、華江、浮洲及樹林河濱公園之公廁飲水機與投幣販賣機補給，禁止親友騎乘機車進入河濱自行車道跟車陪滑。",
    ],
    enRules: [
      "[Competition Divisions (Based on SkateIDSA)] Disciplines: Push-Open, Push-Women, SUP (Paddle Only), SUP+ (Paddle Push). Age Categories: 14-18, 19-29, 30-39, 40-49, 50-59, 60+.",
      "[Full 100K Route Integrity] Riders must follow the official GPX route including the Shezidao peninsula loop and Xindian River out-and-back (~100.1 km total). Cutting sections invalidates the Century certification.",
      "[Riverside Bikeway Etiquette] Keep right on shared paths, signal before passing cyclists/runners, and slow down at bridge pillars and ramps.",
      "[Mandatory Helmet & Visibility Lights] Certified helmets are mandatory. A rear red flashing light is required on your helmet or pack due to early morning and late afternoon lighting.",
      "[Self-Supported Rules] Refuel at park water fountains and vending machines along the greenway. Motorized pace vehicles on bike paths are strictly forbidden.",
    ],
    logistics: {
      parking:
        "五堵與鶯歌均為臺鐵縱貫線車站，強烈建議搭乘早班區間車前往「五堵站」，完賽後直接從「鶯歌站」搭火車返家，免去折返取車困擾。",
      enParking:
        "Both Wudu and Yingge are on the TRA Western Line. Taking an early local train to Wudu and returning by train from Yingge is the most convenient option.",
      driving:
        "若需開車，可將車輛停放於「鶯歌車站周邊停車場」後搭乘臺鐵北上至五堵站起滑，完賽即可直接開車返程。",
      enDriving:
        "Drivers may park near Yingge Station and take a northbound TRA train to Wudu Station for the start.",
      transit:
        "搭乘臺鐵區間車至「五堵站」出站即銜接基隆河自行車道；終點「鶯歌站」距離大漢溪河濱出口步行僅約 5 分鐘。",
      enTransit:
        "Exit TRA Wudu Station directly onto the Keelung River bikeway; the finish at Yingge Station is a 5-minute walk from the Dahan River exit.",
    },
    watchGuides: [
      {
        brand: "GPS 路線導航（強烈建議）",
        enBrand: "GPX Route Navigation (Recommended)",
        method: "匯入三川匯流 100.1K GPX 軌跡",
        enMethod: "Load Tri-River 100.1K GPX",
        steps:
          "由於路線包含社子島繞圈與新店溪折返切換橋梁，務必在賽前將官方 GPX 路線同步至手錶或手機地圖，避免走錯河岸。",
        enSteps:
          "Because the course includes the Shezidao loop and Xindian River bridge crossings, load the official GPX onto your watch or phone map beforehand.",
      },
      {
        brand: "電力續航管理（8～10 小時）",
        enBrand: "Battery Management (8–10 Hours)",
        method: "開啟標準 GPS 模式與隨身充電",
        enMethod: "Standard GPS Mode & Power Bank",
        steps:
          "100 公里挑戰約需 6 至 10 小時，請關閉手錶不必要的背景感測或攜帶輕量化行動電源，確保軌跡完整儲存。",
        enSteps:
          "A 100 km effort takes 6–10 hours. Disable unnecessary watch sensors or carry a compact power bank to prevent battery shutdown.",
      },
    ],
    nutritionTips: [
      {
        title: "百公里分階段碳水補給策略",
        enTitle: "Staged Carb Fueling for 100K",
        content:
          "建議將 100 公里拆分為四個 25 公里區段：每 45 分鐘固定補充能量膠、果凍飲或香蕉，並在 50K 折返點前後補充一次固體食物（飯糰或麵包）維持胃部穩定。",
        enContent:
          "Break the 100K into four 25K segments: take gels, energy jellies, or bananas every 45 minutes, and add solid food (rice balls or bread) around the 50K mark.",
      },
      {
        title: "防磨擦與足部肌群保養",
        enTitle: "Chafing Prevention & Foot Care",
        content:
          "連續 100 公里蹬地（Push）與擺動（Pump）對腳底與大腿內側負荷極大，出發前建議塗抹凡士林防磨膏，並穿著排汗機能襪。",
        enContent:
          "100 km of continuous pushing and pumping stresses feet and inner thighs. Apply anti-chafe balm before start and wear moisture-wicking socks.",
      },
    ],
    disclaimer:
      "本活動為台灣長距離滑板聯盟發起之自助式板友耐力挑戰賽（2027 試辦賽季草案）。現場無封路管制、無醫療團隊與公共意外險，參與者須自行投保個人旅平險或特定活動險，全程配戴安全帽並遵守河濱公園規範，自負全責。",
    enDisclaimer:
      "Organized by Taiwan Distance Skateboarding as a self-supported endurance challenge (2027 Pilot Series Draft). No road closures, medical staff, or event insurance are provided; helmets and personal insurance are required, and riders assume full responsibility.",
  },

  {
    id: "nzt-6hr-2027",
    stopCode: "2027 SEASON // 鳥嘴潭站",
    region: "CENTRAL",
    regionLabel: "中部 • 南投草屯",
    enRegionLabel: "CENTRAL • Caotun, Nantou",
    status: "OPEN", // 開放報名時改為 "OPEN"；賽後結算改為 "COMPLETED"
    statusLabel: "籌備中（詳細日期與報名辦法待公告）",
    enStatusLabel: "UPCOMING (DATE & REGISTRATION TBA)",
    title: "2027 鳥嘴潭 6HR Ultraskate",
    enTitle: "2027 Niaozuitan 6HR Ultraskate",
    tagline: "「只要雙腳還在推，就沒有所謂的終點！用這 6 小時，燃燒你的全部極限！」",
    enTagline: "\"As long as your legs keep pushing, there is no finish line. Burn it all in 6 hours!\"",
    date: "日期與時間待公告 (TBA)",
    enDate: "DATE & TIME TBA",
    timeRange: "09:00 — 15:00（共計 6 小時）",
    enTimeRange: "09:00 — 15:00 (6 Hours Total)",
    targetTimestamp: null, // 正式日期公告後更新
    dateConfirmed: false,
    liveApiUrl: "", // 設定本場賽事專用 API 後才會連線
    durationHours: 6,
    metrics: {
      seasonYear: "2027",
      seasonTag: "VOL.02",
      formatShort: "6HR LOOP",
      telemetryMain: "NFC LIVE",
      telemetrySub: "(雙重驗證)",
      enTelemetrySub: "(DUAL CHECK)",
      distanceLabel: "CIRCUIT // 單圈里程",
      enDistanceLabel: "CIRCUIT // LAP DISTANCE",
      distanceValue: "6.00",
      distanceUnit: "KM",
    },
    venue: "南投草屯 • 鳥嘴潭人工湖環湖賽道",
    enVenue: "Niaozuitan Artificial Lake Loop • Caotun, Nantou",
    meetingPoint: "鳥嘴潭人工湖管理中心停車場（南投縣草屯鎮玉屏巷1之6號）",
    enMeetingPoint: "Niaozuitan Management Center Parking Lot (No. 1-6, Yuping Ln., Caotun, Nantou)",
    coordinates: "23°58'34.2\"N 120°42'18.5\"E",
    distanceSpec: "單圈 6.0 KM • 限時 6 小時累積里程",
    enDistanceSpec: "6.0 KM Loop • 6-Hour Cumulative Distance",
    surface: "平整環湖柏油車道（A區 0K 與 D區 3.3K 設有飲水機與投幣販賣機）",
    enSurface: "Smooth lakeside asphalt path (Water dispensers & vending machines at Zone A 0K & Zone D 3.3K)",
    idsaSupportStatus: "PENDING", // 尚未收到正式支持確認
    entryFee: "免費（限額 30 名 • 100% 全自助模式）",
    enEntryFee: "Free Entry (30 Riders Max • 100% Self-Supported)",
    registrationUrl: "", // ← 開放報名時填入 Google 表單連結
    resultSubmitUrl: "", // ← 賽後填入成績回傳 Google 表單連結
    routeDownloadUrl:
      "https://drive.google.com/file/d/1k1l0b7aPAs0I97ho1yhQIk3c4JVPMetc/view?usp=drive_link",
    parkingUrl:
      "https://web.wra.gov.tw/niaozueitan/Active_Reg.aspx?n=9042&ss=CC488156C8E64D35",
    description:
      "鳥嘴潭人工湖擁有平整鋪面的環湖車道，是中部絕佳的長距離巡航路線。延續 2026 首屆實戰經驗，2027 站同樣採「自助 Ultraskate」模式，參考國際長板距離耐力協會（SkateIDSA）分組規範計分，並搭配 NFC 即時感應計圈與個人 GPS 雙重驗證。",
    enDescription:
      "Featuring smooth lakeside asphalt in central Taiwan, the 2027 Niaozuitan edition continues our self-supported Ultraskate format using divisions and age categories based on SkateIDSA, with NFC live lap telemetry and personal GPS dual verification.",
    highlights: [
      "個人組參考 SkateIDSA 分組與年齡分級",
      "新增 2–3 人接力推廣組（混排同一組，獨立計分）",
      "限額 30 人 • 免費報名全自助賽制",
      "NFC 即時感應計圈＋個人 GPS 6 小時雙重驗證",
    ],
    enHighlights: [
      "Solo divisions and age categories based on SkateIDSA",
      "New 2–3 Rider Relay Promo Division (Unified Team Ranking)",
      "30-Rider Cap • Free Entry & 100% Self-Supported",
      "NFC Live Lap Telemetry + 6-Hour Personal GPS Verification",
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
      "【競賽分組（參考 SkateIDSA）】推進組別（Discipline）分為：Push-Open（男子組）、Push-Women（女子組）、SUP（純划槳組 Paddle Only）、SUP+（划槳＋滑行組 Paddle Push）；年齡分級（Age Categories）分為：14-18、19-29、30-39、40-49、50-59、60+。",
      "【起滑與計時規則】09:00 準時按下個人具備 GPS 紀錄功能之裝置（Garmin / Apple Watch / COROS / SUUNTO 或手機 App 如 NRC、Strava、Runkeeper），目標設定為「時間：6 小時」，時間一到立即按停並上傳總里程與軌跡截圖（禁止拼接多裝置紀錄）。本場同時搭配 NFC 即時感應計圈作為輔助驗證。",
      "【電力與里程認定】手機連續紀錄 6 小時極耗電，請務必攜帶行動電源；手錶請充飽至 100% 並確認 GPS 可連續運作 6 小時以上。若因沒電導致紀錄中斷，一律以最終實際儲存並上傳的里程為唯一依據，恕不憑空補償。",
      "【全自助補給與裝備】現場無官方補給站與帳篷，可將汽機車停放停車場作為專屬後車廂 Pit Stop，或背負水袋背包。不限板型（LDP 專用板、長板、衝浪滑板、飄移板皆可），安全帽為強制裝備。",
      "【最高禮讓原則】賽道為水利署開放性公共空間，非全線封閉，遇散步民眾與家庭請務必減速甚至煞車禮讓，絕對禁止在人群中高速穿梭。",
      "【嚴禁空拍機與明火】鳥嘴潭全區為法定無人機禁航區（水源保護地），活動全程「絕對禁止」升空拍機（僅可使用手持手機、GoPro、Insta360 等運動相機）；場地內亦嚴禁使用卡式爐等明火烹飪，垃圾請全數帶走。",
    ],
    enRules: [
      "[Competition Divisions (Based on SkateIDSA)] Disciplines: Push-Open, Push-Women, SUP (Paddle Only), SUP+ (Paddle Push). Age Categories: 14-18, 19-29, 30-39, 40-49, 50-59, 60+.",
      "[Start & GPS Timing] Start your personal GPS device (Garmin, Apple Watch, COROS, SUUNTO, or Strava/NRC/Runkeeper) promptly at 09:00 with a 6-hour duration target. Stop immediately at 15:00 and upload your total distance & map screenshot (combining multiple logs is prohibited). Supported by NFC live lap telemetry.",
      "[Battery & Distance Verification] Continuous 6-hour GPS tracking drains phone batteries fast — bring a power bank and charge watches to 100%. Only recorded and submitted GPS distance counts; no manual mileage adjustments will be granted for dead batteries.",
      "[Self-Supported Gear & Pit Stop] No official aid stations are provided. Use your parked vehicle as a personal Pit Stop or carry a hydration pack. Any non-motorized board (LDP, longboard, surfskate, freeline) is allowed. Certified helmets are strictly mandatory.",
      "[Pedestrian Right-of-Way] The lakeside path is an open public park, not a closed course. Always slow down or brake for walkers and families; high-speed weaving through pedestrians is strictly forbidden.",
      "[No Drones & Leave No Trace] Niaozuitan is a statutory no-fly zone for drones (water reservoir protection area). Aerial drones are strictly prohibited (handheld action cameras only). Open flames/stoves are banned, and all trash must be packed out.",
    ],
    relayRules: [
      "【組隊與排名】每隊 2 至 3 人混排同一組，成績與個人組獨立計算，不納入 SkateIDSA 個人認證。",
      "【交棒區與感應信物】每隊發放 1 條專屬 NFC 感應手環作為接力棒，須於 A 區停車場（0K 起終點感應區）完成刷卡並交棒。",
      "【賽道單人原則】同一時間每隊最多僅限 1 人在賽道上，嚴禁陪滑或破風帶滑。不限每人連續滑行圈數與換棒順序。",
      "【圈數結算】15:00 時間一到僅計入完成感應之完整圈數（每圈 6.0 km），同圈數者以最後一圈完成時間較早者勝出。",
      "【唯一計分依據】接力組統一以現場 NFC 感應系統紀錄為唯一成績依據，不開放 GPS 截圖人工補登。請各隊員交棒時務必減速刷卡，並自行確認感應成功（有提示音／畫面跳出）後再行交棒或出發。",
      "【共乘提醒】接力組請盡量共乘 1 台車並提前上網預約上下午停車時段。",
    ],
    enRelayRules: [
      "[Team & Ranking] Teams of 2–3 riders compete in a single unified division, ranked separately from Solo divisions (not eligible for SkateIDSA individual ranking).",
      "[Exchange Zone & Baton] Each team receives 1 NFC wristband baton and must tag in and exchange exclusively inside the Zone A Pit Zone (0K start/finish).",
      "[One Rider on Course] Only 1 rider per team may be on course at a time — no pacing or drafting by teammates. No limit on consecutive laps or exchange order.",
      "[Lap Scoring] At 15:00, only completed NFC-logged laps (6.0 km each) count; ties are broken by the earlier final-lap completion time.",
      "[Official Timing Only] The NFC lap-counting system is the sole official timing record for the Relay division; no manual GPS adjustments or backfills will be accepted. Please slow down when tagging and confirm the scan beep/display before exchanging or departing.",
      "[Carpooling] Relay teams are strongly encouraged to carpool in 1 vehicle and book both morning and afternoon parking slots.",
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

  {
    id: "chianan-ultra-2027",
    code: "04｜ULTIMATE EXPEDITION · 終極遠征站",
    enCode: "04｜ULTIMATE EXPEDITION · GRAND FINALE",
    stopCode: "2027 PILOT // GRAND FINALE",
    region: "SOUTH",
    regionLabel: "南部 • 雲林林內 ⇄ 臺南善化",
    enRegionLabel: "SOUTH • Linnei, Yunlin ⇄ Shanhua, Tainan",
    status: "COMING_SOON",
    statusLabel: "COMING SOON",
    enStatusLabel: "COMING SOON",
    title: "嘉南大圳超長距離遠征",
    enTitle: "Chianan Canal Ultra Expedition",
    tagline: "「借鏡歐洲 Vennbahn 250 規格，跨三縣市百年水圳的夜滑與極限耐力殿堂。」",
    enTagline: "\"Inspired by Europe's Vennbahn 250 — a tri-county night-to-day ultra expedition along the historic canal.\"",
    date: "COMING SOON",
    enDate: "COMING SOON",
    timeRange: "05:00 — 23:00（109K 限時 11H / 218K 限時 18H）",
    enTimeRange: "05:00 — 23:00 (109K: 11H / 218K: 18H Cutoff)",
    targetTimestamp: null, // 正式日期公告後更新
    dateConfirmed: false,
    liveApiUrl: "", // 設定本場賽事專用 API 後才會連線
    durationHours: 18,
    metrics: {
      seasonYear: "2027",
      seasonTag: "FINALE",
      formatShort: "109K / 218K ULTRA",
      telemetryMain: "DROP BAG + GPS",
      telemetrySub: "(簡章草案)",
      enTelemetrySub: "(DRAFT)",
      distanceLabel: "EXPEDITION // 遠征組別",
      enDistanceLabel: "EXPEDITION // ULTRA",
      distanceValue: "218.2",
      distanceUnit: "KM",
    },
    venue: "雲林林內濁水溪源頭 ⇄ 嘉義 ⇄ 臺南善化（嘉南大圳水圳綠道）",
    enVenue: "Linnei, Yunlin ⇄ Chiayi ⇄ Shanhua, Tainan (Chianan Canal Greenway)",
    meetingPoint: "雲林林內水圳綠道起點廣場（鄰近臺鐵林內車站）",
    enMeetingPoint: "Linnei Canal Greenway Start Plaza (Near TRA Linnei Station, Yunlin)",
    coordinates: "23°45'48.0\"N 120°36'52.4\"E",
    spec: "109.1K / 218.2K ｜ 跨三縣市百年水圳",
    enSpec: "109.1K / 218.2K ｜ Tri-County Canal Ultra",
    distanceSpec: "109.1K / 218.2K ｜ 跨三縣市百年水圳",
    enDistanceSpec: "109.1K / 218.2K ｜ Tri-County Canal Ultra",
    surface: "嘉南大圳國家級水圳綠道柏油與水泥鋪面（途經多處鄉鎮水門與縣道平交路口）",
    enSurface: "Chianan Canal National Greenway asphalt & concrete paths (with rural road crossings)",
    idsaSupportStatus: "PENDING", // 尚未收到正式支持確認
    entryFee: "資格審查制・全自助遠征模式（詳細辦法待公告）",
    enEntryFee: "Qualification Entry • Self-Supported Ultra (Details TBA)",
    registrationUrl: "",
    resultSubmitUrl: "",
    routeDownloadUrl: "",
    parkingUrl: "",
    description:
      "金字塔頂端的年度最終殿堂。沿著百年嘉南大圳水圳綠道直線推進，僅開放具備認證資格的耐力玩家挑戰。",
    enDescription:
      "The apex finale of the year. Push straight ahead along the century-old Chianan Canal Greenway—open exclusively to qualified endurance riders.",
    highlights: [
      "109.1K 單程組 / 218.2K 折返終極組",
      "資格審查制（須具備 6HR 80K+ 或雙北 100K 完賽認證）",
      "設單一 Drop Bag 轉換站・強制夜滑前後照明與反光背心檢錄",
    ],
    enHighlights: [
      "109.1K One-Way / 218.2K Out-and-Back",
      "Strict qualification entry (6HR 80K+ or Taipei 100K finisher)",
      "Single Drop Bag station & mandatory night gear inspection",
    ],
    hasTrackBlueprint: false,
    schedule: [
      {
        time: "04:15 - 04:45",
        activity: "林內起點集結、夜滑照明設備強制檢錄與 Drop Bag 寄物",
        enActivity: "Check-in at Linnei start, mandatory night lighting inspection & Drop Bag drop-off",
      },
      {
        time: "04:45 - 04:55",
        activity: "遠征安全簡報（鄉道平交路口停看聽、夜滑能見度與撤退機制說明）",
        enActivity: "Expedition safety briefing (rural road crossings, night visibility & DNF protocol)",
      },
      {
        time: "05:00",
        activity: "準時出發（開啟個人長續航 GPS 錶或雙裝置備援紀錄）",
        enActivity: "Official Roll-Out (start long-battery GPS watch or dual-device backup logging)",
      },
      {
        time: "10:30 - 16:00",
        activity: "臺南善化終點／109.1K 折返點（Drop Bag 轉換站補給與換裝）",
        enActivity: "Shanhua finish / 109.1K turnaround (Drop Bag station resupply & gear change)",
      },
      {
        time: "23:00",
        activity: "218.2K 終極組林內終點關門，上傳完整 GPS 軌跡紀錄認證",
        enActivity: "218.2K Grand Finale cutoff at Linnei — submit full GPS track for verification",
      },
    ],
    rules: [
      "【報名資格門檻（Qualification Entry）】為確保長距離遠征安全，218.2K 終極組僅開放曾於任一站「6HR 耐力賽完成 80 KM 以上」或「雙北 100K 認證賽完賽」之選手報名（109.1K 單程組需具備單日 50 KM 以上完賽紀錄）。",
      "【夜滑照明與反光裝備強制檢錄】起滑時段（05:00）與返程入夜時段（17:30 後）必須同時開啟「高亮度前燈（≥300 流明）」、「紅色警示尾燈」並穿著「反光背心或反光帶」，未通過出發前檢錄者禁止起滑。",
      "【平交路口完全減速原則】水圳綠道沿途與雲林、嘉義、臺南多條農路及縣道平面交會，所有路口均無交管人員，遇路口標線務必減速停看、確認左右無來車後方可通過。",
      "【Drop Bag 轉換站規範】大會僅於 109.1K（臺南善化端）提供單一 Drop Bag 轉運服務，可放置備用輪組、培林、行動電源、防寒衣物與個人補給；其餘路段須 100% 依賴沿線鄉鎮超商全自助補給。",
      "【競賽分組與完賽驗證】參考 SkateIDSA 分組（Push-Open / Push-Women / SUP / SUP+）與年齡分級記錄成績，完賽須提供無中斷之完整 GPS 軌跡檔（允許中途更換行動電源充電）。",
    ],
    enRules: [
      "[Qualification Entry] To ensure safety, the 218.2K division is open only to verified 6HR (80K+) or Taipei 100K finishers. The 109.1K division requires a prior 50K+ finish.",
      "[Mandatory Night Gear Inspection] Before 06:30 and after 17:30, riders must run a front headlight (≥300 lumens), rear red taillight, and reflective vest/straps. Pre-race gear inspection is strictly enforced.",
      "[Road Crossing Stop-and-Look] The canal greenway intersects numerous rural roads across three counties without marshals. Riders must slow down, look both ways, and yield to all traffic at every crossing.",
      "[Single Drop Bag Station] One Drop Bag transfer is provided at the 109.1K Shanhua checkpoint for spare wheels, bearings, power banks, warm layers, and nutrition. All other resupply is self-supported via town convenience stores.",
      "[SkateIDSA Divisions & GPS Integrity] Ranked by divisions and age categories based on SkateIDSA. Continuous GPS logs are required (charging via power bank on the move is permitted).",
    ],
    logistics: {
      parking:
        "雲林林內起點（109.1K 終點／218.2K 起終點）緊鄰「臺鐵林內車站」，周邊設有免費路邊停車空間；109.1K 單程組完賽後可於「臺鐵善化車站」直接搭車北返林內。",
      enParking:
        "The Linnei start/finish is adjacent to TRA Linnei Station with street parking nearby. 109.1K one-way finishers can take TRA trains directly back from Shanhua Station.",
      driving:
        "國道三號下「斗六交流道」接台 3 線往林內方向約 10 分鐘即可抵達林內水圳綠道起點。",
      enDriving:
        "Exit Freeway 3 at Douliu Interchange and follow Provincial Highway 3 toward Linnei (~10 mins) to reach the canal trailhead.",
      transit:
        "搭乘臺鐵縱貫線區間車至「林內站」（起點）或「善化站」（109.1K 折返／終點），雙鐵接駁極為順暢。",
      enTransit:
        "Both Linnei Station (start) and Shanhua Station (109.1K checkpoint/finish) are served by TRA Western Line local trains.",
    },
    watchGuides: [
      {
        brand: "超長續航 GPS 設定（12～18 小時）",
        enBrand: "Ultra-Endurance GPS Setup (12–18 Hours)",
        method: "開啟 UltraTrac / 省電多星定位模式",
        enMethod: "Ultra-Battery / Multi-GNSS Power Save",
        steps:
          "218.2K 遠征歷時長達 12 至 18 小時，Garmin / COROS / SUUNTO 用戶請務必提前測試手錶續航力，或使用支援「邊充邊錄」的錶款搭配行動電源。",
        enSteps:
          "A 218.2K expedition takes 12–18 hours. Verify your watch's ultra-battery mode beforehand or use a watch that supports pass-through charging on the go.",
      },
      {
        brand: "雙裝置備援建議",
        enBrand: "Dual-Device Backup Recommendation",
        method: "主錶紀錄＋手機 Strava 備援",
        enMethod: "Primary Watch + Phone Strava Backup",
        steps:
          "超長距離挑戰建議同時以運動手錶為主紀錄、手機 App 為備援，避免單一裝置當機或電量耗盡導致成績遺失。",
        enSteps:
          "For ultra distances, we recommend running a GPS watch as primary and a phone app as backup to protect against single-device failure.",
      },
    ],
    nutritionTips: [
      {
        title: "日夜溫差與三餐熱食補給策略",
        enTitle: "Day-Night Temp Shifts & Hot Meal Strategy",
        content:
          "嘉南平原清晨與入夜溫差大，建議在 109K Drop Bag 準備乾爽排汗衣與防風外套；超過 10 小時的遠征不能只靠能量膠，請在沿線鄉鎮超商補充熱湯、飯糰或麵食維持腸胃機能。",
        enContent:
          "Temperatures drop sharply before dawn and after sunset on the Chianan Plain. Pack dry layers and a windbreaker in your 109K Drop Bag, and include warm meals from town convenience stores beyond 10 hours.",
      },
      {
        title: "預防抽筋與夜間專注力維持",
        enTitle: "Cramp Prevention & Night Alertness",
        content:
          "每小時穩定補充鈉、鉀、鎂電解質與水分；入夜後若感到疲勞或專注力下降，請於安全水門涼亭短暫閉目休息 15 分鐘再出發，切勿疲勞滑行。",
        enContent:
          "Maintain hourly sodium/potassium/magnesium intake. If drowsiness sets in after dark, take a 15-minute rest at a safe canal pavilion rather than skating fatigued.",
      },
    ],
    disclaimer:
      "本活動為台灣長距離滑板聯盟發起之自助式板友超長距離遠征（2027 試辦賽季草案）。現場無封路管制、無醫療團隊與公共意外險，參與者須具備資格認證並自行投保個人旅平險或特定活動險，全程配戴安全帽與合格夜滑燈具，自負全責。",
    enDisclaimer:
      "Organized by Taiwan Distance Skateboarding as a self-supported ultra-distance expedition (2027 Pilot Series Draft). No road closures, medical staff, or event insurance are provided; qualified entry, helmets, night lights, and personal insurance are mandatory, and riders assume full responsibility.",
  },
];
