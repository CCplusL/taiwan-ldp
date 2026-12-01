import React from "react";
import { Link } from "react-router";
import { Camera, ArrowUpRight, ArrowLeft } from "lucide-react";
import { GALLERY_ALBUMS } from "../data/tourData";

export default function GalleryPage() {
  const albums = GALLERY_ALBUMS || [];

  // 檢查是否為有效的 SmugMug 幻燈片與相簿網址（排除空字串與示範佔位字樣）
  const isValidEmbed = (url) => Boolean(url && !url.includes("KEY"));
  const isValidLink = (url) => Boolean(url && !url.includes("你的"));

  return (
    <div className="min-h-screen bg-[#111111] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* 返回首頁與頁面標題 */}
        <div className="mb-10 border-b border-zinc-800 pb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-zinc-400 transition hover:text-[#CCFF00]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO HOME / 返回首頁</span>
          </Link>

          <div className="mt-5 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-[#CCFF00]">
            <Camera className="h-4 w-4" />
            <span>/// OFFICIAL MEDIA ARCHIVE • SMUGMUG</span>
          </div>
          <h1 className="mt-2 text-3xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
            賽事影像紀實與歷屆相簿
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            完整收錄 Taiwan LDP 各場賽事與長距離巡航的現場紀錄。點擊相簿右下角連結可直接前往 SmugMug 瀏覽與下載高畫質原圖。
          </p>
        </div>

        {/* 3 欄等大網格（電腦版一排 3 格，往下支援無限新增活動） */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {albums.map((album, idx) => (
            <div
              key={album.id || idx}
              className="flex flex-col border border-zinc-800 bg-[#18181B] transition hover:border-[#CCFF00]/70"
            >
              {/* 上半部：SmugMug 幻燈片或預留佔位框（統一 4:3 比例） */}
              <div className="relative aspect-[4/3] w-full bg-black">
                {isValidEmbed(album.smugmugEmbedUrl) ? (
                  <iframe
                    src={album.smugmugEmbedUrl}
                    title={album.title}
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(#27272A_1px,transparent_1px)] [background-size:14px_14px] p-6 text-center font-mono">
                    <span className="border border-zinc-700 bg-[#111111] px-3 py-1 text-xs font-black tracking-widest text-zinc-500">
                      /// UPCOMING GALLERY
                    </span>
                    <span className="mt-2 text-[11px] text-zinc-600">
                      影像整理上傳中
                    </span>
                  </div>
                )}
              </div>

              {/* 下半部：活動編號、標題與 SmugMug 完整相簿按鈕 */}
              <div className="flex flex-1 flex-col justify-between gap-3 border-t border-zinc-800 bg-[#141416] p-4">
                <div>
                  <div className="font-mono text-[10px] font-black tracking-wider text-[#CCFF00]">
                    {album.tag || `EVENT // ${String(idx + 1).padStart(2, "0")}`}
                  </div>
                  <h2 className="mt-1 line-clamp-2 text-base font-black text-white">
                    {album.title}
                  </h2>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 font-mono">
                  <span className="text-[10px] font-bold text-zinc-500">
                    SMUGMUG ARCHIVE
                  </span>

                  {isValidLink(album.smugmugAlbumUrl) ? (
                    <a
                      href={album.smugmugAlbumUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 bg-[#CCFF00] px-2.5 py-1 text-[11px] font-black uppercase text-[#111111] transition hover:bg-white"
                    >
                      <span>開啟相簿</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-bold text-zinc-600">
                      即將公開
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}