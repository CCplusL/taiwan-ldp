export function getRaceStart(race) {
  if (!race || race.dateConfirmed !== true || typeof race.targetTimestamp !== "string" || !race.targetTimestamp.trim()) return null;
  const timestamp = Date.parse(race.targetTimestamp);
  return Number.isFinite(timestamp) ? timestamp : null;
}

export function getRacePhase(race, now = Date.now()) {
  if (!race) return "PREPARING";
  if (race.status === "COMPLETED") return "COMPLETED";
  if (race.status !== "OPEN") return "PREPARING";
  const start = getRaceStart(race);
  const hours = Number(race.durationHours);
  if (start === null || !Number.isFinite(hours) || hours <= 0) return "PREPARING";
  if (now < start) return "UPCOMING";
  if (now < start + hours * 3600000) return "LIVE";
  return "ENDED"; // waiting for official results, not automatically certified completed
}

export function selectFocusRace(races, now = Date.now()) {
  return races.find(race => getRacePhase(race, now) === "LIVE")
    || races.find(race => race.status === "OPEN" && ["UPCOMING", "PREPARING"].includes(getRacePhase(race, now)))
    || races.find(race => getRacePhase(race, now) === "ENDED")
    || [...races].reverse().find(race => race.status === "COMPLETED")
    || races[0] || null;
}

export function canRegister(race, now = Date.now()) {
  return getRacePhase(race, now) === "UPCOMING" && Boolean(race?.registrationUrl);
}

export function getCountdown(race, now = Date.now()) {
  if (getRacePhase(race, now) !== "UPCOMING") return null;
  const seconds = Math.max(0, Math.ceil((getRaceStart(race) - now) / 1000));
  return {days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60};
}

export function readTelemetry(payload, raceId) {
  // The API must identify the race. Never silently use a legacy unscoped array.
  if (!raceId || !payload || payload.raceId !== raceId || !Array.isArray(payload.rows)) {
    throw new Error("Invalid or mismatched race telemetry");
  }
  if (!payload.rows.every(row => row && typeof row === "object" &&
    typeof row.name === "string" && typeof row.event === "string" &&
    row.bib != null && String(row.bib).trim() !== "" &&
    row.distance != null && String(row.distance).trim() !== "" &&
    Number.isFinite(Number(row.distance)) && Number(row.distance) >= 0)) {
    throw new Error("Invalid telemetry row");
  }
  return payload.rows.map(row => ({...row, bib: String(row.bib), distance: Number(row.distance)}));
}
