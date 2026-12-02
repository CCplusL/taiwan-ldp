import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

const UI_DICT = {
  zh: {
    navOverview: "[ 01. 賽事總覽 ]",
    navRace: "[ 02. 2026 鳥嘴潭 6HR ]",
    navLive: "[ 03. 即時成績 ]",
    navStandings: "[ 04. 2026 排行榜 ]",
    navGallery: "[ 05. 賽事相簿 ]",
    navOverviewShort: "[ 01. 賽事總覽 ]",
    navRaceShort: "[ 02. 鳥嘴潭 6HR ]",
    navStandingsShort: "[ 03. 2026 排行榜 ]",
    navGalleryShort: "[ 04. 賽事相簿 ]",
    entryBtn: "ENTRY / 報名 →",
    selectEventBtn: "ENTRY / 選擇場次",
    selectEventTitle: "選擇欲報名的賽事場次",
    seasonLabel: "SEASON // 賽季年度",
    formatLabel: "FORMAT // 首站賽制",
    telemetryLabel: "TELEMETRY // 感應計時",
    telemetryTesting: "(測試中)",
    circuitLabel: "CIRCUIT // 單圈里程",
    officialBadge: "2026 OFFICIAL EVENT • 開放報名中",
    raceBriefingBtn: "RACE BRIEFING / 查看賽事簡章與賽道",
    googleFormBtn: "GOOGLE FORM / 直接報名",
    tourTitle: "年度賽事規劃",
    tourSubtitle: "2026 創始元年首站於南投鳥嘴潭起跑，更多台灣指標長距離賽道正在籌備解鎖中。",
    swipeHint: "← 左右滑動 →",
    raceDetailsBtn: "RACE DETAILS / 查看簡章與賽道",
    registerBtn: "REGISTER / 報名",
    comingSoonDesc:
      "新的路線正在實地勘查與測距中。無論是更長距離的耐力突破，或是全新地形的巡航挑戰，Taiwan LDP 下一站指標賽即將揭曉。",
    standardsTitle: "Taiwan LDP 賽事統一規範",
    std1Title: "嚴選長距離賽道",
    std1Desc: "賽道皆經過實地路面勘查與 GPX 精準測距，確保適合長時間 Pumping 與 Pushing 巡航。",
    std2Title: "NFC 雲端即時計時",
    std2Desc: "導入自主研發的 NFC 感應計時系統，圈數與里程即時同步至官網排行榜。",
    std3Title: "安全防護第一",
    std3Desc: "所有參賽者全程必須配戴合格安全帽，建議加裝護具確保長距離滑行安全。",
    std4Title: "完賽紀錄與數據留存",
    std4Desc: "所有完賽選手成績永久登錄 Taiwan LDP 資料庫，建立台灣長板耐力社群的官方里程碑。",
    leaderboardTitle: "即時成績排行榜",
    refreshBtn: "REFRESH",
    galleryTitle: "賽事影像紀實與官方相簿",
    viewAllGalleries: "VIEW ALL GALLERIES / 進入完整相簿分頁",
    openAlbumBtn: "開啟相簿 ↗",
    albumShortBtn: "相簿 ↗",
    comingSoonTag: "/// COMING SOON",
    uploadingText: "賽事影像整理上傳中",
    upcomingTag: "/// UPCOMING GALLERY",
    backToHome: "BACK TO HOME / 返回首頁",
    galleryPageTitle: "賽事影像紀實與歷屆相簿",
    galleryPageSubtitle:
      "完整收錄 Taiwan LDP 各場賽事與長距離巡航的現場紀錄。點擊相簿右下角連結可直接前往 SmugMug 瀏覽與下載高畫質原圖。",
    tbaText: "即將公開",
    hofTitle: "台灣長板耐力完賽名人堂",
    hofDesc:
      "記錄每一位完成 Taiwan LDP 官方賽事的挑戰者。從 2026 鳥嘴潭創始站起步，建立屬於台灣長板距離耐力社群的歷史檔案。",
    hofBadge: "創始元年 • 鳥嘴潭 6HR",
    partnersTitle: "合作廠商與支持單位",
    visitPartner: "VISIT PARTNER ↗",
  },
  en: {
    navOverview: "[ 01. OVERVIEW ]",
    navRace: "[ 02. NIAOZUITAN 6HR ]",
    navLive: "[ 03. LIVE BOARD ]",
    navStandings: "[ 04. 2026 STANDINGS ]",
    navGallery: "[ 05. GALLERY ]",
    navOverviewShort: "[ 01. OVERVIEW ]",
    navRaceShort: "[ 02. NZT 6HR ]",
    navStandingsShort: "[ 03. STANDINGS ]",
    navGalleryShort: "[ 04. GALLERY ]",
    entryBtn: "ENTRY / REGISTER →",
    selectEventBtn: "SELECT EVENT",
    selectEventTitle: "Select an Event to Register",
    seasonLabel: "SEASON // YEAR",
    formatLabel: "FORMAT // OPENING STOP",
    telemetryLabel: "TELEMETRY // TIMING",
    telemetryTesting: "(BETA)",
    circuitLabel: "CIRCUIT // LAP DISTANCE",
    officialBadge: "2026 OFFICIAL EVENT • REGISTRATION OPEN",
    raceBriefingBtn: "RACE BRIEFING & COURSE MAP",
    googleFormBtn: "REGISTER VIA GOOGLE FORM",
    tourTitle: "2026 Season & Tour Stops",
    tourSubtitle:
      "Kicking off our inaugural 2026 season at Niaozuitan, Nantou. More iconic endurance circuits across Taiwan are in scouting.",
    swipeHint: "← SWIPE →",
    raceDetailsBtn: "RACE DETAILS & COURSE",
    registerBtn: "REGISTER",
    comingSoonDesc:
      "New circuits are currently being scouted and GPS-measured. Stay tuned for the next Taiwan LDP endurance challenge.",
    standardsTitle: "Taiwan LDP Series Standards",
    std1Title: "Vetted Endurance Circuits",
    std1Desc:
      "Every course is physically inspected and GPS-measured for smooth, continuous long-distance pumping and pushing.",
    std2Title: "NFC Live Cloud Telemetry",
    std2Desc:
      "Powered by our custom ESP32/NFC lap-timing system, syncing lap counts and mileage live to the leaderboard.",
    std3Title: "Safety First Protocol",
    std3Desc:
      "Certified helmets are mandatory for all riders throughout the event. Protective pads are strongly recommended.",
    std4Title: "Permanent Finisher Archive",
    std4Desc:
      "All official finisher distances are permanently logged in the Taiwan LDP database as community milestones.",
    leaderboardTitle: "Live Telemetry Leaderboard",
    refreshBtn: "REFRESH",
    galleryTitle: "Media Archive & Official Galleries",
    viewAllGalleries: "VIEW ALL GALLERIES",
    openAlbumBtn: "OPEN ALBUM ↗",
    albumShortBtn: "ALBUM ↗",
    comingSoonTag: "/// COMING SOON",
    uploadingText: "Photos being processed & uploaded",
    upcomingTag: "/// COMING GALLERY",
    backToHome: "BACK TO HOME",
    galleryPageTitle: "Event Media Archive & Galleries",
    galleryPageSubtitle:
      "Official photo archives from Taiwan LDP races and distance sessions. Click any album link to view and download full-res photos on SmugMug.",
    tbaText: "COMING SOON",
    hofTitle: "Taiwan LDP Hall of Fame",
    hofDesc:
      "Honoring every challenger who completes an official Taiwan LDP endurance event, starting from the 2026 Niaozuitan inaugural stop.",
    hofBadge: "2026 INAUGURAL • NZT 6HR",
    partnersTitle: "Official Partners & Sponsors",
    visitPartner: "VISIT PARTNER ↗",
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("tw_ldp_lang") || "zh";
    } catch {
      return "zh";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("tw_ldp_lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "zh" ? "en" : "zh"));
  const ui = UI_DICT[lang] || UI_DICT.zh;

  const pick = (zhValue, enValue) => {
    if (lang === "en" && enValue) return enValue;
    return zhValue;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, ui, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}