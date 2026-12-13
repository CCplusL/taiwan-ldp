import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  Search,
  Trophy,
  Route,
  Clock,
  Globe,
  ArrowLeft,
  CalendarClock,
  Award,
} from "lucide-react";
import { SEASON_STANDINGS, GLOBAL_6HR_BENCHMARKS } from "../data/tourData";

const DISCIPLINE_LABELS = {
  ALL: "全部組別",
  "Push-Open": "Push-Open (男子)",
  "Push-Women": "Push-Women (女子)",
  SUP: "SUP (純划槳)",
  "SUP+": "SUP+ (划槳+滑行)",
};

export default function StandingsPage() {
  const availableYears = Object.keys(SEASON_STANDINGS).sort((a, b) => Number(b) - Number(a));
  const [selectedYear, setSelectedYear] = useState(availableYears[0] || "2026");
  const [selectedDiscipline, setSelectedDiscipline] = useState("ALL");
  const [selectedAge, setSelectedAge] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("distance"); // "distance" | "stops" | "time"

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentSeason = SEASON_STANDINGS[selectedYear];
  const allRiders = currentSeason?.riders || [];

  // 計算每位選手的累積數據
  const enrichedRiders = allRiders.map((rider) => {
    const totalDistance = currentSeason.events.reduce(
      (sum, ev) => sum + (Number(rider.results?.[ev.key]) || 0),
      0
    );
    const completedCount = currentSeason.events.filter(
      (ev) => (Number(rider.results?.[ev.key]) || 0) > 0
    ).length;

    return {
      ...rider,
      totalDistance,
      completedCount,
    };
  });

  // 計算各 Discipline 組別人數
  const getDisciplineCount = (disc) => {
    if (disc === "ALL") return enrichedRiders.length;
    return enrichedRiders.filter((r) => r.discipline === disc).length;
  };

  // 篩選與排序
  const filteredAndSortedRiders = enrichedRiders
    .filter((rider) => {
      const matchDisc = selectedDiscipline === "ALL" || rider.discipline === selectedDiscipline;
      const matchAge = selectedAge === "ALL" || rider.ageCategory === selectedAge;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        rider.name.toLowerCase().includes(q) ||
        (rider.city && rider.city.toLowerCase().includes(q));
      return matchDisc && matchAge && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "stops") {
        if (b.completedCount !== a.completedCount) return b.completedCount - a.completedCount;
        return b.totalDistance - a.totalDistance;
      }
      if (sortBy === "time") {
        return (b.totalHours || 0) - (a.totalHours || 0);
      }
      if (b.totalDistance !== a.totalDistance) return b.totalDistance - a.totalDistance;
      return b.completedCount - a.completedCount;
    });

  return (
    <div className="bg-[#111111] pb-24 text-[#F5F5F0]">
      {/* ==================== 頂部標題區 ==================== */}
      <section className="border-b border-zinc-800 bg-[#161618] pt-10 pb-12 bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-zinc-400 hover:text-[#CCFF00] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            BACK TO HOME / 返回聯盟首頁
          </Link>

          <div className="mt-6 flex items-baseline gap-3">
            <h1 className="text-4xl sm:text-5xl font-black italic tracking-tight text-white uppercase">
              {selectedYear}{" "}
              <span className="bg-[#CCFF00] px-2.5 py-0.5 not-italic text-[#111111]">
                排行榜
              </span>
            </h1>
          </div>

          <p className="mt-5 text-sm sm:text-base text-zinc-300 bg-[#111111]/90 px-4 py-3 border-l-4 border-[#CCFF00] max-w-3xl">
            {currentSeason.subtitle}
          </p>

          {/* IDSA 官方推進組別切換標籤（含人數徽章） */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 font-mono">
            {currentSeason.disciplines.map((disc) => {
              const isActive = selectedDiscipline === disc;
              return (
                <button
                  key={disc}
                  onClick={() => setSelectedDiscipline(disc)}
                  className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-black transition cursor-pointer ${
                    isActive
                      ? "border-[#CCFF00] bg-[#CCFF00]/15 text-[#CCFF00] shadow-[3px_3px_0px_#CCFF00]"
                      : "border-zinc-800 bg-[#18181B] text-zinc-400 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  <span>{DISCIPLINE_LABELS[disc] || disc}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[11px] ${
                      isActive ? "bg-[#CCFF00] text-[#111111]" : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    {getDisciplineCount(disc)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 排行榜主看板（搜尋、年齡篩選、排序、發光進度條） ==================== */}
      <section className="mx-auto max-w-6xl px-6 pt-10 space-y-16">
        <div className="border border-zinc-800 bg-[#161618] shadow-[6px_6px_0px_#27272A]">
          {/* 控制工具列 */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-zinc-800 bg-[#1A1A1D] p-5">
            {/* 左側搜尋框 + 年齡層篩選 */}
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋選手姓名或城市…"
                  className="w-full border border-zinc-700 bg-[#111111] py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-[#CCFF00] focus:outline-none"
                />
              </div>

              {/* IDSA 年齡分級下拉選單 */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-zinc-500 font-bold shrink-0">年齡組</span>
                <select
                  value={selectedAge}
                  onChange={(e) => setSelectedAge(e.target.value)}
                  className="border border-zinc-700 bg-[#111111] px-3 py-2 font-black text-white focus:border-[#CCFF00] focus:outline-none cursor-pointer"
                >
                  {currentSeason.ageCategories.map((age) => (
                    <option key={age} value={age}>
                      {age === "ALL" ? "全部年齡 (ALL)" : `${age} 歲`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 右側排序按鈕組 + 年度下拉 */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-zinc-500 font-bold mr-1">排序</span>

              <button
                onClick={() => setSortBy("distance")}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-bold transition cursor-pointer ${
                  sortBy === "distance"
                    ? "border-[#CCFF00] bg-[#CCFF00]/15 text-[#CCFF00]"
                    : "border-zinc-800 bg-[#111111] text-zinc-400 hover:text-white"
                }`}
              >
                <Trophy className="h-3.5 w-3.5" />
                <span>累積里程</span>
              </button>

              <button
                onClick={() => setSortBy("stops")}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-bold transition cursor-pointer ${
                  sortBy === "stops"
                    ? "border-[#CCFF00] bg-[#CCFF00]/15 text-[#CCFF00]"
                    : "border-zinc-800 bg-[#111111] text-zinc-400 hover:text-white"
                }`}
              >
                <Route className="h-3.5 w-3.5" />
                <span>完賽場數</span>
              </button>

              <button
                onClick={() => setSortBy("time")}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-bold transition cursor-pointer ${
                  sortBy === "time"
                    ? "border-[#CCFF00] bg-[#CCFF00]/15 text-[#CCFF00]"
                    : "border-zinc-800 bg-[#111111] text-zinc-400 hover:text-white"
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>總時間</span>
              </button>

              <div className="flex items-center gap-2 ml-1 pl-3 border-l border-zinc-800">
                <span className="text-zinc-500 font-bold">年度</span>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="border border-zinc-700 bg-[#111111] px-3 py-2 font-black text-white focus:border-[#CCFF00] focus:outline-none cursor-pointer"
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

          {/* 排行榜數據表格 */}
          {filteredAndSortedRiders.length === 0 ? (
            <div className="p-12 sm:p-16 text-center">
              <CalendarClock className="h-10 w-10 text-[#CCFF00] mx-auto mb-3 opacity-85" />
              <h3 className="text-lg sm:text-xl font-black text-white">
                {allRiders.length === 0
                  ? `${selectedYear} 賽季尚未登錄完賽成績`
                  : "找不到符合篩選條件的選手"}
              </h3>
              <p className="mt-2 max-w-lg mx-auto text-sm text-zinc-400 leading-relaxed">
                {allRiders.length === 0
                  ? "2026 / 12 / 12「鳥嘴潭 LDP 6HR 自助耐力挑戰賽」完賽並依 SkateIDSA 規範結算後，選手的組別、年齡層、發光完賽進度圓點與累積里程將正式登錄於此。"
                  : "請嘗試切換其他 Discipline 組別、年齡分級或清除搜尋關鍵字。"}
              </p>
              {allRiders.length === 0 && (
                <div className="mt-6 flex flex-wrap justify-center gap-3 font-mono">
                  <Link
                    to="/races/nzt-6hr-2026"
                    className="inline-flex items-center gap-2 bg-[#CCFF00] px-5 py-3 text-xs font-black uppercase text-[#111111] hover:bg-white transition"
                  >
                    前往 2026 鳥嘴潭 6HR 報名卡位 →
                  </Link>
                  <a
                    href="/#leaderboard"
                    className="inline-flex items-center gap-2 border border-zinc-700 bg-[#111111] px-5 py-3 text-xs font-bold uppercase text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition"
                  >
                    查看比賽當日即時成績看板
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#141416] font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <th className="py-4 px-5 w-20 text-center">PLACE</th>
                    <th className="py-4 px-5">選手</th>
                    <th className="py-4 px-5">DISCIPLINE / 年齡</th>
                    <th className="py-4 px-5">完賽進度</th>
                    <th className="py-4 px-5 text-right">總時間</th>
                    <th className="py-4 px-5 text-right text-[#CCFF00]">累積里程</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {filteredAndSortedRiders.map((rider, index) => {
                    const place = `#${index + 1}`;
                    const isTop3 = index < 3;
                    const surname = rider.name ? rider.name.charAt(0) : "L";

                    return (
                      <tr
                        key={rider.name}
                        className={`hover:bg-zinc-800/40 transition ${
                          isTop3 ? "border-l-4 border-l-[#CCFF00]" : "border-l-4 border-l-transparent"
                        }`}
                      >
                        {/* IDSA Place 格式：#1, #2, #3... */}
                        <td className="py-4 px-5 text-center font-mono font-black text-base">
                          {isTop3 ? (
                            <span className="text-[#CCFF00]">{place}</span>
                          ) : (
                            <span className="text-zinc-500">{place}</span>
                          )}
                        </td>

                        {/* 姓氏圓形頭像 + 姓名與城市 */}
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#CCFF00]/50 bg-[#CCFF00]/10 font-black text-sm text-[#CCFF00]">
                              {surname}
                            </div>
                            <div>
                              <div className="font-black text-white text-base">
                                {rider.name}
                              </div>
                              <div className="text-xs text-zinc-500 mt-0.5">
                                {rider.city || "TAIWAN"}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* IDSA Discipline + Age Category */}
                        <td className="py-4 px-5 font-mono text-xs">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="bg-zinc-900 border border-zinc-700 px-2 py-0.5 font-black text-[#CCFF00]">
                              {rider.discipline}
                            </span>
                            <span className="bg-zinc-800 px-2 py-0.5 font-bold text-zinc-300">
                              {rider.ageCategory}
                            </span>
                          </div>
                          {rider.title && (
                            <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-zinc-400">
                              <Award className="h-3 w-3 text-[#CCFF00]" />
                              {rider.title}
                            </div>
                          )}
                        </td>

                        {/* 發光完賽進度圓點徽章 */}
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2">
                            {currentSeason.events.map((ev, idx) => {
                              const dist = Number(rider.results?.[ev.key]) || 0;
                              const isCompleted = dist > 0;
                              return (
                                <div key={ev.key} className="relative group">
                                  <div
                                    className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-black transition ${
                                      isCompleted
                                        ? "bg-[#CCFF00] text-[#111111] shadow-[0_0_12px_rgba(204,255,0,0.75)]"
                                        : "border border-zinc-700 bg-zinc-900 text-zinc-500"
                                    }`}
                                  >
                                    {idx + 1}
                                  </div>

                                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block whitespace-nowrap border border-zinc-700 bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow-lg z-20">
                                    {isCompleted
                                      ? `${ev.code} ${ev.label} • ${dist.toFixed(2)} KM`
                                      : `${ev.code} 尚未上傳成績`}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </td>

                        {/* 總時間 */}
                        <td className="py-4 px-5 text-right font-mono font-bold text-zinc-200">
                          {rider.totalTimeText || "—"}
                        </td>

                        {/* 累積里程 */}
                        <td className="py-4 px-5 text-right font-mono font-black text-base text-[#CCFF00]">
                          {rider.totalDistance.toFixed(2)} KM
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ==================== 全球 LDP Ultraskate 6HR 國際標竿 ==================== */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
            <Globe className="h-4 w-4" />
            <span>GLOBAL 6HR ULTRASKATE BENCHMARKS</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-black italic uppercase text-white">
            全球 LDP Ultraskate 6HR 國際標竿
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            收錄國際知名 6 小時長板耐力賽頂尖完賽里程，作為台灣長板耐力玩家挑戰自我極限的參考基準。
          </p>

          <div className="mt-6 overflow-hidden border border-zinc-800 bg-[#161618]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#1E1E22] text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <th className="py-4 px-6">EVENT / 國際賽事</th>
                    <th className="py-4 px-6">ATHLETE / 選手</th>
                    <th className="py-4 px-6 text-right">6HR MILEAGE / 里程</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-sm">
                  {GLOBAL_6HR_BENCHMARKS.map((item, idx) => (
                    <tr key={idx} className="hover:bg-zinc-800/40 transition">
                      <td className="py-4 px-6 text-zinc-300 font-sans font-medium">
                        {item.event}
                      </td>
                      <td className="py-4 px-6 font-sans font-black text-white">
                        {item.athlete}
                      </td>
                      <td className="py-4 px-6 text-right font-black text-[#CCFF00]">
                        {item.mileage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}