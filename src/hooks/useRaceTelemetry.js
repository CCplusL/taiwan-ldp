import { useState, useEffect, useCallback, useRef } from "react";
import { getRacePhase, selectFocusRace, readTelemetry } from "../data/raceRuntime";

export function useRaceClock(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);
  return now;
}

export function useRaceTelemetry(races, now) {
  const race = selectFocusRace(races, now);
  const phase = getRacePhase(race, now);
  const raceId = race?.id || "";
  const url = phase === "LIVE" ? race?.liveApiUrl || "" : "";
  const key = url ? JSON.stringify([raceId, url]) : "";
  const [snapshot, setSnapshot] = useState({key: "", rows: [], status: "WAITING", updatedAt: null});
  const [busy, setBusy] = useState(false);
  const [nextSync, setNextSync] = useState(0);
  const triggerRef = useRef(null);

  useEffect(() => {
    let disposed = false;
    let controller = null;
    let timer = null;
    setSnapshot({key, rows: [], status: "WAITING", updatedAt: null});
    setBusy(false);
    setNextSync(0);
    if (!key) {
      triggerRef.current = null;
      return;
    }
    async function fetchBoard() {
      if (disposed || controller) return;
      clearTimeout(timer);
      setNextSync(0);
      controller = new AbortController();
      const activeController = controller;
      const timeout = setTimeout(() => activeController.abort(), 12000);
      setBusy(true);
      try {
        const response = await fetch(url, {signal: activeController.signal});
        if (!response.ok) throw new Error("Telemetry fetch failed");
        const rows = readTelemetry(await response.json(), raceId);
        if (!disposed) setSnapshot({key, rows, status: "READY", updatedAt: Date.now()});
      } catch {
        if (!disposed) setSnapshot({key, rows: [], status: "ERROR", updatedAt: null});
      } finally {
        clearTimeout(timeout);
        controller = null;
        if (!disposed) {
          setBusy(false);
          setNextSync(Date.now() + 30000);
          timer = setTimeout(fetchBoard, 30000);
        }
      }
    }
    triggerRef.current = fetchBoard;
    fetchBoard();
    return () => {
      disposed = true;
      triggerRef.current = null;
      clearTimeout(timer);
      controller?.abort();
    };
  }, [key, raceId, url]);

  const refresh = useCallback(() => triggerRef.current?.(), []);
  const current = key && snapshot.key === key ? snapshot : null;
  const status = !race ? "WAITING" : phase !== "LIVE" ? phase : !key ? "NO_FEED" : current?.status || "WAITING";
  return {
    race, phase, status, enabled: Boolean(key), rows: current?.rows || [],
    updatedAt: current?.updatedAt || null, isRefreshing: Boolean(key) && busy, refresh,
    countdown: key && nextSync ? Math.max(0, Math.ceil((nextSync - now) / 1000)) : 0,
  };
}

export function telemetryStatusText(board, pick) {
  if (board.status === "READY") return (pick("已同步", "SYNCED") + " • " + new Date(board.updatedAt).toLocaleTimeString());
  if (board.status === "ERROR") return pick("同步失敗，暫無即時成績", "SYNC ERROR • NO LIVE RESULTS");
  if (board.status === "NO_FEED") return pick("本場即時資料尚未接通", "EVENT LIVE FEED NOT CONFIGURED");
  if (board.status === "COMPLETED") return pick("已完賽，請查看官方成績", "COMPLETED • OFFICIAL RESULTS");
  if (board.status === "ENDED") return pick("賽事時段已結束，待正式結算", "EVENT ENDED • RESULTS PENDING");
  if (board.status === "PREPARING") return pick("賽事籌備中，待日期公告", "DATE TBA • PREPARING");
  if (board.status === "UPCOMING") return pick("賽事尚未開始", "EVENT NOT STARTED");
  return pick("等待首次同步", "WAITING FOR SYNC");
}
