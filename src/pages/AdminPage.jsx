import React, { useState, useEffect } from "react";

// 你的 Google Apps Script 網址
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby3Mg70DJEc6ZZsnkZyegHcI6ytzSDLBVOaUqIJY9qrXIkA_mh1m6yuA5oG-6PLqDr2/exec";

// 預設站點代碼選項（對齊 ESP32 機台代碼）
const STATION_CODE_OPTIONS = ["CP1", "CP2", "CP3", "CP4", "CP5", "FINISH"];

export default function AdminPage() {
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // 對應 Settings 分頁 (B2~B8)
  const [settings, setSettings] = useState({
    mode: "LOOP",
    enableMidCheck: "NO",
    lapKm: 6,
    cooldownSec: 600,
    gunStart: "",
    timingBasis: "GUN",
    finalCutOff: ""
  });

  // 對應 Stations 分頁 (A~H 欄：多組別站點矩陣)
  const [stations, setStations] = useState([
    { category: "100K", id: "CP1", name: "第一檢查點 (30K)", km: 30, enabled: true, type: "關門點", cutOff: "", startTime: "" },
    { category: "100K", id: "CP2", name: "第二檢查點 (65K)", km: 65, enabled: true, type: "純檢查點", cutOff: "", startTime: "" },
    { category: "100K", id: "FINISH", name: "100K 終點站", km: 100, enabled: true, type: "終點", cutOff: "", startTime: "" },
    { category: "50K", id: "CP1", name: "50K 折返點 (25K)", km: 25, enabled: true, type: "關門點", cutOff: "", startTime: "" },
    { category: "50K", id: "FINISH", name: "50K 終點站", km: 50, enabled: true, type: "終點", cutOff: "", startTime: "" }
  ]);

  // 從 Google 試算表載入目前設定
  const fetchCurrentConfig = async () => {
    setLoading(true);
    setMessage({ type: "", text: "" });
    try {
      const res = await fetch(`${SCRIPT_URL}?action=getConfig`);
      const data = await res.json();
      if (data.status === "OK") {
        if (data.settings) setSettings(data.settings);
        if (data.stations && data.stations.length > 0) setStations(data.stations);
      }
    } catch (err) {
      setMessage({ type: "error", text: "讀取試算表設定失敗，請確認網路連線。" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isUnlocked) {
      fetchCurrentConfig();
    }
  }, [isUnlocked]);

  // 儲存設定並同步寫回 Google 試算表
  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "saveConfig",
          pin: pin.trim(),
          settings: settings,
          stations: stations
        })
      });

      const result = await res.json();
      if (result.status === "SAVED") {
        setMessage({ type: "success", text: result.message });
      } else {
        setMessage({ type: "error", text: result.message || "儲存失敗" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "網路傳送失敗：" + err.message });
    } finally {
      setSaving(false);
    }
  };

  // 更新單一站點欄位
  const updateStation = (index, field, value) => {
    const updated = [...stations];
    updated[index] = { ...updated[index], [field]: value };
    setStations(updated);
  };

  // 新增空白站點
  const addStation = () => {
    const defaultCat = stations.length > 0 ? stations[stations.length - 1].category : "100K";
    setStations([
      ...stations,
      { category: defaultCat, id: "CP1", name: "新檢查點", km: 0, enabled: true, type: "純檢查點", cutOff: "", startTime: "" }
    ]);
  };

  // 複製現有站點（方便快速建立另一個組別的規則）
  const duplicateStation = (index) => {
    const target = stations[index];
    const copy = { ...target, category: target.category === "100K" ? "50K" : target.category };
    const updated = [...stations];
    updated.splice(index + 1, 0, copy);
    setStations(updated);
  };

  // 刪除站點
  const removeStation = (index) => {
    setStations(stations.filter((_, idx) => idx !== index));
  };

  // 1. 密碼鎖定畫面
  if (!isUnlocked) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>LDP 賽事計時後台控制台</h2>
          <p style={styles.subtitle}>此頁面僅限賽事主控人員操作，修改將直接同步至雲端試算表。</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pin.trim()) setIsUnlocked(true);
            }}
            style={styles.formColumn}
          >
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type={showPin ? "text" : "password"}
                placeholder="請輸入管理員密碼 (PIN)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                style={{ ...styles.input, flex: 1 }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                style={styles.secondaryBtn}
              >
                {showPin ? "隱藏" : "顯示"}
              </button>
            </div>
            <button type="submit" style={styles.primaryBtn}>
              解鎖並載入試算表設定
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. 已解鎖的控制面板
  return (
    <div style={styles.container}>
      <div style={{ ...styles.card, maxWidth: "960px" }}>
        <div style={styles.headerRow}>
          <div>
            <h2 style={styles.title}>賽事計時參數與多組別站點管理</h2>
            <p style={styles.subtitle}>修改完成後點擊「儲存並同步」，無需手動開啟 Google 試算表</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", backgroundColor: "#0f172a", padding: "4px 8px", borderRadius: "6px", border: "1px solid #334155" }}>
              <span style={{ fontSize: "12px", color: "#94a3b8" }}>PIN:</span>
              <input
                type={showPin ? "text" : "password"}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                style={{ ...styles.input, width: "95px", padding: "4px 6px", border: "none", backgroundColor: "transparent" }}
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                style={{ background: "none", border: "none", color: "#38bdf8", fontSize: "12px", cursor: "pointer" }}
              >
                {showPin ? "隱藏" : "顯示"}
              </button>
            </div>
            <button type="button" onClick={fetchCurrentConfig} disabled={loading} style={styles.secondaryBtn}>
              {loading ? "讀取中..." : "重新載入試算表"}
            </button>
          </div>
        </div>

        {message.text && (
          <div style={message.type === "success" ? styles.alertSuccess : styles.alertError}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSave} style={styles.formColumn}>
          {/* 區塊 A：賽制總開關 */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>1. 賽制模式切換 (Settings!B2)</h3>
            <div style={styles.modeGrid}>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, mode: "LOOP" })}
                style={settings.mode === "LOOP" ? styles.modeBtnActive : styles.modeBtn}
              >
                <strong>繞圈賽模式 (LOOP)</strong>
                <div style={{ fontSize: "12px", marginTop: "4px" }}>適用 UHF 一體機・計算累積圈數</div>
              </button>
              <button
                type="button"
                onClick={() => setSettings({ ...settings, mode: "DISTANCE" })}
                style={settings.mode === "DISTANCE" ? styles.modeBtnActive : styles.modeBtn}
              >
                <strong>距離賽模式 (DISTANCE)</strong>
                <div style={{ fontSize: "12px", marginTop: "4px" }}>適用 RC522 打卡機・多組別站點與關門判定</div>
              </button>
            </div>
          </div>

          {/* 區塊 B：基礎時間與防誤刷設定 */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>2. 通用時間與防重複冷卻 (Settings!B3~B8)</h3>
            <div style={styles.grid2}>
              <label style={styles.label}>
                防誤刷冷卻時間 (秒)
                <input
                  type="number"
                  value={settings.cooldownSec}
                  onChange={(e) => setSettings({ ...settings, cooldownSec: e.target.value })}
                  style={styles.input}
                />
              </label>

              {settings.mode === "LOOP" ? (
                <label style={styles.label}>
                  繞圈賽單圈長度 (KM)
                  <input
                    type="number"
                    step="0.01"
                    value={settings.lapKm}
                    onChange={(e) => setSettings({ ...settings, lapKm: e.target.value })}
                    style={styles.input}
                  />
                </label>
              ) : (
                <label style={styles.label}>
                  起跑計時基準
                  <select
                    value={settings.timingBasis}
                    onChange={(e) => setSettings({ ...settings, timingBasis: e.target.value })}
                    style={styles.input}
                  >
                    <option value="GUN">GUN（依鳴槍時間起算）</option>
                    <option value="CHIP">CHIP（選手個人首刷起算）</option>
                  </select>
                </label>
              )}

              <label style={styles.label}>
                大會統一鳴槍時間 (早於此時間視為檢錄)
                <input
                  type="datetime-local"
                  step="1"
                  value={settings.gunStart}
                  onChange={(e) => setSettings({ ...settings, gunStart: e.target.value })}
                  style={styles.input}
                />
              </label>

              <label style={styles.label}>
                大會最終關門時間 (若站點未填則自動套用此時間)
                <input
                  type="datetime-local"
                  step="1"
                  value={settings.finalCutOff}
                  onChange={(e) => setSettings({ ...settings, finalCutOff: e.target.value })}
                  style={styles.input}
                />
              </label>
            </div>
          </div>

          {/* 區塊 C：距離賽多組別站點與關門點管理 */}
          {settings.mode === "DISTANCE" && (
            <div style={styles.section}>
              <div style={styles.headerRow}>
                <div>
                  <h3 style={styles.sectionTitle}>3. 多組別檢查點與關門時間配置 (Stations 分頁)</h3>
                  <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#94a3b8" }}>
                    請為各個組別設定對應的檢查點代碼、里程與關門時間
                  </p>
                </div>
                <button type="button" onClick={addStation} style={styles.secondaryBtn}>
                  + 新增站點規則
                </button>
              </div>

              {stations.map((st, idx) => (
                <div key={idx} style={styles.stationCard}>
                  {/* 第一列：啟用、組別(附說明標籤)、站點代碼(下拉)、站點名稱、里程、操作 */}
                  <div style={styles.stationRow}>
                    <label style={{ display: "flex", alignItems: "center", gap: "5px", fontWeight: "bold", fontSize: "13px", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        checked={st.enabled}
                        onChange={(e) => updateStation(idx, "enabled", e.target.checked)}
                      />
                      啟用
                    </label>

                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <span style={{ fontSize: "12px", color: "#38bdf8", fontWeight: "bold", whiteSpace: "nowrap" }}>
                        組別:
                      </span>
                      <input
                        type="text"
                        placeholder="如 100K"
                        title="必須與 Roster 名單 D 欄組別名稱完全一致"
                        value={st.category}
                        onChange={(e) => updateStation(idx, "category", e.target.value)}
                        style={{ ...styles.input, width: "82px", borderColor: "#38bdf8" }}
                      />
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <span style={{ fontSize: "12px", color: "#94a3b8", whiteSpace: "nowrap" }}>
                        機台站點:
                      </span>
                      <select
                        value={STATION_CODE_OPTIONS.includes(st.id) ? st.id : "CP1"}
                        onChange={(e) => {
                          const newId = e.target.value;
                          const updated = [...stations];
                          updated[idx] = {
                            ...updated[idx],
                            id: newId,
                            type: newId === "FINISH" ? "終點" : updated[idx].type
                          };
                          setStations(updated);
                        }}
                        style={{ ...styles.input, width: "95px", fontWeight: "bold" }}
                      >
                        {STATION_CODE_OPTIONS.map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                      </select>
                    </div>

                    <input
                      type="text"
                      placeholder="站點名稱 (如 第一檢查點)"
                      value={st.name}
                      onChange={(e) => updateStation(idx, "name", e.target.value)}
                      style={{ ...styles.input, flex: 1, minWidth: "140px" }}
                    />

                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <input
                        type="number"
                        step="0.1"
                        placeholder="里程"
                        value={st.km}
                        onChange={(e) => updateStation(idx, "km", e.target.value)}
                        style={{ ...styles.input, width: "70px" }}
                      />
                      <span style={{ fontSize: "12px", color: "#94a3b8" }}>KM</span>
                    </div>

                    <button type="button" onClick={() => duplicateStation(idx)} style={styles.copyBtn} title="複製此列規則">
                      複製
                    </button>
                    <button type="button" onClick={() => removeStation(idx)} style={styles.dangerBtn}>
                      刪除
                    </button>
                  </div>

                  {/* 第二列：站點類型(關門點/純檢查點/終點)、關門時間、該組獨立起跑時間 */}
                  <div style={{ ...styles.stationRow, marginTop: "10px", paddingTop: "10px", borderTop: "1px dashed #334155" }}>
                    <select
                      value={st.type}
                      onChange={(e) => updateStation(idx, "type", e.target.value)}
                      style={{
                        ...styles.input,
                        width: "185px",
                        borderColor: st.type === "終點" ? "#10b981" : st.type === "關門點" ? "#f87171" : "#475569"
                      }}
                    >
                      <option value="關門點">關門點 (逾時判 DNF)</option>
                      <option value="純檢查點">純檢查點 (僅記錄進度)</option>
                      <option value="終點">終點 (通過即完賽)</option>
                    </select>

                    {(st.type === "關門點" || st.type === "終點") && (
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1, minWidth: "235px" }}>
                        <span style={{ fontSize: "12px", color: "#fca5a5", whiteSpace: "nowrap" }}>
                          {st.type === "終點" ? "終點關門(選填)：" : "關門時間："}
                        </span>
                        <input
                          type="datetime-local"
                          step="1"
                          value={st.cutOff}
                          onChange={(e) => updateStation(idx, "cutOff", e.target.value)}
                          style={{ ...styles.input, flex: 1 }}
                        />
                      </div>
                    )}

                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1, minWidth: "235px" }}>
                      <span style={{ fontSize: "12px", color: "#94a3b8", whiteSpace: "nowrap" }}>分組起跑(選填)：</span>
                      <input
                        type="datetime-local"
                        step="1"
                        value={st.startTime || ""}
                        onChange={(e) => updateStation(idx, "startTime", e.target.value)}
                        style={{ ...styles.input, flex: 1 }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button type="submit" disabled={saving} style={styles.primaryBtn}>
            {saving ? "正在同步至試算表..." : "儲存設定並同步至 Google 試算表"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", backgroundColor: "#0f172a", color: "#f8fafc", padding: "32px 16px", display: "flex", justifyContent: "center", alignItems: "flex-start" },
  card: { width: "100%", maxWidth: "480px", backgroundColor: "#1e293b", borderRadius: "12px", padding: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.4)", border: "1px solid #334155" },
  headerRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "16px", flexWrap: "wrap" },
  title: { margin: 0, fontSize: "20px", fontWeight: "700", color: "#f8fafc" },
  subtitle: { margin: "4px 0 0", fontSize: "13px", color: "#94a3b8" },
  section: { backgroundColor: "#0f172a", padding: "16px", borderRadius: "8px", border: "1px solid #334155" },
  sectionTitle: { margin: "0 0 8px", fontSize: "15px", color: "#38bdf8" },
  formColumn: { display: "flex", flexDirection: "column", gap: "16px" },
  grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" },
  modeGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  modeBtn: { padding: "12px", borderRadius: "8px", border: "1px solid #475569", backgroundColor: "#1e293b", color: "#cbd5e1", cursor: "pointer", textAlign: "left" },
  modeBtnActive: { padding: "12px", borderRadius: "8px", border: "2px solid #38bdf8", backgroundColor: "#0284c7", color: "#ffffff", cursor: "pointer", textAlign: "left" },
  label: { display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", color: "#cbd5e1" },
  input: { padding: "8px 10px", borderRadius: "6px", border: "1px solid #475569", backgroundColor: "#1e293b", color: "#f8fafc", fontSize: "13px" },
  stationCard: { backgroundColor: "#1e293b", padding: "12px", borderRadius: "8px", border: "1px solid #334155", marginBottom: "10px" },
  stationRow: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" },
  primaryBtn: { padding: "12px 20px", borderRadius: "8px", border: "none", backgroundColor: "#10b981", color: "#064e3b", fontWeight: "700", fontSize: "15px", cursor: "pointer" },
  secondaryBtn: { padding: "8px 14px", borderRadius: "6px", border: "1px solid #475569", backgroundColor: "#334155", color: "#f8fafc", fontSize: "13px", cursor: "pointer" },
  copyBtn: { padding: "6px 10px", borderRadius: "6px", border: "1px solid #475569", backgroundColor: "#334155", color: "#e2e8f0", fontSize: "12px", cursor: "pointer" },
  dangerBtn: { padding: "6px 10px", borderRadius: "6px", border: "none", backgroundColor: "#ef4444", color: "#fff", fontSize: "12px", cursor: "pointer" },
  alertSuccess: { padding: "12px", borderRadius: "8px", backgroundColor: "#065f46", color: "#a7f3d0", fontSize: "14px", marginBottom: "12px" },
  alertError: { padding: "12px", borderRadius: "8px", backgroundColor: "#7f1d1d", color: "#fecaca", fontSize: "14px", marginBottom: "12px" }
};