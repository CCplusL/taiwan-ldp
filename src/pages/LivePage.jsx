import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  RefreshCw,
  Search,
  Trophy,
  Users,
  Activity,
  Maximize2,
  Minimize2,
  Radio,
  ArrowUpRight,
} from "lucide-react";
import {
  ORG_CONFIG,
  TOUR_STOPS,
  FALLBACK_LEADERBOARD,
  IDSA_DIVISIONS,
} from "../data/tourData";
import { useLanguage } from "../context/LanguageContext";

export default function LivePage() {
  const activeRace = TOUR_STOPS[0];
  const { pick } = useLanguage();

  const [leaderboard, setLeaderboard] = useState(FALLBACK_LEADERBOARD);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(
    pick("等待首次同步...", "WAITING FOR SYNC...")
  );
  const [countdown, setCountdown] = useState(30);
  const [selectedDiscipline, setSelectedDiscipline] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  const fetchLiveBoard = async () => {
    if (!ORG_CONFIG.googleSheetApiUrl) return;
    setIsRefreshing(true);
    try {
      const res = await fetch(ORG_CONFIG.googleSheetApiUrl);
      const data = await res.json();
      if (Array.isArray(data)) {
        setLeaderboard(data);
        setLastUpdated(`LIVE SYNC • ${new Date().toLocaleTimeString()}`);
        setCountdown(30);
      }
    } catch (err) {
      console.error("讀取即時試算表失敗:", err);
      setLastUpdated(pick("連線異常，將於 30 秒後重試", "SYNC ERROR • RETRYING IN 30S"));
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchLiveBoard();
    const pollTimer = setInterval(fetchLiveBoard, 30000);
    const secTimer = setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 30 : prev - 1));
    }, 1000);
    return () => {
      clearInterval(pollTimer);
      clearInterval(secTimer);
    };
  }, []);

  // 統計全場指標
  const stats = useMemo(() => {
    const sorted = [...leaderboard].sort(
      (a, b) => Number(b.distance || 0) - Number(a.distance || 0)
    );
    const leader = sorted[0];
    const totalKm = leaderboard.reduce(
      (sum, r) => sum + Number(r.distance || 0),
      0
    );
    const activeCount = leaderboard.filter(
      (r) => r.status === "滑行中" || r.status === "進行中"
    ).length;
    return {
      leaderName: leader ? leader.name : "—",
      leaderKm: leader ? Number(leader.distance || 0).toFixed(2) : "0.00",
      totalKm: totalKm.toFixed(2),
      activeCount,
      totalRiders: leaderboard.length,
    };
  }, [leaderboard]);

  // 篩選與搜尋
  const filteredBoard = useMemo(() => {
    return leaderboard.filter((row) => {
      const matchDisc =
        selectedDiscipline === "ALL" ||
        (row.event &&
          row.event.toLowerCase().includes(selectedDiscipline.toLowerCase()));
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        (row.name && row.name.toLowerCase().includes(q)) ||
        (row.bib && row.bib.toLowerCase().includes(q));
      return matchDisc && matchQuery;
    });
  }, [leaderboard, selectedDiscipline, searchQuery]);

  const disciplineTabs = [
    { code: "ALL", label: pick("全部組別", "ALL") },
    ...IDSA_DIVISIONS.disciplines.map((d) => ({
      code: d.code,
      label: d.code,
    })),
  ];

  return (
    <div
      className={`min-h-screen bg-[#111111] pb-24 text-[#F5F5F0] ${
        isTheaterMode ? "fixed inset-0 z-50 overflow-y-auto pt-6" : ""
      }`}
    >
      {/* 頂部戰情室標題與控制列 */}
      <section className="border-b border-zinc-800 bg-[#161618] pt-6 sm:pt-8 pb-8 sm:pb-10 bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            {!isTheaterMode ? (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[11px] sm:text-xs font-bold uppercase text-zinc-400 hover:text-[#CCFF00] transition"
              >
                <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span className="sm:hidden">{pick("返回首頁", "HOME")}</span>
                <span className="hidden sm:inline">
                  {pick("BACK TO HOME / 返回聯盟首頁", "BACK TO HOME")}
                </span>
              </Link>
            ) : (
              <span className="font-mono text-xs font-black text-[#CCFF00]">
                /// PIT STOP DISPLAY MODE • 現場投影看板模式
              </span>
            )}

            <div className="flex items-center gap-2 font-mono shrink-0">
              {/* 現場投影模式僅在平板/電腦顯示，手機保留空間給同步鈕 */}
              <button
                type="button"
                onClick={() => setIsTheaterMode((prev) => !prev)}
                className="hidden sm:inline-flex items-center gap-1.5 border border-zinc-700 bg-[#111111] px-3 py-2 text-xs font-bold text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition cursor-pointer"
              >
                {isTheaterMode ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5 text-[#CCFF00]" />
                    <span>{pick("離開投影模式", "EXIT FULLSCREEN")}</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5 text-[#CCFF00]" />
                    <span>{pick("現場投影模式", "PIT DISPLAY")}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={fetchLiveBoard}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#CCFF00] px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-black uppercase text-[#111111] hover:bg-white transition cursor-pointer whitespace-nowrap"
              >
                <RefreshCw
                  className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                />
                <span>
                  {pick("更新", "SYNC")} ({countdown}s)
                </span>
              </button>
            </div>
          </div>

          <div className="mt-5 sm:mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest text-[#CCFF00]">
                <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#FF3B30] animate-ping" />
                <span>NFC LIVE TELEMETRY WAR ROOM</span>
              </div>
              <h1 className="mt-1.5 sm:mt-2 text-2xl sm:text-5xl font-black italic tracking-tight text-white uppercase">
                {pick("賽事即時成績戰情室", "LIVE TELEMETRY BOARD")}
              </h1>
              <p className="mt-1.5 sm:mt-2 font-mono text-xs sm:text-sm text-zinc-400">
                {pick(activeRace.title, activeRace.enTitle)} • {lastUpdated}
              </p>
            </div>

            {activeRace.resultSubmitUrl && (
              <a
                href={activeRace.resultSubmitUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#CCFF00] bg-[#111111] px-4 py-2 sm:py-2.5 font-mono text-xs font-black uppercase text-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#111111] transition w-full sm:w-auto"
              >
                <span>
                  {pick("賽後 GPS 成績回傳表單", "POST-RACE GPS UPLOAD")}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {/* 4 大即時戰況數據卡 */}
          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4 font-mono">
            <div className="border border-zinc-800 bg-[#111111] p-3.5 sm:p-5">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-zinc-400">
                <Trophy className="h-3.5 w-3.5 text-[#CCFF00] shrink-0" />
                <span className="truncate">
                  {pick("目前領先 / LEADER", "CURRENT LEADER")}
                </span>
              </div>
              <div className="mt-1.5 text-lg sm:text-2xl font-black text-[#CCFF00]">
                {stats.leaderKm} <span className="text-xs">KM</span>
              </div>
              <div className="mt-0.5 truncate font-sans text-xs font-bold text-zinc-300">
                {stats.leaderName}
              </div>
            </div>

            <div className="border border-zinc-800 bg-[#111111] p-3.5 sm:p-5">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-zinc-400">
                <Activity className="h-3.5 w-3.5 text-[#CCFF00] shrink-0" />
                <span className="truncate">
                  {pick("全場累積 / TOTAL", "PACK TOTAL KM")}
                </span>
              </div>
              <div className="mt-1.5 text-lg sm:text-2xl font-black text-white">
                {stats.totalKm} <span className="text-xs text-[#CCFF00]">KM</span>
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500">
                6.00 KM / LAP
              </div>
            </div>

            <div className="border border-zinc-800 bg-[#111111] p-3.5 sm:p-5">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-zinc-400">
                <Users className="h-3.5 w-3.5 text-[#CCFF00] shrink-0" />
                <span className="truncate">
                  {pick("場上選手 / RIDERS", "ACTIVE RIDERS")}
                </span>
              </div>
              <div className="mt-1.5 text-lg sm:text-2xl font-black text-white">
                {stats.activeCount}{" "}
                <span className="text-xs font-bold text-zinc-500">
                  / {stats.totalRiders}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500">
                {pick("即時感應人數", "LIVE TRACKING")}
              </div>
            </div>

            <div className="border border-zinc-800 bg-[#111111] p-3.5 sm:p-5">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-zinc-400">
                <Radio className="h-3.5 w-3.5 text-[#CCFF00] shrink-0" />
                <span className="truncate">
                  {pick("自動輪詢 / SYNC", "AUTO REFRESH")}
                </span>
              </div>
              <div className="mt-1.5 text-lg sm:text-2xl font-black text-[#CCFF00]">
                {countdown}s
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500">
                GOOGLE SHEETS API
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 篩選與即時成績主表 */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8">
        {/* 組別單排橫向滑動頁籤 + 緊湊搜尋框 */}
        <div className="mb-5 sm:mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 border border-zinc-800 bg-[#161618] p-3 sm:p-4">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 md:pb-0 md:flex-wrap font-mono whitespace-nowrap">
            {disciplineTabs.map((tab) => {
              const active = selectedDiscipline === tab.code;
              return (
                <button
                  key={tab.code}
                  type="button"
                  onClick={() => setSelectedDiscipline(tab.code)}
                  className={`shrink-0 px-3 sm:px-3.5 py-2 text-xs font-black uppercase transition cursor-pointer ${
                    active
                      ? "bg-[#CCFF00] text-[#111111]"
                      : "border border-zinc-700 bg-[#111111] text-zinc-300 hover:border-[#CCFF00]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 font-mono">
            <Search className="pointer-events-none absolute left-3 sm:left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={pick(
                "搜尋號碼布 (BIB-01) 或姓名...",
                "Search BIB or rider name..."
              )}
              className="w-full border border-zinc-700 bg-[#111111] py-2 pl-9 sm:pl-10 pr-4 text-xs text-white placeholder-zinc-500 focus:border-[#CCFF00] focus:outline-none"
            />
          </div>
        </div>

        {/* 篩選無結果提示 */}
        {filteredBoard.length === 0 ? (
          <div className="border border-zinc-800 bg-[#161618] py-14 px-6 text-center font-mono text-xs text-zinc-400">
            {pick(
              "找不到符合條件的選手紀錄，請切換組別或清除搜尋關鍵字。",
              "No matching riders found. Try clearing your search or switching divisions."
            )}
          </div>
        ) : (
          <>
            {/* 手機版專屬卡片清單（不需左右滑動表格） */}
            <div className="space-y-2.5 md:hidden">
              {filteredBoard.map((row) => {
                const isFirst = Number(row.rank) === 1;
                return (
                  <div
                    key={row.bib}
                    className={`border p-3.5 flex items-center justify-between gap-3 ${
                      isFirst
                        ? "border-[#CCFF00] bg-[#161618] shadow-[3px_3px_0px_#CCFF00]"
                        : "border-zinc-800 bg-[#161618]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center font-mono text-xs font-black ${
                          isFirst
                            ? "bg-[#CCFF00] text-[#111111]"
                            : "border border-zinc-700 bg-[#111111] text-zinc-300"
                        }`}
                      >
                        {String(row.rank).padStart(2, "0")}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#CCFF00] shrink-0">
                            {row.bib}
                          </span>
                          <span className="truncate font-black text-white text-base">
                            {row.name}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[11px] text-zinc-400">
                          {row.event} • {row.lastLap}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0 font-mono">
                      <div className="text-lg font-black text-[#CCFF00] leading-tight">
                        {Number(row.distance).toFixed(2)}{" "}
                        <span className="text-[10px]">KM</span>
                      </div>
                      <div className="mt-0.5 text-[11px] font-bold text-zinc-300">
                        {row.laps} {pick("圈", "LAPS")} • {row.status}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 電腦版完整戰情室表格 */}
            <div className="hidden md:block overflow-hidden border border-zinc-800 bg-[#161618]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-[#1E1E22] text-xs font-bold uppercase tracking-wider text-zinc-400">
                      <th className="py-4 px-6">RANK</th>
                      <th className="py-4 px-6">BIB</th>
                      <th className="py-4 px-6">RIDER</th>
                      <th className="py-4 px-6">CATEGORY</th>
                      <th className="py-4 px-6 text-right">LAPS</th>
                      <th className="py-4 px-6 text-right">DISTANCE</th>
                      <th className="py-4 px-6 text-right">LAST CHECK-IN</th>
                      <th className="py-4 px-6 text-center">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80 text-sm">
                    {filteredBoard.map((row) => (
                      <tr key={row.bib} className="hover:bg-zinc-800/40 transition">
                        <td className="py-4 px-6 font-black">
                          {row.rank === 1 ? (
                            <span className="bg-[#CCFF00] text-[#111111] px-2.5 py-0.5 text-xs">
                              01
                            </span>
                          ) : (
                            <span className="text-zinc-400">
                              {String(row.rank).padStart(2, "0")}
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-xs font-bold text-zinc-400">
                          {row.bib}
                        </td>
                        <td className="py-4 px-6 font-sans font-black text-white text-base whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="py-4 px-6 font-sans text-xs text-zinc-400 whitespace-nowrap">
                          {row.event}
                        </td>
                        <td className="py-4 px-6 text-right font-black text-white">
                          {row.laps}
                        </td>
                        <td className="py-4 px-6 text-right font-black text-[#CCFF00] whitespace-nowrap text-base">
                          {Number(row.distance).toFixed(2)} KM
                        </td>
                        <td className="py-4 px-6 text-right text-zinc-300 whitespace-nowrap">
                          {row.lastLap}
                        </td>
                        <td className="py-4 px-6 text-center font-sans whitespace-nowrap">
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
          </>
        )}
      </section>
    </div>
  );
}