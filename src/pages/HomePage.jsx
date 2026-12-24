import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import {
  Calendar,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Compass,
  Trophy,
  CheckCircle2,
  Flame,
  Radio,
  Award,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
} from "lucide-react";
import {
  ORG_CONFIG,
  TOUR_STOPS,
  PILOT_STOPS_2027,
  FALLBACK_LEADERBOARD,
  PARTNERS,
  GALLERY_ALBUMS,
} from "../data/tourData";
import { useLanguage } from "../context/LanguageContext";

export default function HomePage() {
  // 合併所有賽季站點，並依 status 自動分流
  const ALL_RACES = [...TOUR_STOPS, ...(PILOT_STOPS_2027 || [])];

  // 1. 進行中 / 開放報名中的賽事（顯示於上方輪播大卡片）
  const activeRaces = ALL_RACES.filter((stop) => stop.status === "OPEN");

  // 2. 已完賽歷史紀錄（自動降級為下方單行清單）
  const completedRaces = ALL_RACES.filter((stop) => stop.status === "COMPLETED");

  // 3. 尚未解鎖的 2027 試辦站點預告字卡（顯示於輪播大卡片右側）
  const lockedPilotStops = (PILOT_STOPS_2027 || []).filter(
    (stop) => stop.status !== "OPEN" && stop.status !== "COMPLETED"
  );

  // 自動抓取「尚未完賽且 OPEN」的第一場賽事作為首屏主推；若全數完賽則顯示最後一場已完賽賽事
  const nextRace =
    activeRaces[0] ||
    completedRaces[completedRaces.length - 1] ||
    TOUR_STOPS[0];

  const { lang, ui, pick } = useLanguage();
  const tourSliderRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [racePhase, setRacePhase] = useState("UPCOMING"); // UPCOMING | LIVE | COMPLETED
  const [leaderboard, setLeaderboard] = useState(FALLBACK_LEADERBOARD);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("SYNCING...");
  const [heroImgError, setHeroImgError] = useState(false);

  const scrollTour = (direction) => {
    if (!tourSliderRef.current) return;
    const scrollAmount = 480;
    tourSliderRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const startTime = new Date(nextRace.targetTimestamp).getTime();
    const durationHours = nextRace.durationHours || 6;
    const endTime = startTime + durationHours * 60 * 60 * 1000;

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = startTime - now;

      if (nextRace.status === "COMPLETED" || now >= endTime) {
        setRacePhase("COMPLETED");
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      if (now >= startTime && now < endTime) {
        setRacePhase("LIVE");
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setRacePhase("UPCOMING");
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [nextRace.targetTimestamp, nextRace.status, nextRace.durationHours]);

  const handleRefreshLeaderboard = async () => {
    if (!ORG_CONFIG.googleSheetApiUrl) return;
    setIsRefreshing(true);
    try {
      const res = await fetch(ORG_CONFIG.googleSheetApiUrl);
      const data = await res.json();
      if (Array.isArray(data)) {
        setLeaderboard(data);
        setLastUpdated(`LIVE SYNC • ${new Date().toLocaleTimeString()}`);
      }
    } catch (err) {
      console.error("讀取試算表失敗:", err);
      setLastUpdated("SYNC ERROR");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (ORG_CONFIG.googleSheetApiUrl) {
      handleRefreshLeaderboard();
      const pollInterval = setInterval(handleRefreshLeaderboard, 30000);
      return () => clearInterval(pollInterval);
    }
  }, []);

  const [featuredAlbum, ...archiveAlbums] = GALLERY_ALBUMS || [];
  const isValidEmbed = (url) => Boolean(url && url.trim() !== "" && !url.includes("KEY"));
  const isValidLink = (url) => Boolean(url && url.trim() !== "" && !url.includes("你的"));

  const getStopPhase = (stop) => {
    const start = new Date(stop.targetTimestamp).getTime();
    const end = start + (stop.durationHours || 6) * 60 * 60 * 1000;
    const now = new Date().getTime();
    if (stop.status === "COMPLETED" || now >= end) return "COMPLETED";
    if (now >= start && now < end) return "LIVE";
    return "UPCOMING";
  };

  return (
    <>
      {/* ==================== 街頭滑板誌首屏 Hero Section ==================== */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-[#141414] pt-10 pb-16 sm:pt-20 sm:pb-24">
        {!heroImgError ? (
          <>
            <img
              src={ORG_CONFIG.images.heroBg}
              alt="Taiwan LDP Background"
              onError={() => setHeroImgError(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35 grayscale contrast-125"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111111]/85 via-[#111111]/75 to-[#111111]" />
          </>
        ) : (
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:16px_16px]" />
        )}

        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <div className="inline-flex items-center gap-2 bg-zinc-900/90 border border-zinc-700 px-3 py-1.5 text-[11px] sm:text-xs font-mono font-bold text-[#CCFF00] -rotate-1">
            <Flame className="h-3.5 w-3.5 text-[#FF3B30]" />
            <span>{ORG_CONFIG.brandEn}</span>
          </div>

          <h1 className="mt-5 text-3xl font-black italic tracking-tight text-white sm:text-6xl lg:text-7xl uppercase leading-[1.08] drop-shadow-md">
            {pick(ORG_CONFIG.brandZh, ORG_CONFIG.brandEnTitle)}
            <span className="mt-2 block text-xl sm:text-4xl font-black not-italic text-[#CCFF00]">
              {pick(ORG_CONFIG.heroHeadline, ORG_CONFIG.enHeroHeadline)}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-lg bg-[#111111]/90 p-4 border-l-4 border-[#CCFF00] backdrop-blur-xs">
            {pick(ORG_CONFIG.heroDescription, ORG_CONFIG.enHeroDescription)}
          </p>

          {/* 動態核心指標欄（自動同步當前焦點賽事 nextRace） */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 sm:grid-cols-4">
            <div className="bg-[#1A1A1C]/90 backdrop-blur-xs border border-zinc-800 p-4 sm:p-5">
              <div className="font-mono text-[10px] sm:text-[11px] font-bold uppercase text-zinc-400">
                {ui.seasonLabel}
              </div>
              <div className="mt-1 font-mono text-xl font-black text-white sm:text-3xl">
                {nextRace.metrics?.seasonYear || "2026"}{" "}
                <span className="text-xs sm:text-sm font-bold text-[#CCFF00]">
                  {nextRace.metrics?.seasonTag || "VOL.01"}
                </span>
              </div>
            </div>

            <div className="bg-[#1A1A1C]/90 backdrop-blur-xs border border-zinc-800 p-4 sm:p-5">
              <div className="font-mono text-[10px] sm:text-[11px] font-bold uppercase text-zinc-400">
                {ui.formatLabel}
              </div>
              <div className="mt-1 font-mono text-xl font-black text-white sm:text-3xl">
                {nextRace.metrics?.formatShort || "6HR LOOP"}
              </div>
            </div>

            <div className="bg-[#1A1A1C]/90 backdrop-blur-xs border border-zinc-800 p-4 sm:p-5">
              <div className="font-mono text-[10px] sm:text-[11px] font-bold uppercase text-zinc-400">
                {ui.telemetryLabel}
              </div>
              <div className="mt-1 font-mono text-xl font-black text-[#CCFF00] sm:text-3xl">
                {nextRace.metrics?.telemetryMain || "NFC LIVE"}{" "}
                <span className="block sm:inline text-[11px] sm:text-sm font-bold text-zinc-400">
                  {nextRace.metrics?.telemetrySub !== undefined
                    ? pick(nextRace.metrics.telemetrySub, nextRace.metrics.enTelemetrySub)
                    : ui.telemetryTesting}
                </span>
              </div>
            </div>

            <div className="bg-[#1A1A1C]/90 backdrop-blur-xs border border-zinc-800 p-4 sm:p-5">
              <div className="font-mono text-[10px] sm:text-[11px] font-bold uppercase text-zinc-400">
                {pick(
                  nextRace.metrics?.distanceLabel || ui.circuitLabel,
                  nextRace.metrics?.enDistanceLabel || ui.circuitLabel
                )}
              </div>
              <div className="mt-1 font-mono text-xl font-black text-white sm:text-3xl">
                {nextRace.metrics?.distanceValue || "6.00"}{" "}
                <span className="text-xs sm:text-sm font-bold text-[#CCFF00]">
                  {nextRace.metrics?.distanceUnit || "KM"}
                </span>
              </div>
            </div>
          </div>

          {/* 焦點賽事海報看板（自動抓取 nextRace） */}
          <div className="mt-8 sm:mt-10 bg-[#1C1C1E]/95 backdrop-blur-sm border-2 border-[#CCFF00] p-5 sm:p-10 shadow-[6px_6px_0px_#CCFF00] sm:shadow-[8px_8px_0px_#CCFF00]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {racePhase === "UPCOMING" && (
                    <span className="inline-block bg-[#FF3B30] px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-widest text-white">
                      {pick(nextRace.statusLabel, nextRace.enStatusLabel) || ui.officialBadge}
                    </span>
                  )}
                  {racePhase === "LIVE" && (
                    <span className="inline-flex items-center gap-1.5 bg-[#FF3B30] px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-widest text-white">
                      <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                      {pick("LIVE • 賽事進行中", "LIVE • RACE IN PROGRESS")}
                    </span>
                  )}
                  {racePhase === "COMPLETED" && (
                    <span className="inline-block bg-zinc-700 px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-widest text-zinc-200">
                      {pick("COMPLETED • 已完賽", "COMPLETED • ARCHIVED")}
                    </span>
                  )}
                  {nextRace.sanction && (
                    <span className="inline-flex items-center gap-1 border border-[#CCFF00]/60 bg-[#111111] px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-bold text-[#CCFF00]">
                      <Award className="h-3.5 w-3.5" />
                      {nextRace.sanction}
                    </span>
                  )}
                </div>

                <Link to={`/races/${nextRace.id}`} className="group block mt-3">
                  <h2 className="text-xl font-black italic text-white sm:text-4xl group-hover:text-[#CCFF00] transition">
                    {pick(nextRace.title, nextRace.enTitle)} →
                  </h2>
                </Link>
                <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-mono text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#CCFF00]" />
                    {pick(nextRace.date, nextRace.enDate)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#CCFF00]" />
                    {pick(nextRace.venue, nextRace.enVenue)}
                  </span>
                </div>

                <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3">
                  <Link
                    to={`/races/${nextRace.id}`}
                    className="inline-flex items-center justify-center gap-2 bg-[#CCFF00] px-5 py-3 text-xs font-mono font-black uppercase tracking-wider text-[#111111] hover:bg-white transition"
                  >
                    <span>{ui.raceBriefingBtn}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>

                  {racePhase === "UPCOMING" && nextRace.registrationUrl && (
                    <a
                      href={nextRace.registrationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-zinc-600 bg-[#111111] px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white hover:border-[#CCFF00] hover:text-[#CCFF00] transition"
                    >
                      <span>{ui.googleFormBtn}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {racePhase === "LIVE" && (
                    <Link
                      to="/live"
                      className="inline-flex items-center justify-center gap-2 border border-[#FF3B30] bg-[#FF3B30]/15 px-5 py-3 text-xs font-mono font-black uppercase tracking-wider text-white hover:bg-[#FF3B30] transition"
                    >
                      <span>{pick("進入即時戰情室", "LIVE TELEMETRY BOARD")}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}

                  {racePhase === "COMPLETED" && (
                    <Link
                      to="/standings"
                      className="inline-flex items-center justify-center gap-2 border border-zinc-600 bg-[#111111] px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white hover:border-[#CCFF00] hover:text-[#CCFF00] transition"
                    >
                      <span>{pick("查看官方完賽成績", "OFFICIAL RESULTS")}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>

              {/* 右側：賽前電子錶倒數；賽中顯示進行中；賽後顯示圓滿完賽牌 */}
              {racePhase === "UPCOMING" && (
                <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-3">
                  {[
                    { label: "DAYS", value: timeLeft.days },
                    { label: "HRS", value: timeLeft.hours },
                    { label: "MIN", value: timeLeft.minutes },
                    { label: "SEC", value: timeLeft.seconds },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center justify-center bg-[#111111] border border-zinc-700 px-2 py-2.5 sm:px-3.5 sm:py-3 sm:min-w-[76px]"
                    >
                      <span className="font-mono text-xl font-black text-[#CCFF00] sm:text-3xl">
                        {String(item.value).padStart(2, "0")}
                      </span>
                      <span className="mt-1 font-mono text-[10px] font-bold tracking-widest text-zinc-400">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {racePhase === "LIVE" && (
                <div className="flex flex-col items-center justify-center bg-[#111111] border-2 border-[#FF3B30] px-6 py-4 sm:min-w-[260px] text-center font-mono">
                  <div className="flex items-center gap-2 text-xs font-black tracking-widest text-[#FF3B30]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF3B30] animate-ping" />
                    <span>RACE IN PROGRESS</span>
                  </div>
                  <div className="mt-1.5 text-xl sm:text-2xl font-black text-white">
                    {pick("賽事熱血進行中", "RACE ON TRACK")}
                  </div>
                  <div className="mt-1 text-[11px] text-zinc-400">
                    {pick(nextRace.timeRange || "LIVE TELEMETRY", nextRace.enTimeRange || "LIVE TELEMETRY")}
                  </div>
                </div>
              )}

              {racePhase === "COMPLETED" && (
                <div className="flex flex-col items-center justify-center bg-[#111111] border border-zinc-700 px-6 py-4 sm:min-w-[260px] text-center font-mono">
                  <div className="flex items-center gap-1.5 text-xs font-black tracking-widest text-[#CCFF00]">
                    <Trophy className="h-4 w-4" />
                    <span>EVENT COMPLETED</span>
                  </div>
                  <div className="mt-1.5 text-xl sm:text-2xl font-black text-white">
                    {pick("2026 創始站完賽", "SEASON VOL.01 ARCHIVED")}
                  </div>
                  <div className="mt-1 text-[11px] text-zinc-400">
                    {pick("下一站：2027 試辦賽季", "NEXT: 2027 PILOT SERIES")}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 賽事總覽（近期大卡片輪播 + 已完賽單行清單） ==================== */}
      <section id="tour" className="mx-auto max-w-6xl px-5 sm:px-6 py-16 sm:py-24">
        <div className="mb-8 sm:mb-10 flex items-end justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
              /// 2026 SEASON & 2027 PILOT SERIES
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-black italic tracking-tight text-white uppercase">
              {ui.tourTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-400">
              {ui.tourSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[11px] font-bold text-zinc-500 sm:hidden">
              {ui.swipeHint}
            </span>
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTour("left")}
                aria-label="Previous Stage"
                className="flex h-10 w-10 items-center justify-center border border-zinc-700 bg-[#18181B] text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTour("right")}
                aria-label="Next Stage"
                className="flex h-10 w-10 items-center justify-center border border-zinc-700 bg-[#18181B] text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 1. 近期開放 / 籌備中橫向輪播（已自動排除 COMPLETED） */}
        <div
          ref={tourSliderRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:gap-6"
        >
          {/* 第一部分：所有 OPEN 開放中站點 */}
          {activeRaces.map((stop) => {
            const stopPhase = getStopPhase(stop);
            const stopHighlights =
              lang === "en" && stop.enHighlights ? stop.enHighlights : stop.highlights || [];

            return (
              <div
                key={stop.id}
                className="w-[88%] sm:w-[460px] lg:w-[500px] shrink-0 snap-start flex flex-col justify-between p-6 sm:p-8 border-2 border-[#CCFF00] bg-[#18181B] shadow-[6px_6px_0px_#CCFF00]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                    <span className="text-xs font-bold text-zinc-400">
                      {stop.stopCode || pick(stop.code, stop.enCode)}
                    </span>

                    {stopPhase === "UPCOMING" && (
                      <span className="bg-[#CCFF00] px-2.5 py-0.5 text-[11px] font-black uppercase text-[#111111]">
                        {pick(stop.statusLabel, stop.enStatusLabel)}
                      </span>
                    )}
                    {stopPhase === "LIVE" && (
                      <span className="bg-[#FF3B30] px-2.5 py-0.5 text-[11px] font-black uppercase text-white">
                        {pick("LIVE • 賽事進行中", "LIVE • IN PROGRESS")}
                      </span>
                    )}
                  </div>

                  <Link to={`/races/${stop.id}`} className="block mt-4 group">
                    <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#CCFF00] transition">
                      {pick(stop.title, stop.enTitle)}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-500">
                      {stop.enTitle}
                    </p>
                  </Link>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {pick(stop.description, stop.enDescription)}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-zinc-800 pt-4 text-xs font-mono">
                    <div className="flex justify-between gap-2">
                      <span className="text-zinc-500 shrink-0">DATE</span>
                      <span className="font-bold text-zinc-200 text-right">
                        {pick(stop.date, stop.enDate)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-zinc-500 shrink-0">LOCATION</span>
                      <span className="font-bold text-zinc-200 text-right">
                        {pick(stop.regionLabel, stop.enRegionLabel)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-zinc-500 shrink-0">FORMAT</span>
                      <span className="font-bold text-[#CCFF00] text-right">
                        {pick(stop.distanceSpec || stop.spec, stop.enDistanceSpec || stop.enSpec)}
                      </span>
                    </div>
                  </div>

                  {stopHighlights.length > 0 && (
                    <ul className="mt-5 space-y-2">
                      {stopHighlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                          <CheckCircle2 className="h-4 w-4 text-[#CCFF00] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-7 pt-4 flex flex-col sm:flex-row gap-3">
                  <Link
                    to={`/races/${stop.id}`}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#CCFF00] px-5 py-3 text-xs font-mono font-black uppercase tracking-wider text-[#111111] hover:bg-white transition"
                  >
                    <span>{ui.raceDetailsBtn}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>

                  {stopPhase === "UPCOMING" && stop.registrationUrl && (
                    <a
                      href={stop.registrationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 border border-zinc-700 bg-[#111111] px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition"
                    >
                      <span>{ui.registerBtn}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {stopPhase === "LIVE" && (
                    <Link
                      to="/live"
                      className="flex items-center justify-center gap-2 border border-[#FF3B30] bg-[#FF3B30]/15 px-5 py-3 text-xs font-mono font-black uppercase tracking-wider text-white hover:bg-[#FF3B30] transition"
                    >
                      <span>{pick("即時成績", "LIVE BOARD")}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}

          {/* 第二部分：尚未解鎖的 2027 試辦站點預告字卡 */}
          {lockedPilotStops.map((stage) => (
            <div
              key={stage.id}
              className="w-[88%] sm:w-[460px] lg:w-[500px] shrink-0 snap-start flex flex-col justify-between border-2 border-dashed border-zinc-700 bg-[#141416] p-6 sm:p-8 relative overflow-hidden bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:14px_14px]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                  <span className="text-xs font-bold text-[#CCFF00]">
                    {pick(stage.code, stage.enCode)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[#CCFF00]/40 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-black uppercase text-zinc-300">
                    <Lock className="h-3 w-3 text-[#CCFF00]" />
                    {pick(stage.statusLabel, stage.enStatusLabel)}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {pick(stage.title, stage.enTitle)}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-500">
                    {stage.enTitle}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {pick(stage.description, stage.enDescription)}
                </p>

                <div className="mt-5 space-y-2 border-t border-zinc-800/80 pt-4 text-xs font-mono">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 shrink-0">DATE</span>
                    <span className="font-bold text-zinc-200 text-right">
                      {pick(stage.date, stage.enDate)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 shrink-0">LOCATION</span>
                    <span className="font-bold text-zinc-200 text-right">
                      {pick(stage.regionLabel, stage.enRegionLabel)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 shrink-0">FORMAT</span>
                    <span className="font-bold text-[#CCFF00] text-right">
                      {pick(stage.spec, stage.enSpec)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-4 border-t border-zinc-800/80 font-mono">
                <div className="w-full border border-zinc-800 bg-[#111111] px-5 py-3 text-center text-xs font-bold uppercase tracking-widest text-zinc-500 select-none flex items-center justify-center gap-2">
                  <Lock className="h-3.5 w-3.5 text-zinc-600" />
                  <span>{pick(stage.statusLabel, stage.enStatusLabel)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. 已完賽歷史紀錄（降級為極簡單行清單） */}
        {completedRaces.length > 0 && (
          <div className="mt-10 border-t border-zinc-800/80 pt-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-mono text-xs font-black uppercase tracking-widest text-zinc-400">
                <span className="h-2 w-2 bg-zinc-500" />
                <span>{pick("ARCHIVE // 已完賽歷史紀錄", "ARCHIVE // COMPLETED EVENTS")}</span>
                <span className="border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-500">
                  {String(completedRaces.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="divide-y divide-zinc-800/80 border border-zinc-800 bg-[#161618]">
              {completedRaces.map((stop) => (
                <div
                  key={stop.id}
                  className="group flex flex-col gap-3 px-4 py-3.5 transition hover:bg-zinc-900/80 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  {/* 左側：日期 + 賽事名稱 + 規格標籤 */}
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4 min-w-0">
                    <span className="shrink-0 font-mono text-xs font-bold text-zinc-500">
                      {stop.date.split(" (")[0]}
                    </span>

                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span className="font-sans text-sm sm:text-base font-black text-white group-hover:text-[#CCFF00] transition truncate">
                        {pick(stop.title, stop.enTitle)}
                      </span>
                      <span className="shrink-0 border border-zinc-700/80 bg-[#111111] px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-400">
                        {stop.metrics?.formatShort || "ENDURANCE"}
                      </span>
                    </div>
                  </div>

                  {/* 右側：精簡快捷按鈕（簡章 / 成績 / 相簿） */}
                  <div className="flex shrink-0 items-center gap-2 font-mono text-xs font-bold">
                    <Link
                      to={`/races/${stop.id}`}
                      className="border border-zinc-700 bg-[#111111] px-3 py-1.5 text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                    >
                      {pick("簡章", "INFO")}
                    </Link>
                    <Link
                      to="/standings"
                      className="border border-[#CCFF00]/50 bg-[#CCFF00]/10 px-3 py-1.5 text-[#CCFF00] transition hover:bg-[#CCFF00] hover:text-[#111111]"
                    >
                      {pick("成績 ↗", "RESULTS ↗")}
                    </Link>
                    <Link
                      to="/gallery"
                      className="border border-zinc-700 bg-[#111111] px-3 py-1.5 text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                    >
                      {pick("相簿 ↗", "GALLERY ↗")}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ==================== Taiwan LDP 賽事標準 ==================== */}
      <section id="standards" className="border-y border-zinc-800 bg-[#161618] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
                /// SERIES STANDARDS
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-black italic tracking-tight text-white uppercase">
                {ui.standardsTitle}
              </h2>
            </div>
            <span className="font-mono text-[11px] font-bold text-zinc-500 sm:hidden">
              {ui.swipeHint}
            </span>
          </div>

          <div className="no-scrollbar mt-8 sm:mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
            <div className="w-[82%] shrink-0 snap-start bg-[#111111] p-6 border border-zinc-800 sm:w-auto">
              <Compass className="h-6 w-6 text-[#CCFF00]" />
              <h3 className="mt-4 text-base font-black text-white">{ui.std1Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{ui.std1Desc}</p>
            </div>
            <div className="w-[82%] shrink-0 snap-start bg-[#111111] p-6 border border-zinc-800 sm:w-auto">
              <Radio className="h-6 w-6 text-[#CCFF00]" />
              <h3 className="mt-4 text-base font-black text-white">{ui.std2Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{ui.std2Desc}</p>
            </div>
            <div className="w-[82%] shrink-0 snap-start bg-[#111111] p-6 border border-zinc-800 sm:w-auto">
              <ShieldCheck className="h-6 w-6 text-[#CCFF00]" />
              <h3 className="mt-4 text-base font-black text-white">{ui.std3Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{ui.std3Desc}</p>
            </div>
            <div className="w-[82%] shrink-0 snap-start bg-[#111111] p-6 border border-zinc-800 sm:w-auto">
              <Award className="h-6 w-6 text-[#CCFF00]" />
              <h3 className="mt-4 text-base font-black text-white">{ui.std4Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{ui.std4Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 即時成績排行榜（首頁預覽 + 前往獨立戰情室） ==================== */}
      <section id="leaderboard" className="mx-auto max-w-6xl px-5 sm:px-6 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
              <span className="h-2.5 w-2.5 bg-[#FF3B30] animate-ping" />
              <span>LIVE TELEMETRY BOARD</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-black italic tracking-tight text-white uppercase">
              {ui.leaderboardTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 font-mono">
            <span className="text-xs text-zinc-400">{lastUpdated}</span>
            <button
              onClick={handleRefreshLeaderboard}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 border border-zinc-700 bg-[#1A1A1C] px-3.5 py-2 text-xs font-bold uppercase text-white hover:border-[#CCFF00] hover:text-[#CCFF00] transition cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-[#CCFF00]" : ""}`} />
              <span>{ui.refreshBtn}</span>
            </button>
            <Link
              to="/live"
              className="inline-flex items-center gap-1.5 bg-[#CCFF00] px-4 py-2 text-xs font-black uppercase text-[#111111] hover:bg-white transition"
            >
              <span>{pick("進入即時戰情室", "FULL LIVE BOARD")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="overflow-hidden border border-zinc-800 bg-[#161618]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#1E1E22] text-xs font-bold uppercase tracking-wider text-zinc-400">
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6">RANK</th>
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6">BIB</th>
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6">RIDER</th>
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6">CATEGORY</th>
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6 text-right">LAPS</th>
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6 text-right">DISTANCE</th>
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6 text-right">LAST CHECK-IN</th>
                  <th className="py-3.5 px-4 sm:py-4 sm:px-6 text-center">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-sm">
                {leaderboard.map((row) => (
                  <tr key={row.bib} className="hover:bg-zinc-800/40 transition">
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 font-black">
                      {row.rank === 1 ? (
                        <span className="bg-[#CCFF00] text-[#111111] px-2 py-0.5 text-xs">
                          01
                        </span>
                      ) : (
                        <span className="text-zinc-400">
                          {String(row.rank).padStart(2, "0")}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-xs font-bold text-zinc-400">
                      {row.bib}
                    </td>
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 font-sans font-black text-white text-base whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 font-sans text-xs text-zinc-400 whitespace-nowrap">
                      {row.event}
                    </td>
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-right font-black text-white">
                      {row.laps}
                    </td>
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-right font-black text-[#CCFF00] whitespace-nowrap">
                      {Number(row.distance).toFixed(2)} KM
                    </td>
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-right text-zinc-300 whitespace-nowrap">
                      {row.lastLap}
                    </td>
                    <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-center font-sans whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 text-xs font-bold ${
                          row.status === "滑行中" || row.status === "進行中"
                            ? "bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/40"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== 賽事影像庫 ==================== */}
      <section id="gallery" className="border-t border-zinc-800 bg-[#141414] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mb-6 sm:mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
                /// MEDIA ARCHIVE • SMUGMUG SLIDESHOW WALL
              </span>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <h2 className="text-2xl font-black italic uppercase text-white sm:text-3xl">
                  {ui.galleryTitle}
                </h2>
                <span className="shrink-0 font-mono text-[11px] font-bold text-zinc-500 md:hidden">
                  {ui.swipeHint}
                </span>
              </div>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-1.5 border border-[#CCFF00] bg-[#111111] px-4 py-2 font-mono text-xs font-black uppercase text-[#CCFF00] transition hover:bg-[#CCFF00] hover:text-[#111111]"
            >
              <span>{ui.viewAllGalleries}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:grid-rows-2 md:gap-3 md:overflow-visible md:pb-0">
            {featuredAlbum && (
              <div className="w-[86%] shrink-0 snap-start flex flex-col border-2 border-[#CCFF00]/80 bg-[#18181B] md:w-auto md:col-span-2 md:row-span-2">
                <div className="relative aspect-[4/3] w-full bg-black md:flex-1 md:aspect-auto md:min-h-[380px]">
                  {isValidEmbed(featuredAlbum.smugmugEmbedUrl) ? (
                    <iframe
                      src={featuredAlbum.smugmugEmbedUrl}
                      title={pick(featuredAlbum.title, featuredAlbum.enTitle)}
                      className="h-full w-full border-0"
                      allowFullScreen
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:14px_14px] p-6 text-center font-mono">
                      <span className="border border-zinc-700 bg-[#111111] px-3 py-1 text-xs font-black text-[#CCFF00]">
                        {ui.comingSoonTag}
                      </span>
                      <span className="mt-2 text-xs text-zinc-500">
                        {ui.uploadingText}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-zinc-800 bg-[#111111] px-4 py-3">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-black text-[#CCFF00]">
                      {featuredAlbum.tag || "LATEST EVENT // 01"}
                    </div>
                    <div className="truncate text-sm font-black text-white">
                      {pick(featuredAlbum.title, featuredAlbum.enTitle)}
                    </div>
                  </div>
                  {isValidLink(featuredAlbum.smugmugAlbumUrl) && (
                    <a
                      href={featuredAlbum.smugmugAlbumUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 bg-[#CCFF00] px-3 py-1.5 font-mono text-[11px] font-black uppercase text-[#111111] transition hover:bg-white"
                    >
                      {ui.openAlbumBtn}
                    </a>
                  )}
                </div>
              </div>
            )}

            {archiveAlbums.slice(0, 4).map((album, idx) => (
              <div
                key={album.id}
                className="w-[80%] shrink-0 snap-start flex flex-col border border-zinc-800 bg-[#18181B] transition hover:border-zinc-600 md:w-auto"
              >
                <div className="relative aspect-[4/3] md:aspect-[16/10] w-full bg-black">
                  {isValidEmbed(album.smugmugEmbedUrl) ? (
                    <iframe
                      src={album.smugmugEmbedUrl}
                      title={pick(album.title, album.enTitle)}
                      className="h-full w-full border-0"
                      allowFullScreen
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:12px_12px] p-4 text-center font-mono">
                      <span className="text-[11px] font-bold tracking-widest text-zinc-600">
                        {ui.upcomingTag}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-zinc-800 bg-[#111111] px-3 py-2.5 md:py-2">
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] font-bold text-zinc-400">
                      {album.tag || `ARCHIVE // 0${idx + 2}`}
                    </div>
                    <div className="truncate text-xs font-bold text-zinc-200">
                      {pick(album.title, album.enTitle)}
                    </div>
                  </div>
                  {isValidLink(album.smugmugAlbumUrl) && (
                    <a
                      href={album.smugmugAlbumUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 font-mono text-[10px] font-bold text-[#CCFF00] hover:underline"
                    >
                      {ui.albumShortBtn}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 2026 完賽名人堂 ==================== */}
      <section id="hall-of-fame" className="border-t border-zinc-800 bg-[#161618] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
              <Trophy className="h-4 w-4" />
              <span>TAIWAN LDP HALL OF FAME</span>
            </div>
            <h2 className="mt-2 text-2xl font-black italic text-white sm:text-3xl uppercase">
              {ui.hofTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {ui.hofDesc}
            </p>
          </div>

          <div className="flex gap-4 font-mono">
            <div className="w-full sm:w-auto border-2 border-[#CCFF00] bg-[#111111] px-8 py-5 text-center shadow-[4px_4px_0px_#CCFF00]">
              <div className="text-2xl font-black text-[#CCFF00]">2026</div>
              <div className="mt-1 text-xs font-bold text-white">{ui.hofBadge}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 合作廠商 / PARTNERS ==================== */}
      <section id="partners" className="border-t border-zinc-800 bg-[#111111] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mb-6 sm:mb-8 flex items-end justify-between gap-3">
            <div>
              <span className="font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
                /// OFFICIAL PARTNERS & SPONSORS
              </span>
              <h2 className="mt-1.5 text-2xl font-black italic uppercase text-white sm:text-3xl">
                {ui.partnersTitle}
              </h2>
            </div>
            {(PARTNERS || []).length > 1 && (
              <span className="shrink-0 font-mono text-[11px] font-bold text-zinc-500 sm:hidden">
                {ui.swipeHint}
              </span>
            )}
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
            {(PARTNERS || []).map((partner) => (
              <a
                key={partner.name}
                href={partner.websiteUrl || "#"}
                target="_blank"
                rel="noreferrer"
                className="group w-[78%] shrink-0 snap-start flex flex-col justify-between border border-zinc-800 bg-[#161618] p-6 transition hover:border-[#CCFF00] sm:w-auto"
              >
                <div>
                  {partner.logoUrl ? (
                    <div className="mb-4 flex h-16 items-center">
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="max-h-14 w-auto max-w-[210px] object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="text-xl font-black italic tracking-tight text-white transition group-hover:text-[#CCFF00]">
                      {partner.name}
                    </div>
                  )}
                  <div className="mt-2 font-mono text-[11px] font-bold text-zinc-400">
                    {partner.role}
                  </div>
                </div>
                <div className="mt-4 font-mono text-[11px] font-bold text-[#CCFF00] opacity-80 group-hover:opacity-100">
                  {ui.visitPartner}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}