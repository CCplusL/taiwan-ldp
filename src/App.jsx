import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { ArrowUpRight, X } from "lucide-react";
import { ORG_CONFIG, TOUR_STOPS } from "./data/tourData";
import HomePage from "./pages/HomePage";
import RaceDetailPage from "./pages/RaceDetailPage";
import StandingsPage from "./pages/StandingsPage";
import GalleryPage from "./pages/GalleryPage";

export default function App() {
  const openRaces = TOUR_STOPS.filter((stop) => stop.status === "OPEN");
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#111111] text-[#F5F5F0] font-sans antialiased selection:bg-[#CCFF00] selection:text-[#111111]">
        {/* 頂部街頭塗鴉風標語條 */}
        <div className="bg-[#CCFF00] text-[#111111] px-4 py-1.5 text-[11px] font-mono font-black tracking-widest uppercase flex justify-between items-center border-b-2 border-[#111111]">
          <span>/// PUSH HARD. PUMP FOREVER. — TAIWAN LDP</span>
          <span className="hidden sm:inline">2026 SEASON // NIAOZUITAN 6HR</span>
        </div>

        {/* 全站共用街頭導覽列 */}
        <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#111111]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center bg-[#CCFF00] text-sm font-black italic tracking-tighter text-[#111111] -rotate-3 group-hover:rotate-0 transition-transform">
                LDP
              </div>
              <div>
                <div className="text-base font-black italic tracking-tight text-white uppercase">
                  {ORG_CONFIG.brandShort}
                </div>
                <div className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                  Distance Skateboarding TW
                </div>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-xs font-mono font-bold tracking-wider uppercase text-zinc-300">
              <Link to="/" className="hover:text-[#CCFF00] transition">
                [ 01. 聯盟總覽 ]
              </Link>
              <Link to="/races/nzt-6hr-2026" className="hover:text-[#CCFF00] transition">
                [ 02. 2026 鳥嘴潭 6HR ]
              </Link>
              <a href="/#leaderboard" className="hover:text-[#CCFF00] transition flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#CCFF00] animate-ping" />
                [ 03. 即時成績 ]
              </a>
              <Link to="/standings" className="hover:text-[#CCFF00] transition">
                [ 04. 2026 排行榜 ]
              </Link>
              <Link to="/gallery" className="hover:text-[#CCFF00] transition">
                [ 05. 賽事相簿 ]
              </Link>
            </nav>

            {openRaces.length === 1 ? (
              <a
                href={openRaces[0].registrationUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#CCFF00] px-5 py-2.5 text-xs font-mono font-black uppercase tracking-wider text-[#111111] hover:bg-white transition shadow-[3px_3px_0px_#3F3F46]"
              >
                ENTRY / 報名 →
              </a>
            ) : (
              <button
                onClick={() => setIsEntryModalOpen(true)}
                className="bg-[#CCFF00] px-5 py-2.5 text-xs font-mono font-black uppercase tracking-wider text-[#111111] hover:bg-white transition shadow-[3px_3px_0px_#3F3F46] cursor-pointer"
              >
                ENTRY / 選擇場次 ({openRaces.length})
              </button>
            )}
          </div>

          {/* 手機版專屬分頁導覽列 */}
          <div className="flex items-center gap-4 overflow-x-auto border-t border-zinc-800 bg-[#111111] px-6 py-2.5 font-mono text-xs font-bold md:hidden whitespace-nowrap">
            <Link to="/" className="text-zinc-300 hover:text-[#CCFF00]">
              [ 01. 賽事總覽 ]
            </Link>
            <Link to="/races/nzt-6hr-2026" className="text-[#CCFF00]">
              [ 02. 鳥嘴潭 6HR ]
            </Link>
            <Link to="/standings" className="text-zinc-300 hover:text-[#CCFF00]">
              [ 03. 2026 排行榜 ]
            </Link>
            <Link to="/gallery" className="text-zinc-300 hover:text-[#CCFF00]">
              [ 04. 賽事相簿 ]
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
                    選擇欲報名的賽事場次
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
                {openRaces.map((race) => (
                  <a
                    key={race.id}
                    href={race.registrationUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsEntryModalOpen(false)}
                    className="block border border-zinc-700 bg-[#111111] p-4 hover:border-[#CCFF00] transition group"
                  >
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                      <span>{race.stopCode}</span>
                      <span className="text-[#CCFF00]">{race.date}</span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-lg font-black text-white group-hover:text-[#CCFF00] transition">
                        {race.title}
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-[#CCFF00] shrink-0" />
                    </div>
                    <div className="mt-1 font-mono text-xs text-zinc-500">
                      {race.distanceSpec}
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
            <Route path="/standings" element={<StandingsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
          </Routes>
        </main>

        {/* 全站共用街頭頁尾 */}
        <footer className="border-t border-zinc-800 bg-[#0A0A0A] py-10 text-xs font-mono text-zinc-500">
          <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="font-bold text-zinc-300">
              © 2026 {ORG_CONFIG.brandEn} // BUILT FOR THE STREETS & ASPHALT
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {/* FB 社團圖示連結 */}
              {ORG_CONFIG.social?.facebookGroup && (
                <a
                  href={ORG_CONFIG.social.facebookGroup}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook Group"
                  title="FB 社團"
                  className="inline-flex items-center gap-1.5 border border-zinc-800 bg-[#141416] px-2.5 py-1.5 text-zinc-300 hover:border-[#CCFF00] hover:text-[#CCFF00] transition"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  <span className="font-bold">FB</span>
                </a>
              )}

              {/* IG 圖示連結 */}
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

              <Link to="/standings" className="hover:text-[#CCFF00] transition">
                2026 STANDINGS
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
    </BrowserRouter>
  );
}