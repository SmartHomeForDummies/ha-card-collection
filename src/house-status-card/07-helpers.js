// Sprache: Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch (ohne hass: Sprache des Home-Assistant-Frontends)
const langOf = (h) => {
  const l = h?.locale?.language ?? h?.language;
  return typeof l === "string" && l ? (l.toLowerCase().startsWith("de") ? "de" : "en") : null;
};
const lang = (h) => langOf(h) ?? langOf(document.querySelector("home-assistant")?.hass) ?? "en";
const locOf = (h) => {
  const l = h?.locale?.language ?? h?.language ?? document.querySelector("home-assistant")?.hass?.locale?.language;
  return typeof l === "string" && l ? l : "en-GB";
};
// Zahlen- und Zeitformat wie im Profil des Nutzers (number_format, time_format von Home Assistant)
const numLoc = (h) => { const nf = h?.locale?.number_format; return nf === "decimal_comma" ? "de" : nf === "comma_decimal" ? "en-US" : nf === "space_comma" ? "fr" : nf === "system" ? undefined : locOf(h); };
const timeTxt = (h, ms) => {
  const tf = h?.locale?.time_format, o = { hour: "2-digit", minute: "2-digit" };
  if (tf === "24") o.hour12 = false; else if (tf === "am_pm") o.hour12 = true;
  return new Date(ms).toLocaleTimeString(tf === "system" ? undefined : locOf(h), o);
};
const tempUnit = (h) => h?.config?.unit_system?.temperature || "°C";
const text = (table, h, key, vars) => {
  let s = table[lang(h)][key] ?? table.en[key] ?? key;
  for (const k in vars || {}) s = s.split("{" + k + "}").join(vars[k]);
  return s;
};
const tr = (h, key, vars) => text(I18N, h, key, vars);
const ed = (h, key, vars) => text(ED, h, key, vars);
// Kurzname für Kachel und Positionsauswahl, Langname für Popup-Titel und Editor
const catTitle = (h, cat) => tr(h, cat === "offline" ? "offline_title" : cat);
const numFmt = (h, v, d = 1) => v.toLocaleString(numLoc(h), { maximumFractionDigits: d, useGrouping: h?.locale?.number_format !== "none" });
const fmtPower = (h, w) => (Math.abs(w) >= 1000 ? numFmt(h, w / 1000, 2) + " kW" : numFmt(h, Math.round(w), 0) + " W");
const fmtTemp = (h, v) => (v == null ? "" : numFmt(h, v) + " " + tempUnit(h));

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);

// Dauer wie in der Room Tile Card („12 min“, „1 h 05 min“, „2 d 3 h“)
const fmtDuration = (min) => {
  const m = Math.max(0, Math.floor(min));
  if (m < 1) return "< 1 min";
  if (m < 60) return `${m} min`;
  if (m < 1440) return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;
  return `${Math.floor(m / 1440)} d ${Math.floor((m % 1440) / 60)} h`;
};
// Wechselrichter-Symbol (Gerätekörper, Diagonale, links oben Gleichstrom, rechts unten Welle); hängt an currentColor, Größe höchstens 24 px
const inverterIcon = (size, color) => {
  const s = Math.min(Number(size) || 24, 24);
  return `<svg class="inv" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="display:block;${color ? "color:" + color : ""}" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="M5 19L19 5" stroke-width="1.3" opacity=".7"/><path d="M6.5 8.2h4.5"/><path d="M6.5 10.8h4.5" stroke-dasharray="1.5 1.5"/><path d="M12.5 16q1.6-3 3.2 0t3.2 0"/></svg>`;
};
// "mdi:current-ac" steht für den Wechselrichter im Energiefluss und wird durch das eigene Symbol ersetzt
const icoPx = (name, size, color) => (name === "mdi:current-ac" ? inverterIcon(size, color) : `<ha-icon icon="${name}" style="--mdc-icon-size:${size}px;width:${size}px;height:${size}px;display:flex;color:${color}"></ha-icon>`);
// Batteriesymbol in 10-%-Schritten, optional mit Ladeblitz
const batteryIcon = (v, charging = false) => {
  if (!isFinite(v)) return "mdi:battery-unknown";
  const lvl = Math.round(v / 10) * 10, base = charging ? "mdi:battery-charging" : "mdi:battery";
  return lvl >= 100 ? (charging ? base + "-100" : base) : lvl <= 0 ? base + "-outline" : base + "-" + lvl;
};
const toRGBA = (str) => {
  if (!str) return null;
  const cv = document.createElement("canvas"); cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  cx.fillStyle = "#010203"; cx.fillStyle = str;
  if (cx.fillStyle === "#010203") return null;
  cx.fillRect(0, 0, 1, 1);
  const d = cx.getImageData(0, 0, 1, 1).data;
  return [d[0], d[1], d[2], d[3] / 255];
};
// Deckende Popup-Farbe aus dem Theme (wie in der Room Tile Card)
const opaqueThemeBg = (el) => {
  const cs = getComputedStyle(el), get = (n) => cs.getPropertyValue(n).trim();
  const text = toRGBA(get("--primary-text-color"));
  const dark = text ? (0.299 * text[0] + 0.587 * text[1] + 0.114 * text[2]) / 255 > 0.5 : true;
  let base = toRGBA(get("--primary-background-color"));
  if (!base || base[3] < 0.99) base = dark ? [17, 24, 22, 1] : [255, 255, 255, 1];
  for (const n of ["--card-background-color", "--ha-card-background"]) {
    const c = toRGBA(get(n));
    if (c) return `rgb(${[0, 1, 2].map((i) => Math.round(c[i] * c[3] + base[i] * (1 - c[3]))).join(",")})`;
  }
  return `rgb(${base.slice(0, 3).join(",")})`;
};

const colorOf = (v) => {
  if (Array.isArray(v) && v.length === 3) return `rgb(${v.map((n) => Math.max(0, Math.min(255, Number(n) || 0))).join(",")})`;
  return typeof v === "string" && /^#[0-9a-f]{3,8}$/i.test(v) ? v : "";
};
const kwhOf = (st) => { const v = parseFloat(st?.state); if (isNaN(v)) return null; const u = String(st.attributes?.unit_of_measurement || "kWh").toLowerCase(); return u === "wh" ? v / 1000 : u === "mwh" ? v * 1000 : v; };
const entState = (h, id) => (id && h.states[id] && !["unknown", "unavailable"].includes(h.states[id].state) ? h.states[id] : null);
const kwhTxt = (h, st) => { const v = kwhOf(st); return v == null ? (h.formatEntityState ? h.formatEntityState(st) : st.state) : numFmt(h, v, v < 100 ? 1 : 0) + " kWh"; };
// Rollen des Energiergeräts (S-INV): Entitäts-ID endet auf die Rolle oder das Attribut sinv_role nennt sie
const ENERGY_ROLES = {
  solar_power: "power_solar", solar_today: "energy_solar_today", battery: "battery_soc", capacity: "capacity_battery",
  bat_charge: "power_battery_charge", bat_discharge: "power_battery_discharge", grid_import: "power_grid_import", grid_export: "power_grid_export",
  grid_power: "power_grid", house_power: "power_house", house_today: "energy_house_today",
  p_sh: "power_solar_to_house", p_sb: "power_solar_to_battery", p_bh: "power_battery_to_house", p_gb: "power_grid_to_battery", p_gh: "power_grid_to_house",
  inv_ac: "power_inverter_ac_output", status: "flow_status", t_import: "energy_grid_import_today", t_export: "energy_grid_export_today", t_charge: "energy_battery_charge_today", t_discharge: "energy_battery_discharge_today",
};
// Rollen eines Energiergeräts aus seinen Sensoren (IDs) bestimmen
const detectEnergy = (h, ids) => {
  const m = {};
  for (const id of ids) {
    const at = h.states[id].attributes || {}, obj = id.slice(id.indexOf(".") + 1);
    for (const [k, role] of Object.entries(ENERGY_ROLES)) {
      if (m[k]) continue;
      if ([at.sinv_role, obj].some((x) => x && (x === role || String(x).endsWith("_" + role)))) { m[k] = id; break; }
    }
  }
  return m;
};
// Felder, die der Editor mit erkannten Entitäten vorbelegt (Wert "-" = bewusst leer)
const ENERGY_FIELDS = ["solar_power", "inverter_ac", "solar_today", "battery", "grid_power", "house_power", "house_today", "battery_charge", "battery_discharge", "grid_import", "grid_export"];
const energyAuto = (m) => ({ solar_power: m.solar_power ? [m.solar_power] : [], inverter_ac: m.inv_ac || "", solar_today: m.solar_today || "", battery: m.battery || "", grid_power: m.grid_power || "", house_power: m.house_power || "", house_today: m.house_today || "", battery_charge: m.bat_charge || "", battery_discharge: m.bat_discharge || "", grid_import: m.grid_power ? "" : m.grid_import || "", grid_export: m.grid_power ? "" : m.grid_export || "" });
const POWER_UNITS = { w: 1, kw: 1e3, mw: 1e6 };
// Leistung in Watt (Einheit des Sensors: W, kW, MW; "mW" ist Milliwatt)
const toW = (st) => {
  const v = parseFloat(st?.state);
  if (isNaN(v)) return NaN;
  const u = String(st.attributes?.unit_of_measurement || "W").trim();
  return u === "mW" ? v / 1000 : v * (POWER_UNITS[u.toLowerCase()] ?? 1);
};

