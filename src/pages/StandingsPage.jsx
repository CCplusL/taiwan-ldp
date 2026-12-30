import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  Trophy,
  Search,
  Medal,
  Clock,
  Route,
  Calendar,
  Award,
  RefreshCw,
  Flag,
  Layers,
} from "lucide-react";
import {
  SEASON_STANDINGS,
  GLOBAL_6HR_BENCHMARKS,
  IDSA_DIVISIONS,
  TOUR_STOPS,
  PILOT_STOPS_2027,
  isIdsaSupported,
} from "../data/tourData";
import { useLanguage } from "../context/LanguageContext";

// ★ 1. 貼上各站「另存為 Google 試算表」後「發布到網路 (.csv)」的公開連結
// key 必須對應 tourData.js 裡 SEASON_STANDINGS[year].events 的 key
const EVENT_CSV_URLS = {
  "2026": {
    nzt6hr: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSzTdJHqx4n8uFtVqy3aa-bRc8vablz6hUoysjWfxiiSBbGn-h6dC9h6pyULg9V7tALdi7mHahsWmcA/pub?output=csv", // ← 把 2026 鳥嘴潭 6HR 的 Google Sheets CSV 連結貼在這裡
  },
};

// 各年度站點的統計時數由 SEASON_STANDINGS[year].events 設定。
// durationHours 僅用於已確認的統計時數，不自動套用其他站的時數。
function getEventDurationHours(events, eventKey) {
  const hours = Number(events.find((event) => event.key === eventKey)?.durationHours);
  return Number.isFinite(hours) && hours > 0 ? hours : null;
}

function formatDurationHours(hours) {
  if (hours === null) return "—";
  const totalSeconds = Math.round(hours * 3600);
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

// 先完成所有分站資料合併，再依該年度每站結果獨立加總。
// 遺漏時數時顯示未知，不將未確認的時數誤列為 6 小時或 0 小時。
function getSeasonTotals(results, events) {
  let totalDistance = 0;
  let eventsCompleted = 0;
  let totalHours = 0;
  let hasUnknownDuration = false;

  for (const event of events) {
    const km = Number(results?.[event.key]);
    if (!Number.isFinite(km) || km <= 0) continue;

    totalDistance += km;
    eventsCompleted += 1;
    const hours = getEventDurationHours(events, event.key);
    if (hours === null) {
      hasUnknownDuration = true;
    } else {
      totalHours += hours;
    }
  }

  const verifiedHours = hasUnknownDuration ? null : totalHours;
  return {
    totalDistance,
    eventsCompleted,
    totalHours: verifiedHours,
    totalTimeText: formatDurationHours(verifiedHours),
  };
}

function compareSeasonHours(a, b) {
  // 時數未完整者排在可計算時數者後面，再依里程排序。
  if (a.totalHours === null && b.totalHours !== null) return 1;
  if (a.totalHours !== null && b.totalHours === null) return -1;
  return (b.totalHours ?? 0) - (a.totalHours ?? 0) ||
    b.totalDistance - a.totalDistance;
}

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] || "";
    });
    return obj;
  });
}

// 自動解析中英文姓名（支援獨立 Chinese Name / English Name 欄位、全英文 Webscorer 格式、或括號雙語格式）
function extractBilingualNames(row) {
  const last = (row["Last name"] || "").trim();
  const first = (row["First name"] || "").trim();
  const explicitZh = (row["Chinese Name"] || row["中文姓名"] || "").trim();
  const explicitEn = (row["English Name"] || row["英文姓名"] || "").trim();

  // 處理括號格式，例如 First name 填 "雲迪 (Yun-Di Li)"
  const parenMatch = first.match(/^(.+?)\s*[（(]([^)）]+)[)）]$/);
  if (parenMatch) {
    const zhPart = `${last}${parenMatch[1].trim()}`;
    const enPart = parenMatch[2].trim();
    return {
      chineseName: explicitZh || zhPart,
      englishName: explicitEn || enPart,
    };
  }

  const combinedRaw = [last, first].filter(Boolean).join(" ").trim();
  const isAsciiOnly = /^[\x00-\x7F\s.-]+$/.test(combinedRaw);

  if (isAsciiOnly) {
    const formattedEn = first && last ? `${first} ${last}` : combinedRaw;
    return {
      chineseName: explicitZh || "",
      englishName: explicitEn || formattedEn,
    };
  }

  const combinedZh = `${last}${first}`.trim();
  return {
    chineseName: explicitZh || combinedZh,
    englishName: explicitEn || "",
  };
}

// 手機版城市簡寫轉換（去掉 Taiwan 前綴並轉為精簡城市代號，方便放在姓名與公里數中間）
function formatShortCity(city) {
  if (!city) return "";
  const clean = city.replace(/^Taiwan\s*/i, "").trim();
  const map = {
    "New Taipei": "NTP",
    "Taipei": "TPE",
    "Taichung": "TXG",
    "Tainan": "TNN",
    "Kaohsiung": "KHH",
    "Yunlin": "YUN",
    "Hongkong": "HK",
    "Hong Kong": "HK",
  };
  return map[clean] || clean;
}

export default function StandingsPage() {
  const availableYears = Object.keys(SEASON_STANDINGS).sort(
    (a, b) => Number(b) - Number(a)
  );
  const [selectedYear, setSelectedYear] = useState(availableYears[0] || "2026");

  // 視圖模式：'event'（單站賽事成績） | 'season'（年度總排行榜）
  const [viewMode, setViewMode] = useState("event");

  const seasonData = SEASON_STANDINGS[selectedYear];
  const [selectedEventKey, setSelectedEventKey] = useState(
    seasonData?.events?.[0]?.key || "nzt6hr"
  );

  // 僅於目前選擇的單站／年度內所有相關場次均獲正式支持時顯示。
  const supportEvents = (seasonData?.events || []).filter(
    (event) => viewMode === "season" || event.key === selectedEventKey
  );
  const allRaces = [...TOUR_STOPS, ...PILOT_STOPS_2027];
  const showIdsaSupport = supportEvents.length > 0 && supportEvents.every(
    (event) => isIdsaSupported(allRaces.find((race) => race.id === event.raceId))
  );

  const [selectedDiscipline, setSelectedDiscipline] = useState("ALL");
  const [selectedAge, setSelectedAge] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("distance"); // distance | eventsCount | hours

  // 加上年度標記，避免切換年度時沿用其他年度的資料。
  const [sheetSnapshot, setSheetSnapshot] = useState({
    year: null,
    data: {},
  });
  const [isLoadingSheet, setIsLoadingSheet] = useState(false);

  const { lang, pick } = useLanguage();

  // 切換年度時，預設選中該年度第一場賽事
  useEffect(() => {
    const firstKey = SEASON_STANDINGS[selectedYear]?.events?.[0]?.key || "";
    setSelectedEventKey(firstKey);
  }, [selectedYear]);

  // 讀取該年度所有已設定 CSV 連結的分站資料
  useEffect(() => {
    const yearUrls = EVENT_CSV_URLS[selectedYear] || {};
    const eventKeys = new Set((SEASON_STANDINGS[selectedYear]?.events || []).filter((event) => !event.resultsFrozen).map((event) => event.key));
    const entries = Object.entries(yearUrls).filter(([key, url]) => eventKeys.has(key) && Boolean(url));
    setSheetSnapshot({ year: selectedYear, data: {} });
    if (entries.length === 0) {
      setIsLoadingSheet(false);
      return;
    }

    let isMounted = true;
    setIsLoadingSheet(true);

    Promise.all(
      entries.map(async ([evKey, url]) => {
        const cacheKey = `ldp_${selectedYear}_${evKey}_bilingual_cache`;
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error("Network error");
          const csvText = await res.text();
          const rows = parseCSV(csvText);

          const parsedRiders = rows
            .filter(
              (r) =>
                r["Last name"] ||
                r["First name"] ||
                r["Chinese Name"] ||
                r["English Name"]
            )
            .map((r) => {
              const { chineseName, englishName } = extractBilingualNames(r);
              const km = parseFloat(r["Distance(Team name 2)"]) || 0;
              const rawDisc = (r["Discipline(Distance)"] || "Push-Open").trim();
              return {
                name: chineseName || englishName,
                chineseName,
                englishName,
                city: (r["Country(Team name)"] || "").trim(),
                discipline: rawDisc,
                gender: (r["Gender"] || "").trim(),
                ageCategory: (r["Age Category"] || "").trim(),
                distanceKm: km,
                placeTime: (r["Place(Time)"] || "").trim(),
              };
            });

          localStorage.setItem(cacheKey, JSON.stringify(parsedRiders));
          return [evKey, parsedRiders];
        } catch {
          const cached = localStorage.getItem(cacheKey);
          return [evKey, cached ? JSON.parse(cached) : []];
        }
      })
    )
      .then((results) => {
        if (!isMounted) return;
        const nextData = {};
        results.forEach(([evKey, list]) => {
          nextData[evKey] = list;
        });
        setSheetSnapshot({ year: selectedYear, data: nextData });
      })
      .finally(() => {
        if (isMounted) setIsLoadingSheet(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedYear]);

  // 合併靜態與 Google Sheets 的所有選手名單（供年度排行與單站查詢共用）
  const mergedRiders = useMemo(() => {
    const baseRiders = seasonData?.riders || [];
    const riderMap = new Map();

    const getRiderKey = (r) =>
      (r.chineseName || r.englishName || r.name || "").trim().toLowerCase();

    baseRiders.forEach((r) => {
      const key = getRiderKey(r);
      riderMap.set(key, {
        ...r,
        chineseName: r.chineseName || r.name || "",
        englishName: r.englishName || r.enName || "",
        results: { ...(r.results || {}) },
      });
    });

    const eventSheetsData = sheetSnapshot.year === selectedYear ? sheetSnapshot.data : {};
    Object.entries(eventSheetsData).forEach(([evKey, list]) => {
      list.forEach((sr) => {
        const key = getRiderKey(sr);
        if (riderMap.has(key)) {
          const existing = riderMap.get(key);
          const nextResults = { ...existing.results, [evKey]: sr.distanceKm };
          riderMap.set(key, {
            ...existing,
            chineseName: sr.chineseName || existing.chineseName,
            englishName: sr.englishName || existing.englishName,
            city: sr.city || existing.city,
            ageCategory: sr.ageCategory || existing.ageCategory,
            results: nextResults,
          });
        } else {
          riderMap.set(key, {
            id: key,
            name: sr.chineseName || sr.englishName,
            chineseName: sr.chineseName,
            englishName: sr.englishName,
            city: sr.city,
            discipline: sr.discipline,
            gender: sr.gender,
            ageCategory: sr.ageCategory,
            results: { [evKey]: sr.distanceKm },
          });
        }
      });
    });

    // 依當前語系只顯示對應語言的單一姓名（繁中顯示中文名；EN 顯示英文名）
    return Array.from(riderMap.values()).map((r) => {
      const zh = r.chineseName || r.name || "";
      const en = r.englishName || r.enName || "";
      const displayName = lang === "en" ? en || zh : zh || en;
      return {
        ...r,
        displayName,
      };
    });
  }, [seasonData, sheetSnapshot, selectedYear, lang]);

  // 共用篩選條件（組別、年齡組、中英文姓名與城市搜尋）
  const matchesFilters = (rider) => {
    const matchDiscipline =
      selectedDiscipline === "ALL" ||
      rider.discipline.toLowerCase() === selectedDiscipline.toLowerCase();
    const matchAge =
      selectedAge === "ALL" || rider.ageCategory === selectedAge;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      (rider.chineseName && rider.chineseName.toLowerCase().includes(q)) ||
      (rider.englishName && rider.englishName.toLowerCase().includes(q)) ||
      (rider.name && rider.name.toLowerCase().includes(q)) ||
      (rider.city && rider.city.toLowerCase().includes(q));
    return matchDiscipline && matchAge && matchSearch;
  };

  // 計算「單站賽事」篩選與排序後的名單
  const eventRiders = useMemo(() => {
    const duration = getEventDurationHours(seasonData?.events || [], selectedEventKey);
    const filtered = mergedRiders
      .filter((r) => {
        const km = r.results?.[selectedEventKey];
        return km !== null && km !== undefined && Number(km) > 0;
      })
      .map((r) => {
        const eventKm = Number(r.results[selectedEventKey]);
        return {
          ...r,
          eventKm,
          avgSpeed: duration !== null ? eventKm / duration : null,
        };
      })
      .filter(matchesFilters)
      .sort((a, b) => b.eventKm - a.eventKm);

    const leaderKm = filtered[0]?.eventKm || 0;
    return filtered.map((r) => ({
      ...r,
      gapKm: r.eventKm - leaderKm,
    }));
  }, [mergedRiders, seasonData, selectedEventKey, selectedDiscipline, selectedAge, searchQuery]);

  // 計算「年度總排行」篩選與排序後的名單
  const seasonRiders = useMemo(() => {
    return mergedRiders
      .map((rider) => ({
        ...rider,
        ...getSeasonTotals(rider.results, seasonData?.events || []),
      }))
      .filter(matchesFilters)
      .sort((a, b) => {
        if (sortBy === "eventsCount") {
          return (
            b.eventsCompleted - a.eventsCompleted ||
            b.totalDistance - a.totalDistance
          );
        }
        if (sortBy === "hours") {
          return compareSeasonHours(a, b);
        }
        return b.totalDistance - a.totalDistance;
      });
  }, [mergedRiders, seasonData, selectedDiscipline, selectedAge, searchQuery, sortBy]);

  // 依據目前視圖決定組別人數統計基準
  const activeBaseList = useMemo(() => {
    if (viewMode === "event") {
      return mergedRiders.filter(
        (r) => (Number(r.results?.[selectedEventKey]) || 0) > 0
      );
    }
    return mergedRiders;
  }, [viewMode, mergedRiders, selectedEventKey]);

  const disciplineCounts = useMemo(() => {
    const counts = { ALL: activeBaseList.length };
    IDSA_DIVISIONS.disciplines.forEach((d) => {
      counts[d.code] = activeBaseList.filter(
        (r) => r.discipline.toLowerCase() === d.code.toLowerCase()
      ).length;
    });
    return counts;
  }, [activeBaseList]);

  const disciplineOptions = [
    { code: "ALL", label: pick("全部組別", "ALL DIVISIONS") },
    ...IDSA_DIVISIONS.disciplines.map((d) => ({
      code: d.code,
      label: pick(
        d.label
          .replace(" / 純滑行", "")
          .replace(" / Paddle Only", "")
          .replace(" / Paddle Push", ""),
        d.code
      ),
    })),
  ];

  const currentList = viewMode === "event" ? eventRiders : seasonRiders;
  const topThree = currentList.slice(0, 3);
  const currentEventObj = seasonData?.events?.find(
    (e) => e.key === selectedEventKey
  );

  // 單站總覽統計 KPI
  const eventStats = useMemo(() => {
    if (eventRiders.length === 0) return null;
    const totalAllKm = eventRiders.reduce((acc, r) => acc + r.eventKm, 0);
    return {
      finishers: eventRiders.length,
      topDistance: eventRiders[0].eventKm,
      avgDistance: totalAllKm / eventRiders.length,
      collectiveDistance: totalAllKm,
    };
  }, [eventRiders]);

  return (
    <div className="bg-[#111111] pb-24 text-[#F5F5F0]">
      {/* 頂部街頭標題區 */}
      <section className="border-b border-zinc-800 bg-[#161618] pt-8 sm:pt-10 pb-10 sm:pb-14 bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-zinc-400 hover:text-[#CCFF00] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            {pick("BACK TO HOME / 返回聯盟首頁", "BACK TO HOME")}
          </Link>

          <div className="mt-5 sm:mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-black uppercase tracking-widest">
                {showIdsaSupport && (
                  <span className="inline-flex items-center gap-1.5 text-[#CCFF00]">
                    <Trophy className="h-4 w-4" />
                    {pick("SkateIDSA 支持活動", "SKATEIDSA SUPPORTED EVENT")}
                  </span>
                )}
                <span className="border border-[#CCFF00]/40 bg-[#CCFF00]/10 px-2 py-0.5 text-[10px] text-[#CCFF00]">
                  OFFICIAL FINAL RESULTS
                </span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-5xl font-black italic tracking-tight text-white uppercase">
                {selectedYear}{" "}
                <span className="bg-[#CCFF00] text-[#111111] px-2 not-italic">
                  {viewMode === "event"
                    ? pick("單站賽事成績", "EVENT RESULTS")
                    : pick("年度總排行榜", "SEASON STANDINGS")}
                </span>
              </h1>
              <p className="mt-3 sm:mt-4 max-w-2xl text-xs sm:text-sm leading-relaxed text-zinc-300 bg-[#111111]/90 p-3 sm:p-3.5 border-l-4 border-[#CCFF00]">
                {pick(seasonData.subtitle, seasonData.enSubtitle)}
              </p>
            </div>

            {/* ==================== 視圖切換：單站成績 vs 年度總排行 ==================== */}
            <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-3 font-mono">
              {seasonData?.events?.some((event) => event.resultsFrozen) && (
                <span className="text-xs text-[#CCFF00]">
                  {pick("歷史成績本地快照", "LOCAL ARCHIVED RESULTS")}
                  {seasonData.events.filter((event) => event.resultsFrozen && event.snapshotDate).map((event) => ` • ${event.snapshotDate}`).join("")}
                </span>
              )}
              {isLoadingSheet && (
                <div className="inline-flex items-center gap-2 text-xs text-[#CCFF00]">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  <span>SYNCING GOOGLE SHEETS...</span>
                </div>
              )}
              <div className="grid grid-cols-2 sm:inline-flex border border-zinc-700 bg-[#111111] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("event")}
                  className={`inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 text-xs font-black transition cursor-pointer ${
                    viewMode === "event"
                      ? "bg-[#CCFF00] text-[#111111]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Flag className="h-3.5 w-3.5 shrink-0" />
                  <span>{pick("單站賽事成績", "EVENT RESULTS")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("season")}
                  className={`inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 text-xs font-black transition cursor-pointer ${
                    viewMode === "season"
                      ? "bg-[#CCFF00] text-[#111111]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  <span>{pick("年度總排行榜", "SEASON STANDINGS")}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ==================== 單站選擇列（僅在單站模式下顯示） ==================== */}
          {viewMode === "event" && seasonData?.events?.length > 0 && (
            <div className="mt-6 sm:mt-8 border-t border-zinc-800/80 pt-5 sm:pt-6">
              <div className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                {pick("選擇分站賽事 // SELECT TOUR STAGE", "SELECT TOUR STAGE")}
              </div>
              <div className="flex flex-wrap gap-2.5 font-mono">
                {seasonData.events.map((ev) => {
                  const isSelected = selectedEventKey === ev.key;
                  return (
                    <button
                      key={ev.key}
                      type="button"
                      onClick={() => setSelectedEventKey(ev.key)}
                      className={`inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs font-black transition cursor-pointer ${
                        isSelected
                          ? "border-2 border-[#CCFF00] bg-[#CCFF00]/15 text-[#CCFF00]"
                          : "border border-zinc-800 bg-[#111111] text-zinc-400 hover:border-zinc-600 hover:text-white"
                      }`}
                    >
                      <span className="bg-zinc-800 px-1.5 py-0.5 text-[10px] text-white">
                        {ev.code}
                      </span>
                      <span className="font-sans text-sm">
                        {pick(ev.label, ev.enLabel)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SkateIDSA 推進組別 (Discipline) 頁籤（手機支援橫向滑動） */}
          <div className="mt-6 flex overflow-x-auto pb-1 sm:flex-wrap gap-2 font-mono no-scrollbar">
            {disciplineOptions.map((item) => {
              const isActive = selectedDiscipline === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedDiscipline(item.code)}
                  className={`shrink-0 flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-black transition cursor-pointer ${
                    isActive
                      ? "bg-[#CCFF00] text-[#111111] shadow-[3px_3px_0px_#3F3F46]"
                      : "border border-zinc-800 bg-[#111111] text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00]"
                  }`}
                >
                  <span className="whitespace-nowrap">{item.label}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? "bg-[#111111] text-[#CCFF00]"
                        : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    {disciplineCounts[item.code] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-10">
        {/* ==================== 單站賽事數據總覽 KPI（單站模式專屬） ==================== */}
        {viewMode === "event" && eventStats && (
          <div className="mb-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 font-mono">
            <div className="border border-zinc-800 bg-[#161618] p-3.5 sm:p-4">
              <div className="text-[10px] text-zinc-500 uppercase">
                {pick("完賽選手人數", "FINISHERS")}
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-black text-white">
                {eventStats.finishers}{" "}
                <span className="text-xs text-zinc-400">RIDERS</span>
              </div>
            </div>
            <div className="border border-zinc-800 bg-[#161618] p-3.5 sm:p-4">
              <div className="text-[10px] text-zinc-500 uppercase">
                {pick("全場最高紀錄", "EVENT RECORD")}
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-black text-[#CCFF00]">
                {eventStats.topDistance.toFixed(2)}{" "}
                <span className="text-xs">KM</span>
              </div>
            </div>
            <div className="border border-zinc-800 bg-[#161618] p-3.5 sm:p-4">
              <div className="text-[10px] text-zinc-500 uppercase">
                {pick("選手平均里程", "AVG DISTANCE")}
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-black text-white">
                {eventStats.avgDistance.toFixed(2)}{" "}
                <span className="text-xs text-zinc-400">KM</span>
              </div>
            </div>
            <div className="border border-zinc-800 bg-[#161618] p-3.5 sm:p-4">
              <div className="text-[10px] text-zinc-500 uppercase">
                {pick("全體累積總里程", "COLLECTIVE KM")}
              </div>
              <div className="mt-1 text-xl sm:text-2xl font-black text-white">
                {eventStats.collectiveDistance.toFixed(2)}{" "}
                <span className="text-xs text-zinc-400">KM</span>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 前三名頒獎台卡片 (Top 3 Podium) ==================== */}
        {topThree.length > 0 && (
          <div className="mb-6 sm:mb-8 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 font-mono">
            {topThree.map((rider, idx) => {
              const rank = idx + 1;
              const isFirst = rank === 1;
              const displayKm =
                viewMode === "event" ? rider.eventKm : rider.totalDistance;
              return (
                <div
                  key={rider.id || rider.displayName}
                  className={`relative border p-4 sm:p-5 transition ${
                    isFirst
                      ? "border-[#CCFF00] bg-[#161618] shadow-[4px_4px_0px_#CCFF00]"
                      : "border-zinc-800 bg-[#161618]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 text-xs font-black ${
                        isFirst
                          ? "bg-[#CCFF00] text-[#111111]"
                          : "bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      RANK 0{rank}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {rider.discipline} • {rider.ageCategory}
                    </span>
                  </div>

                  <div className="mt-3 sm:mt-4 flex items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-sans text-lg sm:text-xl font-black text-white truncate">
                        {rider.displayName}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-500 truncate">
                        {rider.city || "Taiwan"}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xl sm:text-2xl font-black text-[#CCFF00]">
                        {displayKm.toFixed(2)}{" "}
                        <span className="text-xs">KM</span>
                      </div>
                      <div className="text-[10px] font-bold text-zinc-400">
                        {viewMode === "event"
                          ? (rider.avgSpeed === null ? "AVG —" : `AVG ${rider.avgSpeed.toFixed(2)} KM/H`)
                          : `${rider.eventsCompleted} ${pick("站", "STAGES")}`}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 搜尋、年齡分級、排序與年度控制列 */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 border border-zinc-800 bg-[#161618] p-3.5 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 flex-1">
            {/* 搜尋選手（支援中文姓名、英文拼音、城市） */}
            <div className="relative flex-1 sm:max-w-xs font-mono">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pick(
                  "搜尋選手姓名或城市...",
                  "Search rider name or city..."
                )}
                className="w-full border border-zinc-700 bg-[#111111] py-2 pl-10 pr-4 text-xs text-white placeholder-zinc-500 focus:border-[#CCFF00] focus:outline-none"
              />
            </div>

            {/* SkateIDSA 年齡分級篩選 */}
            <div className="flex items-center justify-between sm:justify-start gap-2 font-mono">
              <span className="text-xs text-zinc-500">
                {pick("年齡組", "AGE")}
              </span>
              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                className="flex-1 sm:flex-initial border border-zinc-700 bg-[#111111] px-3 py-2 text-xs font-bold text-white focus:border-[#CCFF00] focus:outline-none"
              >
                <option value="ALL">{pick("全部年齡 (ALL)", "ALL AGES")}</option>
                {IDSA_DIVISIONS.ageCategories.map((age) => (
                  <option key={age} value={age}>
                    {age} {lang === "zh" ? "歲" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 排序與年度切換 */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 font-mono text-xs">
            {viewMode === "season" && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSortBy("distance")}
                  className={`inline-flex items-center gap-1 px-2.5 py-2 font-bold transition cursor-pointer ${
                    sortBy === "distance"
                      ? "bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]"
                      : "border border-zinc-800 bg-[#111111] text-zinc-400 hover:text-white"
                  }`}
                >
                  <Trophy className="h-3.5 w-3.5" />
                  {pick("累積里程", "DISTANCE")}
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy("eventsCount")}
                  className={`inline-flex items-center gap-1 px-2.5 py-2 font-bold transition cursor-pointer ${
                    sortBy === "eventsCount"
                      ? "bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]"
                      : "border border-zinc-800 bg-[#111111] text-zinc-400 hover:text-white"
                  }`}
                >
                  <Route className="h-3.5 w-3.5" />
                  {pick("完賽場數", "EVENTS")}
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy("hours")}
                  className={`inline-flex items-center gap-1 px-2.5 py-2 font-bold transition cursor-pointer ${
                    sortBy === "hours"
                      ? "bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]"
                      : "border border-zinc-800 bg-[#111111] text-zinc-400 hover:text-white"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {pick("賽制時數", "EVENT HOURS")}
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 sm:pl-2 sm:border-l border-zinc-800 ml-auto">
              <span className="text-zinc-500">{pick("年度", "YEAR")}</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="border border-zinc-700 bg-[#111111] px-2.5 py-2 text-xs font-bold text-white focus:border-[#CCFF00] focus:outline-none"
              >
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {viewMode === "season" && (
          <p className="mt-2 text-xs text-zinc-400">
            {pick(
              "賽制時數為各已登錄有效成績站點的設定時數加總，非個人實際滑行時間；未設定時數以 — 顯示。",
              "Event hours sum configured durations of stages with valid recorded results, not individual elapsed time. Unconfigured durations are shown as —."
            )}
          </p>
        )}

        {/* ==================== 排行榜主列表（手機卡片 + 桌面表格雙適配） ==================== */}
        <div className="mt-6">
          {currentList.length === 0 ? (
            <div className="border border-zinc-800 bg-[#161618] py-16 sm:py-20 px-6 text-center">
              <Calendar className="mx-auto h-10 w-10 text-[#CCFF00] mb-4" />
              <h3 className="text-lg sm:text-xl font-black italic text-white uppercase">
                {pick(
                  `${selectedYear} 尚未登錄符合條件的完賽成績`,
                  `${selectedYear} • NO MATCHING FINISHER RECORDS`
                )}
              </h3>
              <p className="mt-2 max-w-lg mx-auto text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {pick(
                  "請確認已於 Google 試算表發布 CSV 連結，或調整上方的組別與年齡篩選條件。",
                  "Please verify the published Google Sheets CSV URL or adjust your division and age filters above."
                )}
              </p>
            </div>
          ) : (
            <>
              {/* ---------- 1. 手機版專屬戰績卡片 (md 以下顯示，城市代號放在姓名與公里數中間) ---------- */}
              <div className="md:hidden space-y-2.5">
                {currentList.map((rider, index) => {
                  const rank = index + 1;
                  const isFirst = rank === 1;
                  const mainKm =
                    viewMode === "event" ? rider.eventKm : rider.totalDistance;

                  return (
                    <div
                      key={rider.id || rider.displayName}
                      className={`border p-4 transition ${
                        isFirst
                          ? "border-[#CCFF00] bg-[#161618] shadow-[3px_3px_0px_#CCFF00]"
                          : "border-zinc-800 bg-[#161618]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2.5">
                        {/* 左側：名次 + 完整姓名 + 城市精簡標籤 */}
                        <div className="flex items-center gap-3 min-w-0">
                          {isFirst ? (
                            <span className="shrink-0 inline-flex items-center gap-1 bg-[#CCFF00] px-2 py-1 font-mono text-xs font-black text-[#111111]">
                              <Medal className="h-3.5 w-3.5" />
                              01
                            </span>
                          ) : (
                            <span className="shrink-0 w-7 text-center font-mono text-sm font-black text-zinc-400">
                              {String(rank).padStart(2, "0")}
                            </span>
                          )}

                          <div className="min-w-0">
                            {/* 第一行：完整姓名 + 精簡城市標籤（放在名字與公里數中間） */}
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="shrink-0 font-sans text-base font-black text-white whitespace-nowrap">
                                {rider.displayName}
                              </span>
                              {rider.city && (
                                <span className="truncate rounded bg-zinc-800/90 px-1.5 py-0.5 font-mono text-[10px] font-bold text-zinc-400">
                                  {formatShortCity(rider.city)}
                                </span>
                              )}
                            </div>

                            {/* 第二行：乾淨的組別膠囊 */}
                            <div className="mt-1.5 flex items-center font-mono text-[11px]">
                              <span className="border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-bold text-[#CCFF00] whitespace-nowrap">
                                {rider.discipline} • {rider.ageCategory}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* 右側：核心成績（總里程 + 均速或差距） */}
                        <div className="shrink-0 text-right font-mono">
                          <div className="text-lg font-black text-[#CCFF00] leading-tight">
                            {mainKm.toFixed(2)}{" "}
                            <span className="text-[11px] font-bold">KM</span>
                          </div>
                          <div className="mt-1 text-[11px] text-zinc-400">
                            {viewMode === "event" ? (
                              <span>
                                {rider.avgSpeed === null ? "—" : `${rider.avgSpeed.toFixed(2)} km/h`}
                                {rank > 1 && ` • ${rider.gapKm.toFixed(1)}k`}
                              </span>
                            ) : (
                              <span>
                                {rider.eventsCompleted}/
                                {seasonData.events.length}{" "}
                                {pick("站", "STAGES")} • {rider.totalTimeText}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 年度模式下底部顯示各站小標籤 */}
                      {viewMode === "season" && seasonData.events.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex flex-wrap gap-2 font-mono text-[11px]">
                          {seasonData.events.map((ev) => {
                            const km = rider.results?.[ev.key];
                            return (
                              <span
                                key={ev.key}
                                className="bg-[#111111] px-2 py-0.5 text-zinc-300"
                              >
                                <span className="text-[#CCFF00] mr-1">
                                  {ev.code}:
                                </span>
                                {km !== null && km !== undefined && km > 0
                                  ? `${Number(km).toFixed(2)} km`
                                  : "—"}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* ---------- 2. 桌面版完整表格 (md 以上顯示，單語清爽排版) ---------- */}
              <div className="hidden md:block overflow-hidden border border-zinc-800 bg-[#161618]">
                {viewMode === "event" ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-mono">
                      <thead>
                        <tr className="border-b border-zinc-800 bg-[#1E1E22] text-xs font-bold uppercase tracking-wider text-zinc-400">
                          <th className="py-4 px-5 w-20">RANK</th>
                          <th className="py-4 px-5">RIDER</th>
                          <th className="py-4 px-5">IDSA DIVISION</th>
                          <th className="py-4 px-5 text-right text-[#CCFF00]">
                            {currentEventObj
                              ? pick(
                                  currentEventObj.label,
                                  currentEventObj.enLabel
                                )
                              : "DISTANCE"}{" "}
                            (KM)
                          </th>
                          <th className="py-4 px-5 text-right">AVG SPEED</th>
                          <th className="py-4 px-5 text-right">GAP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/80 text-sm">
                        {eventRiders.map((rider, index) => {
                          const rank = index + 1;
                          return (
                            <tr
                              key={rider.id || rider.displayName}
                              className="hover:bg-zinc-800/40 transition"
                            >
                              <td className="py-4 px-5 font-black">
                                {rank === 1 ? (
                                  <span className="inline-flex items-center gap-1 bg-[#CCFF00] px-2.5 py-0.5 text-xs text-[#111111]">
                                    <Medal className="h-3.5 w-3.5" />
                                    01
                                  </span>
                                ) : (
                                  <span className="text-zinc-400 pl-1">
                                    {String(rank).padStart(2, "0")}
                                  </span>
                                )}
                              </td>
                              <td className="py-4 px-5 font-sans whitespace-nowrap">
                                <div className="flex items-center gap-2.5">
                                  <span className="font-black text-white text-base">
                                    {rider.displayName}
                                  </span>
                                  {rider.city && (
                                    <span className="text-xs font-mono text-zinc-500">
                                      {rider.city}
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-5 whitespace-nowrap">
                                <span className="border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-bold text-[#CCFF00]">
                                  {rider.discipline} ({rider.ageCategory})
                                </span>
                              </td>
                              <td className="py-4 px-5 text-right font-black text-base text-[#CCFF00] whitespace-nowrap">
                                {rider.eventKm.toFixed(2)}{" "}
                                <span className="text-xs font-bold">KM</span>
                              </td>
                              <td className="py-4 px-5 text-right text-xs font-bold text-zinc-200 whitespace-nowrap">
                                {rider.avgSpeed === null ? "—" : `${rider.avgSpeed.toFixed(2)} km/h`}
                              </td>
                              <td className="py-4 px-5 text-right text-xs text-zinc-400 whitespace-nowrap">
                                {rank === 1 ? (
                                  <span className="text-[#CCFF00] font-bold">
                                    LEADER
                                  </span>
                                ) : (
                                  <span>{rider.gapKm.toFixed(2)} km</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-mono">
                      <thead>
                        <tr className="border-b border-zinc-800 bg-[#1E1E22] text-xs font-bold uppercase tracking-wider text-zinc-400">
                          <th className="py-4 px-5 w-20">RANK</th>
                          <th className="py-4 px-5">RIDER</th>
                          <th className="py-4 px-5">IDSA DIVISION</th>
                          <th className="py-4 px-5 text-right text-[#CCFF00]">
                            TOTAL KM
                          </th>
                          <th className="py-4 px-5 text-center">EVENTS</th>
                          <th className="py-4 px-5 text-right">{pick("賽制時數", "EVENT HOURS")}</th>
                          {seasonData.events.map((ev) => (
                            <th
                              key={ev.key}
                              className="py-4 px-5 text-right border-l border-zinc-800/80"
                            >
                              <span className="block text-[10px] text-[#CCFF00]">
                                {ev.code}
                              </span>
                              <span className="font-sans text-[11px] font-bold text-zinc-300">
                                {pick(ev.label, ev.enLabel)}
                              </span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/80 text-sm">
                        {seasonRiders.map((rider, index) => {
                          const rank = index + 1;
                          return (
                            <tr
                              key={rider.id || rider.displayName}
                              className="hover:bg-zinc-800/40 transition"
                            >
                              <td className="py-4 px-5 font-black">
                                {rank === 1 ? (
                                  <span className="inline-flex items-center gap-1 bg-[#CCFF00] px-2.5 py-0.5 text-xs text-[#111111]">
                                    <Medal className="h-3.5 w-3.5" />
                                    01
                                  </span>
                                ) : (
                                  <span className="text-zinc-400 pl-1">
                                    {String(rank).padStart(2, "0")}
                                  </span>
                                )}
                              </td>
                              <td className="py-4 px-5 font-sans whitespace-nowrap">
                                <div className="flex items-center gap-2.5">
                                  <span className="font-black text-white text-base">
                                    {rider.displayName}
                                  </span>
                                  {rider.city && (
                                    <span className="text-xs font-mono text-zinc-500">
                                      {rider.city}
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-5 whitespace-nowrap">
                                <span className="border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-bold text-[#CCFF00]">
                                  {rider.discipline} ({rider.ageCategory})
                                </span>
                              </td>
                              <td className="py-4 px-5 text-right font-black text-base text-[#CCFF00] whitespace-nowrap">
                                {rider.totalDistance.toFixed(2)}{" "}
                                <span className="text-xs font-bold">KM</span>
                              </td>
                              <td className="py-4 px-5 text-center font-bold text-zinc-200 whitespace-nowrap">
                                {rider.eventsCompleted} /{" "}
                                {seasonData.events.length}
                              </td>
                              <td className="py-4 px-5 text-right text-xs text-zinc-400 whitespace-nowrap">
                                {rider.totalTimeText}
                              </td>
                              {seasonData.events.map((ev) => {
                                const km = rider.results?.[ev.key];
                                return (
                                  <td
                                    key={ev.key}
                                    className="py-4 px-5 text-right border-l border-zinc-800/60 text-xs whitespace-nowrap"
                                  >
                                    {km !== null &&
                                    km !== undefined &&
                                    km > 0 ? (
                                      <span className="font-bold text-zinc-200">
                                        {Number(km).toFixed(2)}
                                      </span>
                                    ) : (
                                      <span className="text-zinc-600">—</span>
                                    )}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* ==================== 全球 LDP Ultraskate 6HR 指標紀錄參考 ==================== */}
        <div className="mt-12 sm:mt-16 border border-zinc-800 bg-[#161618] p-5 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
            <Award className="h-4 w-4" />
            <span>GLOBAL 6-HOUR ULTRASKATE BENCHMARKS</span>
          </div>
          <h2 className="mt-2 text-xl sm:text-2xl font-black italic uppercase text-white">
            {pick(
              "全球 LDP 6 小時指標賽事紀錄參考",
              "Global LDP 6-Hour Ultraskate Benchmarks"
            )}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400">
            {pick(
              "國際長板距離耐力協會（SkateIDSA）近年 6 小時指標賽事最高完賽里程參考，作為台灣玩家突破自我極限的目標基準：",
              "Recent top 6-hour distances from SkateIDSA-sanctioned Ultraskate events worldwide as target benchmarks for Taiwan riders:"
            )}
          </p>

          <div className="mt-6 overflow-x-auto border border-zinc-800">
            <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#111111] text-zinc-400 uppercase">
                  <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    {pick("EVENT / 國際賽事", "EVENT")}
                  </th>
                  <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    {pick("ATHLETE / 紀錄選手", "ATHLETE")}
                  </th>
                  <th className="py-3.5 px-4 sm:px-5 text-right text-[#CCFF00] whitespace-nowrap">
                    {pick("6HR DISTANCE / 里程", "6HR DISTANCE")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {GLOBAL_6HR_BENCHMARKS.map((record, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/30 transition">
                    <td className="py-3.5 px-4 sm:px-5 font-bold text-zinc-200 whitespace-nowrap">
                      {record.event}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-zinc-300 whitespace-nowrap">
                      {record.athlete}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-right font-black text-[#CCFF00] whitespace-nowrap">
                      {record.mileage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}