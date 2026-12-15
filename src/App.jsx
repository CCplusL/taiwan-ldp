import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { ArrowUpRight, X, Globe } from "lucide-react";
import { ORG_CONFIG, TOUR_STOPS, PILOT_STOPS_2027 } from "./data/tourData";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import HomePage from "./pages/HomePage";
import RaceDetailPage from "./pages/RaceDetailPage";
import LivePage from "./pages/LivePage";
import StandingsPage from "./pages/StandingsPage";
import GalleryPage from "./pages/GalleryPage";
import AdminPage from "./pages/AdminPage";

function AppShell() {
  const [now, setNow] = useState(() => Date.now());
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const { lang, toggleLang, ui, pick } = useLanguage();

  // 合併所有賽季站點（只要 status 改成 OPEN 就自動納入全站循環）
  const ALL_RACES = [...TOUR_STOPS, ...(PILOT_STOPS_2027 || [])];

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);

  const getStopPhase = (stop) => {
    const start = new Date(stop.targetTimestamp).getTime();
    const end = start + (stop.durationHours || 6) * 60 * 60 * 1000;
    if (stop.status === "COMPLETED" || now >= end) return "COMPLETED";
    if (now >= start && now < end) return "LIVE";
    return "UPCOMING";
  };

  // 篩選所有狀態為 OPEN 且尚未完賽的站點
  const activeRaces = ALL_RACES.filter(
    (stop) => stop.status === "OPEN" && getStopPhase(stop) !== "COMPLETED"
  );
  // 僅保留「賽前仍可報名」的賽事給右側 ENTRY 按鈕使用
  const openForEntryRaces = activeRaces.filter(
    (stop) => getStopPhase(stop) === "UPCOMING" && stop.registrationUrl
  );
  // 是否有任何一場賽事正在進行中
  const hasLiveRace = ALL_RACES.some(
    (stop) => stop.status === "OPEN" && getStopPhase(stop) === "LIVE"
  );
  // 目前焦點賽事
  const focusRace = activeRaces[0] || null;

  // 確保字串外側帶有 [ ... ] 括號的輔助函式
  const wrapBrackets = (text) => {
    if (!text) return "";
    const trimmed = text.trim();
    return trimmed.startsWith("[") && trimmed.endsWith("]")
      ? trimmed
      : `[ ${trimmed} ]`;
  };

  // 欄位 01 首頁總覽
  const navOverviewShortLabel = wrapBrackets(ui.navOverviewShort || ui.navOverview);

  // 欄位 02 動態標籤與路徑
  const navRaceLabel = focusRace
    ? focusRace.id === "nzt-6hr-2026"
      ? ui.navRace
      : `[ 02. ${pick(focusRace.title, focusRace.enTitle)} ]`
    : pick("[ 02. 2027 試辦賽季 ]", "[ 02. 2027 PILOT ]");

  const navRaceShortLabel = focusRace
    ? focusRace.id === "nzt-6hr-2026"
      ? wrapBrackets(ui.navRaceShort || ui.navRace)
      : `[ 02. ${pick(focusRace.title, focusRace.enTitle)} ]`
    : pick("[ 02. 2027 試辦賽季 ]", "[ 02. 2027 PILOT ]");

  const navRaceHref = focusRace ? `/races/${focusRace.id}` : "/#tour";

  // 欄位 03 動態標籤
  const navLiveLabel =
    focusRace || hasLiveRace
      ? ui.navLive
      : pick("[ 03. 賽事戰報 ]", "[ 03. RACE LOG ]");

  const navLiveShortLabel =
    focusRace || hasLiveRace
      ? wrapBrackets(ui.navLiveShort || ui.navLive)
      : pick("[ 03. 賽事戰報 ]", "[ 03. RACE LOG ]");

  // 欄位 04 通用年度排行榜
  const navStandingsLabel = pick("[ 04. 年度排行榜 ]", "[ 04. STANDINGS ]");
  const navStandingsShortLabel = pick("[ 04. 年度排行榜 ]", "[ 04. STANDINGS ]");

  // 欄位 05 賽事相簿
  const navGalleryShortLabel = wrapBrackets(
    ui.navGalleryShort || ui.navGallery || pick("05. 賽事相簿", "05. GALLERY")
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#111111] text-[#F5F5F0] font-sans antialiased selection:bg-[#CCFF00] selection:text-[#111111] overflow-x-hidden">
      {/* 頂部街頭塗鴉風標語條 */}
      <div className="bg-[#CCFF00] text-[#111111] px-3 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-mono font-black tracking-widest uppercase flex justify-between items-center border-b-2 border-[#111111]">
        <span className="truncate">/// PUSH HARD. PUMP FOREVER. — TAIWAN LDP</span>
        <span className="hidden sm:inline shrink-0">
          {focusRace
            ? `${focusRace.metrics?.seasonYear || "2026"} SEASON // ${focusRace.enTitle}`
            : "2027 PILOT SERIES // COMING SOON"}
        </span>
      </div>

      {/* 全站共用街頭導覽列 */}
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#111111]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3.5 sm:px-6 py-3 sm:py-4 gap-2">
          {/* 左側品牌 Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center bg-[#CCFF00] text-xs sm:text-sm font-black italic tracking-tighter text-[#111111] -rotate-3 group-hover:rotate-0 transition-transform">
              LDP
            </div>
            <div>
              <div className="text-xs sm:text-base font-black italic tracking-tight text-white uppercase">
                {ORG_CONFIG.brandShort}
              </div>
              <div className="hidden sm:block text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                Distance Skateboarding TW
              </div>
            </div>
          </Link>

          {/* 桌面版中央導覽連結 */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[11px] xl:text-xs font-mono font-bold tracking-wider uppercase text-zinc-300 whitespace-nowrap">
            <Link to="/" className="hover:text-[#CCFF00] transition">
              {ui.navOverview}
            </Link>

            {focusRace ? (
              <Link to={navRaceHref} className="hover:text-[#CCFF00] transition">
                {navRaceLabel}
              </Link>
            ) : (
              <a href={navRaceHref} className="hover:text-[#CCFF00] transition">
                {navRaceLabel}
              </a>
            )}

            <Link to="/live" className="hover:text-[#CCFF00] transition flex items-center gap-1.5">
              {hasLiveRace && (
                <span className="h-2 w-2 rounded-full bg-[#FF3B30] animate-ping" />
              )}
              {!hasLiveRace && focusRace && (
                <span className="h-2 w-2 rounded-full bg-[#CCFF00] animate-ping" />
              )}
              {navLiveLabel}
            </Link>

            <Link to="/standings" className="hover:text-[#CCFF00] transition">
              {navStandingsLabel}
            </Link>

            <Link to="/gallery" className="hover:text-[#CCFF00] transition">
              {ui.navGallery}
            </Link>
          </nav>

          {/* 右側控制區：中英切換鈕 + 動態行動按鈕 */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1 sm:gap-1.5 border border-zinc-700 bg-[#18181B] px-2 sm:px-2.5 py-1.5 sm:py-2 text-[10px] sm:text-[11px] font-mono font-black uppercase text-zinc-200 hover:border-[#CCFF00] hover:text-[#CCFF00] transition cursor-pointer"
            >
              <Globe className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#CCFF00]" />
              <span className={lang === "zh" ? "text-[#CCFF00]" : "text-zinc-500"}>繁</span>
              <span className="text-zinc-600">/</span>
              <span className={lang === "en" ? "text-[#CCFF00]" : "text-zinc-500"}>EN</span>
            </button>

            {openForEntryRaces.length === 1 ? (
              <a
                href={openForEntryRaces[0].registrationUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#CCFF00] px-2.5 sm:px-5 py-1.5 sm:py-2.5 text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-[#111111] hover:bg-white transition shadow-[2px_2px_0px_#3F3F46] sm:shadow-[3px_3px_0px_#3F3F46] whitespace-nowrap"
              >
                <span className="sm:hidden">{pick("立即報名 →", "ENTRY →")}</span>
                <span className="hidden sm:inline">{ui.entryBtn}</span>
              </a>
            ) : openForEntryRaces.length > 1 ? (
              <button
                onClick={() => setIsEntryModalOpen(true)}
                className="bg-[#CCFF00] px-2.5 sm:px-5 py-1.5 sm:py-2.5 text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-[#111111] hover:bg-white transition shadow-[2px_2px_0px_#3F3F46] sm:shadow-[3px_3px_0px_#3F3F46] cursor-pointer whitespace-nowrap"
              >
                {ui.selectEventBtn} ({openForEntryRaces.length})
              </button>
            ) : hasLiveRace ? (
              <Link
                to="/live"
                className="bg-[#FF3B30] px-2.5 sm:px-5 py-1.5 sm:py-2.5 text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-white hover:bg-white hover:text-[#111111] transition shadow-[2px_2px_0px_#3F3F46] sm:shadow-[3px_3px_0px_#3F3F46] whitespace-nowrap"
              >
                <span className="sm:hidden">LIVE →</span>
                <span className="hidden sm:inline">{pick("LIVE / 即時成績 →", "LIVE BOARD →")}</span>
              </Link>
            ) : (
              <Link
                to="/standings"
                className="bg-[#CCFF00] px-2.5 sm:px-5 py-1.5 sm:py-2.5 text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-[#111111] hover:bg-white transition shadow-[2px_2px_0px_#3F3F46] sm:shadow-[3px_3px_0px_#3F3F46] whitespace-nowrap"
              >
                <span className="sm:hidden">{pick("完賽成績 →", "RESULTS →")}</span>
                <span className="hidden sm:inline">{pick("RESULTS / 完賽成績 →", "RESULTS →")}</span>
              </Link>
            )}
          </div>
        </div>

        {/* 手機／平板版專屬分頁導覽列（完整保留外側 [ ... ] 方括號） */}
        <div className="no-scrollbar flex items-center gap-3.5 overflow-x-auto border-t border-zinc-800 bg-[#111111] px-4 py-2.5 font-mono text-[11px] font-bold lg:hidden whitespace-nowrap">
          <Link to="/" className="text-zinc-300 hover:text-[#CCFF00] shrink-0">
            {navOverviewShortLabel}
          </Link>

          {focusRace ? (
            <Link to={navRaceHref} className="text-[#CCFF00] shrink-0">
              {navRaceShortLabel}
            </Link>
          ) : (
            <a href={navRaceHref} className="text-[#CCFF00] shrink-0">
              {navRaceShortLabel}
            </a>
          )}

          <Link
            to="/live"
            className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#CCFF00] shrink-0"
          >
            {hasLiveRace && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30] animate-ping" />
            )}
            {!hasLiveRace && focusRace && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#CCFF00] animate-ping" />
            )}
            {navLiveShortLabel}
          </Link>

          <Link to="/standings" className="text-zinc-300 hover:text-[#CCFF00] shrink-0">
            {navStandingsShortLabel}
          </Link>

          <Link to="/gallery" className="text-zinc-300 hover:text-[#CCFF00] shrink-0">
            {navGalleryShortLabel}
          </Link>
        </div>
      </header>

      {/* 多場賽事報名選擇彈出視窗 */}
      {isEntryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg border-2 border-[#CCFF00] bg-[#18181B] p-6 sm:p-8 shadow-[8px_8px_0px_#CCFF00]">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="font-mono text-[11px] font-bold text-[#CCFF00]">
                  /// SELECT EVENT TO REGISTER
                </span>
                <h3 className="text-xl font-black italic text-white uppercase">
                  {ui.selectEventTitle}
                </h3>
              </div>
              <button
                onClick={() => setIsEntryModalOpen(false)}
                className="border border-zinc-700 p-1.5 text-zinc-400 hover:border-white hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {openForEntryRaces.map((race) => (
                <a
                  key={race.id}
                  href={race.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsEntryModalOpen(false)}
                  className="block border border-zinc-700 bg-[#111111] p-4 hover:border-[#CCFF00] transition group"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                    <span>{race.stopCode || race.code}</span>
                    <span className="text-[#CCFF00]">{pick(race.date, race.enDate)}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-lg font-black text-white group-hover:text-[#CCFF00] transition">
                      {pick(race.title, race.enTitle)}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-[#CCFF00] shrink-0" />
                  </div>
                  <div className="mt-1 font-mono text-xs text-zinc-500">
                    {pick(race.distanceSpec || race.spec, race.enDistanceSpec || race.enSpec)}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 動態頁面切換區 */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/races/:raceId" element={<RaceDetailPage />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/standings" element={<StandingsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>

      {/* 全站共用街頭頁尾 */}
      <footer className="border-t border-zinc-800 bg-[#0A0A0A] py-8 sm:py-10 text-xs font-mono text-zinc-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="font-bold text-zinc-300">
            © 2026 {ORG_CONFIG.brandEn} // BUILT FOR THE STREETS & ASPHALT
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            {ORG_CONFIG.social?.facebookGroup && (
              <a
                href={ORG_CONFIG.social.facebookGroup}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook Group"
                title="FB Group"
                className="inline-flex items-center gap-1.5 border border-zinc-800 bg-[#141416] px-2.5 py-1.5 text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span className="font-bold">FB</span>
              </a>
            )}

            {ORG_CONFIG.social?.instagram && (
              <a
                href={ORG_CONFIG.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="inline-flex items-center gap-1.5 border border-zinc-800 bg-[#141416] px-2.5 py-1.5 text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span className="font-bold">IG</span>
              </a>
            )}

            <Link to="/live" className="hover:text-[#CCFF00] transition">
              LIVE BOARD
            </Link>

            <Link to="/standings" className="hover:text-[#CCFF00] transition">
              STANDINGS
            </Link>

            <Link to="/gallery" className="hover:text-[#CCFF00] transition">
              GALLERY
            </Link>

            <a
              href="https://theidsa.org/"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#CCFF00] hover:underline"
            >
              SkateIDSA ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
}