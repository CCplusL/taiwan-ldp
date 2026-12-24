import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Award,
  CheckCircle2,
  ExternalLink,
  Car,
  Train,
  ShieldAlert,
  Navigation,
  Camera,
  Download,
  Watch,
  HeartPulse,
  AlertTriangle,
  FileWarning,
} from "lucide-react";
import { ORG_CONFIG, TOUR_STOPS, PILOT_STOPS_2027, IDSA_DIVISIONS } from "../data/tourData";
import { useLanguage } from "../context/LanguageContext";

export default function RaceDetailPage() {
  const { raceId } = useParams();
  const ALL_RACES = [...TOUR_STOPS, ...(PILOT_STOPS_2027 || [])];
  const race = ALL_RACES.find((item) => item.id === raceId);
  const [imgError, setImgError] = useState({ track1: false, track2: false });
  const { lang, ui, pick } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [raceId]);

  if (!race) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-32 text-center">
        <h1 className="text-2xl font-black text-white">
          {pick("找不到此賽事頁面", "Event Page Not Found")}
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-[#CCFF00] px-6 py-3 text-xs font-mono font-black uppercase text-[#111111] hover:bg-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          {pick("返回 Taiwan LDP 首頁", "Back to Taiwan LDP Home")}
        </Link>
      </div>
    );
  }

  const isOpen = race.status === "OPEN";
  const isCompleted = race.status === "COMPLETED";
  const activeRules = lang === "en" && race.enRules ? race.enRules : race.rules;
  const activeRelayRules =
    lang === "en" && race.enRelayRules ? race.enRelayRules : race.relayRules || [];

  return (
    <div className="bg-[#111111] pb-24 text-[#F5F5F0]">
      {/* 頂部返回麵包屑與賽事主視覺 */}
      <section className="border-b border-zinc-800 bg-[#161618] pt-10 pb-16 bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="mx-auto max-w-5xl px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-zinc-400 hover:text-[#CCFF00] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            {pick("BACK TO TOUR / 返回年度賽事總覽", "BACK TO SEASON OVERVIEW")}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono">
            <span className="text-xs font-bold text-zinc-400">
              {race.stopCode || pick(race.code, race.enCode)}
            </span>
            <span
              className={`px-2.5 py-0.5 text-xs font-black uppercase ${
                isOpen
                  ? "bg-[#CCFF00] text-[#111111]"
                  : isCompleted
                  ? "border border-zinc-600 bg-zinc-800 text-zinc-200"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {pick(race.statusLabel, race.enStatusLabel)}
            </span>
            {race.sanction && (
              <span className="inline-flex items-center gap-1.5 border border-zinc-700 bg-zinc-900 px-3 py-0.5 text-xs font-bold text-[#CCFF00]">
                <Award className="h-3.5 w-3.5" />
                {race.sanction}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-black italic tracking-tight text-white sm:text-5xl uppercase">
            {pick(race.title, race.enTitle)}
          </h1>
          <p className="mt-2 font-mono text-sm font-bold text-zinc-400">
            {race.enTitle}
          </p>

          {race.tagline && (
            <p className="mt-4 font-bold text-[#CCFF00] text-base sm:text-lg">
              {pick(race.tagline, race.enTagline)}
            </p>
          )}

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300 bg-[#111111]/90 p-4 border-l-4 border-[#CCFF00]">
            {pick(race.description, race.enDescription)}
          </p>

          {/* 核心資訊摘要條 */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-zinc-800 bg-[#111111] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-zinc-400">
                <Calendar className="h-3.5 w-3.5 text-[#CCFF00]" />
                {pick("DATE / 日期", "DATE")}
              </div>
              <div className="mt-1.5 text-sm font-bold text-white">
                {pick(race.date, race.enDate)}
              </div>
            </div>

            <div className="border border-zinc-800 bg-[#111111] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-zinc-400">
                <Clock className="h-3.5 w-3.5 text-[#CCFF00]" />
                {pick("TIME / 時段", "TIME WINDOW")}
              </div>
              <div className="mt-1.5 text-sm font-bold text-white">
                {pick(race.timeRange, race.enTimeRange)}
              </div>
            </div>

            <div className="border border-zinc-800 bg-[#111111] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-[#CCFF00]" />
                {pick("VENUE / 地點", "VENUE")}
              </div>
              <div className="mt-1.5 text-sm font-bold text-white">
                {pick(race.venue, race.enVenue)}
              </div>
            </div>

            <div className="border border-zinc-800 bg-[#111111] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-zinc-400">
                <Award className="h-3.5 w-3.5 text-[#CCFF00]" />
                {pick("QUOTA & FEE / 名額與費用", "QUOTA & ENTRY FEE")}
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#CCFF00]">
                {pick(race.entryFee, race.enEntryFee)}
              </div>
            </div>
          </div>

          {/* 報名與賽後操作按鈕 */}
          <div className="mt-8 flex flex-wrap items-center gap-4 font-mono">
            {isCompleted ? (
              <>
                <Link
                  to="/standings"
                  className="inline-flex items-center gap-2 bg-[#CCFF00] px-7 py-3.5 text-xs font-black uppercase tracking-wider text-[#111111] hover:bg-white transition shadow-[4px_4px_0px_#3F3F46]"
                >
                  <span>
                    {pick(
                      "OFFICIAL RESULTS / 查看官方完賽成績",
                      "OFFICIAL RESULTS / VIEW STANDINGS"
                    )}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 border-2 border-[#CCFF00] bg-[#111111] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#111111] transition"
                >
                  <span>
                    {pick(
                      "EVENT GALLERY / 查看賽事相簿",
                      "EVENT GALLERY / VIEW PHOTOS"
                    )}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </>
            ) : isOpen && race.registrationUrl ? (
              <>
                <a
                  href={race.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#CCFF00] px-7 py-3.5 text-xs font-black uppercase tracking-wider text-[#111111] hover:bg-white transition shadow-[4px_4px_0px_#3F3F46]"
                >
                  <span>
                    {pick(
                      "REGISTER NOW / 填寫報名表單",
                      "REGISTER NOW / ENTRY FORM"
                    )}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                {race.resultSubmitUrl && (
                  <a
                    href={race.resultSubmitUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#CCFF00] bg-[#111111] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#111111] transition"
                  >
                    <span>
                      {pick(
                        "SUBMIT RESULT / 賽後回報完賽成績",
                        "SUBMIT RESULT / POST-RACE GPS UPLOAD"
                      )}
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </>
            ) : (
              <button
                disabled
                className="border border-zinc-800 bg-zinc-900 px-7 py-3.5 text-xs font-bold uppercase text-zinc-500 cursor-not-allowed"
              >
                {pick("本場次尚未開放報名", "REGISTRATION NOT YET OPEN")}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ==================== 鳥嘴潭真實 GPS 軌跡賽道藍圖與現場紀實 ==================== */}
      {race.hasTrackBlueprint && (
        <section className="border-b border-zinc-800 bg-[#141414] py-14">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-8">
              <span className="font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
                /// TRACK BLUEPRINT & FIELD LOG
              </span>
              <h2 className="mt-1.5 text-2xl font-black italic uppercase text-white sm:text-3xl">
                {pick("環湖賽道藍圖與現場紀實", "Lakeside Circuit Blueprint & Field Log")}
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* 左側 6 欄：依 COROS GPS 軌跡繪製之鳥嘴潭環湖藍圖 + 路線下載 */}
              <div className="lg:col-span-6 border-2 border-zinc-800 bg-[#18181B] p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                  <span className="flex items-center gap-2 text-[#CCFF00] font-bold">
                    <Navigation className="h-4 w-4" />
                    GPS CIRCUIT // 6.0 KM LOOP
                  </span>
                  <span>{race.coordinates}</span>
                </div>

                <div className="my-5 flex items-center justify-center bg-[#111111] border border-zinc-800 p-4">
                  <svg viewBox="0 0 420 240" className="w-full max-w-md">
                    <g stroke="#27272A" strokeWidth="1">
                      <line x1="0" y1="60" x2="420" y2="60" />
                      <line x1="0" y1="120" x2="420" y2="120" />
                      <line x1="0" y1="180" x2="420" y2="180" />
                      <line x1="105" y1="0" x2="105" y2="240" />
                      <line x1="210" y1="0" x2="210" y2="240" />
                      <line x1="315" y1="0" x2="315" y2="240" />
                    </g>

                    <g transform="translate(388, 26)" fontFamily="monospace" fontSize="9" fill="#71717A" fontWeight="bold">
                      <circle cx="0" cy="0" r="11" fill="none" stroke="#3F3F46" strokeWidth="1" />
                      <text x="0" y="3" textAnchor="middle" fill="#A1A1AA">N</text>
                    </g>

                    <path
                      d="M 48 44
                         C 62 36, 118 44, 178 65
                         C 228 82, 268 112, 315 148
                         C 340 166, 360 176, 368 184
                         C 372 188, 368 193, 360 190
                         C 340 182, 305 156, 266 136
                         C 242 124, 224 114, 198 114
                         C 162 114, 115 117, 74 115
                         C 62 114, 57 104, 52 84
                         C 45 62, 41 49, 48 44 Z"
                      fill="rgba(204, 255, 0, 0.08)"
                      stroke="#CCFF00"
                      strokeWidth="4.5"
                      strokeLinejoin="round"
                    />

                    <path
                      d="M 56 51
                         C 68 45, 118 52, 174 71
                         C 222 88, 260 116, 304 150
                         C 322 163, 336 172, 344 176
                         C 326 166, 296 144, 262 128
                         C 240 117, 222 107, 198 107
                         C 162 107, 116 110, 78 108
                         C 69 107, 65 98, 60 81
                         C 54 63, 51 55, 56 51 Z"
                      fill="none"
                      stroke="#52525B"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />

                    <text x="155" y="45" fill="#71717A" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                      WU RIVER / 烏溪側堤防
                    </text>
                    <text x="112" y="92" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                      NIAOZUITAN / 鳥嘴潭湖區
                    </text>

                    <circle cx="48" cy="44" r="3.5" fill="#FFFFFF" />
                    <text x="18" y="32" fill="#A1A1AA" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                      {pick("NW TURN (D區 3.3K)", "NW TURN (ZONE D 3.3K)")}
                    </text>

                    <circle
                      cx="366"
                      cy="185"
                      r="7.5"
                      fill="#22C55E"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <rect x="242" y="202" width="164" height="22" fill="#22C55E" />
                    <text
                      x="324"
                      y="216"
                      textAnchor="middle"
                      fill="#052E16"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight="900"
                    >
                      {pick("START / A區停車場 (0K)", "START / ZONE A LOT (0K)")}
                    </text>
                    <line x1="366" y1="193" x2="366" y2="202" stroke="#22C55E" strokeWidth="2" />
                  </svg>
                </div>

                <div className="space-y-4 border-t border-zinc-800 pt-4 font-mono">
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="block text-[10px] text-zinc-500">LOOP DIST</span>
                      <span className="font-black text-white">6.00 KM</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-zinc-500">WATER & RESTROOM</span>
                      <span className="font-black text-[#22C55E]">0K & 3.3K</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-zinc-500">DRONE RULE</span>
                      <span className="font-black text-[#FF3B30]">NO DRONE</span>
                    </div>
                  </div>

                  {race.routeDownloadUrl && (
                    <a
                      href={race.routeDownloadUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 border border-[#CCFF00] bg-[#111111] px-4 py-3 text-xs font-black uppercase tracking-wider text-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#111111] transition"
                    >
                      <Download className="h-4 w-4" />
                      <span>
                        {pick(
                          "ROUTE DOWNLOAD / 賽道路線檔案下載",
                          "ROUTE DOWNLOAD / GPX TRACK FILE"
                        )}
                      </span>
                    </a>
                  )}
                </div>
              </div>

              {/* 右側 6 欄：現場實景照片牆 */}
              <div className="lg:col-span-6 grid gap-5 sm:grid-rows-2">
                <div className="relative overflow-hidden border border-zinc-800 bg-[#18181B] min-h-[190px] group">
                  {!imgError.track1 ? (
                    <img
                      src={ORG_CONFIG.images.track1}
                      alt={pick("鳥嘴潭賽道實景 1", "Niaozuitan Course View 1")}
                      onError={() => setImgError((prev) => ({ ...prev, track1: true }))}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="flex h-full min-h-[190px] flex-col items-center justify-center p-6 text-center bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:12px_12px]">
                      <Camera className="h-6 w-6 text-[#CCFF00] mb-2" />
                      <span className="font-mono text-xs font-bold text-white">
                        {pick("現場照片預留框：public/track-1.jpg", "Course Photo Placeholder: public/track-1.jpg")}
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-[#111111]/90 border border-zinc-700 px-3 py-1 font-mono text-[11px] font-bold text-[#CCFF00]">
                    CAM 01 // LAKESIDE PERIMETER
                  </div>
                </div>

                <div className="relative overflow-hidden border border-zinc-800 bg-[#18181B] min-h-[190px] group">
                  {!imgError.track2 ? (
                    <img
                      src={ORG_CONFIG.images.track2}
                      alt={pick("鳥嘴潭賽道實景 2", "Niaozuitan Course View 2")}
                      onError={() => setImgError((prev) => ({ ...prev, track2: true }))}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="flex h-full min-h-[190px] flex-col items-center justify-center p-6 text-center bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:12px_12px]">
                      <Camera className="h-6 w-6 text-[#CCFF00] mb-2" />
                      <span className="font-mono text-xs font-bold text-white">
                        {pick("現場照片預留框：public/track-2.jpg", "Course Photo Placeholder: public/track-2.jpg")}
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-[#111111]/90 border border-zinc-700 px-3 py-1 font-mono text-[11px] font-bold text-[#CCFF00]">
                    CAM 02 // ASPHALT & GEAR SETUP
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 賽事詳細內容區塊：雙欄配置 ==================== */}
      <section className="mx-auto max-w-5xl px-6 pt-14 space-y-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* 左側 7 欄：活動流程與賽制安全規則 */}
          <div className="lg:col-span-7 space-y-10">
            <div className="border border-zinc-800 bg-[#161618] p-8">
              <h2 className="text-xl font-black italic uppercase text-white">
                {pick("/// SCHEDULE • 活動當日時程表", "/// EVENT DAY SCHEDULE")}
              </h2>
              <div className="mt-6 divide-y divide-zinc-800">
                {race.schedule.map((item) => (
                  <div key={item.time} className="flex flex-col sm:flex-row sm:items-center py-3.5 gap-2 sm:gap-6">
                    <span className="font-mono text-sm font-bold text-[#CCFF00] shrink-0 w-32">
                      {item.time}
                    </span>
                    <span className="text-sm font-medium text-zinc-200">
                      {pick(item.activity, item.enActivity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 一般組與共通安全規則 */}
            <div className="border border-zinc-800 bg-[#161618] p-8">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-[#FF3B30]" />
                <h2 className="text-xl font-black italic uppercase text-white">
                  {pick(
                    "SOLO & GENERAL RULES • 一般組與場地守則",
                    "SOLO & GENERAL RULES"
                  )}
                </h2>
              </div>
              <ul className="mt-6 space-y-4">
                {activeRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                    <CheckCircle2 className="h-5 w-5 text-[#CCFF00] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 獨立框：2–3 人接力推廣組規則（只有填寫 relayRules 的場次才會顯示） */}
            {activeRelayRules.length > 0 && (
              <div className="border-2 border-[#CCFF00]/60 bg-[#161618] p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-[#CCFF00]" />
                    <h2 className="text-xl font-black italic uppercase text-white">
                      {pick(
                        "RELAY DIVISION • 2–3 人接力推廣組規則",
                        "RELAY DIVISION • 2–3 RIDER TEAM RULES"
                      )}
                    </h2>
                  </div>
                  <span className="border border-[#CCFF00]/50 bg-[#CCFF00]/10 px-2.5 py-0.5 font-mono text-[10px] font-black uppercase text-[#CCFF00]">
                    {pick("PROMO DIVISION", "PROMO DIVISION")}
                  </span>
                </div>
                <ul className="mt-6 space-y-4">
                  {activeRelayRules.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                      <CheckCircle2 className="h-5 w-5 text-[#CCFF00] shrink-0 mt-0.5" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 右側 5 欄：停車資訊、交通指引與基本資訊 */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-2 border-[#FF3B30] bg-[#1C1414] p-7">
              <div className="flex items-center gap-2 text-[#FF3B30] font-mono text-xs font-black uppercase">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>PARKING & ACCESS NOTICE</span>
              </div>
              <h3 className="mt-2 text-lg font-black text-white">
                {pick(
                  "停車與起終點車輛配置須知",
                  "Parking & Vehicle Logistics Notice"
                )}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {pick(race.logistics.parking, race.logistics.enParking)}
              </p>

              {race.parkingUrl && (
                <div className="mt-4">
                  <a
                    href={race.parkingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#CCFF00] bg-[#CCFF00]/10 px-4 py-2 font-mono text-xs font-black text-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#111111] transition"
                  >
                    <span>
                      {pick(
                        "前往水利署小客車停車預約系統 ↗",
                        "WRA Online Parking Reservation Portal ↗"
                      )}
                    </span>
                  </a>
                </div>
              )}
            </div>

            <div className="border border-zinc-800 bg-[#161618] p-8">
              <h3 className="text-lg font-black italic uppercase text-white">
                {pick("/// LOGISTICS • 交通路線指引", "/// TRANSPORTATION LOGISTICS")}
              </h3>
              <div className="mt-5 space-y-5 text-sm text-zinc-300">
                <div className="flex items-start gap-3">
                  <Car className="h-5 w-5 text-[#CCFF00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white">
                      {pick("自行開車路線提醒", "Driving & Highway Directions")}
                    </span>
                    <p className="mt-1 leading-relaxed text-zinc-400">
                      {pick(race.logistics.driving, race.logistics.enDriving)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Train className="h-5 w-5 text-[#CCFF00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white">
                      {pick("大眾運輸轉乘", "Public Transit & Taxi")}
                    </span>
                    <p className="mt-1 leading-relaxed text-zinc-400">
                      {pick(race.logistics.transit, race.logistics.enTransit)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-zinc-800 bg-[#161618] p-8">
              <h3 className="text-lg font-black italic uppercase text-white">
                {pick("/// INFO • 集結與補給站點", "/// MEETING POINT & FACILITIES")}
              </h3>
              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <span className="block font-mono text-xs text-zinc-500">
                    {pick("MEETING POINT / 集結地點", "MEETING POINT")}
                  </span>
                  <span className="mt-1 block font-bold text-white">
                    {pick(race.meetingPoint, race.enMeetingPoint)}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs text-zinc-500">
                    {pick("FACILITIES / 飲水與補給", "FACILITIES & RESUPPLY")}
                  </span>
                  <span className="mt-1 block font-bold text-zinc-200">
                    {pick(race.surface, race.enSurface)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== 運動手錶 / 手機 App 紀錄與計時設定指南 ==================== */}
        {race.watchGuides && race.watchGuides.length > 0 && (
          <div className="border border-zinc-800 bg-[#161618] p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
              <Watch className="h-4 w-4" />
              <span>SMARTWATCH & APP SETUP GUIDE</span>
            </div>
            <h2 className="mt-2 text-2xl font-black italic uppercase text-white">
              {pick(
                "運動手錶 / 手機 App 紀錄與計時設定指南",
                "Smartwatch & App Tracking Setup Guide"
              )}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {pick(
                "為確保完整記錄賽程時間與 GPS 軌跡，建議賽前依照以下步驟確認裝置設定：",
                "To ensure accurate timing and uninterrupted GPS logging, configure your device prior to roll-out:"
              )}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {race.watchGuides.map((guide) => (
                <div key={guide.brand} className="border border-zinc-800 bg-[#111111] p-5">
                  <div className="font-mono text-xs font-black text-[#CCFF00]">
                    {pick(guide.brand, guide.enBrand)}
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    {pick(guide.method, guide.enMethod)}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {pick(guide.steps, guide.enSteps)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 長距離補給與防曬防護建議 ==================== */}
        {race.nutritionTips && race.nutritionTips.length > 0 && (
          <div className="border border-zinc-800 bg-[#161618] p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
              <HeartPulse className="h-4 w-4" />
              <span>ENDURANCE NUTRITION & SAFETY</span>
            </div>
            <h2 className="mt-2 text-2xl font-black italic uppercase text-white">
              {pick("長距離補給與安全防護建議", "Endurance Fueling & Safety Tips")}
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {race.nutritionTips.map((tip) => (
                <div key={tip.title} className="border-l-2 border-[#CCFF00] bg-[#111111] p-5">
                  <h3 className="text-base font-black text-white">
                    {pick(tip.title, tip.enTitle)}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
                    {pick(tip.content, tip.enContent)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 免責聲明與風險承擔 ==================== */}
        {race.disclaimer && (
          <div className="border border-zinc-800 bg-[#0D0D0F] p-6 sm:p-8 text-xs leading-relaxed text-zinc-400">
            <div className="flex items-center gap-2 font-mono font-black uppercase text-zinc-300 mb-2">
              <FileWarning className="h-4 w-4 text-[#CCFF00]" />
              <span>
                {pick(
                  "LIABILITY WAIVER • 免責聲明與風險承擔",
                  "LIABILITY WAIVER & ASSUMPTION OF RISK"
                )}
              </span>
            </div>
            <p>{pick(race.disclaimer, race.enDisclaimer)}</p>
          </div>
        )}
      </section>
    </div>
  );
}