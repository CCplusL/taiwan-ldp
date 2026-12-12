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
} from "lucide-react";
import {
  SEASON_STANDINGS,
  GLOBAL_6HR_BENCHMARKS,
  IDSA_DIVISIONS,
} from "../data/tourData";
import { useLanguage } from "../context/LanguageContext";

// ★ 1. 貼上你「另存為 Google 試算表」後「發布到網路 (.csv)」的公開連結
const NIAOZUITAN_2026_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSzTdJHqx4n8uFtVqy3aa-bRc8vablz6hUoysjWfxiiSBbGn-h6dC9h6pyULg9V7tALdi7mHahsWmcA/pub?output=csv";

// ★ 2. 對應 tourData.js 裡鳥嘴潭 6HR 的 event key（請確認是否為 "nzt6hr"）
const NZT_EVENT_KEY = "nzt6hr";

// 簡易 CSV 解析器（免額外安裝套件，支援雙引號與逗號）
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

export default function StandingsPage() {
  const availableYears = Object.keys(SEASON_STANDINGS).sort((a, b) => Number(b) - Number(a));
  const [selectedYear, setSelectedYear] = useState(availableYears[0] || "2026");
  const [selectedDiscipline, setSelectedDiscipline] = useState("ALL");
  const [selectedAge, setSelectedAge] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("distance"); // distance | eventsCount | hours
  const [sheetRiders, setSheetRiders] = useState([]);
  const [isLoadingSheet, setIsLoadingSheet] = useState(false);

  const { lang, pick } = useLanguage();
  const seasonData = SEASON_STANDINGS[selectedYear];

  // 從 Google Sheets 讀取 2026 鳥嘴潭 6HR 成績
  useEffect(() => {
    if (selectedYear !== "2026" || !NIAOZUITAN_2026_CSV_URL) return;

    let isMounted = true;
    setIsLoadingSheet(true);

    fetch(NIAOZUITAN_2026_CSV_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.text();
      })
      .then((csvText) => {
        if (!isMounted) return;
        const rows = parseCSV(csvText);
        const mapped = rows
          .filter((r) => r["Last name"] || r["First name"])
          .map((r) => {
            const fullName = `${(r["Last name"] || "").trim()}${(r["First name"] || "").trim()}`;
            const km = parseFloat(r["Distance(Team name 2)"]) || 0;
            // 統一組別格式對應 IDSA_DIVISIONS（例如 Push-Open -> PUSH-OPEN 或保留原值）
            const rawDisc = (r["Discipline(Distance)"] || "Push-Open").trim();
            return {
              name: fullName,
              city: (r["Country(Team name)"] || "").trim(),
              discipline: rawDisc,
              gender: (r["Gender"] || "").trim(),
              ageCategory: (r["Age Category"] || "").trim(),
              totalHours: km > 0 ? 6 : 0,
              totalTimeText: km > 0 ? "06:00:00" : "-",
              results: {
                [NZT_EVENT_KEY]: km,
              },
            };
          });

        localStorage.setItem("ldp_2026_nzt_cache", JSON.stringify(mapped));
        setSheetRiders(mapped);
      })
      .catch(() => {
        const cached = localStorage.getItem("ldp_2026_nzt_cache");
        if (cached && isMounted) {
          setSheetRiders(JSON.parse(cached));
        }
      })
      .finally(() => {
        if (isMounted) setIsLoadingSheet(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedYear]);

  // 合併 tourData.js 靜態資料與 Google Sheets 動態資料（同名選手自動累加各站里程）
  const mergedRiders = useMemo(() => {
    const baseRiders = seasonData?.riders || [];
    if (selectedYear !== "2026" || sheetRiders.length === 0) {
      return baseRiders;
    }

    const riderMap = new Map();
    baseRiders.forEach((r) => {
      riderMap.set(r.name, { ...r, results: { ...(r.results || {}) } });
    });

    sheetRiders.forEach((sr) => {
      if (riderMap.has(sr.name)) {
        const existing = riderMap.get(sr.name);
        riderMap.set(sr.name, {
          ...existing,
          city: sr.city || existing.city,
          ageCategory: sr.ageCategory || existing.ageCategory,
          results: {
            ...existing.results,
            ...sr.results,
          },
        });
      } else {
        riderMap.set(sr.name, sr);
      }
    });

    return Array.from(riderMap.values());
  }, [seasonData, selectedYear, sheetRiders]);

  // 計算每個推進組別的人數統計
  const disciplineCounts = useMemo(() => {
    const counts = { ALL: mergedRiders.length };
    IDSA_DIVISIONS.disciplines.forEach((d) => {
      counts[d.code] = mergedRiders.filter(
        (r) => r.discipline.toLowerCase() === d.code.toLowerCase()
      ).length;
    });
    return counts;
  }, [mergedRiders]);

  // 計算累積里程、篩選與排序
  const processedRiders = useMemo(() => {
    return mergedRiders
      .map((rider) => {
        const eventValues = Object.values(rider.results || {});
        const totalDistance = eventValues.reduce((sum, km) => sum + (Number(km) || 0), 0);
        const eventsCompleted = eventValues.filter(
          (km) => km !== null && km !== undefined && km > 0
        ).length;
        return {
          ...rider,
          totalDistance,
          eventsCompleted,
        };
      })
      .filter((rider) => {
        const matchDiscipline =
          selectedDiscipline === "ALL" ||
          rider.discipline.toLowerCase() === selectedDiscipline.toLowerCase();
        const matchAge = selectedAge === "ALL" || rider.ageCategory === selectedAge;
        const matchSearch =
          rider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (rider.city && rider.city.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchDiscipline && matchAge && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === "eventsCount") {
          return b.eventsCompleted - a.eventsCompleted || b.totalDistance - a.totalDistance;
        }
        if (sortBy === "hours") {
          return b.totalHours - a.totalHours || b.totalDistance - a.totalDistance;
        }
        return b.totalDistance - a.totalDistance;
      });
  }, [mergedRiders, selectedDiscipline, selectedAge, searchQuery, sortBy]);

  const topThree = processedRiders.slice(0, 3);

  const disciplineOptions = [
    { code: "ALL", label: pick("全部組別", "ALL DIVISIONS") },
    ...IDSA_DIVISIONS.disciplines.map((d) => ({
      code: d.code,
      label: pick(
        d.label.replace(" / 純滑行", "").replace(" / Paddle Only", "").replace(" / Paddle Push", ""),
        d.code
      ),
    })),
  ];

  return (
    <div className="bg-[#111111] pb-24 text-[#F5F5F0]">
      {/* 頂部街頭標題區 */}
      <section className="border-b border-zinc-800 bg-[#161618] pt-10 pb-14 bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-zinc-400 hover:text-[#CCFF00] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            {pick("BACK TO HOME / 返回聯盟首頁", "BACK TO HOME")}
          </Link>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-black uppercase tracking-widest">
                <span className="inline-flex items-center gap-1.5 text-[#CCFF00]">
                  <Trophy className="h-4 w-4" />
                  SKATEIDSA SANCTIONED STANDINGS
                </span>
                <span className="border border-[#CCFF00]/40 bg-[#CCFF00]/10 px-2 py-0.5 text-[10px] text-[#CCFF00]">
                  FINAL RESULTS • 2026.12.12 UPDATED
                </span>
              </div>
              <h1 className="mt-2 text-3xl font-black italic tracking-tight text-white sm:text-5xl uppercase">
                {selectedYear}{" "}
                <span className="bg-[#CCFF00] text-[#111111] px-2 not-italic">
                  {pick("排行榜", "STANDINGS")}
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 bg-[#111111]/90 p-3.5 border-l-4 border-[#CCFF00]">
                {pick(seasonData.subtitle, seasonData.enSubtitle)}
              </p>
            </div>

            {isLoadingSheet && (
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#CCFF00]">
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                <span>SYNCING GOOGLE SHEETS...</span>
              </div>
            )}
          </div>

          {/* SkateIDSA 推進組別 (Discipline) 頁籤 */}
          <div className="mt-8 flex flex-wrap gap-2.5 font-mono">
            {disciplineOptions.map((item) => {
              const isActive = selectedDiscipline === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedDiscipline(item.code)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-black transition cursor-pointer ${
                    isActive
                      ? "bg-[#CCFF00] text-[#111111] shadow-[3px_3px_0px_#3F3F46]"
                      : "border border-zinc-800 bg-[#111111] text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00]"
                  }`}
                >
                  <span>{item.label}</span>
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

      {/* 搜尋、年齡分級、排序與年度控制列 */}
      <section className="mx-auto max-w-6xl px-6 pt-10">
        {/* ==================== 前三名頒獎台卡片 (Top 3 Podium) ==================== */}
        {topThree.length > 0 && (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
            {topThree.map((rider, idx) => {
              const rank = idx + 1;
              const isFirst = rank === 1;
              return (
                <div
                  key={rider.name}
                  className={`relative border p-5 transition ${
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

                  <div className="mt-4 flex items-baseline justify-between">
                    <div>
                      <div className="font-sans text-xl font-black text-white">
                        {rider.name}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-500">
                        {rider.city || "Taiwan"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-[#CCFF00]">
                        {rider.totalDistance.toFixed(2)}
                      </div>
                      <div className="text-[10px] font-bold text-zinc-400">
                        TOTAL KM ({rider.eventsCompleted} {pick("站", "STAGES")})
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-zinc-800 bg-[#161618] p-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
            {/* 搜尋選手 */}
            <div className="relative flex-1 max-w-xs font-mono">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pick("搜尋選手姓名或城市...", "Search rider or city...")}
                className="w-full border border-zinc-700 bg-[#111111] py-2 pl-10 pr-4 text-xs text-white placeholder-zinc-500 focus:border-[#CCFF00] focus:outline-none"
              />
            </div>

            {/* SkateIDSA 年齡分級篩選 */}
            <div className="flex items-center gap-2 font-mono">
              <span className="text-xs text-zinc-500">
                {pick("年齡組", "AGE")}
              </span>
              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                className="border border-zinc-700 bg-[#111111] px-3 py-2 text-xs font-bold text-white focus:border-[#CCFF00] focus:outline-none"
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
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-zinc-500 mr-1">{pick("排序", "SORT")}</span>
            <button
              type="button"
              onClick={() => setSortBy("distance")}
              className={`inline-flex items-center gap-1.5 px-3 py-2 font-bold transition cursor-pointer ${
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
              className={`inline-flex items-center gap-1.5 px-3 py-2 font-bold transition cursor-pointer ${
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
              className={`inline-flex items-center gap-1.5 px-3 py-2 font-bold transition cursor-pointer ${
                sortBy === "hours"
                  ? "bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]"
                  : "border border-zinc-800 bg-[#111111] text-zinc-400 hover:text-white"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {pick("總時間", "HOURS")}
            </button>

            <div className="flex items-center gap-2 pl-2 border-l border-zinc-800">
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

        {/* ==================== 排行榜主表格 ==================== */}
        <div className="mt-6 overflow-hidden border border-zinc-800 bg-[#161618]">
          {processedRiders.length === 0 ? (
            <div className="py-20 px-6 text-center">
              <Calendar className="mx-auto h-10 w-10 text-[#CCFF00] mb-4" />
              <h3 className="text-xl font-black italic text-white uppercase">
                {pick(
                  `${selectedYear} 賽季尚未登錄完賽成績`,
                  `${selectedYear} SEASON • NO FINISHER RECORDS YET`
                )}
              </h3>
              <p className="mt-2 max-w-lg mx-auto text-sm text-zinc-400 leading-relaxed">
                {pick(
                  "2026 / 12 / 12「鳥嘴潭 LDP 6HR 自助耐力挑戰賽」完賽並依 SkateIDSA 規範結算後，選手的組別、年齡層、發光完賽進度圓點與累積里程將正式登錄於此。",
                  "Official divisions, age categories, glowing completion dots, and cumulative mileage will be logged here following the 2026/12/12 Niaozuitan LDP 6HR Challenge under SkateIDSA rules."
                )}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#1E1E22] text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <th className="py-4 px-5 w-20">RANK</th>
                    <th className="py-4 px-5">RIDER</th>
                    <th className="py-4 px-5">IDSA DIVISION</th>
                    <th className="py-4 px-5 text-right text-[#CCFF00]">TOTAL KM</th>
                    <th className="py-4 px-5 text-center">EVENTS</th>
                    <th className="py-4 px-5 text-right">HOURS</th>
                    {seasonData.events.map((ev) => (
                      <th key={ev.key} className="py-4 px-5 text-right border-l border-zinc-800/80">
                        <span className="block text-[10px] text-[#CCFF00]">{ev.code}</span>
                        <span className="font-sans text-[11px] font-bold text-zinc-300">
                          {pick(ev.label, ev.enLabel)}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {processedRiders.map((rider, index) => {
                    const rank = index + 1;
                    return (
                      <tr key={rider.name} className="hover:bg-zinc-800/40 transition">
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

                        <td className="py-4 px-5 font-sans">
                          <div className="flex items-center gap-2.5">
                            <span className="font-black text-white text-base">
                              {rider.name}
                            </span>
                            {rider.city && (
                              <span className="text-xs font-mono text-zinc-500">
                                {rider.city}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-4 px-5">
                          <span className="border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-bold text-[#CCFF00]">
                            {rider.discipline} ({rider.ageCategory})
                          </span>
                        </td>

                        <td className="py-4 px-5 text-right font-black text-base text-[#CCFF00]">
                          {rider.totalDistance.toFixed(2)} <span className="text-xs font-bold">KM</span>
                        </td>

                        <td className="py-4 px-5 text-center font-bold text-zinc-200">
                          {rider.eventsCompleted} / {seasonData.events.length}
                        </td>

                        <td className="py-4 px-5 text-right text-xs text-zinc-400">
                          {rider.totalTimeText}
                        </td>

                        {seasonData.events.map((ev) => {
                          const km = rider.results?.[ev.key];
                          return (
                            <td
                              key={ev.key}
                              className="py-4 px-5 text-right border-l border-zinc-800/60 text-xs"
                            >
                              {km !== null && km !== undefined && km > 0 ? (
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

        {/* ==================== 全球 LDP Ultraskate 6HR 指標紀錄參考 ==================== */}
        <div className="mt-16 border border-zinc-800 bg-[#161618] p-8">
          <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
            <Award className="h-4 w-4" />
            <span>GLOBAL 6-HOUR ULTRASKATE BENCHMARKS</span>
          </div>
          <h2 className="mt-2 text-2xl font-black italic uppercase text-white">
            {pick(
              "全球 LDP 6 小時指標賽事紀錄參考",
              "Global LDP 6-Hour Ultraskate Benchmarks"
            )}
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            {pick(
              "國際長板距離耐力協會（SkateIDSA）近年 6 小時指標賽事最高完賽里程參考，作為台灣玩家突破自我極限的目標基準：",
              "Recent top 6-hour distances from SkateIDSA-sanctioned Ultraskate events worldwide as target benchmarks for Taiwan riders:"
            )}
          </p>

          <div className="mt-6 overflow-x-auto border border-zinc-800">
            <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#111111] text-zinc-400 uppercase">
                  <th className="py-3.5 px-5">{pick("EVENT / 國際賽事", "EVENT")}</th>
                  <th className="py-3.5 px-5">{pick("ATHLETE / 紀錄選手", "ATHLETE")}</th>
                  <th className="py-3.5 px-5 text-right text-[#CCFF00]">
                    {pick("6HR DISTANCE / 里程", "6HR DISTANCE")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {GLOBAL_6HR_BENCHMARKS.map((record, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/30 transition">
                    <td className="py-3.5 px-5 font-bold text-zinc-200">{record.event}</td>
                    <td className="py-3.5 px-5 text-zinc-300">{record.athlete}</td>
                    <td className="py-3.5 px-5 text-right font-black text-[#CCFF00]">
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