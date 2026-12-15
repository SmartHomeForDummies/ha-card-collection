// Aktive Vorlage = die Vorlage, deren Werte mit der aktuellen Konfiguration übereinstimmen; sonst „custom“
const activePreset = (cfg) => {
  const val = (src, k) => (src[k] !== undefined ? src[k] : DEFAULTS[k]);
  const same = (a, b, k) => (k === "autohide" ? [...arr(a)].sort().join() === [...arr(b)].sort().join() : String(a) === String(b));
  const tinted = (src) => val(src, "tile_fill") === "tint";
  return PRESET_NAMES.find((name) => { const p = PRESETS[name]; return PRESET_KEYS.every((k) => (k === "tile_tint" && !tinted(p) && !tinted(cfg)) || same(val(cfg, k), val(p, k), k)); }) || "custom";
};
// Raster-Belegung: nur bekannte Kacheln, jede höchstens einmal; ohne gültige Belegung gilt der Standard
const normLayout = (raw) => {
  const seen = new Set(), out = arr(raw).map((v) => (CATS.includes(v) && !seen.has(v) ? (seen.add(v), v) : ""));
  while (out.length && !out[out.length - 1]) out.pop();
  return out.some(Boolean) ? out : BASE_CATS.slice();
};
// Neue Kacheln erscheinen bei gespeicherten Layouts einmalig auf dem ersten freien Platz (layout_v wird beim Speichern im Editor gesetzt)
const LAYOUT_V = 2, NEW_TILES = ["doors", "awnings"];
const layoutOf = (c) => {
  const out = normLayout(c?.layout);
  if (arr(c?.layout).length && Number(c.layout_v || 1) < LAYOUT_V) {
    for (const cat of NEW_TILES) if (!out.includes(cat)) { const k = out.indexOf(""); if (k >= 0) out[k] = cat; else out.push(cat); }
  }
  return out;
};
const nmv = (v, d) => { const n = Number(v); return v === undefined || v === null || v === "" || isNaN(n) ? d : n; };
const orderOf = (raw) => { const seen = new Set(), out = arr(raw).filter((k) => SECTIONS.includes(k) && !seen.has(k) && seen.add(k)); return [...out, ...SECTIONS.filter((k) => !seen.has(k))]; };
const DEFAULTS = { update_interval: 1, tile_style: "standard", tile_fill: "icon", tile_tint: 18, badge_style: "number", radius: 16, tile_gap: 8, scale: 100, autohide: [], air_co2_warn: 1000, air_co2_alert: 2000, air_pm_warn: 15, air_pm_alert: 35, air_hum_warn: 60, air_hum_alert: 70, air_fallback: true, name_mode: "full", power_min: 10, power_warn: 3000, power_alert: 0, recent_hours: 24, offline_after: 15, columns: 3, expanded: false, battery_threshold: 20, battery_critical: 15, windows_warn_after: 15, windows_alert_after: 30, doors_warn_after: 10, doors_alert_after: 30, garage_warn_after: 10, garage_alert_after: 30, flow_min_power: 20, loss_min_solar: 50, loss_max_pct: 30, loss_warn_pct: 10, share_min_pct: 5, soc_alert: 20, soc_warn: 40, design: "dark", calm: false, energy_flow: false, sun_arc: true, sun_times: true, sun_night: true, storm_gust: 50, heavy_rain: 10, image_size: "cover", image_position: "center", image_dim: 30 };
const POSITIONS = ["top left", "top", "top right", "left", "center", "right", "bottom left", "bottom", "bottom right"];
const STATION_KEYS = ["st_temp", "st_feels", "st_dewpoint", "st_humidity", "st_pressure", "st_wind", "st_gust", "st_max_gust", "st_wind_dir", "st_rain_rate", "st_rain_event", "st_rain_hour", "st_rain_day", "st_rain_week", "st_rain_month", "st_rain_year", "st_uv", "st_solar", "st_lux", "st_in_temp", "st_in_humidity", "st_in_dewpoint"];
