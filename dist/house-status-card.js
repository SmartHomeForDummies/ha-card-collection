/* Design-Tokens aus src/shared/design-tokens.css */
const BUILD_ID = "75d8ef7";
const DESIGN_TOKENS_CSS = "/* SHFD Design-Tokens – gemeinsame Quelle\n   Der Build bettet diese Datei als DESIGN_TOKENS_CSS in jede Karte ein.\n   Enthalten sind nur Tokens, die Karten verwenden.\n   Die Namen sind eine Schnittstelle: Nutzer können sie per card-mod überschreiben.\n   Umbenennen oder Entfernen nur mit Ankündigung (siehe docs/entwicklung/karten-howto.md).\n   Das Design wählt das Host-Attribut design=\"theme|light|glass\". Ohne Attribut gilt dark. */\n\n:host {\n  --acc: #2dd4bf;\n  --hrc-bg-base: #0f172a;\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: #0f172a;\n  --hrc-surface: #1e293b;\n  --hrc-surface2: #334155;\n  --hrc-track: #1e293b;\n  --hrc-line: #1e293b;\n  --hrc-text: #f8fafc;\n  --hrc-text2: #94a3b8;\n  --hrc-text3: #cbd5e1;\n  --hrc-muted: #64748b;\n  --hrc-ok: #4ade80;\n  --hrc-warn: #f59e0b;\n  --hrc-alert: #ef4444;\n  --hrc-heat: #f97316;\n  --hrc-moving: #facc15;\n  --hrc-open: #38bdf8;\n  --hrc-light: #facc15;\n  --hrc-risk-cold: #4dd0e1;\n  --hrc-risk-heat: #ff7043;\n  --hrc-v-red: #ef9a9a;\n  --hrc-v-orange: #ffb74d;\n  --hrc-v-blue: #90caf9;\n  --hrc-v-yellow: #ffe082;\n  --hrc-v-green: #a5d6a7;\n  --hrc-v-cyan: #80deea;\n  --hrc-v-grey: #b0bec5;\n  --hrc-radius: 24px;\n  --hrc-border-w: 1px;\n  --hrc-border-c: color-mix(in srgb, var(--acc) 18%, transparent);\n  --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);\n  --hrc-shadow: 0 0 24px color-mix(in srgb, var(--acc) 8%, transparent);\n  --hrc-font: var(--paper-font-body1_-_font-family, Roboto, sans-serif);\n}\n\n:host([design=\"theme\"]) {\n  --hrc-bg-base: var(--ha-card-background, var(--card-background-color, #fff));\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: var(--card-background-color, #fff);\n  --hrc-surface: color-mix(in srgb, var(--primary-text-color, #888) 14%, transparent);\n  --hrc-surface2: var(--switch-unchecked-track-color, color-mix(in srgb, var(--primary-text-color, #888) 30%, transparent));\n  --hrc-track: color-mix(in srgb, var(--primary-text-color, #888) 22%, transparent);\n  --hrc-line: var(--divider-color, rgba(128, 128, 128, 0.3));\n  --hrc-text: var(--primary-text-color, #212121);\n  --hrc-text2: var(--secondary-text-color, #727272);\n  --hrc-text3: var(--primary-text-color, #212121);\n  --hrc-muted: color-mix(in srgb, var(--secondary-text-color, #727272) 80%, transparent);\n  --hrc-ok: var(--success-color, #43a047);\n  --hrc-warn: var(--warning-color, #ffa600);\n  --hrc-alert: var(--error-color, #db4437);\n  --hrc-heat: var(--state-climate-heat-color, #ff8c3a);\n  --hrc-moving: var(--warning-color, #ffa600);\n  --hrc-open: var(--info-color, #039be5);\n  --hrc-light: var(--state-light-active-color, #ffc107);\n  --hrc-risk-cold: var(--state-climate-cool-color, #039be5);\n  --hrc-risk-heat: var(--state-climate-heat-color, #ff8c3a);\n  --hrc-v-red: var(--error-color, #db4437);\n  --hrc-v-orange: var(--warning-color, #ffa600);\n  --hrc-v-blue: var(--info-color, #039be5);\n  --hrc-v-yellow: var(--warning-color, #ffa600);\n  --hrc-v-green: var(--success-color, #43a047);\n  --hrc-v-cyan: var(--state-climate-cool-color, #00bcd4);\n  --hrc-v-grey: var(--secondary-text-color, #727272);\n  --hrc-radius: var(--ha-card-border-radius, 12px);\n  --hrc-border-w: var(--ha-card-border-width, 1px);\n  --hrc-border-c: var(--ha-card-border-color, var(--divider-color, rgba(128, 128, 128, 0.3)));\n  --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);\n  --hrc-shadow: var(--ha-card-box-shadow, none);\n  --hrc-font: var(--primary-font-family, var(--paper-font-body1_-_font-family, Roboto, sans-serif));\n}\n\n:host([design=\"light\"]) {\n  --hrc-bg-base: #ffffff;\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: #ffffff;\n  --hrc-surface: #f1f5f9;\n  --hrc-surface2: #cbd5e1;\n  --hrc-track: #e2e8f0;\n  --hrc-line: #e2e8f0;\n  --hrc-text: #0f172a;\n  --hrc-text2: #64748b;\n  --hrc-text3: #334155;\n  --hrc-muted: #94a3b8;\n  --hrc-ok: #16a34a;\n  --hrc-warn: #d97706;\n  --hrc-alert: #dc2626;\n  --hrc-heat: #ea580c;\n  --hrc-moving: #ca8a04;\n  --hrc-open: #0284c7;\n  --hrc-light: #ca8a04;\n  --hrc-risk-cold: #0891b2;\n  --hrc-risk-heat: #ea580c;\n  --hrc-border-c: color-mix(in srgb, var(--acc) 22%, transparent);\n  --hrc-shadow: 0 1px 8px rgba(15, 23, 42, 0.08);\n}\n\n:host([design=\"glass\"]) {\n  --hrc-bg-base: #0f172a;\n  --hrc-bg: color-mix(in srgb, var(--hrc-bg-base) 70%, transparent);\n  --hrc-dlg-bg: rgba(15, 23, 42, 0.92);\n  --hrc-surface: rgba(255, 255, 255, 0.10);\n  --hrc-surface2: rgba(255, 255, 255, 0.22);\n  --hrc-track: rgba(255, 255, 255, 0.14);\n  --hrc-line: rgba(255, 255, 255, 0.14);\n  --hrc-text2: #cbd5e1;\n  --hrc-border-c: rgba(255, 255, 255, 0.18);\n  --hrc-blur: blur(12px);\n}";
const DEV_BADGE_CSS = "/* Entwicklungs-Badge: oben mittig auf der Karte. Sichtbar nur, wenn die Karte --hrc-dev setzt (Version mit -dev).\n   Bewusste Ausnahme von \"keine festen Farben\": Der Marker soll in jedem Design und Theme gleich auffallen und lesbar sein.\n   Er steckt nie in einem Release-Build (die Version endet dann nicht auf -dev).\n   .card: Room Tile Card (Container-Einheiten), ha-card: House Status Card (feste Schriftgröße). */\n.card::after,\nha-card::after {\n  content: var(--hrc-dev, none);\n  position: absolute;\n  top: 1%;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 1;\n  max-width: 50%;\n  box-sizing: border-box;\n  padding: 0.15em 0.7em;\n  overflow: hidden;\n  border-radius: 999px;\n  background: #ffb300;\n  color: #000;\n  box-shadow: 0 0 0 1px #000;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  line-height: 1.3;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  pointer-events: none;\n}\n.card::after {\n  font-size: calc(10 * 100cqw / 400);\n}\nha-card::after {\n  font-size: 10px;\n}";
// Build-Kennung: BUILD_ID setzt der Build. Endet die Version auf -dev, hängt buildInfo die Kennung als +<commit> an.
// Nur solche Entwicklungsstände zeigen das Badge. Release-Versionen ohne -dev bleiben unverändert.
const buildInfo = (version) => {
  const v = String(version);
  const dev = /-dev(?:[.+]|$)/.test(v);
  return { dev, id: BUILD_ID, full: dev ? `${v}+${BUILD_ID}` : v };
};

/* SHFD House Status Card (shfd-house-status-card) | ha-card-collection | 1.1.0-dev
   Hausstatus: Kopfzeile (Wetter, Energie), Geräte im Haus, bis zu 20 Kacheln im frei belegbaren Raster, aufklappbare Details und Popups.
   Füllt sich automatisch aus Bereichen, Geräteklassen und Labels (wie die Room Tile Card). Konfiguration nur über den Karteneditor.

   Aufbau der Datei:
   1. Konstanten: Kacheln (CATS, TILE_*), Vorlagen (PRESETS), Wetterstation, Geräte im Haus, Farben (PALETTE)
   2. Hilfsfunktionen (Sprache, Zahlen, Dauer, Farben, Symbole)
   3. Texte der Karte (I18N) und Texte des Editors (ED), je Deutsch und Englisch; Sprache: Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch
   4. Stile (STYLE)
   5. ShfdHouseStatusCard: Daten sammeln, Kacheln, Popups, Kopfzeile, Energiefluss, Geräte im Haus, Wetter
   6. ShfdHouseStatusCardEditor

   Konfiguration (Schlüssel der Karte; gespeichert werden nur Abweichungen vom Standard):
   Filter:    rooms · rooms_exclude: [area_id] · labels_exclude: [label_id] · <kachel>_labels / <kachel>_exclude_labels · doors_quiet_labels (Innentüren: im Popup, ohne Hinweis/Alarm)
   Kacheln:   layout_v (intern, vom Editor gesetzt) · layout: [kachel | "", ...] Belegung des Rasters in Reihenfolge (leere Plätze = "") · columns (1–6)
              Kacheln: windows (window/opening), doors (door), covers; locks nimmt lock und binary_sensor mit device_class lock lesend auf, lights, batteries, smoke, water, garage, locks, presence, motion, switches, media, awnings, thermostats, power, air, automations, scripts, offline
              autohide: [kachel] nur bei Aktivität zeigen · section_order: [weather, energy, alarm, appliances, tiles, summary] · section_hidden: [bereiche] · expanded
   Schwellen: battery_threshold · battery_critical · windows_/doors_/garage_warn_after und _alert_after (Min) · recent_hours · power_min / power_warn / power_alert / power_exclude
              air_co2_*, air_pm_*, air_hum_* (warn / alert), air_fallback · offline_after, offline_exclude_integrations (Geräteverfügbarkeit)
   Alarm:     alarm_entity (alarm_control_panel) · eigener Bereich über den Kacheln, Tipp öffnet den Dialog
   Wetter:    weather · station_device, st_* (Wetterstation, erkannte Sensoren sind vorbelegt) · storm_gust · heavy_rain
   Energie:   flow_min_power / loss_min_solar / loss_max_pct / loss_warn_pct / share_min_pct / soc_alert / soc_warn (Schwellen) · energy_device (erkennt Sensoren und Pfade, z. B. S-INV) · energy_flow · sun_arc (Sonnenbogen hinter dem Energiefluss) · sun_times (Auf-/Untergang) · sun_night (Mond und Sterne) · solar_power, inverter_ac, solar_today, solar_forecast · battery, battery_power, battery_power_invert, battery_charge, battery_discharge, battery_capacity · grid_power, grid_power_invert, grid_import, grid_export · house_power, house_today
   Geräte:    appliance_devices: [device_id] · appliance_map: { <device_id>: { <rolle>: entity, _states: { run|pause|wait|done|fault: [Statuswerte] }, _icon: mdi:… } }
   Darstellung: update_interval (Sek., 0 = bei jeder Änderung, Standard 1) · design (dark | theme | light | glass), accent, calm, image, image_size, image_position, image_dim, name_mode, name_strip_area
              Vorlage (Editor-Auswahl, setzt nur die Schlüssel): tile_style, tile_fill, tile_tint, badge_style, radius, tile_gap, scale, autohide
              col_<kachel>_<zustand> (Farbe) · ico_<kachel>_<zustand> (Symbol)
*/


// Endet die Version auf -dev, hängt der Build die Commit-ID an (+<commit>) und die Karte zeigt oben mittig ein Badge.
// Zum Release das -dev entfernen.
const VERSION = "1.1.0-dev";
const BUILD = buildInfo(VERSION);
const TYPE = "shfd-house-status-card";
const EDITOR = TYPE + "-editor";
const BASE_CATS = ["windows", "doors", "covers", "lights", "batteries", "smoke", "water", "garage", "locks", "presence", "motion"];
const CATS = [...BASE_CATS, "switches", "media", "awnings", "thermostats", "power", "air", "automations", "scripts", "offline"];
const CHRONO = ["automations", "scripts"];
const WEATHER_ICONS = {
  "clear-night": "mdi:weather-night", cloudy: "mdi:weather-cloudy", exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog", hail: "mdi:weather-hail", lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy", partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring", rainy: "mdi:weather-rainy", snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy", sunny: "mdi:weather-sunny", windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};
const SHADING = ["shutter", "blind", "shade", "curtain", "damper"]; // Markisen (awning) sind eine eigene Kachel
const SECTIONS = ["weather", "energy", "alarm", "appliances", "tiles", "summary"];
const STYLE_OPTS = { tile_style: ["standard", "compact", "wide"], tile_fill: ["icon", "tint", "outline"], badge_style: ["number", "dot", "none"] };
const PRESET_KEYS = ["tile_style", "tile_fill", "tile_tint", "badge_style", "radius", "tile_gap", "scale", "autohide"];
const QUIET_CATS = ["smoke", "water", "locks", "batteries", "garage"];
const PRESETS = {
  standard: {},
  minimal: { tile_style: "compact", badge_style: "dot", radius: 12, tile_gap: 6, autohide: QUIET_CATS },
  contrast: { tile_fill: "tint", tile_tint: 30, radius: 12 },
  soft: { tile_fill: "tint", tile_tint: 14, radius: 22, tile_gap: 10 },
  panel: { scale: 130, tile_fill: "tint", tile_tint: 22, autohide: QUIET_CATS },
};
const PRESET_NAMES = ["standard", "minimal", "contrast", "soft", "panel"];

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

// Automatische Zuordnung: Reihenfolge zählt (spezielle Namen zuerst), jede Entität wird nur einmal vergeben
const STATION_RULES = [
  ["st_in_temp", /indoor_temperature$/], ["st_in_humidity", /indoor_humidity$/], ["st_in_dewpoint", /indoor_dewpoint$/],
  ["st_feels", /feels_like(_temperature)?$/], ["st_max_gust", /max_(daily_)?gust$/], ["st_gust", /wind_gust$/],
  ["st_wind_dir", /wind_direction$/], ["st_wind", /wind_speed$/],
  ["st_rain_event", /event_rain/], ["st_rain_hour", /hourly_rain/], ["st_rain_day", /daily_rain/], ["st_rain_week", /weekly_rain/],
  ["st_rain_month", /monthly_rain/], ["st_rain_year", /yearly_rain/],
  ["st_rain_rate", /rain_rate$/, (st) => /\/h/.test(st?.attributes?.unit_of_measurement || "")],
  ["st_pressure", /relative_pressure$/], ["st_pressure", /^(?!.*absolute).*pressure$/],
  ["st_dewpoint", /dewpoint$/], ["st_humidity", /(^|_)humidity$/], ["st_temp", /outdoor_temperature$/],
  ["st_uv", /uv_index$|(^|_)uv$/], ["st_solar", /solar_radiation$/], ["st_lux", /solar_lux$|illuminance$/],
];
// Automatische Zuordnung der Wetterstation (Sensoren eines Geräts)
const detectStation = (h, dev) => {
  const map = {}, ids = Object.keys(h.entities || {}).filter((id) => id.startsWith("sensor.") && h.entities[id].device_id === dev && h.states[id]), used = new Set();
  for (const [k, re, test] of STATION_RULES) {
    if (map[k]) continue;
    const id = ids.find((i) => !used.has(i) && re.test(i) && (!test || test(h.states[i])));
    if (id) { map[k] = id; used.add(id); }
  }
  return map;
};
// Welche Sensoren je Größe zur Auswahl stehen (Geräteklasse oder Einheit)
const _u = (st) => String(st.attributes.unit_of_measurement || "").trim().toLowerCase(), _dc = (st) => st.attributes.device_class;
const P_TEMP = (st) => _dc(st) === "temperature" || ["°c", "°f"].includes(_u(st));
const P_HUM = (st) => _dc(st) === "humidity" || (_u(st) === "%" && _dc(st) !== "battery");
const P_SPEED = (st) => ["wind_speed", "speed"].includes(_dc(st)) || ["km/h", "m/s", "mph", "kn", "kt", "ft/s"].includes(_u(st));
const P_RATE = (st) => _dc(st) === "precipitation_intensity" || /^(mm|in|cm)\/h$/.test(_u(st));
const P_RAIN = (st) => _dc(st) === "precipitation" || ["mm", "in", "cm"].includes(_u(st));
const STATION_FILTER = {
  st_temp: P_TEMP, st_feels: P_TEMP, st_dewpoint: P_TEMP, st_in_temp: P_TEMP, st_in_dewpoint: P_TEMP, st_humidity: P_HUM, st_in_humidity: P_HUM,
  st_pressure: (st) => ["pressure", "atmospheric_pressure"].includes(_dc(st)) || ["hpa", "mbar", "inhg", "kpa", "pa", "mmhg"].includes(_u(st)),
  st_wind: P_SPEED, st_gust: P_SPEED, st_max_gust: P_SPEED, st_wind_dir: (st) => _dc(st) === "wind_direction" || _u(st) === "°",
  st_rain_rate: P_RATE, st_rain_event: P_RAIN, st_rain_hour: P_RAIN, st_rain_day: P_RAIN, st_rain_week: P_RAIN, st_rain_month: P_RAIN, st_rain_year: P_RAIN,
  st_uv: (st, id) => _u(st).includes("uv") || /(^|_)uv/.test(id), st_solar: (st) => _dc(st) === "irradiance" || ["w/m²", "w/m2"].includes(_u(st)), st_lux: (st) => _dc(st) === "illuminance" || ["lx", "lux"].includes(_u(st)),
};

const TILE_STATES = { windows: ["ok", "active", "warn", "alert"], doors: ["ok", "active", "warn", "alert"], covers: ["idle", "active"], lights: ["idle", "active"], batteries: ["ok", "warn", "alert"], smoke: ["ok", "warn", "alert"], water: ["ok", "warn", "alert"], garage: ["ok", "active", "warn", "alert"], locks: ["ok", "warn"], presence: ["idle", "active"], motion: ["idle", "active"], switches: ["idle", "active"], media: ["idle", "active"], awnings: ["idle", "active", "warn"], thermostats: ["idle", "active", "warn"], power: ["idle", "active", "warn", "alert"], air: ["ok", "active", "warn", "alert"], automations: ["idle", "active", "alert"], scripts: ["idle", "active", "alert"], offline: ["ok", "warn", "alert"] };
const TILE_ACTIVE = { lights: "var(--hrc-light)", switches: "var(--hrc-light)", presence: "var(--hrc-ok)", media: "var(--hrc-open)", awnings: "var(--hrc-light)", thermostats: "var(--hrc-heat)", power: "var(--hrc-light)", automations: "var(--hrc-open)", scripts: "var(--hrc-open)" };
const TILE_ICONS = {
  windows: { ok: "mdi:window-closed-variant", active: "mdi:window-open-variant" },
  doors: { ok: "mdi:door-closed", active: "mdi:door-open" },
  covers: { idle: "mdi:blinds-horizontal-closed", active: "mdi:blinds-horizontal" },
  lights: { idle: "mdi:lightbulb-group-outline", active: "mdi:lightbulb-group" },
  batteries: { ok: "mdi:battery-check-outline", warn: "mdi:battery-alert-variant-outline" },
  smoke: { ok: "mdi:smoke-detector-variant", warn: "mdi:smoke-detector-variant-off", alert: "mdi:smoke-detector-variant-alert" },
  water: { ok: "mdi:water-check-outline", warn: "mdi:water-off-outline", alert: "mdi:water-alert" },
  garage: { ok: "mdi:garage-variant", active: "mdi:garage-open-variant" },
  locks: { ok: "mdi:lock-outline", warn: "mdi:lock-open-variant-outline" },
  presence: { idle: "mdi:account-multiple-outline", active: "mdi:account-multiple" },
  motion: { idle: "mdi:motion-sensor-off", active: "mdi:motion-sensor" },
  switches: { idle: "mdi:toggle-switch-variant-off", active: "mdi:toggle-switch-variant" },
  media: { idle: "mdi:speaker-off", active: "mdi:speaker-play" },
  awnings: { idle: "mdi:awning-outline", active: "mdi:awning", warn: "mdi:weather-windy" },
  thermostats: { idle: "mdi:radiator-off", active: "mdi:radiator", warn: "mdi:thermometer-alert" },
  power: { idle: "mdi:flash-outline", active: "mdi:flash", warn: "mdi:flash-alert-outline", alert: "mdi:flash-alert" },
  air: { ok: "mdi:air-filter", active: "mdi:weather-windy", warn: "mdi:alert-outline", alert: "mdi:alert-octagon-outline" },
  automations: { idle: "mdi:robot-outline", active: "mdi:robot", alert: "mdi:robot-confused" },
  offline: { ok: "mdi:check-network-outline", warn: "mdi:network-off-outline", alert: "mdi:network-off-outline" },
  scripts: { idle: "mdi:script-text-outline", active: "mdi:script-text-play", alert: "mdi:alert-circle-outline" },
};
const AIR_VENT = ["ventilate", "open_fully", "ventilate_indirectly", "continue_ventilating"];
const AIR_ACTIONS = ["ventilate", "open_fully", "ventilate_indirectly", "ventilate_for_cooling", "continue_ventilating", "close", "do_not_ventilate", "wait", "okay", "monitor_only", "check_sensor", "unknown"];
const AIR_RISKS = ["low", "slightly_elevated", "elevated", "high", "very_high"];
const AIR_RANK = { ok: 0, vent: 1, warn: 2, alert: 3 };
const normKey = (x) => String(x ?? "").trim().toLowerCase().replace(/[ -]+/g, "_");
const DETECTORS = { smoke: "smoke", carbon_monoxide: "smoke", gas: "smoke", safety: "smoke", moisture: "water" };
// Welcher Zustand liefert das angezeigte Standardsymbol (gleiche Rückfallkette wie in der Kachel)
const iconKey = (cat, key) => {
  const ic = TILE_ICONS[cat];
  if (ic[key]) return key;
  if (key === "alert" || key === "warn") { const k = ic.warn ? "warn" : ic.alert ? "alert" : ic.active ? "active" : ""; if (k) return k; }
  return ic.active ? "active" : ic.ok ? "ok" : "idle";
};
// Standardfarben je Design (entsprechen den --hrc-* Werten der Karte), damit der Editor sie vorbelegen kann
const PALETTE = {
  dark: { ok: "#4ade80", warn: "#f59e0b", alert: "#ef4444", open: "#38bdf8", light: "#facc15", muted: "#64748b", acc: "#2dd4bf", heat: "#f97316" },
  theme: { ok: "var(--success-color, #43a047)", warn: "var(--warning-color, #ffa600)", alert: "var(--error-color, #db4437)", open: "var(--info-color, #039be5)", light: "var(--state-light-active-color, #ffc107)", heat: "var(--state-climate-heat-color, #ff8c3a)", muted: "var(--secondary-text-color, #727272)", acc: "var(--primary-color, #2dd4bf)" },
};
PALETTE.light = { ...PALETTE.dark, ok: "#16a34a", warn: "#d97706", alert: "#dc2626", open: "#0284c7", muted: "#94a3b8" };
PALETTE.glass = PALETTE.dark;
// Geräte im Haus: Statuswerte (klein geschrieben verglichen). Standard = Miele und Home Connect, je Gerät im Editor änderbar
const STATE_LISTS = ["run", "pause", "wait", "done", "fault"];
const DEF_STATES = {
  run: ["in_use", "rinse_hold", "autocleaning", "run"], pause: ["pause"],
  wait: ["waiting_to_start", "delayedstart", "program_interrupted", "actionrequired"],
  done: ["program_ended", "finished"], fault: ["failure", "error"],
};
const INTR_STATES = ["program_interrupted", "actionrequired"];
const applianceStates = (cfg, dev) => {
  const ov = cfg?.appliance_map?.[dev]?._states || {}, out = {};
  for (const k of STATE_LISTS) out[k] = arr(k in ov ? ov[k] : DEF_STATES[k]).map((x) => String(x).toLowerCase());
  return out;
};
const applianceIcon = (n, oven) => (oven ? "mdi:stove" : /trockner|dryer/i.test(n) ? "mdi:tumble-dryer" : /sp(ü|u)l|dish|geschirr/i.test(n) ? "mdi:dishwasher" : "mdi:washing-machine");
const isTs = (st) => !!st && (st.attributes?.device_class === "timestamp" || /^\d{4}-\d{2}-\d{2}[T ]\d/.test(String(st.state)));
const ICON_RE = /^[a-z0-9_-]+:[a-z0-9_-]+$/i;
// Geräte im Haus: Rollen, die die Karte nutzt, und ihre automatische Erkennung (Entitäten eines Geräts)
const APP_ROLES = ["status", "remaining", "elapsed", "end", "start_in", "progress", "program", "phase", "temp", "finished", "problem", "door"];
const _dcs = (h, id) => h.states[id].attributes.device_class;
const APP_PRED = {
  status: (h, id) => id.startsWith("sensor.") && _dcs(h, id) === "enum",
  program: (h, id) => (id.startsWith("sensor.") && _dcs(h, id) === "enum") || id.startsWith("select."),
  phase: (h, id) => id.startsWith("sensor.") && _dcs(h, id) === "enum",
  remaining: (h, id) => id.startsWith("sensor.") && _dcs(h, id) === "duration",
  elapsed: (h, id) => id.startsWith("sensor.") && _dcs(h, id) === "duration",
  start_in: (h, id) => (id.startsWith("sensor.") && _dcs(h, id) === "duration") || id.startsWith("number."),
  end: (h, id) => id.startsWith("sensor.") && _dcs(h, id) === "timestamp",
  progress: (h, id) => id.startsWith("sensor.") && String(h.states[id].attributes.unit_of_measurement || "") === "%",
  temp: (h, id) => id.startsWith("sensor.") && _dcs(h, id) === "temperature",
  finished: (h, id) => id.startsWith("sensor.") && _dcs(h, id) === "enum",
  problem: (h, id) => id.startsWith("binary_sensor.") && _dcs(h, id) === "problem",
  door: (h, id) => id.startsWith("binary_sensor.") && _dcs(h, id) === "door",
};
// Erkennung für Miele (Status = Gerätename) und Home Connect (Betriebszustand, Ende als Zeitstempel, Fortschritt in %)
const detectAppliance = (h, list) => {
  // Zuerst über den sprachunabhängigen translation_key der Entität, dann über Namensmuster der Entitäts-ID (Deutsch/Englisch)
  const tk = (id) => String(h.entities?.[id]?.translation_key || "");
  const fits = (id, dom, dc) => id.startsWith(dom + ".") && (!dc || h.states[id].attributes.device_class === dc);
  const find = (dom, re, dc, tre) => (tre && list.find((id) => fits(id, dom, dc) && tre.test(tk(id)))) || list.find((id) => fits(id, dom, dc) && re.test(id));
  const enums = list.filter((id) => id.startsWith("sensor.") && h.states[id].attributes.device_class === "enum").sort((a, b) => a.length - b.length);
  return {
    status: enums.find((id) => /^(status|operation_state)$/.test(tk(id))) || enums.find((id) => /(operation_state|betriebszustand)$/.test(id)) || enums[0],
    remaining: find("sensor", /(verbleib|remaining)/, "duration", /^remaining_time$/), elapsed: find("sensor", /(verstrich|elapsed|laufzeit|running_time)/, "duration", /^elapsed_time$/),
    end: find("sensor", /(_(ende|finish|end)$|remaining_program_time|verbleibende_programmzeit|finish_time|estimated_end)/, "timestamp", /(remaining_program_time|^finish|finish_time|end_time|estimated_end)/),
    start_in: find("sensor", /(start_in|startet_in)$/, "duration", /^(start_time|start_in|delayed_start)$/),
    progress: find("sensor", /(progress|fortschritt)$/, null, /progress/),
    program: find("sensor", /_(programm|program)$/, null, /^(program|active_program)$/) || find("select", /(aktives_programm|active_program)$/, null, /^active_program$/),
    phase: find("sensor", /(programmphase|program_phase)$/, null, /^program_phase$/),
    temp: find("sensor", /(garraumtemperatur|cavity_temperature)$/, "temperature", /cavity_temperature/),
    finished: find("sensor", /(programm_beendet|program_finished)$/, "enum", /program_finished/),
    problem: find("binary_sensor", /_(problem|fault|failure|stoerung|storung)$/, "problem", /^(problem|fault|failure)$/),
    door: find("binary_sensor", /_(tur|tuer|door)$/, "door", /door/),
  };
};
// Eigene Zuordnung (appliance_map) überschreibt die Erkennung; "" = bewusst keine Entität
const resolveAppliance = (h, list, dev, cfg) => {
  const auto = detectAppliance(h, list), ov = cfg?.appliance_map?.[dev] || {}, out = {};
  for (const r of APP_ROLES) { const v = r in ov ? ov[r] : auto[r]; out[r] = v && h.states[v] ? v : ""; }
  return out;
};
const IMAGE_RE = /^\/(local|media|api\/image)\/[A-Za-z0-9._\/-]+$/;


// Texte der Karte (Kacheln, Popups, Kopfzeile, Wetter); fehlt ein Schlüssel in der Sprache, gilt Englisch
const I18N = {
  de: {
    windows: "Fenster", doors: "Türen", covers: "Beschattung", awnings: "Markisen", lights: "Licht", batteries: "Batterien", smoke: "Rauchmelder", water: "Wassermelder", garage: "Garage", locks: "Schlösser",
    presence: "Anwesenheit", motion: "Bewegung", of: "von {n}", ok: "Alles in Ordnung", hints: "{n} Hinweise", hint: "1 Hinweis", inner_door: "Innentür", more: "+{n}", open_since: "{n} offen seit {t}",
    unlocked: "{n} entriegelt", batt_low: "{n} Batterien schwach", batt_low1: "1 Batterie schwach", alarm: "Alarm: {n}", alarm_disarmed: "Unscharf", alarm_armed_home: "Scharf (Zuhause)", alarm_armed_away: "Scharf (Abwesend)", alarm_armed_night: "Scharf (Nacht)", alarm_armed_vacation: "Scharf (Urlaub)", alarm_armed_custom_bypass: "Scharf (Benutzerdefiniert)", alarm_arming: "Wird scharf", alarm_disarming: "Wird unscharf", alarm_pending: "Eingangsverzögerung", alarm_triggered: "Alarm ausgelöst", alarm_unavailable: "Nicht erreichbar", alarm_open: "{n} Fenster/Türen offen", home: "Zu Hause", away: "Unterwegs", on_since: "An seit {t}",
    active_since: "Aktiv seit {t}", open: "Offen", closed: "Geschlossen", on: "An", off: "Aus", close: "Schließen", empty: "Keine passenden Entitäten gefunden.", none_here: "Nichts aktiv.",
    unavailable: "nicht verfügbar", solar: "Solar", battery: "Batterie", full_in: "voll in {t}", empty_in: "leer in {t}", st_temp: "Außentemperatur", st_feels: "Gefühlte Außentemperatur",
    st_dewpoint: "Außen-Taupunkt", st_humidity: "Außen-Luftfeuchte", st_pressure: "Luftdruck (relativ)", st_wind: "Windgeschwindigkeit", st_gust: "Böe", st_max_gust: "Max. Böe heute",
    st_wind_dir: "Windrichtung", st_rain_rate: "Regenrate", st_rain_event: "Regenereignis", st_rain_hour: "Regen letzte Stunde", st_rain_day: "Regen heute", st_rain_week: "Regen Woche",
    st_rain_month: "Regen Monat", st_rain_year: "Regen Jahr", st_uv: "UV-Index", st_solar: "Solarstrahlung", st_lux: "Beleuchtungsstärke", st_in_temp: "Innentemperatur",
    st_in_humidity: "Innen-Luftfeuchte", st_in_dewpoint: "Innen-Taupunkt", g_temp: "Temperatur", g_wind: "Wind", g_rain: "Regen", g_air: "Luft & Licht", g_indoor: "Innen", weather: "Wetter",
    feels: "gefühlt {v}", frost: "Frostgefahr", storm: "Sturmböen {v}", gustl: "Böen {v}", dry: "Trocken", today_v: "Heute {v}", event_v: "Ereignis {v}", dew_v: "Taupunkt {v}",
    uv_v: "UV {v}", heavy: "Starkregen", active_n: "Aktiv ({n})", more_n: "Weitere ({n})", switches: "Schalter", media: "Medien", thermostats: "Thermostate", power: "Stromverbrauch",
    automations: "Automationen", scripts: "Skripte", all_pause: "Alle pausieren", last_run: "Zuletzt vor {t}", never_run: "Noch nie ausgeführt", running: "Läuft", run: "Ausführen",
    disabled: "Deaktiviert", auto_error: "Fehlerhaft", err_n: "Fehlerhaft ({n})", recent_n: "Zuletzt ausgeführt ({n})", off_n: "Deaktiviert ({n})", auto_err1: "Automation „{n}“ fehlerhaft",
    auto_errn: "{n} Automationen fehlerhaft", script_err1: "Skript „{n}“ fehlerhaft", script_errn: "{n} Skripte fehlerhaft", air: "Raumklima", act_ventilate: "Lüften",
    act_open_fully: "Vollständig öffnen", act_ventilate_indirectly: "Indirekt lüften", act_ventilate_for_cooling: "Zum Kühlen lüften", act_continue_ventilating: "Weiterlüften",
    act_close: "Schließen", act_do_not_ventilate: "Nicht lüften", act_wait: "Warten", act_okay: "In Ordnung", act_monitor_only: "Nur beobachten", act_check_sensor: "Sensor prüfen",
    act_unknown: "Unbekannt", risk_low: "Gering", risk_slightly_elevated: "Leicht erhöht", risk_elevated: "Erhöht", risk_high: "Hoch", risk_very_high: "Sehr hoch", mould: "Schimmelrisiko",
    humid: "Luftfeuchte", why_mould_high: "Schimmelrisiko hoch", why_mould_elev: "Schimmelrisiko erhöht", why_close: "Fenster schließen", why_sensor: "Sensor prüfen", why_co2: "CO₂ {v} ppm",
    why_pm: "Feinstaub {v} µg/m³", why_hum: "Luftfeuchte {v} %", air_issue: "{n}: {w}", venting_for: "Lüftung läuft seit {t}", all_ok_n: "Alles in Ordnung ({n})",
    det_unavail: "Melder „{n}“ nicht erreichbar", det_unavailn: "{n} Melder nicht erreichbar", heat_window: "Heizt bei offenem Fenster: {n}", high_power: "Hoher Stromverbrauch: {n}",
    heating: "Heizt", cooling: "Kühlt", t_idle: "Bereit", t_off: "Aus", t_actual: "Ist", t_target: "Soll", win_open: "Fenster offen", total: "Gesamt",
    no_consumers: "Aktuell kein Verbraucher aktiv", app_left: "noch {t}", app_end: "fertig {t}", app_fault: "Störung", app_paused: "Pausiert", app_done: "Fertig", app_done_since: "seit {t}",
    app_starts_in: "Start in {t}", app_waiting: "Wartet auf Start", app_interrupted: "Unterbrochen", app_action: "Aktion erforderlich", forecast_v: "Prognose {v}", offline: "Offline",
    off_for: "seit {t}", all_reachable: "Alle Geräte verfügbar.", dev_off1: "Gerät „{n}“ nicht erreichbar", dev_offn: "{n} Geräte nicht erreichbar", f_house: "Haus", f_grid: "Netz",
    f_import: "Bezug", f_export: "Einspeisung", ft_today: "Heute", f_loss: "Verlust {v} · {p} %", f_inverter: "DC/AC", f_autarky: "Autarkie", f_avg: "Ø Verbrauch", now_c: "Jetzt", today_c: "Heute", f_selfuse: "Eigenverbrauch", ft_charged: "Geladen", ft_discharged: "Entladen", since: "seit {t}", unknown: "Unbekannt", detected: "Erkannt", no_room: "Ohne Raum", opening: "öffnet", closing: "schließt",
    door_opening: "Öffnet", door_closing: "Schließt", door_confirm: "Nochmal tippen", all_on: "Alle an", all_off: "Alle aus", all_up: "Alle auf", all_down: "Alle zu", all_extend: "Alle ausfahren", all_retract: "Alle einfahren", extended: "Ausgefahren", retracted: "Eingefahren", extending: "fährt aus", retracting: "fährt ein", pct_extended: "{n} % ausgefahren", awning_storm: "Markise „{n}“ bei Sturmböen ausgefahren", up: "Auf", down: "Zu", tilt: "Lamellen",
    stop: "Stopp", lock: "Verriegeln", unlock: "Entriegeln", tap_again: "Nochmal tippen", open_for: "Offen seit {t}", closed_s: "Geschlossen", locked_s: "Verriegelt",
    unlocked_s: "Entriegelt", motion_now: "Bewegung", clear: "Ruhig", charging: "lädt {p}", discharging: "entlädt {p}", pct_open: "{n} % offen", off_since: "Aus seit {t}",
    last_motion: "Zuletzt vor {t}", offline_title: "Geräteverfügbarkeit", compass: "N NNO NO ONO O OSO SO SSO S SSW SW WSW W WNW NW NNW", ok_short: "OK", m_co2: "CO₂ {v} ppm",
    m_pm: "PM2,5 {v} µg/m³",
  },
  en: {
    windows: "Windows", doors: "Doors", covers: "Shading", awnings: "Awnings", lights: "Lights", batteries: "Batteries", smoke: "Smoke detectors", water: "Water detectors", garage: "Garage", locks: "Locks",
    presence: "Presence", motion: "Motion", of: "of {n}", ok: "All good", hints: "{n} notices", hint: "1 notice", inner_door: "Interior door", more: "+{n}", open_since: "{n} open for {t}", unlocked: "{n} unlocked",
    batt_low: "{n} batteries low", batt_low1: "1 battery low", alarm: "Alarm: {n}", alarm_disarmed: "Disarmed", alarm_armed_home: "Armed (home)", alarm_armed_away: "Armed (away)", alarm_armed_night: "Armed (night)", alarm_armed_vacation: "Armed (vacation)", alarm_armed_custom_bypass: "Armed (custom)", alarm_arming: "Arming", alarm_disarming: "Disarming", alarm_pending: "Entry delay", alarm_triggered: "Alarm triggered", alarm_unavailable: "Unavailable", alarm_open: "{n} windows/doors open", home: "Home", away: "Away", on_since: "On for {t}", active_since: "Active for {t}", open: "Open",
    closed: "Closed", on: "On", off: "Off", close: "Close", empty: "No matching entities found.", none_here: "Nothing active.", unavailable: "unavailable", solar: "Solar",
    battery: "Battery", full_in: "full in {t}", empty_in: "empty in {t}", st_temp: "Outdoor temperature", st_feels: "Outdoor feels like", st_dewpoint: "Outdoor dew point",
    st_humidity: "Outdoor humidity", st_pressure: "Pressure (relative)", st_wind: "Wind speed", st_gust: "Gust", st_max_gust: "Max gust today", st_wind_dir: "Wind direction",
    st_rain_rate: "Rain rate", st_rain_event: "Rain event", st_rain_hour: "Rain last hour", st_rain_day: "Rain today", st_rain_week: "Rain this week", st_rain_month: "Rain this month",
    st_rain_year: "Rain this year", st_uv: "UV index", st_solar: "Solar radiation", st_lux: "Illuminance", st_in_temp: "Indoor temperature", st_in_humidity: "Indoor humidity",
    st_in_dewpoint: "Indoor dew point", g_temp: "Temperature", g_wind: "Wind", g_rain: "Rain", g_air: "Air & light", g_indoor: "Indoor", weather: "Weather", feels: "feels {v}",
    frost: "Frost risk", storm: "Storm gusts {v}", gustl: "Gusts {v}", dry: "Dry", today_v: "Today {v}", event_v: "Event {v}", dew_v: "Dew point {v}", uv_v: "UV {v}", heavy: "Heavy rain",
    active_n: "Active ({n})", more_n: "Others ({n})", switches: "Switches", media: "Media", thermostats: "Thermostats", power: "Power consumption", automations: "Automations",
    scripts: "Scripts", all_pause: "Pause all", last_run: "{t} ago", never_run: "Never run", running: "Running", run: "Run", disabled: "Disabled", auto_error: "Faulty",
    err_n: "Faulty ({n})", recent_n: "Recently run ({n})", off_n: "Disabled ({n})", auto_err1: "Automation “{n}” faulty", auto_errn: "{n} automations faulty",
    script_err1: "Script “{n}” faulty", script_errn: "{n} scripts faulty", air: "Indoor climate", act_ventilate: "Ventilate", act_open_fully: "Open fully",
    act_ventilate_indirectly: "Ventilate indirectly", act_ventilate_for_cooling: "Ventilate to cool", act_continue_ventilating: "Keep ventilating", act_close: "Close",
    act_do_not_ventilate: "Do not ventilate", act_wait: "Wait", act_okay: "OK", act_monitor_only: "Monitor only", act_check_sensor: "Check sensor", act_unknown: "Unknown", risk_low: "Low",
    risk_slightly_elevated: "Slightly elevated", risk_elevated: "Elevated", risk_high: "High", risk_very_high: "Very high", mould: "Mould risk", humid: "Humidity",
    why_mould_high: "High mould risk", why_mould_elev: "Elevated mould risk", why_close: "Close window", why_sensor: "Check sensor", why_co2: "CO₂ {v} ppm", why_pm: "Fine dust {v} µg/m³",
    why_hum: "Humidity {v} %", air_issue: "{n}: {w}", venting_for: "Ventilating for {t}", all_ok_n: "All fine ({n})", det_unavail: "Detector “{n}” unreachable",
    det_unavailn: "{n} detectors unreachable", heat_window: "Heating with window open: {n}", high_power: "High power consumption: {n}", heating: "Heating", cooling: "Cooling",
    t_idle: "Ready", t_off: "Off", t_actual: "Now", t_target: "Target", win_open: "Window open", total: "Total", no_consumers: "No consumer active right now", app_left: "{t} left",
    app_end: "done {t}", app_fault: "Fault", app_paused: "Paused", app_done: "Done", app_done_since: "for {t}", app_starts_in: "Starts in {t}", app_waiting: "Waiting to start",
    app_interrupted: "Interrupted", app_action: "Action required", forecast_v: "Forecast {v}", offline: "Offline", off_for: "for {t}", all_reachable: "All devices available.",
    dev_off1: "Device “{n}” unreachable", dev_offn: "{n} devices unreachable", f_house: "Home", f_grid: "Grid", f_import: "Import", f_export: "Export", ft_today: "Today", f_loss: "Loss {v} · {p} %", f_inverter: "DC/AC", f_autarky: "Self-sufficiency", f_avg: "Ø consumption", now_c: "Now", today_c: "Today", f_selfuse: "Self-consumption", ft_charged: "Charged", ft_discharged: "Discharged", since: "for {t}", unknown: "Unknown",
    detected: "Detected", no_room: "No room", opening: "opening", closing: "closing", door_opening: "Opening", door_closing: "Closing", door_confirm: "Tap again", all_on: "All on",
    all_off: "All off", all_up: "All open", all_down: "All close", all_extend: "Extend all", all_retract: "Retract all", extended: "Extended", retracted: "Retracted", extending: "extending", retracting: "retracting", pct_extended: "{n} % extended", awning_storm: "Awning “{n}” extended in storm gusts", up: "Open", down: "Close", tilt: "Slats", stop: "Stop", lock: "Lock", unlock: "Unlock", tap_again: "Tap again", open_for: "Open for {t}",
    closed_s: "Closed", locked_s: "Locked", unlocked_s: "Unlocked", motion_now: "Motion", clear: "Clear", charging: "charging {p}", discharging: "discharging {p}", pct_open: "{n} % open",
    off_since: "Off for {t}", last_motion: "{t} ago", offline_title: "Device availability", compass: "N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW", ok_short: "OK",
    m_co2: "CO₂ {v} ppm", m_pm: "PM2.5 {v} µg/m³",
  },
};


// Texte des Editors (Felder, Hinweise, Auswahllisten, Beschriftung der Farb- und Symbolfelder je Kachel und Zustand: sl_<kachel>_<zustand>)
const ED = {
  de: {
    e_rooms: "Nur diese Räume (leer = alle)", e_labels_exclude: "Labels ausschließen (alle Kacheln)", e_weather: "Wetter-Entität",
    e_solar_power: "Solar: Leistung (Sensoren, werden addiert)", e_battery: "Batterie: Ladestand (Sensor, %)", e_expanded: "Details beim Start aufgeklappt",
    e_battery_threshold: "Batterie: schwach unter (%)", e_battery_critical: "Batterie: kritisch unter (%)", e_windows_warn_after: "Fenster: Hinweis nach (Min)", e_windows_alert_after: "Fenster: Alarm nach (Min)", e_doors_warn_after: "Türen: Hinweis nach (Min)", e_doors_alert_after: "Türen: Alarm nach (Min)", e_garage_warn_after: "Garage: Hinweis nach (Min)", e_garage_alert_after: "Garage: Alarm nach (Min)",
    e_thresholds: "Schwellen und Zeiten", e_windows_warn_after: "Fenster: Hinweis nach (Min)", e_windows_alert_after: "Fenster: Alarm nach (Min)", e_doors_warn_after: "Türen: Hinweis nach (Min)", e_doors_alert_after: "Türen: Alarm nach (Min)", e_garage_warn_after: "Garage: Hinweis nach (Min)", e_garage_alert_after: "Garage: Alarm nach (Min)", h_windows_warn_after: "Nach dieser Zeit gilt ein offenes Fenster als Hinweis (0 = aus).", h_windows_alert_after: "Nach dieser Zeit gilt ein offenes Fenster als Alarm (0 = aus).", h_doors_warn_after: "Nach dieser Zeit gilt eine offene Tür als Hinweis (0 = aus). Innentüren sind ausgenommen.", h_doors_alert_after: "Nach dieser Zeit gilt eine offene Tür als Alarm (0 = aus).", h_garage_warn_after: "Nach dieser Zeit gilt ein offenes Garagentor als Hinweis (0 = aus).", h_garage_alert_after: "Nach dieser Zeit gilt ein offenes Garagentor als Alarm (0 = aus).", e_flow_min_power: "Energiefluss: Pfeil aktiv ab (W)", h_flow_min_power: "Ab dieser Leistung gilt ein Fluss als aktiv und wird mit Pfeil und Wert angezeigt.", e_loss_min_solar: "Verlust: nur anzeigen ab Wechselrichter-Leistung (W)", h_loss_min_solar: "Darunter zeigt die Karte keinen Wandlungsverlust, weil kleine Werte stark schwanken. Berücksichtigt Solar, Entladen und Netzladen.", e_loss_max_pct: "Verlust: Obergrenze (%)", e_loss_warn_pct: "Verlust: Warnfarbe ab (%)", h_loss_warn_pct: "Ab diesem Verlust werden Pfeil, Werte und Symbol gelb statt gedämpft.", e_share_min_pct: "Quellenanteil: kleinster angezeigter Anteil (%)", h_share_min_pct: "Kleinere Anteile am Hausverbrauch werden im Balken und in der Zeile ausgeblendet.", e_soc_alert: "Batterie: rot unter (%)", e_soc_warn: "Batterie: gelb unter (%)", h_soc_alert: "Ladestand der Anlagenbatterie, unter dem Symbol und Balken rot werden.", h_soc_warn: "Ladestand der Anlagenbatterie, unter dem Symbol und Balken gelb werden.", h_loss_max_pct: "Höhere Verluste gelten als unplausibel und werden nicht angezeigt.", e_en_limits: "Schwellen",  e_labels: "Label-Filter je Kachel", e_doors_quiet_labels: "Türen: Innentüren (nur anzeigen)", h_doors_quiet_labels: "Türen mit diesem Label erscheinen im Popup, zählen aber nicht als offen und lösen keinen Hinweis oder Alarm aus.", e_inc: "Nur Labels", e_exc: "Labels ausschließen",
    e_battery_capacity: "Batterie: Kapazität (kWh, für Restzeit)", e_energy_flow: "Energiefluss anzeigen", e_sun_arc: "Sonnenverlauf im Hintergrund", e_sun_times: "Sonnenaufgang und -untergang anzeigen", e_sun_night: "Mond und Sterne bei Nacht", e_energy_device: "Energiegerät", h_pair: "Leer lassen: erkannt werden {a} und {b} (Laden/Entladen bzw. Bezug/Einspeisung).", h_energy_device: "Erkennt Solar, Batterie, Netz und Haus automatisch (z. B. S-INV Anlage). Mit vollständiger Flussaufteilung zeigt der Energiefluss auch die einzelnen Pfade. Einzelzuordnungen darunter überschreiben die Erkennung.", e_station_device: "Wetterstation (Gerät)",
    e_station: "Wetterstation: Sensoren zuordnen (erkannte sind vorbelegt)", e_storm_gust: "Sturmböen ab (km/h)", e_heavy_rain: "Starkregen ab (mm/h)", e_rooms_exclude: "Räume ausschließen",
    e_rooms_title: "Räume", rooms_all: "alle", rooms_n: "{n} ausgewählt", rooms_x: "alle außer {n}",
    e_colors: "Kachelfarben", e_reset_colors: "Farben auf Standard zurücksetzen", e_icons: "Kachelsymbole", e_reset_icons: "Symbole auf Standard zurücksetzen", e_reset_accent: "Akzentfarbe zurücksetzen",
    e_power_exclude: "Stromverbrauch: Entitäten ausschließen", e_power_min: "Stromverbrauch: Mindestwert für „aktiv“ (W)", e_power_warn: "Stromverbrauch: Hinweis ab (W, 0 = aus)",
    e_power_alert: "Stromverbrauch: Alarm ab (W, 0 = aus)", e_air_co2_warn: "Raumklima: CO₂-Hinweis ab (ppm, 0 = aus)", e_air_co2_alert: "Raumklima: CO₂-Alarm ab (ppm, 0 = aus)",
    e_air_pm_warn: "Raumklima: Feinstaub-Hinweis PM2,5 ab (µg/m³, 0 = aus)", e_air_pm_alert: "Raumklima: Feinstaub-Alarm PM2,5 ab (µg/m³, 0 = aus)",
    e_air_hum_warn: "Raumklima: Luftfeuchte-Hinweis ab (%, 0 = aus)", e_air_hum_alert: "Raumklima: Luftfeuchte-Alarm ab (%, 0 = aus)",
    e_air_fallback: "Raumklima: Räume ohne FreshAirIQ über Sensoren bewerten", e_recent_hours: "Automationen und Skripte: „aktiv“ nach Ausführung (Std)",
    ap_finished: "Meldung „Programm beendet“", ap_progress: "Fortschritt", ap_temp: "Temperatur (Garraum)", e_appliance_devices: "Geräte auswählen (Waschmaschine, Trockner, Backofen …)",
    e_solar_today: "Solar: Ertrag heute (kWh)", e_solar_forecast: "Solar: Prognose heute (kWh)", e_house_today: "Haus: Verbrauch heute (kWh)",
    e_offline_after: "Geräteverfügbarkeit: Gerät gilt als offline nach (Min)", e_offline_exclude_integrations: "Geräteverfügbarkeit: Integrationen ausschließen (z. B. mobile_app)",
    e_columns: "Spalten (1–6)", e_layout: "Position der Kacheln (belegte Kachel wählen = tauschen)", e_pos_rc: "Zeile {r} · Spalte {c}", pos_none: "– leer –", e_appliance: "Gerät",
    e_ap_all: "Alle Entitäten des Geräts zur Auswahl anbieten", ap_status: "Status", ap_remaining: "Restzeit", ap_elapsed: "Verstrichene Zeit", ap_end: "Ende (Zeitstempel)",
    ap_start_in: "Start in (Verzögerung)", ap_program: "Programm", ap_phase: "Programmphase", ap_problem: "Störung", ap_door: "Tür", e_update_interval: "Aktualisierung (Sek.)", h_update_interval: "Kürzester Abstand zwischen zwei Aktualisierungen der Karte. Größere Werte schonen Prozessor und Akku, z. B. auf Wandtablets. 0 = bei jeder Änderung.", ap_st_run: "Statuswerte „läuft“", ap_st_pause: "Statuswerte „pausiert“", ap_st_wait: "Statuswerte „wartet / Aktion nötig“", ap_st_done: "Statuswerte „fertig“", ap_st_fault: "Statuswerte „Störung“", ap_icon: "Symbol",
    h_ap_st_run: "Werte des Status, bei denen das Gerät läuft. Zur Auswahl stehen die Werte, die der Status-Sensor kennt. Eigene Werte kannst du eintippen.", h_ap_st_pause: "Werte, bei denen das Gerät pausiert. Es zählt weiter als aktiv, der Balken bleibt stehen.",
    h_ap_st_wait: "Werte, bei denen das Gerät auf den Start oder auf dich wartet, z. B. Startverzögerung oder „Aktion erforderlich“.", h_ap_st_done: "Werte, bei denen das Programm beendet ist. Die Zeile bleibt, bis sich der Status ändert oder die Tür geöffnet wird.", h_ap_st_fault: "Werte, bei denen das Gerät eine Störung meldet.",
    h_ap_icon: "Leer = automatisch (Waschmaschine, Trockner, Spülmaschine, Backofen).", sec_filter: "Räume und Filter",
    sec_tiles: "Layout", sec_tilecfg: "Kachel-Einstellungen", e_en_solar: "Solar", e_en_battery: "Batterie", e_en_grid: "Netz", e_en_house: "Haus", e_bg: "Hintergrundbild", sec_weather: "Wetter", sec_energy: "Energie", sec_alarm: "Alarmanlage", e_alarm_entity: "Alarmanlage (Entität)", h_alarm_entity: "Zeigt den Zustand als eigenen Bereich über den Kacheln. Ein Tipp öffnet den Dialog der Anlage.", blk_alarm: "Alarmanlage", sec_appliances: "Geräte im Haus", sec_look: "Darstellung",
    e_station_all: "Alle Entitäten des Geräts zur Auswahl anbieten", e_grid_power: "Netz: Leistung (Bezug/Einspeisung)", e_inverter_ac: "Solar: Wechselrichter AC-Ausgang (Leistung)", h_inverter_ac: "Optional. Damit zeigt der Energiefluss den Wandlungsverlust (Solarleistung minus AC-Ausgang).", e_grid_import: "Netz: Bezug (Leistung)", e_grid_export: "Netz: Einspeisung (Leistung)", e_battery_charge: "Batterie: Laden (Leistung)", e_battery_discharge: "Batterie: Entladen (Leistung)", h_grid_import: "Alternative zu „Netz: Leistung“. Die Karte rechnet Bezug minus Einspeisung. Beide Felder zusammen ausfüllen.", h_grid_export: "Alternative zu „Netz: Leistung“. Die Karte rechnet Bezug minus Einspeisung.", h_battery_charge: "Alternative zu „Batterie: Leistung“. Die Karte rechnet Laden minus Entladen. Beide Felder zusammen ausfüllen.", h_battery_discharge: "Alternative zu „Batterie: Leistung“. Die Karte rechnet Laden minus Entladen.", e_grid_power_invert: "Netz: positiv = Einspeisung",
    e_house_power: "Haus: Verbrauch aktuell (optional, sonst berechnet)", d_theme: "Theme (Home Assistant)", d_dark: "Dunkel", d_light: "Hell", d_glass: "Glas", s_cover: "Füllen",
    s_contain: "Ganz zeigen", p_top_left: "Oben links", p_top: "Oben", p_top_right: "Oben rechts", p_left: "Links", p_center: "Mitte", p_right: "Rechts", p_bottom_left: "Unten links",
    p_bottom: "Unten", p_bottom_right: "Unten rechts", e_design: "Design", e_accent: "Akzentfarbe", e_calm: "Ruhig (keine Animationen)", e_name_mode: "Anzeigename in Popups",
    n_full: "Gerät + Entität (Standard)", n_entity: "Nur Entitätsname", n_device: "Nur Gerätename", e_name_strip_area: "Raumnamen am Namensanfang entfernen",
    e_image: "Hintergrundbild (/local/…)", e_image_size: "Bildgröße", e_image_position: "Bildposition", e_image_dim: "Hintergrund abdunkeln (0–90 %)",
    e_battery_power: "Batterie: Leistung (Laden/Entladen)", e_battery_power_invert: "Batterie: positiv = Entladen", h_rooms: "Leer = alle Räume. Gilt für alle Kacheln.",
    h_rooms_exclude: "Diese Räume werden bei allen Kacheln ignoriert.", h_labels_exclude: "Entitäten und Geräte mit diesen Labels werden bei allen Kacheln ignoriert.",
    h_columns: "Anzahl der Spalten im Kachelraster.", h_expanded: "Zeigt die Details unter den Kacheln schon beim Laden der Karte.",
    h_battery_threshold: "Batterien unter diesem Wert zählen als schwach.", h_battery_critical: "Batterien unter diesem Wert zählen als kritisch und rot.",
    h_recent_hours: "So lange nach der letzten Ausführung gelten Automationen und Skripte als aktiv.",
    h_air_fallback: "Räume ohne FreshAirIQ-Entität werden anhand von CO₂-, Feinstaub- und Luftfeuchte-Sensoren des Raums bewertet.",
    h_air_hum_warn: "Gilt nur für Räume ohne FreshAirIQ. Bei den übrigen bewertet FreshAirIQ das Schimmelrisiko.", h_air_hum_alert: "Gilt nur für Räume ohne FreshAirIQ.",
    h_air_co2_warn: "Gilt für CO₂-Sensoren und den CO₂-Wert von FreshAirIQ.", h_air_pm_warn: "Gilt für Feinstaub-Sensoren (PM2,5) des Raums.",
    h_power_exclude: "Sensoren, die nicht mitzählen sollen, z. B. Gesamtzähler oder doppelte Messungen. Die Sensoren des Energiebereichs (Solar, Batterie, Netz, Haus) sind schon ausgenommen.",
    h_power_min: "Verbraucher unter diesem Wert stehen nicht in der Liste, zählen aber zur Summe.", h_power_warn: "Ab dieser Gesamtleistung wird die Kachel orange.",
    h_power_alert: "Ab dieser Gesamtleistung wird die Kachel rot.", h_name_mode: "Legt fest, wie Namen in Popups und Listen zusammengesetzt werden.",
    h_name_strip_area: "Entfernt den Raumnamen, wenn er am Anfang steht, z. B. „Küche Stehlampe“ wird zu „Stehlampe“.", h_solar_power: "Mehrere Sensoren werden addiert.",
    h_grid_power_invert: "Einschalten, wenn dein Netzsensor Einspeisung als positiven Wert liefert.",
    h_battery_power_invert: "Einschalten, wenn dein Sensor Entladen als positiven Wert liefert.", h_battery_capacity: "Wird für „voll in“ und „leer in“ gebraucht.",
    h_house_power: "Leer lassen, dann berechnet die Karte den Wert aus Solar, Batterie und Netz.",
    h_station_device: "Erkennt die Sensoren des Geräts automatisch. Einzelzuordnungen darunter überschreiben die Erkennung.",
    h_storm_gust: "Ab diesem Wert erscheint „Sturmböen“ in der Wetterzeile. Eine ausgefahrene Markise wird dann als Hinweis gemeldet.", h_weather: "Zeigt Zustand, Temperatur und Symbol in der Wetterzeile. Die Wetterstation ergänzt Wind, Regen und weitere Werte.", h_energy_flow: "Zeigt Solar, Batterie, Haus und Netz als Flussdiagramm. Ausgeschaltet erscheint eine kompakte Energiezeile.", h_sun_night: "Nach Sonnenuntergang wandert der Mond mit seiner Phase über den Bogen, dazu erscheinen ein paar Sterne. Benötigt den Sonnenbogen. Die Phase kommt aus sensor.moon, sonst wird sie berechnet.", h_sun_times: "Uhrzeiten von Sonnenaufgang und -untergang oben in den Ecken. Benötigt die Sun-Integration (sun.sun).", h_sun_arc: "Zeigt den heutigen Sonnenbogen dezent hinter dem Energiefluss, die aktuelle Sonne als Punkt. Benötigt die Sun-Integration (sun.sun) und den Standort in Home Assistant.", h_solar_today: "Tagesertrag in kWh. Erscheint unter der Solarleistung.", h_solar_forecast: "Prognose für heute in kWh. Zeigt den Ertrag als Balken im Verhältnis zur Prognose.", h_battery: "Ladestand in %. Mit der Kapazität berechnet die Karte „voll in“ und „leer in“.", h_battery_power: "Ein Sensor für Laden und Entladen. Alternativ kannst du darunter Laden und Entladen getrennt wählen.", h_grid_power: "Ein Sensor für Bezug und Einspeisung. Alternativ kannst du darunter Bezug und Einspeisung getrennt wählen.", h_house_today: "Tagesverbrauch in kWh. Erscheint beim Haus.", h_section_hidden: "Ausgewählte Bereiche werden auf der Karte nicht angezeigt.", h_air_co2_alert: "Ab diesem Wert gilt der Raum als Alarm (0 = aus).", h_air_pm_alert: "Ab diesem Wert gilt der Raum als Alarm (0 = aus).", h_tile_style: "Form der Kacheln im Raster.", h_radius: "Rundung der Kachelecken in Pixeln.", h_tile_gap: "Abstand zwischen den Kacheln in Pixeln.", h_image_size: "Füllen schneidet das Bild zu, Ganz zeigen lässt es vollständig sichtbar.", h_image_position: "Ausrichtung des Bildes auf der Karte.", h_heavy_rain: "Ab diesem Wert erscheint „Starkregen“ in der Wetterzeile.",
    h_offline_after: "Ein Gerät gilt als nicht erreichbar, wenn alle seine Entitäten so lange „nicht verfügbar“ sind.",
    h_offline_exclude_integrations: "Geräte dieser Integrationen werden ignoriert.",
    h_appliance_devices: "Die Zeile erscheint nur, solange ein Programm läuft oder gerade beendet ist. Die erkannten Entitäten und die Statuswerte kannst du unten je Gerät ändern, z. B. bei Geräten anderer Integrationen.",
    h_ap_all: "Zeigt auch Entitäten, die nicht zur erwarteten Geräteklasse passen.", h_station_all: "Zeigt auch Entitäten, die nicht zur erwarteten Geräteklasse passen.",
    h_image: "Nur lokale Pfade: /local/, /media/ oder /api/image/.", h_image_dim: "Dunkelt das Bild ab, damit Texte lesbar bleiben.", h_calm: "Schaltet Animationen aus.",
    h_accent: "Leer = Akzentfarbe des Themes. Zum Entfernen „Akzentfarbe zurücksetzen“ unten verwenden.", e_dev_missing: "Gerät nicht gefunden ({w}): {id}. Bitte aus der Auswahl entfernen und neu auswählen.",
    e_dev_missing_short: "Gerät nicht gefunden", pr_standard: "Standard", pr_minimal: "Minimal", pr_contrast: "Kontrast", pr_panel: "Wandpanel", e_apply_preset: "Vorlage",
    e_tile_style: "Kachelstil", ts_standard: "Standard", ts_compact: "Kompakt (nur Symbol)", ts_wide: "Breit (Symbol und Text nebeneinander)", e_tile_fill: "Zustandsfarbe der Kachel",
    tf_icon: "Nur Symbol färben", tf_tint: "Hintergrund tönen", tf_outline: "Rahmen färben", e_tile_tint: "Stärke der Hintergrundtönung (%)", e_badge_style: "Zähler an der Kachel",
    bd_number: "Zahl", bd_dot: "Punkt (nur bei Aktivität)", bd_none: "Ausblenden", e_radius: "Eckenradius (px)", e_tile_gap: "Abstand zwischen den Kacheln (px)",
    e_scale: "Größe der Karte (%)", e_autohide: "Kacheln bei Ruhe ausblenden", e_blocks: "Bereiche: Reihenfolge", e_section_hidden: "Bereiche ausblenden", e_blk_n: "Bereich an Position {n}",
    blk_weather: "Wetterkopf", blk_energy: "Energie (Solar, Batterie, Fluss)", blk_appliances: "Geräte im Haus", blk_tiles: "Kacheln",
    blk_summary: "Zusammenfassung und Details",
    h_apply_preset: "Setzt Kachelstil, Zustandsfarbe, Zähler, Radius, Abstand, Größe und Ausblenden. Design, Bereiche, Farben, Symbole und Layout bleiben unverändert. Ändert sich ein Wert, zeigt die Liste „Eigene Einstellungen“.",
    h_tile_fill: "Wie der Zustand einer Kachel sichtbar wird: nur am Symbol, als getönter Hintergrund oder als farbiger Rahmen.", h_tile_tint: "Gilt nur bei „Hintergrund tönen“.",
    h_badge_style: "Der Punkt erscheint nur, wenn die Kachel aktiv ist, einen Hinweis oder einen Alarm zeigt.",
    h_scale: "Vergrößert oder verkleinert die gesamte Karte, z. B. für Wandtablets.",
    h_autohide: "Diese Kacheln erscheinen nur, wenn etwas los ist (aktiv, Hinweis oder Alarm). Sonst verschwinden sie und die übrigen rutschen nach.",
    h_blk_1: "Wähle für jede Position einen Bereich. Ein bereits gesetzter Bereich tauscht den Platz. Ausgeblendete Bereiche behalten ihre Position.", pr_custom: "Eigene Einstellungen", pr_soft: "Weich (abgerundet)",
    h_design: "Material und Farben der Karte. Unabhängig von der Vorlage: Vorlagen ändern das Design nicht.", sl_windows_ok: "Alle geschlossen", sl_windows_active: "Offen",
    sl_windows_warn: "Lange offen", sl_windows_alert: "Sehr lange offen", sl_doors_ok: "Alle geschlossen", sl_doors_active: "Offen", sl_doors_warn: "Lange offen", sl_doors_alert: "Sehr lange offen", sl_covers_idle: "Geschlossen", sl_covers_active: "Offen", sl_awnings_idle: "Eingefahren", sl_awnings_active: "Ausgefahren", sl_awnings_warn: "Ausgefahren bei Sturm", sl_lights_idle: "Ausgeschaltet",
    sl_lights_active: "Eingeschaltet", sl_batteries_ok: "Alle in Ordnung", sl_batteries_warn: "Niedrig", sl_batteries_alert: "Kritisch", sl_smoke_ok: "Alles in Ordnung",
    sl_smoke_warn: "Melder nicht erreichbar", sl_smoke_alert: "Alarm", sl_water_ok: "Alles trocken", sl_water_warn: "Melder nicht erreichbar", sl_water_alert: "Wasser erkannt",
    sl_garage_ok: "Geschlossen", sl_garage_active: "Offen", sl_garage_warn: "Lange offen", sl_garage_alert: "Sehr lange offen", sl_locks_ok: "Verriegelt", sl_locks_warn: "Entriegelt",
    sl_presence_idle: "Niemand zuhause", sl_presence_active: "Jemand zuhause", sl_motion_idle: "Keine Bewegung", sl_motion_active: "Bewegung", sl_switches_idle: "Ausgeschaltet",
    sl_switches_active: "Eingeschaltet", sl_media_idle: "Inaktiv", sl_media_active: "Wiedergabe", sl_thermostats_idle: "Keine Heizaktion", sl_thermostats_active: "Heizt oder kühlt",
    sl_thermostats_warn: "Heizt bei offenem Fenster", sl_air_ok: "Alles in Ordnung", sl_air_active: "Lüften empfohlen", sl_air_warn: "Hinweis", sl_air_alert: "Dringend",
    sl_power_idle: "Geringer Verbrauch", sl_power_active: "Verbrauch", sl_power_warn: "Hoher Verbrauch", sl_power_alert: "Sehr hoher Verbrauch", sl_automations_idle: "Inaktiv",
    sl_automations_active: "Kürzlich aktiv", sl_automations_alert: "Fehler", sl_scripts_idle: "Inaktiv", sl_scripts_active: "Kürzlich aktiv", sl_scripts_alert: "Fehler",
    sl_offline_ok: "Alle verfügbar", sl_offline_warn: "Geräte offline", sl_offline_alert: "Über 24 h offline",
  },
  en: {
    e_rooms: "Only these rooms (empty = all)", e_labels_exclude: "Exclude labels (all tiles)", e_weather: "Weather entity", e_solar_power: "Solar: power (sensors are added up)",
    e_battery: "Battery: charge level (sensor, %)", e_expanded: "Start with details expanded", e_battery_threshold: "Battery: low below (%)", e_battery_critical: "Battery: critical below (%)",
    e_thresholds: "Thresholds and times", e_windows_warn_after: "Windows: notice after (min)", e_windows_alert_after: "Windows: alarm after (min)", e_doors_warn_after: "Doors: notice after (min)", e_doors_alert_after: "Doors: alarm after (min)", e_garage_warn_after: "Garage: notice after (min)", e_garage_alert_after: "Garage: alarm after (min)", h_windows_warn_after: "After this time an open window counts as a notice (0 = off).", h_windows_alert_after: "After this time an open window counts as an alarm (0 = off).", h_doors_warn_after: "After this time an open door counts as a notice (0 = off). Interior doors are excluded.", h_doors_alert_after: "After this time an open door counts as an alarm (0 = off).", h_garage_warn_after: "After this time an open garage door counts as a notice (0 = off).", h_garage_alert_after: "After this time an open garage door counts as an alarm (0 = off).", e_flow_min_power: "Energy flow: arrow active from (W)", h_flow_min_power: "From this power a flow counts as active and is shown with an arrow and value.", e_loss_min_solar: "Loss: only show from inverter power (W)", h_loss_min_solar: "Below this the card shows no conversion loss because small values fluctuate strongly. Includes solar, discharging and grid charging.", e_loss_max_pct: "Loss: upper limit (%)", e_loss_warn_pct: "Loss: warning colour from (%)", h_loss_warn_pct: "From this loss on, arrow, values and symbol turn yellow instead of muted.", e_share_min_pct: "Source share: smallest shown share (%)", h_share_min_pct: "Smaller shares of house consumption are hidden in the bar and the line.", e_soc_alert: "Battery: red below (%)", e_soc_warn: "Battery: yellow below (%)", h_soc_alert: "State of charge of the system battery below which icon and bar turn red.", h_soc_warn: "State of charge of the system battery below which icon and bar turn yellow.", h_loss_max_pct: "Higher losses are considered implausible and not shown.", e_en_limits: "Thresholds", 
    e_labels: "Label filter per tile", e_doors_quiet_labels: "Doors: interior doors (show only)", h_doors_quiet_labels: "Doors with this label appear in the popup but do not count as open and trigger no notice or alarm.", e_inc: "Only labels", e_exc: "Exclude labels", e_battery_capacity: "Battery: capacity (kWh, for time left)", e_energy_flow: "Show energy flow", e_sun_arc: "Sun path in the background", e_sun_times: "Show sunrise and sunset", e_sun_night: "Moon and stars at night", e_energy_device: "Energy device", h_pair: "Leave empty: {a} and {b} are detected (charge/discharge or import/export).", h_energy_device: "Detects solar, battery, grid and house automatically (e.g. S-INV installation). With a complete flow allocation the energy flow also shows the individual paths. Individual assignments below override the detection.",
    e_station_device: "Weather station (device)", e_station: "Weather station: assign sensors (detected ones are pre-filled)", e_storm_gust: "Storm gusts from (km/h)",
    e_heavy_rain: "Heavy rain from (mm/h)", e_rooms_exclude: "Exclude rooms", e_rooms_title: "Rooms", rooms_all: "all", rooms_n: "{n} selected", rooms_x: "all except {n}",
    e_colors: "Tile colors", e_reset_colors: "Reset colors to default", e_icons: "Tile icons",
    e_reset_icons: "Reset icons to default", e_reset_accent: "Reset accent color", e_power_exclude: "Power consumption: exclude entities", e_power_min: "Power consumption: minimum for “active” (W)",
    e_power_warn: "Power consumption: notice from (W, 0 = off)", e_power_alert: "Power consumption: alarm from (W, 0 = off)",
    e_air_co2_warn: "Indoor climate: CO₂ notice from (ppm, 0 = off)", e_air_co2_alert: "Indoor climate: CO₂ alarm from (ppm, 0 = off)",
    e_air_pm_warn: "Indoor climate: PM2.5 notice from (µg/m³, 0 = off)", e_air_pm_alert: "Indoor climate: PM2.5 alarm from (µg/m³, 0 = off)",
    e_air_hum_warn: "Indoor climate: humidity notice from (%, 0 = off)", e_air_hum_alert: "Indoor climate: humidity alarm from (%, 0 = off)",
    e_air_fallback: "Indoor climate: rate rooms without FreshAirIQ by sensors", e_recent_hours: "Automations and scripts: “active” after run (h)", ap_finished: "“Program finished” notice",
    ap_progress: "Progress", ap_temp: "Temperature (cavity)", e_appliance_devices: "Select appliances (washer, dryer, oven …)", e_solar_today: "Solar: yield today (kWh)",
    e_solar_forecast: "Solar: forecast today (kWh)", e_house_today: "House: consumption today (kWh)", e_offline_after: "Device availability: device counts as offline after (min)",
    e_offline_exclude_integrations: "Device availability: exclude integrations (e.g. mobile_app)", e_columns: "Columns (1–6)", e_layout: "Tile positions (pick a used tile = swap)",
    e_pos_rc: "Row {r} · column {c}", pos_none: "– empty –", e_appliance: "Appliance", e_ap_all: "Offer all entities of the device", ap_status: "Status", ap_remaining: "Time remaining",
    ap_elapsed: "Time elapsed", ap_end: "End (timestamp)", ap_start_in: "Start in (delay)", ap_program: "Program", ap_phase: "Program phase", ap_problem: "Fault", ap_door: "Door", e_update_interval: "Refresh (sec.)", h_update_interval: "Shortest time between two refreshes of the card. Higher values save CPU and battery, e.g. on wall tablets. 0 = on every change.", ap_st_run: "Status values “running”", ap_st_pause: "Status values “paused”", ap_st_wait: "Status values “waiting / action needed”", ap_st_done: "Status values “finished”", ap_st_fault: "Status values “fault”", ap_icon: "Icon",
    h_ap_st_run: "Status values for which the appliance is running. The values known to the status sensor are offered. You can type your own.", h_ap_st_pause: "Values for which the appliance is paused. It still counts as active, the bar stands still.",
    h_ap_st_wait: "Values for which the appliance waits for the start or for you, e.g. delayed start or “action required”.", h_ap_st_done: "Values for which the program has ended. The row stays until the status changes or the door is opened.", h_ap_st_fault: "Values for which the appliance reports a fault.",
    h_ap_icon: "Empty = automatic (washer, dryer, dishwasher, oven).",
    sec_filter: "Rooms and filters", sec_tiles: "Layout", sec_tilecfg: "Tile settings", e_en_solar: "Solar", e_en_battery: "Battery", e_en_grid: "Grid", e_en_house: "House", e_bg: "Background image", sec_weather: "Weather", sec_energy: "Energy", sec_alarm: "Alarm panel", e_alarm_entity: "Alarm panel (entity)", h_alarm_entity: "Shows the state as its own section above the tiles. Tap opens the panel dialog.", blk_alarm: "Alarm panel", sec_appliances: "Appliances", sec_look: "Appearance",
    e_station_all: "Offer all entities of the device", e_grid_power: "Grid: power (import/export)", e_inverter_ac: "Solar: inverter AC output (power)", h_inverter_ac: "Optional. Lets the energy flow show the conversion loss (solar power minus AC output).", e_grid_import: "Grid: import (power)", e_grid_export: "Grid: export (power)", e_battery_charge: "Battery: charging (power)", e_battery_discharge: "Battery: discharging (power)", h_grid_import: "Alternative to “Grid: power”. The card calculates import minus export. Fill in both fields.", h_grid_export: "Alternative to “Grid: power”. The card calculates import minus export.", h_battery_charge: "Alternative to “Battery: power”. The card calculates charging minus discharging. Fill in both fields.", h_battery_discharge: "Alternative to “Battery: power”. The card calculates charging minus discharging.", e_grid_power_invert: "Grid: positive = export",
    e_house_power: "House: current consumption (optional, otherwise calculated)", d_theme: "Theme (Home Assistant)", d_dark: "Dark", d_light: "Light", d_glass: "Glass", s_cover: "Fill",
    s_contain: "Show whole", p_top_left: "Top left", p_top: "Top", p_top_right: "Top right", p_left: "Left", p_center: "Center", p_right: "Right", p_bottom_left: "Bottom left",
    p_bottom: "Bottom", p_bottom_right: "Bottom right", e_design: "Design", e_accent: "Accent color", e_calm: "Calm (no animations)", e_name_mode: "Name shown in popups",
    n_full: "Device + entity (default)", n_entity: "Entity name only", n_device: "Device name only", e_name_strip_area: "Remove room name from the start of names",
    e_image: "Background image (/local/…)", e_image_size: "Image size", e_image_position: "Image position", e_image_dim: "Dim background (0–90 %)",
    e_battery_power: "Battery: power (charge/discharge)", e_battery_power_invert: "Battery: positive = discharging", h_rooms: "Empty = all rooms. Applies to all tiles.",
    h_rooms_exclude: "These rooms are ignored by all tiles.", h_labels_exclude: "Entities and devices with these labels are ignored by all tiles.",
    h_columns: "Number of columns in the tile grid.", h_expanded: "Shows the details below the tiles as soon as the card loads.",
    h_battery_threshold: "Batteries below this value count as low.", h_battery_critical: "Batteries below this value count as critical and red.",
    h_recent_hours: "For this long after their last run, automations and scripts count as active.",
    h_air_fallback: "Rooms without a FreshAirIQ entity are rated by the room’s CO₂, fine dust and humidity sensors.",
    h_air_hum_warn: "Only for rooms without FreshAirIQ. For all others FreshAirIQ rates the mould risk.", h_air_hum_alert: "Only for rooms without FreshAirIQ.",
    h_air_co2_warn: "Applies to CO₂ sensors and the CO₂ value from FreshAirIQ.", h_air_pm_warn: "Applies to the room’s fine dust (PM2.5) sensors.",
    h_power_exclude: "Sensors that should not be counted, e.g. main meters or duplicate measurements. The energy sensors (solar, battery, grid, house) are already excluded.",
    h_power_min: "Consumers below this value are not listed but still count towards the total.", h_power_warn: "The tile turns orange from this total power.",
    h_power_alert: "The tile turns red from this total power.", h_name_mode: "Defines how names are composed in popups and lists.",
    h_name_strip_area: "Removes the room name if it starts the name, e.g. “Kitchen Floor lamp” becomes “Floor lamp”.", h_solar_power: "Several sensors are added up.",
    h_grid_power_invert: "Turn on if your grid sensor reports export as a positive value.", h_battery_power_invert: "Turn on if your sensor reports discharging as a positive value.",
    h_battery_capacity: "Needed for “full in” and “empty in”.", h_house_power: "Leave empty and the card calculates it from solar, battery and grid.",
    h_station_device: "Detects the device’s sensors automatically. Individual assignments below override the detection.",
    h_storm_gust: "From this value “storm gusts” appears in the weather row. An extended awning is then reported as a notice.", h_weather: "Shows condition, temperature and icon in the weather row. The weather station adds wind, rain and more.", h_energy_flow: "Shows solar, battery, house and grid as a flow diagram. When off, a compact energy row is shown.", h_sun_night: "After sunset the moon travels across the arc showing its phase, with a few stars. Needs the sun arc. The phase comes from sensor.moon, otherwise it is calculated.", h_sun_times: "Sunrise and sunset times in the top corners. Needs the Sun integration (sun.sun).", h_sun_arc: "Shows today's sun path faintly behind the energy flow, the current sun as a dot. Needs the Sun integration (sun.sun) and the home location in Home Assistant.", h_solar_today: "Yield today in kWh. Shown below the solar power.", h_solar_forecast: "Forecast for today in kWh. Shows the yield as a bar relative to the forecast.", h_battery: "Charge level in %. With the capacity the card calculates “full in” and “empty in”.", h_battery_power: "One sensor for charging and discharging. Alternatively pick charging and discharging separately below.", h_grid_power: "One sensor for import and export. Alternatively pick import and export separately below.", h_house_today: "Consumption today in kWh. Shown at the house.", h_section_hidden: "Selected sections are not shown on the card.", h_air_co2_alert: "From this value the room counts as alarm (0 = off).", h_air_pm_alert: "From this value the room counts as alarm (0 = off).", h_tile_style: "Shape of the tiles in the grid.", h_radius: "Corner rounding of the tiles in pixels.", h_tile_gap: "Spacing between the tiles in pixels.", h_image_size: "Fill crops the image, Show whole keeps it fully visible.", h_image_position: "Alignment of the image on the card.", h_heavy_rain: "From this value “heavy rain” appears in the weather row.",
    h_offline_after: "A device counts as unreachable when all its entities have been “unavailable” for this long.",
    h_offline_exclude_integrations: "Devices of these integrations are ignored.",
    h_appliance_devices: "The row only appears while a program is running or has just finished. You can change the detected entities and the status values per device below, e.g. for appliances of other integrations.",
    h_ap_all: "Also shows entities that do not match the expected device class.", h_station_all: "Also shows entities that do not match the expected device class.",
    h_image: "Local paths only: /local/, /media/ or /api/image/.", h_image_dim: "Dims the image so text stays readable.", h_calm: "Turns animations off.",
    h_accent: "Empty = accent color of the theme. Use “Reset accent color” below to clear it.", e_dev_missing: "Device not found ({w}): {id}. Please remove it from the selection and select it again.",
    e_dev_missing_short: "Device not found", pr_standard: "Standard", pr_minimal: "Minimal", pr_contrast: "Contrast", pr_panel: "Wall panel", e_apply_preset: "Preset",
    e_tile_style: "Tile style", ts_standard: "Standard", ts_compact: "Compact (icon only)", ts_wide: "Wide (icon and text side by side)", e_tile_fill: "Tile state color",
    tf_icon: "Color the icon only", tf_tint: "Tint the background", tf_outline: "Color the border", e_tile_tint: "Background tint strength (%)", e_badge_style: "Tile counter",
    bd_number: "Number", bd_dot: "Dot (only when active)", bd_none: "Hide", e_radius: "Corner radius (px)", e_tile_gap: "Gap between tiles (px)", e_scale: "Card size (%)",
    e_autohide: "Hide tiles when quiet", e_blocks: "Sections: order", e_section_hidden: "Hide sections", e_blk_n: "Section at position {n}", blk_weather: "Weather header",
    blk_energy: "Energy (solar, battery, flow)", blk_appliances: "Appliances", blk_tiles: "Tiles", blk_summary: "Summary and details",
    h_apply_preset: "Sets tile style, state color, counter, radius, gap, size and hiding. Design, sections, colors, icons and layout stay unchanged. If a value changes, the list shows “Custom settings”.",
    h_tile_fill: "How a tile’s state shows: on the icon only, as a tinted background or as a colored border.", h_tile_tint: "Only applies to “Tint the background”.",
    h_badge_style: "The dot only appears when the tile is active or shows a notice or alarm.", h_scale: "Enlarges or shrinks the whole card, e.g. for wall tablets.",
    h_autohide: "These tiles only appear when something is going on (active, notice or alarm). Otherwise they disappear and the others move up.",
    h_blk_1: "Choose a section for each position. A section already placed swaps places. Hidden sections keep their position.", pr_custom: "Custom settings", pr_soft: "Soft (rounded)",
    h_design: "Material and colors of the card. Independent of the preset: presets never change the design.", sl_windows_ok: "All closed", sl_windows_active: "Open",
    sl_windows_warn: "Open for a while", sl_windows_alert: "Open for long", sl_doors_ok: "All closed", sl_doors_active: "Open", sl_doors_warn: "Open for a while", sl_doors_alert: "Open for long", sl_covers_idle: "Closed", sl_covers_active: "Open", sl_awnings_idle: "Retracted", sl_awnings_active: "Extended", sl_awnings_warn: "Extended in storm", sl_lights_idle: "Off", sl_lights_active: "On",
    sl_batteries_ok: "All fine", sl_batteries_warn: "Low", sl_batteries_alert: "Critical", sl_smoke_ok: "All clear", sl_smoke_warn: "Detector unreachable",
    sl_smoke_alert: "Alarm", sl_water_ok: "All dry", sl_water_warn: "Detector unreachable", sl_water_alert: "Water detected", sl_garage_ok: "Closed", sl_garage_active: "Open",
    sl_garage_warn: "Open for a while", sl_garage_alert: "Open for long", sl_locks_ok: "Locked", sl_locks_warn: "Unlocked", sl_presence_idle: "Nobody home",
    sl_presence_active: "Someone home", sl_motion_idle: "No motion", sl_motion_active: "Motion", sl_switches_idle: "Off", sl_switches_active: "On", sl_media_idle: "Idle",
    sl_media_active: "Playing", sl_thermostats_idle: "No heating", sl_thermostats_active: "Heating or cooling", sl_thermostats_warn: "Heating with window open", sl_air_ok: "All fine",
    sl_air_active: "Ventilation recommended", sl_air_warn: "Notice", sl_air_alert: "Urgent", sl_power_idle: "Low consumption", sl_power_active: "Consumption",
    sl_power_warn: "High consumption", sl_power_alert: "Very high consumption", sl_automations_idle: "Idle", sl_automations_active: "Recently active", sl_automations_alert: "Error",
    sl_scripts_idle: "Idle", sl_scripts_active: "Recently active", sl_scripts_alert: "Error", sl_offline_ok: "All available", sl_offline_warn: "Devices offline",
    sl_offline_alert: "Offline for over 24 h",
  },
};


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
// Wechselrichter-Symbol im Energiefluss: Gerätekörper mit Diagonale, links oben Gleichstrom, rechts unten Welle; hängt an currentColor, Größe höchstens 24 px
const inverterIcon = (size, color) => {
  const s = Math.min(Number(size) || 24, 24);
  return `<svg class="inv" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="display:block;${color ? "color:" + color : ""}" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="M5 19L19 5" stroke-width="1.3" opacity=".7"/><path d="M6.5 8.2h4.5"/><path d="M6.5 10.8h4.5" stroke-dasharray="1.5 1.5"/><path d="M12.5 16q1.6-3 3.2 0t3.2 0"/></svg>`;
};
const icoPx = (name, size, color) => `<ha-icon icon="${name}" style="--mdc-icon-size:${size}px;width:${size}px;height:${size}px;display:flex;color:${color}"></ha-icon>`;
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
// Rollen des Energiegeräts (S-INV): Entitäts-ID endet auf die Rolle oder das Attribut sinv_role nennt sie
const ENERGY_ROLES = {
  solar_power: "power_solar", solar_today: "energy_solar_today", battery: "battery_soc", capacity: "capacity_battery",
  bat_charge: "power_battery_charge", bat_discharge: "power_battery_discharge", grid_import: "power_grid_import", grid_export: "power_grid_export",
  grid_power: "power_grid", house_power: "power_house", house_today: "energy_house_today",
  p_sh: "power_solar_to_house", p_sb: "power_solar_to_battery", p_bh: "power_battery_to_house", p_gb: "power_grid_to_battery", p_gh: "power_grid_to_house",
  inv_ac: "power_inverter_ac_output", status: "flow_status", t_import: "energy_grid_import_today", t_export: "energy_grid_export_today", t_charge: "energy_battery_charge_today", t_discharge: "energy_battery_discharge_today",
};
// Rollen eines Energiegeräts aus seinen Sensoren (IDs) bestimmen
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


class ShfdHouseStatusCard extends HTMLElement {
  static getConfigElement() { return document.createElement(EDITOR); }
  static getStubConfig() { return { type: "custom:" + TYPE }; }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._cfg = null; this._hass = null; this._sig = ""; this._expanded = false; this._popup = null; this._reg = null;
    this._armed = null; this._drag = false; this._timer = null;
    this._onKey = (e) => { if (e.key === "Escape" && this._popup) this._closePopup(); };
    this.shadowRoot.addEventListener("click", (e) => this._click(e));
    this.shadowRoot.addEventListener("change", (e) => this._change(e));
    this.shadowRoot.addEventListener("pointerdown", (e) => { if (e.target.closest?.(".rng")) this._drag = true; });
    // Kein Neuaufbau beim Loslassen: sonst wird das Range-Input vor dem change-Event ersetzt und der Dienst nie aufgerufen
    this._onUp = () => { if (this._drag) { this._drag = false; this._sig = ""; } };
  }

  connectedCallback() {
    document.addEventListener("keydown", this._onKey);
    window.addEventListener("pointerup", this._onUp);
    window.addEventListener("pointercancel", this._onUp);
    this._timer = setInterval(() => this._render(), 30000);
  }
  disconnectedCallback() {
    clearTimeout(this._thr); this._thr = null;
    document.removeEventListener("keydown", this._onKey);
    window.removeEventListener("pointerup", this._onUp);
    window.removeEventListener("pointercancel", this._onUp);
    clearInterval(this._timer);
  }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration");
    this._cfg = { ...DEFAULTS, ...config };
    this._layout = layoutOf(config);
    this._cats = this._layout.filter(Boolean);
    this._cfg.columns = Math.max(1, Math.min(6, Math.round(Number(config.columns)) || 3));
    this._expanded = !!this._cfg.expanded;
    this._reg = null; this._sig = "";
    this._render();
  }

  set hass(hass) {
    const old = this._hass, first = !old;
    if (old && (old.entities !== hass.entities || old.devices !== hass.devices || old.areas !== hass.areas)) this._reg = null;
    this._hass = hass;
    if (first) console.info("%c SHFD House Status Card " + VERSION + " ", "background:#334155;color:#f8fafc");
    // Nichts Relevantes geändert (z. B. nur Verbindungsstatus): nicht neu berechnen
    if (!first && old.states === hass.states && old.entities === hass.entities && old.devices === hass.devices && old.areas === hass.areas && old.locale === hass.locale && old.language === hass.language && old.config === hass.config) return;
    this._schedule();
  }

  // Drosselung: höchstens eine Berechnung pro update_interval Sekunden (0 = bei jeder Änderung); der letzte Stand wird immer nachgezogen
  _schedule() {
    const gap = Math.max(0, Number(this._cfg?.update_interval ?? DEFAULTS.update_interval) || 0) * 1000, now = Date.now(), since = now - (this._lastRender || 0);
    if (!this._lastRender || gap === 0 || since >= gap) { clearTimeout(this._thr); this._thr = null; this._render(); return; }
    if (!this._thr) this._thr = setTimeout(() => { this._thr = null; this._render(); }, gap - since);
  }

  getCardSize() { return this._expanded ? 8 : 5; }
  getGridOptions() { return { columns: 12, min_columns: 6, min_rows: 3 }; }

  _registry() {
    if (this._reg) return this._reg;
    const h = this._hass, rooms = arr(this._cfg.rooms), excl = arr(this._cfg.rooms_exclude), map = {}, byDev = {};
    for (const id in h.entities || {}) {
      const ent = h.entities[id];
      if (ent.hidden) continue;
      const dev = ent.device_id ? h.devices?.[ent.device_id] : null;
      if (ent.device_id) (byDev[ent.device_id] ||= []).push(id);
      map[id] = { area: ent.area_id || dev?.area_id || null, labels: new Set([...arr(ent.labels), ...arr(dev?.labels)]) };
    }
    this._reg = { map, rooms, excl, byDev };
    return this._reg;
  }

  _allowed(id, cat, { ignoreRooms = false } = {}) {
    const reg = this._registry(), info = reg.map[id], c = this._cfg;
    if (!info) return !reg.rooms.length || ignoreRooms;
    if (!ignoreRooms && reg.rooms.length && !reg.rooms.includes(info.area)) return false;
    if (!ignoreRooms && reg.excl.length && reg.excl.includes(info.area)) return false;
    const exc = new Set([...arr(c.labels_exclude), ...arr(c[cat + "_exclude_labels"])]);
    for (const l of info.labels) if (exc.has(l)) return false;
    const inc = arr(c[cat + "_labels"]);
    if (inc.length && !inc.some((l) => info.labels.has(l))) return false;
    return true;
  }

  // Geräte, deren Entitäten alle „unavailable“ sind (seit mindestens offline_after Minuten)
  _offline() {
    const h = this._hass, c = this._cfg, reg = this._registry(), out = [], now = Date.now();
    const after = Math.max(0, Number(c.offline_after) || 0) * 60000, skip = new Set(arr(c.offline_exclude_integrations).map((x) => String(x).trim().toLowerCase()));
    for (const dev in reg.byDev) {
      const d = h.devices?.[dev];
      if (!d || d.entry_type === "service" || d.disabled_by) continue;
      const ids = reg.byDev[dev].filter((id) => h.states[id]);
      if (!ids.length) continue;
      const cnt = {};
      for (const id of ids) { const pl = h.entities?.[id]?.platform; if (pl) cnt[pl] = (cnt[pl] || 0) + 1; }
      const integ = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || "";
      if (skip.has(integ.toLowerCase()) || !this._allowed(ids[0], "offline")) continue;
      const allOff = ids.every((id) => h.states[id].state === "unavailable");
      const since = allOff ? Math.max(...ids.map((id) => Date.parse(h.states[id].last_changed) || 0)) : 0;
      const active = allOff && now - since >= after;
      out.push({ id: ids[0], name: d.name_by_user || d.name || ids[0], area: reg.map[ids[0]]?.area || d.area_id || null, integ, active, since: active ? new Date(since).toISOString() : new Date(now).toISOString(), state: active ? "unavailable" : "ok" });
    }
    return out;
  }

  _collect() {
    const h = this._hass, c = this._cfg, out = {}, openAreas = new Set();
    const ePlat = new Set();
    if (c.energy_device) for (const id of this._registry().byDev[c.energy_device] || []) { const pl = h.entities?.[id]?.platform; if (pl) ePlat.add(pl); }
    const powerSkip = new Set([...arr(c.solar_power), c.battery_power, c.grid_power, c.house_power, c.battery_charge, c.battery_discharge, c.grid_import, c.grid_export, c.inverter_ac, ...arr(c.power_exclude)].filter(Boolean));
    const num = (x) => (x == null || x === "" || isNaN(Number(x)) ? null : Number(x));
    for (const cat of CATS) out[cat] = [];
    for (const id in h.states) {
      const s = h.states[id], dom = id.slice(0, id.indexOf(".")), dc = s.attributes.device_class;
      const info = this._registry().map[id];
      const doorQuiet = dc === "door" && arr(c.doors_quiet_labels).some((l) => info?.labels?.has(l));
      const push = (cat, active, extra = {}) => {
        if (!this._cats.includes(cat) || !this._allowed(id, cat, { ignoreRooms: ["presence", "automations", "scripts"].includes(cat) })) return;
        out[cat].push({ id, cat, dc, name: this._name(id, s, info), active, state: s.state, since: s.last_changed, area: info?.area, ...extra });
      };
      if (dom === "automation" || dom === "script") {
        const lt = s.attributes.last_triggered ? Date.parse(s.attributes.last_triggered) : null;
        const err = s.state === "unavailable", isA = dom === "automation";
        const running = !err && (isA ? Number(s.attributes.current) > 0 : s.state === "on"), enabled = !isA || s.state === "on";
        const recent = lt != null && Date.now() - lt < Math.max(1, Number(c.recent_hours) || 24) * 3600000;
        push(isA ? "automations" : "scripts", !err && enabled && (running || recent), { lt, err, error: err, running, enabled, state: s.state });
        continue;
      }
      if (dom === "binary_sensor" && s.state === "unavailable" && DETECTORS[dc]) { push(DETECTORS[dc], false, { fault: true }); continue; }
      if (s.state === "unavailable") continue;
      if (dom === "binary_sensor") {
        const on = s.state === "on";
        if (on && ["window", "opening"].includes(dc) && info?.area) openAreas.add(info.area);
        if (dc === "door") push("doors", on, { quiet: doorQuiet });
        else if (["window", "opening"].includes(dc)) push("windows", on);
        else if (dc === "lock") push("locks", on, { ctl: false });
        else if (dc === "garage_door") push("garage", on, { ctl: false });
        else if (DETECTORS[dc]) push(DETECTORS[dc], on);
        else if (["motion", "occupancy", "presence", "moving"].includes(dc)) push("motion", on);
        else if (dc === "battery" && on) push("batteries", true, { value: null });
      } else if (dom === "sensor" && dc === "battery") {
        const v = parseFloat(s.state);
        if (!isNaN(v)) push("batteries", v < Math.max(Number(c.battery_threshold) || 0, Number(c.battery_critical) || 0), { value: v });
      } else if (dom === "sensor" && dc === "power" && !powerSkip.has(id) && !(ePlat.size && ePlat.has(h.entities?.[id]?.platform))) {
        const w = toW(s);
        if (w > 0) { push("power", w >= (Number(c.power_min) || 0), { w, value: Math.round(w / 5) * 5 }); }
      } else if (dom === "cover") {
        const open = ["open", "opening"].includes(s.state), pos = s.attributes.current_position;
        const extra = { ctl: true, pos: typeof pos === "number" ? pos : null, canPos: !!((s.attributes.supported_features || 0) & 4) };
        if (["garage", "gate"].includes(dc)) push("garage", open, extra);
        else if (dc === "awning") push("awnings", open || (typeof pos === "number" && pos > 0), extra);
        else if (!dc || SHADING.includes(dc)) push("covers", open || (typeof pos === "number" && pos > 0), extra);
      } else if (dom === "switch") push("switches", s.state === "on");
      else if (dom === "media_player") {
        const f = Number(s.attributes.supported_features) || 0, pl = s.state === "playing";
        push("media", pl || s.state === "buffering", { playing: pl, live: ["playing", "paused", "buffering"].includes(s.state), title: s.attributes.media_title || "", artist: s.attributes.media_artist || "", vol: s.attributes.volume_level ?? null, canVol: !!(f & 4), canPrev: !!(f & 16), canNext: !!(f & 32), canPP: !!(f & (1 | 16384)) });
      } else if (dom === "light") {
        const modes = arr(s.attributes.supported_color_modes);
        push("lights", s.state === "on", { bri: s.attributes.brightness ?? null, canBri: modes.some((m) => m !== "onoff") });
      } else if (dom === "lock") push("locks", ["unlocked", "open", "opening", "unlocking", "jammed"].includes(s.state), { ctl: true });
      else if (dom === "binary_sensor" && dc === "lock") push("locks", on, { ctl: false });
      else if (dom === "person") push("presence", s.state === "home");
      else if (dom === "climate") {
        const at = s.attributes, cur = num(at.current_temperature), tgt = num(at.temperature), act = at.hvac_action || "";
        const on = act ? ["heating", "cooling", "drying"].includes(act) : (s.state === "heat" && cur != null && tgt != null && cur < tgt) || (s.state === "cool" && cur != null && tgt != null && cur > tgt);
        push("thermostats", on, { mode: s.state, action: act, cur, tgt, step: num(at.target_temp_step) || (tempUnit(h) === "°F" ? 1 : 0.5), tmin: num(at.min_temp), tmax: num(at.max_temp), canTemp: !!((Number(at.supported_features) || 0) & 1) });
      }
    }
    if (this._cats.includes("offline")) out.offline = this._offline();
    if (this._cats.includes("air")) out.air = this._air();
    const storm = out.awnings.length ? this._storm() : null;
    for (const i of out.awnings) { i.storm = !!(storm && i.active); i.stormText = storm ? storm.text : ""; i.value = i.storm ? 1 : 0; }
    for (const i of out.thermostats) i.winOpen = !!(i.active && i.area && openAreas.has(i.area));
    for (const cat of CATS) out[cat].sort((a, b) => (b.active - a.active) || (cat === "power" ? b.w - a.w : 0) || (cat === "media" ? (b.playing || 0) - (a.playing || 0) : 0) || a.name.localeCompare(b.name));
    return out;
  }

  // Anzeigename: Standard ist der Friendly Name (Gerät + Entität); wahlweise nur Entität oder nur Gerät, optional ohne Raumpräfix
  _name(id, s, info) {
    const h = this._hass, c = this._cfg, full = String(s.attributes.friendly_name || "").trim();
    if (!full) return id;
    const ent = h.entities?.[id], dev = ent?.device_id ? h.devices?.[ent.device_id] : null, dn = String(dev?.name_by_user || dev?.name || "").trim();
    let n = full;
    if (dn && c.name_mode === "device") n = dn;
    else if (dn && c.name_mode === "entity" && full.length > dn.length && full.toLowerCase().startsWith(dn.toLowerCase() + " ")) n = full.slice(dn.length + 1).trim() || full;
    const an = String((info?.area && h.areas?.[info.area]?.name) || "").trim();
    if (c.name_strip_area && an && n.length > an.length && n.toLowerCase().startsWith(an.toLowerCase() + " ")) n = n.slice(an.length + 1).trim() || n;
    return n.charAt(0).toUpperCase() + n.slice(1);
  }

  // Raumklima: FreshAirIQ-Empfehlungen je Raum (Attribut freshairiq_room_payload), ergänzt um CO2/PM2,5-Sensoren des Raums
  _air() {
    const h = this._hass, c = this._cfg, reg = this._registry(), out = [];
    const num = (x) => (x == null || x === "" || typeof x === "boolean" || isNaN(Number(x)) ? null : Number(x));
    const co2 = {}, pm = {}, hum = {}, sid = {}, mouldDev = {}, mouldArea = {}, recs = [];
    const mx = (o, k, v) => { if (o[k] == null || v > o[k]) o[k] = v; };
    for (const id in h.states) {
      const s = h.states[id], at = s.attributes, dom = id.slice(0, id.indexOf(".")), info = reg.map[id], area = info?.area || null, dev = h.entities?.[id]?.device_id || null;
      if (at.freshairiq_room_payload && typeof at.freshairiq_room_payload === "object") { recs.push(id); continue; }
      const lvl = normKey(at.mould_level ?? (/mould|schimmel/i.test(id) ? s.state : ""));
      if (AIR_RISKS.includes(lvl)) { if (dev) mouldDev[dev] = lvl; if (area) mouldArea[area] = lvl; }
      if (dom !== "sensor" || !area) continue;
      const v = num(s.state), dc = at.device_class;
      if (v == null || !this._allowed(id, "air")) continue;
      const key = dc === "carbon_dioxide" ? "co2" : dc === "pm25" ? "pm" : dc === "humidity" && String(at.unit_of_measurement || "%") === "%" ? "hum" : "";
      if (!key) continue;
      mx(key === "co2" ? co2 : key === "pm" ? pm : hum, area, v);
      sid[area] ||= id;
    }
    const covered = new Set();
    const level = (it) => {
      let lv = "ok", why = "";
      const up = (l, w) => { if (AIR_RANK[l] > AIR_RANK[lv]) { lv = l; why = w; } };
      const f = (n) => Math.round(n * 10) / 10;
      if (it.mould === "high" || it.mould === "very_high") up("alert", tr(h, "why_mould_high"));
      if (it.co2 != null && c.air_co2_alert > 0 && it.co2 >= c.air_co2_alert) up("alert", tr(h, "why_co2", { v: Math.round(it.co2) }));
      if (it.pm != null && c.air_pm_alert > 0 && it.pm >= c.air_pm_alert) up("alert", tr(h, "why_pm", { v: f(it.pm) }));
      if (it.fallback && it.hum != null && c.air_hum_alert > 0 && it.hum >= c.air_hum_alert) up("alert", tr(h, "why_hum", { v: Math.round(it.hum) }));
      if (it.mould === "elevated") up("warn", tr(h, "why_mould_elev"));
      if (it.closeRec || it.action === "close") up("warn", tr(h, "why_close"));
      if (it.action === "check_sensor") up("warn", tr(h, "why_sensor"));
      if (it.co2 != null && c.air_co2_warn > 0 && it.co2 >= c.air_co2_warn) up("warn", tr(h, "why_co2", { v: Math.round(it.co2) }));
      if (it.pm != null && c.air_pm_warn > 0 && it.pm >= c.air_pm_warn) up("warn", tr(h, "why_pm", { v: f(it.pm) }));
      if (it.fallback && it.hum != null && c.air_hum_warn > 0 && it.hum >= c.air_hum_warn) up("warn", tr(h, "why_hum", { v: Math.round(it.hum) }));
      if (AIR_VENT.includes(it.action)) up("vent", tr(h, "act_" + it.action));
      return [lv, why];
    };
    const push = (id, area, extra) => {
      const it = { id, dc: "", area: null, room: area, since: h.states[id].last_changed, ...extra };
      const [lv, why] = level(it);
      const an = (area && h.areas?.[area]?.name) || "";
      Object.assign(it, { lv, why, rank: AIR_RANK[lv], active: lv !== "ok", name: an || extra.name || id, state: lv + "|" + (it.action || "") + "|" + Math.round((it.co2 || 0) / 10) + "|" + Math.round(it.pm || 0) + "|" + Math.round(it.hum || 0) + "|" + (it.mould || ""), value: it.rank });
      out.push(it);
    };
    for (const id of recs) {
      const s = h.states[id], at = s.attributes, p = at.freshairiq_room_payload, info = reg.map[id], area = info?.area || null, dev = h.entities?.[id]?.device_id || null;
      if (s.state === "unavailable" || !this._allowed(id, "air")) continue;
      const action = normKey(at.action ?? s.state), mould = normKey(p.mould_level ?? at.mould_level ?? (dev && mouldDev[dev]) ?? (area && mouldArea[area]) ?? "");
      if (area) covered.add(area);
      push(id, area, { name: this._name(id, s, info), action: AIR_ACTIONS.includes(action) ? action : "unknown", reason: typeof p.reason === "string" ? p.reason : "", mould: AIR_RISKS.includes(mould) ? mould : "",
        co2: (p.co2_available === false ? null : num(p.co2)) ?? (area ? co2[area] ?? null : null), pm: area ? pm[area] ?? null : null, hum: num(p.humidity) ?? (area ? hum[area] ?? null : null),
        closeRec: p.close_recommended === true, venting: p.active === true, ventMin: num(p.session_elapsed_min) });
    }
    if (c.air_fallback !== false) {
      for (const area of new Set([...Object.keys(co2), ...Object.keys(pm), ...Object.keys(hum)])) {
        if (covered.has(area)) continue;
        push(sid[area], area, { action: "", reason: "", mould: mouldArea[area] || "", co2: co2[area] ?? null, pm: pm[area] ?? null, hum: hum[area] ?? null, fallback: true });
      }
    }
    out.sort((a, b) => b.rank - a.rank || a.name.localeCompare(b.name, locOf(h)));
    return out;
  }

  _airLabel(i) {
    const h = this._hass, act = i.action ? tr(h, "act_" + i.action) : "";
    return AIR_VENT.includes(i.action) ? act : i.rank >= 2 && i.why ? i.why : act || i.why || tr(h, "ok_short");
  }

  // Popup-Rahmen: Titel (bereits maskiert), optionaler Kopfbereich, Inhalt
  _dialog(title, head, body) {
    const t = (k) => tr(this._hass, k);
    let bg = "";
    if (this.getAttribute("design") === "theme") { try { bg = ` style="--hrc-dlg-bg:${opaqueThemeBg(this)}"`; } catch (e) { /* CSS-Variable des Themes */ } }
    return `<div class="overlay" data-close="1"${bg}><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
      <div class="dh"><div class="t" id="dlg-title">${title}</div>${head}<button class="btn cl" data-close="1" aria-label="${t("close")}">✕</button></div>${body}</div></div>`;
  }

  // Sturmböen an der Wetterstation (aktuelle Böe oder Windgeschwindigkeit ab storm_gust); null = kein Sturm oder keine Messwerte
  _storm() {
    const lim = Number(this._cfg.storm_gust);
    if (!(lim > 0)) return null;
    const gust = this._sv("st_gust"), wind = this._sv("st_wind"), top = [gust, wind].filter((x) => x && x.raw >= lim).sort((a, b) => b.raw - a.raw)[0];
    return top || null;
  }

  _ageMin(i) { return (Date.now() - Date.parse(i.since)) / 60000; }

  _stage(i) {
    const c = this._cfg, m = this._ageMin(i), k = ["doors", "garage"].includes(i.cat) ? i.cat : "windows";
    const alert = Number(c[k + "_alert_after"]), warn = Number(c[k + "_warn_after"]);
    if (alert > 0 && m >= alert) return "alert";
    if (warn > 0 && m >= warn) return "warn";
    return "";
  }

  _issues(data) {
    const h = this._hass, list = [];
    for (const cat of ["windows", "doors", "garage"]) {
      for (const i of data[cat].filter((x) => x.active && !x.quiet)) {
        const sev = this._stage(i);
        if (sev) list.push({ sev, t: tr(h, "open_since", { n: i.name, t: fmtDuration(this._ageMin(i)) }) });
      }
    }
    for (const cat of ["smoke", "water"]) {
      for (const i of data[cat].filter((x) => x.active)) list.push({ sev: "alert", t: tr(h, "alarm", { n: i.name }) });
      const f = data[cat].filter((x) => x.fault);
      if (f.length) list.push({ sev: "warn", t: f.length === 1 ? tr(h, "det_unavail", { n: f[0].name }) : tr(h, "det_unavailn", { n: f.length }) });
    }
    for (const i of data.air.filter((x) => x.rank >= 2)) list.push({ sev: i.rank >= 3 ? "alert" : "warn", t: tr(h, "air_issue", { n: i.name, w: i.why }) });
    for (const i of data.awnings.filter((x) => x.storm)) list.push({ sev: "warn", t: tr(h, "awning_storm", { n: i.name }) });
    const hw = data.thermostats.filter((x) => x.winOpen);
    if (hw.length) list.push({ sev: "warn", t: tr(h, "heat_window", { n: hw[0].name + (hw.length > 1 ? " +" + (hw.length - 1) : "") }) });
    const pc = this._cfg, ps = data.power.reduce((a, x) => a + x.w, 0);
    if (pc.power_warn > 0 && ps >= pc.power_warn) list.push({ sev: pc.power_alert > 0 && ps >= pc.power_alert ? "alert" : "warn", t: tr(h, "high_power", { n: fmtPower(h, ps) }) });
    for (const i of data.locks.filter((x) => x.active)) list.push({ sev: "warn", t: tr(h, "unlocked", { n: i.name }) });
    for (const [cat, k] of [["automations", "auto_err"], ["scripts", "script_err"]]) {
      const bad = data[cat].filter((x) => x.error);
      if (bad.length) list.push({ sev: "alert", t: bad.length === 1 ? tr(h, k + "1", { n: bad[0].name }) : tr(h, k + "n", { n: bad.length }) });
    }
    const offl = data.offline.filter((x) => x.active);
    if (offl.length) list.push({ sev: "warn", t: offl.length === 1 ? tr(h, "dev_off1", { n: offl[0].name }) : tr(h, "dev_offn", { n: offl.length }) });
    const low = data.batteries.filter((x) => x.active).length;
    if (low) list.push({ sev: "warn", t: low === 1 ? tr(h, "batt_low1") : tr(h, "batt_low", { n: low }) });
    list.sort((a, b) => (a.sev === b.sev ? 0 : a.sev === "alert" ? -1 : 1));
    return list;
  }

  _isNight(w) {
    const sun = this._hass.states["sun.sun"];
    if (sun) return sun.state === "below_horizon";
    if (w?.state === "clear-night") return true;
    const hr = new Date().getHours();
    return hr < 6 || hr >= 21;
  }

  _stationMap() {
    const h = this._hass, c = this._cfg, dev = c.station_device || "";
    if (!this._stCache || this._stCache.dev !== dev || this._stCache.ents !== h.entities) this._stCache = { dev, ents: h.entities, map: dev ? detectStation(h, dev) : {} };
    const out = { ...this._stCache.map };
    for (const k of STATION_KEYS) if (c[k]) { if (c[k] === "-") delete out[k]; else out[k] = c[k]; }
    return out;
  }

  // Wert einer Stationsgröße: raw in Basiseinheit (°C, km/h, mm, hPa), text in der Systemeinheit von Home Assistant
  _sv(key, map = this._stationMap()) {
    const h = this._hass, id = map[key], st = id && h.states[id];
    if (!st || ["unknown", "unavailable", ""].includes(st.state)) return null;
    let v = parseFloat(st.state);
    if (isNaN(v)) return null;
    const u = String(st.attributes.unit_of_measurement || "").trim(), ul = u.toLowerCase();
    const sysF = h.config?.unit_system?.temperature === "°F", metric = (h.config?.unit_system?.length || "km") === "km";
    const n = (x, d = 1) => numFmt(h, x, d);
    let raw = v, text;
    if (/temp|dewpoint|feels/.test(key)) {
      raw = u === "°F" ? (v - 32) * 5 / 9 : v;
      text = `${n(sysF ? raw * 9 / 5 + 32 : raw)} ${sysF ? "°F" : "°C"}`;
    } else if (/humidity/.test(key)) { text = `${Math.round(v)} %`; }
    else if (/^st_(wind|gust|max_gust)$/.test(key)) {
      raw = ul === "m/s" ? v * 3.6 : ul === "mph" ? v * 1.609344 : ul === "kn" || ul === "kt" ? v * 1.852 : ul === "ft/s" ? v * 1.09728 : v;
      text = metric ? `${n(raw)} km/h` : `${n(raw / 1.609344)} mph`;
    } else if (key === "st_wind_dir") { text = `${Math.round(v)}°`; }
    else if (/rain/.test(key)) {
      raw = ul.startsWith("in") ? v * 25.4 : ul.startsWith("cm") ? v * 10 : v;
      const rate = key === "st_rain_rate";
      text = metric ? `${n(raw, 1)} ${rate ? "mm/h" : "mm"}` : `${n(raw / 25.4, 2)} ${rate ? "in/h" : "in"}`;
    } else if (key === "st_pressure") {
      raw = ul === "kpa" ? v * 10 : ul === "pa" ? v / 100 : ul === "inhg" ? v * 33.8639 : ul === "mmhg" ? v * 1.33322 : v;
      text = metric ? `${n(raw)} hPa` : `${n(raw / 33.8639, 2)} inHg`;
    } else if (key === "st_uv") { text = n(v, v < 10 ? 1 : 0); }
    else if (key === "st_solar") { text = `${Math.round(v)} W/m²`; }
    else if (key === "st_lux") { text = `${Math.round(v)} lx`; }
    else text = `${n(v)} ${u}`.trim();
    return { id, raw, text, num: text.replace(/\s*[^\d.,\-]+$/, "") };
  }

  _compass(deg) {
    const list = tr(this._hass, "compass").split(" ");
    return list[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
  }

  // Eigener Bereich für die Alarmanlage: Zustand, Farbe und Tipp für den Dialog
  _alarm(data) {
    const h = this._hass, c = this._cfg, id = c.alarm_entity;
    if (!id) return "";
    const st = h.states?.[id];
    if (!st) return "";
    const state = String(st.state || "unavailable");
    const text = tr(h, "alarm_" + state) || state;
    const cls = state === "triggered" ? "triggered" : (state === "pending" || state === "arming" || state === "disarming") ? "pending" : state.startsWith("armed") ? "armed" : "disarmed";
    const icon = state === "triggered" ? "mdi:alarm-light" : state.startsWith("armed") ? "mdi:shield-home" : "mdi:shield-off-outline";
    const open = state.startsWith("armed") && data ? [...(data.windows || []), ...(data.doors || [])].filter((i) => i.active && !i.quiet).length : 0;
    const sub = open ? tr(h, "alarm_open", { n: open }) : "";
    return `<div class="alarm ${cls}" data-more="${esc(id)}" role="button" tabindex="0"><ha-icon icon="${icon}"></ha-icon><div class="al"><div class="an">${esc(st.attributes?.friendly_name || id)}</div><div class="as">${esc(text)}${sub ? " · " + esc(sub) : ""}</div></div><ha-icon icon="mdi:chevron-right"></ha-icon></div>`;
  }


  _header() {
    const h = this._hass, c = this._cfg, t = (k, v) => tr(h, k, v);
    const map = this._stationMap(), sv = (k) => this._sv(k, map);
    const w = c.weather && h.states[c.weather], hasStation = STATION_KEYS.some((k) => map[k]);
    let tone = "", wx = "";
    if (w || hasStation) {
      const cond = w?.state, night = this._isNight(w);
      const label = w ? (h.formatEntityState && h.formatEntityState(w)) || h.localize?.("component.weather.entity_component._.state." + cond) || cond : "";
      let icon = w ? WEATHER_ICONS[cond] || "mdi:weather-cloudy" : "mdi:thermometer";
      if (night && cond === "sunny") icon = "mdi:weather-night"; else if (night && cond === "partlycloudy") icon = "mdi:weather-night-partly-cloudy"; else if (!night && cond === "clear-night") icon = "mdi:weather-sunny";
      tone = !w ? "" : ["rainy", "pouring", "lightning", "lightning-rainy", "snowy", "snowy-rainy", "hail", "fog"].includes(cond) ? "wet" : night ? "night" : ["sunny", "partlycloudy"].includes(cond) ? "sun" : "cloud";
      const slots = [];
      // 1) Temperatur
      const tmp = sv("st_temp"), feels = sv("st_feels"), dew = sv("st_dewpoint");
      let tText = tmp?.text;
      if (!tmp && w && w.attributes.temperature != null) tText = numFmt(h, Math.round(w.attributes.temperature * 10) / 10) + " " + (w.attributes.temperature_unit || h.config?.unit_system?.temperature || "°C");
      let sub = esc(label || ""), subCol = "";
      if (tmp && feels && Math.abs(feels.raw - tmp.raw) >= 2) sub = [label, t("feels", { v: feels.text.replace(/ ?°[CF]$/, "°") })].filter(Boolean).map(esc).join(" · ");
      if (tmp && tmp.raw <= 1 && dew && dew.raw <= 0) { sub = icoPx("mdi:snowflake-alert", 13, "var(--hrc-open)") + " " + esc(t("frost")); subCol = "var(--hrc-open)"; }
      if (tText) slots.push(`<div class="hd wx" data-wx="1"><ha-icon icon="${icon}"></ha-icon><div class="wv"><div class="hv">${esc(tText)}</div><div class="hl"${subCol ? ` style="color:${subCol}"` : ""}>${sub}</div></div></div>`);
      // 2) Wind
      const wind = sv("st_wind"), gust = sv("st_gust"), mg = sv("st_max_gust"), dir = sv("st_wind_dir");
      if (wind) {
        const rot = dir ? (dir.raw + 180) % 360 : null;
        let ws = [dir ? this._compass(dir.raw) : "", gust ? t("gustl", { v: numFmt(h, (h.config?.unit_system?.length || "km") === "km" ? gust.raw : gust.raw / 1.609344, 0) }) : ""].filter(Boolean).join(" · "), wcol = "";
        if (mg && mg.raw >= Number(c.storm_gust)) { ws = t("storm", { v: mg.text }); wcol = "var(--hrc-warn)"; }
        slots.push(`<div class="hd wnd" data-wx="1">${rot != null ? `<ha-icon icon="mdi:navigation" style="transform:rotate(${rot}deg)"></ha-icon>` : '<ha-icon icon="mdi:weather-windy"></ha-icon>'}<div class="wv"><div class="hv">${esc(wind.text)}</div><div class="hl"${wcol ? ` style="color:${wcol}"` : ""}>${esc(ws)}</div></div></div>`);
      }
      // 3) Regen oder Luftfeuchte
      const rate = sv("st_rain_rate"), ev = sv("st_rain_event"), day = sv("st_rain_day"), hum = sv("st_humidity");
      if (rate && rate.raw > 0.05) {
        const heavy = rate.raw >= Number(c.heavy_rain), col = heavy ? "var(--hrc-alert)" : "var(--hrc-open)";
        slots.push(`<div class="hd rain" data-wx="1"><ha-icon icon="${heavy ? "mdi:weather-pouring" : "mdi:weather-rainy"}" style="color:${col}"></ha-icon><div class="wv"><div class="hv" style="color:${col}">${esc(rate.text)}</div><div class="hl">${esc(heavy ? t("heavy") + (day ? " · " + t("today_v", { v: day.text }) : "") : day ? t("today_v", { v: day.text }) : ev ? t("event_v", { v: ev.text }) : "")}</div></div></div>`);
      } else if (hum) {
        slots.push(`<div class="hd hum" data-wx="1"><ha-icon icon="mdi:water-percent"></ha-icon><div class="wv"><div class="hv">${esc(hum.text)}</div><div class="hl">${esc(dew ? t("dew_v", { v: dew.text.replace(/ ?°[CF]$/, "°") }) : day ? t("today_v", { v: day.text }) : "")}</div></div></div>`);
      } else if (rate) {
        slots.push(`<div class="hd hum" data-wx="1"><ha-icon icon="mdi:weather-rainy"></ha-icon><div class="wv"><div class="hv">${t("dry")}</div><div class="hl">${esc(day ? t("today_v", { v: day.text }) : "")}</div></div></div>`);
      }
      // 4) UV nur ab Index 3
      const uv = sv("st_uv");
      if (uv && uv.raw >= 3) {
        const col = uv.raw >= 6 ? "var(--hrc-warn)" : "var(--hrc-moving)";
        slots.push(`<div class="hd uv" data-wx="1"><ha-icon icon="mdi:sun-wireless-outline" style="color:${col}"></ha-icon><div class="wv"><div class="hv" style="color:${col}">${esc(t("uv_v", { v: uv.text }))}</div></div></div>`);
      }
      if (slots.length) wx = `<div class="head wxh ${tone}">${slots.join("")}</div>`;
    }
    // Energie-Kopfzeile nur ohne Energiefluss (mit Energiefluss stehen Solar und Batterie dort)
    let en = "";
    if (!c.energy_flow) {
      const parts = [], ec = this._ec();
      const solar = arr(ec.solar_power).filter((id) => h.states[id]);
      const val = (id) => entState(h, id), etxt = (st) => kwhTxt(h, st);
      if (solar.length) {
        const sum = solar.reduce((a, id) => a + (isNaN(toW(h.states[id])) ? 0 : toW(h.states[id])), 0);
        const extra = this._solarExtra("hl");
        parts.push(`<div class="hd sol" data-more="${esc(solar[0])}"><ha-icon icon="mdi:solar-power-variant"></ha-icon><div class="bw"><div class="hv">${fmtPower(h, sum)}</div>${extra || `<div class="hl">${tr(h, "solar")}</div>`}</div></div>`);
      }
      const en2 = this._energy();
      if (en2.house != null) {
        const ht = val(ec.house_today), g = en2.grid, imp = g != null && g >= 1, exp = g != null && g <= -1;
        const gl = g != null ? `<div class="hl" style="color:${imp ? "var(--hrc-open)" : exp ? "var(--hrc-ok)" : ""}">${esc(imp ? t("f_import") + " " + fmtPower(h, g) : exp ? t("f_export") + " " + fmtPower(h, -g) : t("f_grid") + " " + fmtPower(h, 0))}</div>` : "";
        parts.push(`<div class="hd hse"${en2.houseId ? ` data-more="${esc(en2.houseId)}"` : ""}><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><div class="bw"><div class="hv">${fmtPower(h, en2.house)}</div><div class="hl">${esc(ht ? t("today_v", { v: etxt(ht) }) : t("f_house"))}</div>${gl}</div></div>`);
      }
      const b = ec.battery && h.states[ec.battery];
      if (b) {
        const v = parseFloat(b.state), ok = !isNaN(v), pct = ok ? Math.max(0, Math.min(100, v)) : 0;
        let flow = 0, ptxt = "";
        if (en2.bat != null && Math.abs(en2.bat) >= en2.act) { flow = en2.bat > 0 ? 1 : -1; ptxt = fmtPower(h, Math.abs(en2.bat)); }
        const icon = batteryIcon(ok ? pct : NaN, flow > 0);
        const col = pct < nmv(this._cfg.soc_alert, 20) ? "alert" : pct < nmv(this._cfg.soc_warn, 40) ? "warn" : "ok";
        const label = flow > 0 ? tr(h, "charging", { p: ptxt }) : flow < 0 ? tr(h, "discharging", { p: ptxt }) : tr(h, "battery");
        const fcol = flow > 0 ? "var(--hrc-ok)" : "var(--hrc-heat)";
        const fico = flow ? `<span class="fa">${icoPx(flow > 0 ? "mdi:arrow-up-bold" : "mdi:arrow-down-bold", 14, fcol)}</span>` : "";
        parts.push(`<div class="hd bat ${col} ${flow > 0 ? "chg" : flow < 0 ? "dis" : ""}" data-more="${esc(ec.battery)}"><ha-icon icon="${icon}"></ha-icon><div class="bw"><div class="hv">${ok ? Math.round(v) + " %" : esc(b.state)}${fico}</div>
          <div class="bar"><i style="width:${pct}%"></i></div><div class="hl">${esc(label)}</div></div></div>`);
      }
      if (parts.length) en = `<div class="head en">${parts.join("")}</div>`;
    }
    return { wx, en };
  }

  _weatherPopup() {
    const h = this._hass, t = (k, v) => tr(h, k, v), map = this._stationMap(), sv = (k) => this._sv(k, map);
    const groups = [
      ["g_temp", ["st_temp", "st_feels", "st_dewpoint", "st_humidity"]],
      ["g_wind", ["st_wind", "st_wind_dir", "st_gust", "st_max_gust"]],
      ["g_rain", ["st_rain_rate", "st_rain_event", "st_rain_hour", "st_rain_day", "st_rain_week", "st_rain_month", "st_rain_year"]],
      ["g_air", ["st_pressure", "st_uv", "st_solar", "st_lux"]],
      ["g_indoor", ["st_in_temp", "st_in_humidity", "st_in_dewpoint"]],
    ];
    let body = "";
    for (const [g, keys] of groups) {
      const rows = keys.map((k) => {
        const v = sv(k);
        if (!v) return "";
        const txt = k === "st_wind_dir" ? `${v.text} (${this._compass(v.raw)})` : v.text;
        return `<div class="row"><div class="n" data-more="${esc(v.id)}">${esc(t(k))}</div><div class="s" style="color:var(--hrc-text);margin:0;white-space:nowrap">${esc(txt)}</div></div>`;
      }).join("");
      if (rows) body += `<div class="sec">${esc(t(g))}</div>${rows}`;
    }
    const w = this._cfg.weather && h.states[this._cfg.weather];
    if (w) body = `<div class="row"><div class="n" data-more="${esc(this._cfg.weather)}">${esc(t("weather"))}</div><div class="s" style="color:var(--hrc-text);margin:0">${esc((h.formatEntityState && h.formatEntityState(w)) || w.state)}</div></div>` + body;
    if (!body) body = `<div class="empty">${t("empty")}</div>`;
    return this._dialog(esc(t("weather")), "", body);
  }

  // Konfiguration mit Energiegerät: erkannte Sensoren füllen leere Felder; eigene Zuordnungen haben Vorrang
  _ec() {
    const c = this._cfg, dev = c.energy_device, h = this._hass;
    if (!dev || !h) return c;
    const ids = (this._registry().byDev[dev] || []).filter((id) => id.startsWith("sensor.") && h.states[id]);
    const key = dev + "|" + ids.join(",");
    if (this._ecKey === key && this._ecSrc === c) return this._ecVal;
    const m = detectEnergy(h, ids), pick = (v, a) => (v === "-" ? "" : v || a || "");
    const sp = arr(c.solar_power);
    const val = { ...c, _m: m, solar_power: sp.includes("-") ? [] : sp.length ? sp : m.solar_power ? [m.solar_power] : [], battery: pick(c.battery, m.battery), inverter_ac: pick(c.inverter_ac, m.inv_ac), solar_today: pick(c.solar_today, m.solar_today), house_today: pick(c.house_today, m.house_today), house_power: pick(c.house_power, m.house_power), battery_charge: pick(c.battery_charge, m.bat_charge), battery_discharge: pick(c.battery_discharge, m.bat_discharge), grid_power: pick(c.grid_power, m.grid_power), grid_import: pick(c.grid_import, m.grid_power ? "" : m.grid_import), grid_export: pick(c.grid_export, m.grid_power ? "" : m.grid_export) };
    this._ecKey = key; this._ecSrc = c; this._ecVal = val;
    return val;
  }

  _energy() {
    const h = this._hass, c = this._ec(), m = c._m || {};
    const w = (id) => { const v = id && h.states[id] ? toW(h.states[id]) : NaN; return isNaN(v) ? null : v; };
    const pair = (a, b) => { const x = w(a), y = w(b); return x == null && y == null ? null : Math.abs(x || 0) - Math.abs(y || 0); };
    const solarIds = arr(c.solar_power).filter((id) => h.states[id]);
    const sv = solarIds.map(w).filter((v) => v != null);
    const solar = sv.length ? sv.reduce((a, b) => a + b, 0) : null;
    let bat = null, grid = null;
    if (c.battery_power) { bat = w(c.battery_power); if (bat != null && c.battery_power_invert) bat = -bat; }
    else if (c.battery_charge || c.battery_discharge) bat = pair(c.battery_charge, c.battery_discharge);
    if (c.grid_power) { grid = w(c.grid_power); if (grid != null && c.grid_power_invert) grid = -grid; }
    else if (c.grid_import || c.grid_export) grid = pair(c.grid_import, c.grid_export);
    let house = w(c.house_power);
    if (house == null && (grid != null || bat != null) && (solar != null || grid != null)) house = Math.max(0, (solar || 0) + (grid || 0) - (bat || 0));
    const soc = c.battery && h.states[c.battery] ? parseFloat(h.states[c.battery].state) : NaN;
    const capSt = !(Number(c.battery_capacity) > 0) && m.capacity ? kwhOf(entState(h, m.capacity)) : null;
    const cap = Number(c.battery_capacity) > 0 ? Number(c.battery_capacity) : capSt > 0 ? capSt : 0;
    // Pfade nur, wenn die Integration die Aufteilung als vollständig meldet
    const ok = m.status && h.states[m.status]?.state === "complete";
    const paths = ok ? { sh: w(m.p_sh), sb: w(m.p_sb), bh: w(m.p_bh), gb: w(m.p_gb), gh: w(m.p_gh) } : null;
    // Wandlungsverlust: Solarleistung (DC) minus AC-Ausgang des Wechselrichters; nur plausible Werte (0 bis 30 %)
    const num = (v, d) => (v === undefined || v === "" || isNaN(Number(v)) ? d : Number(v));
    const act = Math.max(1, num(c.flow_min_power, 20)), ac = w(c.inverter_ac);
    // Energiebilanz am Hybrid-Wechselrichter (DC-Seite): Solar + Entladen - Laden - AC-Ausgang (AC negativ = Netzbezug in den Wechselrichter)
    let loss = null;
    if (solar != null && ac != null) {
      const chgW = bat != null && bat > 0 ? bat : 0, disW = bat != null && bat < 0 ? -bat : 0;
      const input = solar + disW + Math.max(0, -ac), lw = solar + disW - chgW - ac, pc = input > 0 ? (lw / input) * 100 : 0;
      if (input >= num(c.loss_min_solar, 50) && lw >= act && pc <= num(c.loss_max_pct, 30)) loss = { w: lw, pct: pc };
    }
    return { solar, loss, act, ac, acId: c.inverter_ac, bat, grid, house, soc: isNaN(soc) ? null : soc, cap, paths, solarId: solarIds[0], batId: c.battery_power || c.battery, gridId: c.grid_power || c.grid_import, houseId: c.house_power };
  }

  _arrow(dir, on, color, dim = false) {
    return `<svg class="ar ${dir} ${on ? "on" : dim ? "faint" : ""}" viewBox="0 0 44 16" width="44" height="16" style="color:${on || dim ? color : "var(--hrc-muted)"}" aria-hidden="true">
      <line x1="2" y1="8" x2="35" y2="8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/><path d="M33 3 L42 8 L33 13 Z" fill="currentColor"/></svg>`;
  }

  // Senkrechter Pfeil (Solar -> Haus), ohne Drehung, damit er sich nicht mit Nachbarn überlagert
  _varrow(on, color, up = false) {
    return `<svg class="ar v ${up ? "u" : ""} ${on ? "on" : ""}" viewBox="0 0 16 44" width="16" height="44" style="color:${on ? color : "var(--hrc-muted)"}" aria-hidden="true">
      <line x1="8" y1="2" x2="8" y2="34" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/><path d="M3 33 L8 42 L13 33 Z" fill="currentColor"/></svg>`;
  }

  // Solar: Ertrag heute, Prognose und Fortschrittsbalken (Kopfzeile: Zeilenklasse "hl"; Energiefluss: "nl" und Balken "nb")
  _solarExtra(line, barCls = "") {
    const h = this._hass, c = this._ec(), td = entState(h, c.solar_today), fc = entState(h, c.solar_forecast);
    let x = "";
    if (td) x += `<div class="${line}">${esc(tr(h, "today_v", { v: kwhTxt(h, td) }))}</div>`;
    if (fc) {
      const f = kwhOf(fc), d = td ? kwhOf(td) : null;
      if (f > 0 && d != null) x += `<div class="bar sb${barCls}${d >= f ? " done" : ""}"><i style="width:${Math.max(2, Math.min(100, (d / f) * 100)).toFixed(0)}%"></i></div>`;
      x += `<div class="${line}">${esc(td ? tr(h, "of", { n: kwhTxt(h, fc) }) : tr(h, "forecast_v", { v: kwhTxt(h, fc) }))}</div>`;
    }
    return x;
  }

  // Sonnenbogen hinter dem Energiefluss: Tagesbahn aus Standort und Datum, Punkt aus sun.sun (Elevation, Aufgang/Untergang); Zeiten oben in den Ecken
  _sunBg(h, arcOn, timesOn, nightOn) {
    const st = h.states["sun.sun"];
    if (!st) return "";
    const rad = Math.PI / 180, now = new Date();
    let inner = "", night = false;
    const lat = Number(h.config?.latitude);
    if (arcOn && !isNaN(lat)) {
      const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
      const dec = -23.44 * rad * Math.cos((2 * Math.PI / 365) * (doy + 10)), phi = lat * rad;
      const sp = Math.sin(phi) * Math.sin(dec), cp = Math.cos(phi) * Math.cos(dec), cHs = -Math.tan(phi) * Math.tan(dec);
      if (cHs > -1 && cHs < 1 && cp) {
        const Hs = Math.acos(cHs), BASE = 66, AMP = 52, MAXE = 70, N = 40;
        const yOf = (e) => BASE - (Math.min(Math.max(e, 0), MAXE) / MAXE) * AMP, xOf = (H) => 4 + 92 * ((H + Hs) / (2 * Hs));
        const pts = [];
        for (let i = 0; i <= N; i++) { const H = -Hs + (2 * Hs * i) / N; pts.push(`${xOf(H).toFixed(1)} ${yOf(Math.asin(sp + cp * Math.cos(H)) / rad).toFixed(1)}`); }
        inner += `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${pts.join(" L")}"/></svg>`;
        const el = Number(st.attributes?.elevation);
        if (!isNaN(el) && el > 0) {
          const Hn = Math.min(Math.acos(Math.max(-1, Math.min(1, (Math.sin(el * rad) - sp) / cp))), Hs);
          const rising = st.attributes?.rising ?? Number(st.attributes?.azimuth) < 180;
          inner += `<i class="sundot" style="left:${xOf(rising ? -Hn : Hn).toFixed(1)}%;top:${yOf(el).toFixed(1)}%"></i>`;
        } else if (nightOn && !isNaN(el)) {
          // Nacht: Mond mit aktueller Phase wandert zwischen Sonnenuntergang und nächstem Sonnenaufgang über den Bogen, dazu ein paar Sterne
          night = true;
          const t1 = Date.parse(st.attributes?.next_setting) - 864e5, t2 = Date.parse(st.attributes?.next_rising);
          if (t2 > t1) {
            const f = Math.max(0.03, Math.min(0.97, (now.getTime() - t1) / (t2 - t1))), Hm = -Hs + 2 * Hs * f;
            const phaseMap = ["new_moon", "waxing_crescent", "first_quarter", "waxing_gibbous", "full_moon", "waning_gibbous", "last_quarter", "waning_crescent"];
            let pi = phaseMap.indexOf(h.states["sensor.moon"]?.state);
            if (pi < 0) pi = Math.floor((((now.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1 + 1) % 1 * 8 + 0.5) % 8;
            const mi = ["moon-new", "moon-waxing-crescent", "moon-first-quarter", "moon-waxing-gibbous", "moon-full", "moon-waning-gibbous", "moon-last-quarter", "moon-waning-crescent"][pi];
            inner += `<i class="moonbg" style="left:${xOf(Hm).toFixed(1)}%;top:${yOf(Math.asin(sp + cp * Math.cos(Hm)) / rad).toFixed(1)}%">${icoPx("mdi:" + mi, 18, "var(--hrc-text)")}</i>`;
          }
          if (el < -4) inner += [[14, 16, 0], [27, 30, .7], [36, 9, 1.3], [63, 31, .4], [71, 11, 1.1], [88, 25, .2], [94, 8, 1.6]].map(([x, y, dl]) => `<i class="star" style="left:${x}%;top:${y}%;animation-delay:${dl}s"></i>`).join("");
        }
      }
    }
    if (timesOn) {
      // Heutige Zeiten: das nächste Ereignis kommt von sun.sun, ein bereits vergangenes liegt rund 24 h vor dem nächsten
      const tz = h.config?.time_zone || undefined, loc = h.locale?.language || h.language || undefined;
      const dayKey = (d) => { try { return d.toLocaleDateString("en-CA", { timeZone: tz }); } catch (e) { return d.toDateString(); } };
      const fmt = (d) => { try { return d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", timeZone: tz }); } catch (e) { return d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" }); } };
      const today = (iso) => { const d = new Date(iso); if (!iso || isNaN(d)) return null; return dayKey(d) === dayKey(now) ? d : new Date(d.getTime() - 864e5); };
      const up = today(st.attributes?.next_rising), down = today(st.attributes?.next_setting);
      if (up) inner += `<div class="suntm l${night ? " suntm-on" : ""}">${icoPx("mdi:weather-sunset-up", 14, "var(--hrc-light)")}<span>${esc(fmt(up))}</span></div>`;
      if (down) inner += `<div class="suntm r${night ? " suntm-off" : ""}">${icoPx("mdi:weather-sunset-down", 14, "var(--hrc-heat)")}<span>${esc(fmt(down))}</span></div>`;
    }
    return inner ? `<div class="sunbg${night ? " sunnight" : ""}" aria-hidden="true">${inner}</div>` : "";
  }

  _flow() {
    const h = this._hass, c = this._ec();
    if (!this._cfg.energy_flow) return "";
    const e = this._energy(), m = c._m || {}, P = e.paths, sun = this._cfg.sun_arc !== false || this._cfg.sun_times !== false ? this._sunBg(h, this._cfg.sun_arc !== false, this._cfg.sun_times !== false, this._cfg.sun_night !== false) : "";
    if (e.house == null || ![e.solar, e.bat, e.grid].some((v) => v != null)) return "";
    const ACT = e.act, node = (icon, val, label, id, col, extra = "") => `<div class="nd"${id ? ` data-more="${esc(id)}"` : ""}>${icoPx(icon, 24, col || "var(--hrc-text2)")}<div class="nv">${esc(val)}</div><div class="nl">${esc(label)}</div>${extra}</div>`;
    // Leistung eines einzelnen Pfads (nur mit vollständiger Aufteilung), eingefärbt nach Quelle
    const pl = (v, col) => (P && v != null && v >= ACT ? `<div class="pl" style="color:${col}">${esc(fmtPower(h, v))}</div>` : "");
    const cells = { solar: "", sa: "", sl: "", sr: "", bat: "", ba: "", house: "", ga: "", grid: "", wr: "", lc: "", hac: "", hl: "" };
    const hub = e.ac != null; // Wechselrichter als Mittelpunkt, wenn der AC-Ausgang vorhanden ist
    if (e.solar != null) {
      // Details stehen in den freien oberen Ecken: links Ertrag und Prognose, rechts der Wandlungsverlust
      const left = this._solarExtra("nl", " nb");
      cells.sl = left ? `<div class="cn l">${left}</div>` : "";
      cells.sr = e.loss && !hub ? `<div class="cn r"><div class="nl ls">${esc(tr(h, "f_loss", { v: fmtPower(h, e.loss.w), p: Math.round(e.loss.pct) }))}</div></div>` : "";
      cells.solar = node("mdi:solar-power-variant", fmtPower(h, e.solar), tr(h, "solar"), e.solarId, e.solar >= ACT ? "var(--hrc-light)" : "");
      cells.sa = `<div class="vc">${this._varrow(e.solar >= ACT, "var(--hrc-light)")}${hub ? (e.solar >= ACT ? `<div class="pl" style="color:var(--hrc-light)">${esc(fmtPower(h, e.solar))}</div>` : "") : P ? pl(P.sh, "var(--hrc-light)") : ""}</div>`;
    }
    const ht = entState(h, c.house_today);
    const hTk = kwhOf(ht), hIk = kwhOf(entState(h, m.t_import));
    const dayOk = hub && hTk > 0.2 && hIk != null;
    let hx = ht && !dayOk ? `<div class="nl">${esc(tr(h, "today_v", { v: kwhTxt(h, ht) }))}</div>` : "";
    if (P) {
      const tot = (P.sh || 0) + (P.bh || 0) + (P.gh || 0);
      if (tot >= ACT) {
        const cols = { solar: "var(--hrc-light)", battery: "var(--hrc-heat)", f_grid: "var(--hrc-open)" };
        const parts = [["solar", P.sh], ["battery", P.bh], ["f_grid", P.gh]].map(([k, v]) => [k, Math.round(((v || 0) / tot) * 100)]).filter(([, pc]) => pc >= Math.max(1, nmv(this._cfg.share_min_pct, 5)));
        if (parts.length >= 1) {
          if (dayOk) hx += `<div class="fcap">${esc(tr(h, "now_c").toUpperCase())}</div>`;
          hx += `<div class="sbar">${parts.map(([k, pc]) => `<i style="width:${pc}%;background:${cols[k]}"></i>`).join("")}</div>`;
          hx += `<div class="nl src">${parts.map(([k, pc]) => `<span style="color:${cols[k]}">${esc(tr(h, k))} ${pc} %</span>`).join(" · ")}</div>`;
        }
      }
    }
    if (dayOk) {
      // Tagesanteil: Netzbezug heute im Verhältnis zum Hausverbrauch heute; der Rest stammt aus Solar (inkl. zwischengespeichertem Solarstrom)
      const gp = Math.round(Math.max(0, Math.min(100, (hIk / hTk) * 100))), sp = 100 - gp;
      const seg = [["f_grid", gp, "var(--hrc-open)"], ["solar", sp, "var(--hrc-light)"]].filter(([, pc]) => pc > 0);
      hx += `<div class="fcap" style="margin-top:5px">${esc(tr(h, "today_c").toUpperCase())} · ${esc(kwhTxt(h, ht))}</div>`;
      hx += `<div class="sbar">${seg.map(([, pc, col]) => `<i style="width:${pc}%;background:${col}"></i>`).join("")}</div>`;
      hx += `<div class="nl src">${seg.map(([k, pc, col]) => `<span style="color:${col}">${esc(tr(h, k))} ${pc} %</span>`).join(" · ")}</div>`;
    }
    // Mit Wechselrichter-Ansicht stehen die Tageswerte und der Quellenbalken links neben dem Haus (spart Höhe)
    cells.house = node("mdi:home-lightning-bolt-outline", fmtPower(h, e.house), tr(h, "f_house"), e.houseId, "var(--acc)", hub ? "" : hx);
    if (hub && hx) cells.hl = `<div class="cn l hb">${hx}</div>`;
    if (e.bat != null) {
      const lvl = e.soc, okL = lvl != null, chg = e.bat >= ACT, dis = e.bat <= -ACT;
      // Darstellung wie in der Kopfzeile: Symbol nach Ladestand eingefärbt, Balken, Lade-/Entladehinweis
      const pct = okL ? Math.max(0, Math.min(100, lvl)) : 0, lc = pct < nmv(this._cfg.soc_alert, 20) ? "alert" : pct < nmv(this._cfg.soc_warn, 40) ? "warn" : "ok";
      const pw = fmtPower(h, Math.abs(e.bat)), fcol = chg ? "var(--hrc-ok)" : "var(--hrc-heat)";
      const fa = chg || dis ? `<span class="fa">${icoPx(chg ? "mdi:arrow-up-bold" : "mdi:arrow-down-bold", 12, fcol)}</span>` : "";
      let eta = "";
      const cap = e.cap;
      if (okL && cap > 0 && (chg || dis)) {
        const min = ((chg ? 100 - lvl : lvl) / 100) * cap * 1000 / Math.abs(e.bat) * 60;
        if (isFinite(min) && min > 0 && min < 48 * 60) eta = tr(h, chg ? "full_in" : "empty_in", { t: fmtDuration(min) });
      }
      const status0 = chg ? tr(h, "charging", { p: pw }) : dis ? tr(h, "discharging", { p: pw }) : tr(h, "battery"), status = status0.charAt(0).toUpperCase() + status0.slice(1);
      const iconCol = okL ? `var(--hrc-${lc})` : chg ? "var(--hrc-ok)" : dis ? "var(--hrc-heat)" : "";
      cells.bat = `<div class="nd bat ${okL ? lc : ""} ${chg ? "chg live" : dis ? "dis live" : ""}"${e.batId ? ` data-more="${esc(e.batId)}"` : ""}>${icoPx(batteryIcon(okL ? lvl : NaN, chg), 24, iconCol)}<div class="nv">${okL ? Math.round(lvl) + " %" : esc(pw)}${fa}</div>${okL ? `<div class="bar nb"><i style="width:${pct}%"></i></div>` : ""}<div class="nl"${chg || dis ? ` style="color:${fcol}"` : ""}>${esc(status)}</div>${eta ? `<div class="nl">${esc(eta)}</div>` : ""}</div>`;
      cells.ba = this._arrow(chg ? "l" : "r", chg || dis, chg ? "var(--hrc-ok)" : "var(--hrc-heat)") + (P ? (chg ? pl(P.sb, "var(--hrc-light)") + pl(P.gb, "var(--hrc-open)") : dis ? pl(Math.abs(e.bat), "var(--hrc-heat)") : "") : "");
    }

    if (e.grid != null) {
      // Richtung ab 1 W anzeigen (abgeblendet); Farbe und Animation erst ab der Schwelle für aktive Flüsse
      const gi = e.grid >= 1, ge = e.grid <= -1, imp = e.grid >= ACT, exp = e.grid <= -ACT, gcol = gi ? "var(--hrc-open)" : "var(--hrc-ok)";
      cells.grid = node("mdi:transmission-tower", fmtPower(h, Math.abs(e.grid)), tr(h, gi ? "f_import" : ge ? "f_export" : "f_grid"), e.gridId, imp ? "var(--hrc-open)" : exp ? "var(--hrc-ok)" : "");
      const glab = imp && P ? pl(P.gh, gcol) : gi || ge ? `<div class="pl" style="color:${imp || exp ? gcol : "var(--hrc-text2)"}">${esc(fmtPower(h, Math.abs(e.grid)))}</div>` : "";
      cells.ga = this._arrow(gi ? "l" : "r", imp || exp, imp || exp ? gcol : "var(--hrc-text2)", gi || ge) + glab;
    }
    if (hub) {
      // Solar -> Wechselrichter -> Haus; die Batterie hängt am Wechselrichter. AC-Ausgang negativ = Netzbezug in den Wechselrichter
      const acOn = Math.abs(e.ac) >= ACT, fromGrid = e.ac <= -ACT, acCol = fromGrid ? "var(--hrc-open)" : "var(--hrc-light)";
      const active = (e.solar || 0) >= ACT || acOn || Math.abs(e.bat || 0) >= ACT;
      cells.wr = `<div class="nd wr"${e.acId ? ` data-more="${esc(e.acId)}"` : ""}>${inverterIcon(24, active ? "var(--hrc-light)" : "")}<div class="nl">${esc(tr(h, "f_inverter"))}</div></div>`;
      // Oben rechts: Autarkie und Eigenverbrauch heute aus den Tageszählern (nur mit vorhandenen Werten)
      const sTd = kwhOf(entState(h, c.solar_today)), hTd = kwhOf(entState(h, c.house_today)), iTd = kwhOf(entState(h, m.t_import)), eTd = kwhOf(entState(h, m.t_export));
      const kpi = (label, pct, col) => `<div class="nl">${esc(label)} ${pct} %</div><div class="bar nb"><i style="width:${Math.max(2, pct)}%;background:${col}"></i></div>`;
      let kp = "";
      // Durchschnittsverbrauch seit Mitternacht (erst ab einer Stunde Tagesverlauf aussagekräftig)
      let hrs = 0;
      try { const pt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: h.config?.time_zone || undefined }).formatToParts(new Date()); hrs = Number(pt.find((p) => p.type === "hour")?.value) + Number(pt.find((p) => p.type === "minute")?.value) / 60; } catch (err) { const d0 = new Date(); hrs = d0.getHours() + d0.getMinutes() / 60; }
      if (hTd > 0.2 && hrs >= 1) kp += `<div class="nl">${esc(tr(h, "f_avg"))} ${esc(fmtPower(h, (hTd * 1000) / hrs))}</div>`;
      if (sTd > 0.1 && eTd != null) kp += kpi(tr(h, "f_selfuse"), Math.round(Math.max(0, Math.min(100, (1 - eTd / sTd) * 100))), "var(--hrc-light)");
      cells.sr = kp ? `<div class="cn r">${kp}</div>` : "";
      // Wandlungsverlust als ruhiger Fluss nach rechts: gedämpfter Pfeil, Watt und Prozent, Wärmesymbol am Ende (ab 10 % in Warnfarbe)
      if (e.loss) {
        const lcol = e.loss.pct >= nmv(this._cfg.loss_warn_pct, 10) ? "var(--hrc-warn)" : "var(--hrc-text2)", ltip = esc(tr(h, "f_loss", { v: fmtPower(h, e.loss.w), p: Math.round(e.loss.pct) }));
        cells.lc = `<div class="c4 r3 lossf" title="${ltip}">${this._arrow("r", true, lcol)}<div class="pl" style="color:${lcol}">${esc(fmtPower(h, e.loss.w))}</div><div class="pl pc" style="color:${lcol}">${Math.round(e.loss.pct)} %</div></div><div class="c5 r3 lossi" title="${ltip}">${icoPx("mdi:heat-wave", 20, lcol)}</div>`;
      }
      cells.hac = `<div class="vc">${this._varrow(acOn, acCol, fromGrid)}${acOn ? `<div class="pl" style="color:${acCol}">${esc(fmtPower(h, Math.abs(e.ac)))}</div>` : ""}</div>`;
    }
    // Tageswerte des Energiegeräts (nur vorhandene)
    const ft = [["f_import", m.t_import], ["f_export", m.t_export], ["ft_charged", m.t_charge], ["ft_discharged", m.t_discharge]]
      .map(([k, id]) => { const st = entState(h, id); return st ? tr(h, k) + " " + kwhTxt(h, st) : ""; }).filter(Boolean);
    const foot = ft.length ? `<div class="ft"><b>${esc(tr(h, "ft_today"))}</b>${ft.map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : "";
    if (hub) return `<div class="flow">${sun}${cells.sl}<div class="c3 r1">${cells.solar}</div>${cells.sr}<div class="c3 r2">${cells.sa}</div>
      <div class="c1 r3">${cells.bat}</div><div class="c2 r3">${cells.ba}</div><div class="c3 r3">${cells.wr}</div>${cells.lc}<div class="c3 r4">${cells.hac}</div>
      ${cells.hl}<div class="c3 r5">${cells.house}</div><div class="c4 r5">${cells.ga}</div><div class="c5 r5">${cells.grid}</div>${foot.replace('class="ft"', 'class="ft" style="grid-row:6"')}</div>`;
    return `<div class="flow">${sun}${cells.sl}<div class="c3 r1">${cells.solar}</div>${cells.sr}<div class="c3 r2">${cells.sa}</div>
      <div class="c1 r3">${cells.bat}</div><div class="c2 r3">${cells.ba}</div><div class="c3 r3">${cells.house}</div><div class="c4 r3">${cells.ga}</div><div class="c5 r3">${cells.grid}</div>${foot}</div>`;
  }


  // Zustand der Kachel: ok | idle | active | warn | alert | none
  // Geräte im Haus (Waschmaschine, Trockner …): nur sichtbar, solange sie laufen oder eine Störung melden
  _appliances() {
    const h = this._hass, ids = arr(this._cfg.appliance_devices);
    if (!ids.length) return "";
    const byDev = this._registry().byDev, out = [];
    const mins = (st) => {
      const v = parseFloat(st?.state);
      if (isNaN(v) || isTs(st)) return null;
      const u = String(st.attributes.unit_of_measurement || "min").toLowerCase();
      return u === "h" ? v * 60 : u === "s" ? v / 60 : v;
    };
    for (const dev of ids) {
      const d = h.devices?.[dev], list = (byDev[dev] || []).filter((id) => h.states[id]);
      if (!d || !list.length) continue;
      const ro = resolveAppliance(h, list, dev, this._cfg);
      const status = ro.status, st = status ? h.states[status] : null;
      const rem = h.states[ro.remaining], ela = h.states[ro.elapsed], end = h.states[ro.end];
      const prog = ro.program, phase = ro.phase, probId = ro.problem, doorId = ro.door;
      const sets = applianceStates(this._cfg, dev), sv = String(st?.state ?? "").toLowerCase();
      const fault = (probId && h.states[probId].state === "on") || (!!st && sets.fault.includes(sv));
      const paused = !!st && sets.pause.includes(sv);
      const running = !!st && (sets.run.includes(sv) || paused);
      const done = !!st && sets.done.includes(sv) && !(doorId && h.states[doorId].state === "on") && !["confirmed", "off"].includes(h.states[ro.finished]?.state);
      const intr = !!st && sets.wait.includes(sv) && INTR_STATES.includes(sv), waiting = !!st && sets.wait.includes(sv) && !intr;
      if (!running && !fault && !done && !waiting && !intr) continue;
      const startIn = mins(h.states[ro.start_in]);
      const fmt = (id) => {
        const x = id && h.states[id];
        if (!x || ["unknown", "unavailable"].includes(x.state)) return "";
        const v = h.formatEntityState ? h.formatEntityState(x) : x.state;
        if (v !== x.state || !/^[a-z0-9_]+$/.test(v)) return v;
        const t = v.replace(/^.*_program_/, "").replace(/_/g, " ");
        return t.charAt(0).toUpperCase() + t.slice(1);
      };
      let r = mins(rem); const e = mins(ela);
      if (r == null && isTs(end) && !isNaN(Date.parse(end.state))) r = Math.max(0, (Date.parse(end.state) - Date.now()) / 60000);
      let endTxt = "";
      const endMs = isTs(end) && !isNaN(Date.parse(end.state)) ? Date.parse(end.state) : r != null ? Date.now() + r * 60000 : null;
      if (endMs) endTxt = timeTxt(h, endMs);
      const name = d.name_by_user || d.name || status;
      const pg = parseFloat(h.states[ro.progress]?.state);
      const pct = !isNaN(pg) ? Math.max(3, Math.min(100, pg)) : r != null && e != null && r + e > 0 ? Math.max(3, Math.min(100, (e / (r + e)) * 100)) : null;
      out.push({ name, status, running, fault, done, waiting, intr, startIn, doneFor: done ? fmtDuration((Date.now() - Date.parse(st.last_changed)) / 60000) : "", paused, action: sv === "actionrequired", oven: !!ro.temp, icon: ICON_RE.test(this._cfg.appliance_map?.[dev]?._icon || "") ? this._cfg.appliance_map[dev]._icon : "", sub: [fmt(prog), fmt(phase), running && !paused && !/microwave|mikrowelle/i.test(h.states[ro.program]?.state || "") ? fmt(ro.temp) : ""].filter(Boolean).join(" · "), left: r != null ? fmtDuration(r) : "", endTxt: r != null || end ? endTxt : "", pct });
    }
    if (!out.length) return "";
    return `<div class="apps">${out.map((a) => `<div class="app ${a.fault ? "alert" : a.done ? "done" : ""}" data-more="${esc(a.status)}"><ha-icon icon="${a.icon || applianceIcon(a.name, a.oven)}"></ha-icon>
      <div class="ai"><div class="an">${esc(a.name)}${a.sub ? `<small>${esc(a.sub)}</small>` : ""}</div>${a.pct != null && !a.fault && a.running && !a.paused ? `<div class="ab"><i style="width:${a.pct.toFixed(0)}%"></i></div>` : ""}</div>
      <div class="aw">${a.fault ? `<b>${esc(tr(h, "app_fault"))}</b>` : a.done ? `<b>${esc(tr(h, "app_done"))}</b><small>${esc(tr(h, "app_done_since", { t: a.doneFor }))}</small>` : a.waiting ? `<b>${esc(a.startIn != null && a.startIn > 0 ? tr(h, "app_starts_in", { t: fmtDuration(a.startIn) }) : tr(h, "app_waiting"))}</b>` : a.intr ? `<b>${esc(tr(h, a.action ? "app_action" : "app_interrupted"))}</b>` : a.paused ? `<b>${esc(tr(h, "app_paused"))}</b>` : a.left ? `<b>${esc(tr(h, "app_left", { t: a.left }))}</b>` : ""}${a.running && !a.paused && a.endTxt ? `<small>${esc(tr(h, "app_end", { t: a.endTxt }))}</small>` : ""}</div></div>`).join("")}</div>`;
  }

  _tileState(cat, items) {
    items = items.filter((i) => !i.quiet);
    if (!items.length) return "none";
    if (cat === "smoke" || cat === "water") return items.some((i) => i.active) ? "alert" : items.some((i) => i.fault) ? "warn" : "ok";
    if (cat === "air") { const r = Math.max(...items.map((i) => i.rank)); return r >= 3 ? "alert" : r === 2 ? "warn" : r === 1 ? "active" : "ok"; }
    if (cat === "awnings") return items.some((i) => i.storm) ? "warn" : items.some((i) => i.active) ? "active" : "idle";
    if (cat === "thermostats") return items.some((i) => i.winOpen) ? "warn" : items.some((i) => i.active) ? "active" : "idle";
    if (cat === "power") {
      const sum = items.reduce((a, i) => a + i.w, 0), c = this._cfg;
      return c.power_alert > 0 && sum >= c.power_alert ? "alert" : c.power_warn > 0 && sum >= c.power_warn ? "warn" : items.some((i) => i.active) ? "active" : "idle";
    }
    if (cat === "offline") {
      const bad = items.filter((i) => i.active);
      return !bad.length ? "ok" : bad.some((i) => this._ageMin(i) >= 1440) ? "alert" : "warn";
    }
    if (CHRONO.includes(cat) && items.some((i) => i.error)) return "alert";
    const act = items.filter((i) => i.active);
    if (!act.length) return TILE_STATES[cat].includes("ok") ? "ok" : "idle";
    if (cat === "windows" || cat === "doors" || cat === "garage") {
      const st = act.map((i) => this._stage(i));
      return st.includes("alert") ? "alert" : st.includes("warn") ? "warn" : "active";
    }
    if (cat === "batteries") return act.some((i) => i.value != null && i.value < Number(this._cfg.battery_critical ?? 15)) ? "alert" : "warn";
    if (cat === "locks") return "warn";
    return "active";
  }

  _tileColor(cat, key) {
    const custom = colorOf(this._cfg[`col_${cat}_${key}`]);
    if (custom) return custom;
    if (key === "ok") return "var(--hrc-ok)";
    if (key === "warn") return "var(--hrc-warn)";
    if (key === "alert") return "var(--hrc-alert)";
    if (key === "active") return TILE_ACTIVE[cat] || "var(--hrc-open)";
    return "var(--hrc-muted)";
  }

  // Symbol je Kachel und Zustand: eigenes Symbol (ico_<kachel>_<zustand>), sonst Standard mit Rückfall auf den nächsten vorhandenen Zustand
  _icon(cat, key) {
    const ik = iconKey(cat, key), own = this._cfg[`ico_${cat}_${ik}`];
    return /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(own || "") ? own : TILE_ICONS[cat][ik];
  }

  _tile(cat, items) {
    const h = this._hass, key = this._tileState(cat, items), act = items.filter((i) => i.active && !i.quiet).length;
    const color = this._tileColor(cat, key === "none" ? (TILE_STATES[cat].includes("idle") ? "idle" : "ok") : key);
    const col = key === "none" ? "var(--hrc-muted)" : color;
    const sev = key === "warn" || key === "alert" ? key : "";
    const icon = this._icon(cat, key);
    const visible = items.filter((i) => !i.quiet);
    const total = CHRONO.includes(cat) ? visible.filter((i) => i.enabled || i.error).length : visible.length;
    const badge = !visible.length ? "–" : cat === "power" ? fmtPower(h, visible.reduce((a, i) => a + i.w, 0)) : `${act} / ${total}`;
    const name = tr(h, cat);
    return `<button class="tile ${sev} st-${key} ${items.length ? "" : "dis"}" style="--tc:${col}" data-cat="${cat}" aria-label="${esc(name)}: ${esc(badge)}">
      <span class="bdg">${esc(badge)}</span><span class="ti"><ha-icon icon="${icon}"></ha-icon></span><span class="lbl">${esc(name)}</span></button>`;
  }

  _pb(cat, i) {
    const c = this._cfg, warn = Number(c[cat + "_warn_after"]), alert = Number(c[cat + "_alert_after"]);
    if (!["windows", "doors", "garage"].includes(cat) || !i.active || i.quiet || !(warn > 0)) return "";
    const m = this._ageMin(i);
    if (m < warn) return "";
    const span = alert > warn ? alert - warn : 0;
    const pct = span ? Math.min(100, ((m - warn) / span) * 100) : 100;
    return `<div class="pb ${pct >= 100 ? "alert" : "warn"}"><i style="width:${Math.max(4, pct)}%"></i></div>`;
  }

  _rowRight(cat, i) {
    const h = this._hass, now = Date.now(), t = () => fmtDuration(this._ageMin(i));
    if (cat === "presence") return tr(h, i.active ? "home" : "away");
    if (cat === "offline") return tr(h, "off_for", { t: t() });
    if (cat === "switches") return i.active ? tr(h, "on_since", { t: t() }) : tr(h, "off_since", { t: t() });
    if (cat === "media") return [i.artist, i.title].filter(Boolean).join(" – ") || tr(h, "on");
    if (CHRONO.includes(cat)) return i.error ? tr(h, "auto_error") : i.running ? tr(h, "running") : i.lt ? tr(h, "last_run", { t: fmtDuration((now - i.lt) / 60000) }) : tr(h, "never_run");
    if (cat === "batteries") return i.value != null ? Math.round(i.value) + " %" : tr(h, "on");
    if (cat === "windows" || cat === "doors" || cat === "garage") return i.active ? tr(h, "open_for", { t: t() }) : tr(h, "closed_s");
    if (cat === "lights") return i.active ? tr(h, "on_since", { t: t() }) : tr(h, "off_since", { t: t() });
    if (cat === "locks") return tr(h, i.active ? "unlocked_s" : "locked_s");
    if (cat === "motion") return i.active ? tr(h, "motion_now") : tr(h, "last_motion", { t: t() });
    if (cat === "awnings") return i.pos != null ? tr(h, "pct_extended", { n: Math.round(i.pos) }) : tr(h, i.active ? "extended" : "retracted");
    if (cat === "covers") return i.pos != null ? tr(h, "pct_open", { n: Math.round(i.pos) }) : tr(h, i.active ? "open" : "closed");
    if (cat === "smoke" || cat === "water") return i.fault ? tr(h, "unavailable") : i.active ? tr(h, "active_since", { t: t() }) : tr(h, "ok_short");
    if (cat === "thermostats") return i.winOpen ? tr(h, "win_open") : [fmtTemp(h, i.cur), i.tgt != null && i.mode !== "off" ? "→ " + fmtTemp(h, i.tgt) : ""].filter(Boolean).join(" ");
    if (cat === "power") return fmtPower(h, i.w);
    if (cat === "air") return this._airLabel(i);
    return i.active ? t() : "";
  }

  _areaName(i) { return i.area && this._hass.areas?.[i.area] ? this._hass.areas[i.area].name : ""; }

  _infoRow(cat, i) {
    const area = this._areaName(i);
    return `<div class="drow ${i.error ? "err" : ""} ${i.active ? "act" : ""}"><span class="rn" data-more="${esc(i.id)}">${esc(i.name)}${area ? `<small>${esc(area)}</small>` : ""}</span><span class="rr">${esc(this._rowRight(cat, i))}</span>${this._pb(cat, i)}</div>`;
  }


  _popupHtml(data) {
    if (this._popup === "weather") return this._weatherPopup();
    const h = this._hass, cat = this._popup, items = data[cat] || [], now = Date.now();
    const t = (k, v) => tr(h, k, v), dur = (i) => fmtDuration(this._ageMin(i));
    const sinceTxt = (i) => t("since", { t: dur(i) });
    let areaMode = false;
    const name = (i, sub = "") => {
      const sb = [areaMode ? esc(this._areaName(i)) : "", sub].filter(Boolean).join(" · ");
      return `<div class="n" data-more="${esc(i.id)}">${esc(i.name)}${sb ? `<div class="s">${sb}</div>` : ""}</div>`;
    };
    const status = (col, txt) => `<div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${esc(txt)}</div>`;
    const arm = this._armed;
    let head = "", rowFn;

    if (cat === "lights") {
      head = `<button class="btn" data-act="all-on">${t("all_on")}</button><button class="btn" data-act="all-off">${t("all_off")}</button>`;
      rowFn = (i) => {
        const info = i.active ? t("on_since", { t: dur(i) }) + (i.bri != null ? ` · ${Math.round(i.bri / 2.55)} %` : "") : t("off_since", { t: dur(i) });
        return `<div class="row">${name(i, esc(info))}<div class="sw ${i.active ? "on" : ""}" data-act="light-toggle" data-id="${esc(i.id)}" role="switch" aria-checked="${i.active}" tabindex="0"></div></div>`;
      };
    } else if (cat === "switches") {
      head = `<button class="btn" data-act="all-on">${t("all_on")}</button><button class="btn" data-act="all-off">${t("all_off")}</button>`;
      rowFn = (i) => `<div class="row">${name(i, esc(i.active ? t("on_since", { t: dur(i) }) : t("off_since", { t: dur(i) })))}<div class="sw ${i.active ? "on" : ""}" data-act="switch-toggle" data-id="${esc(i.id)}" role="switch" aria-checked="${i.active}" tabindex="0"></div></div>`;
    } else if (cat === "media") {
      head = `<button class="btn" data-act="all-pause">${t("all_pause")}</button>`;
      rowFn = (i) => {
        const e = h.states[i.id], base = h.formatEntityState && e ? h.formatEntityState(e) : i.state;
        const info = (i.playing || i.state === "paused") && (i.title || i.artist) ? [i.artist, i.title].filter(Boolean).join(" – ") : base;
        const id = esc(i.id), b = (act, ic) => `<button class="ib" data-act="${act}" data-id="${id}">${icoPx(ic, 18, "currentColor")}</button>`;
        const ctl = i.live ? `<div class="ibs">${i.canPrev ? b("media-prev", "mdi:skip-previous") : ""}${i.canPP ? b("media-pp", i.playing ? "mdi:pause" : "mdi:play") : ""}${i.canNext ? b("media-next", "mdi:skip-next") : ""}</div>` : "";
        const sl = i.live && i.canVol && i.vol != null ? `<input class="rng" type="range" min="0" max="100" value="${Math.round(i.vol * 100)}" data-vol="${id}" aria-label="${esc(i.name)}">` : "";
        return `<div class="row">${name(i, esc(info))}${ctl}${sl}</div>`;
      };
    } else if (cat === "thermostats") {
      rowFn = (i) => {
        const id = esc(i.id), b = (act, ic) => `<button class="ib" data-act="${act}" data-id="${id}">${icoPx(ic, 18, "currentColor")}</button>`;
        const col = i.winOpen ? "var(--hrc-warn)" : i.active ? "var(--hrc-heat)" : "var(--hrc-muted)";
        const txt = i.winOpen ? t("win_open") : i.action === "heating" ? t("heating") : i.action === "cooling" ? t("cooling") : i.mode === "off" ? t("t_off") : t("t_idle");
        const temps = [i.cur != null ? `${t("t_actual")} ${fmtTemp(h, i.cur)}` : "", i.tgt != null && i.mode !== "off" ? `${t("t_target")} ${fmtTemp(h, i.tgt)}` : ""].filter(Boolean).join(" · ");
        const ctl = i.canTemp && i.tgt != null && i.mode !== "off" ? `<div class="ibs">${b("temp-down", "mdi:minus")}${b("temp-up", "mdi:plus")}</div>` : "";
        return `<div class="row">${name(i, esc(temps))}${status(col, txt)}${ctl}</div>`;
      };
    } else if (cat === "air") {
      rowFn = (i) => {
        const col = i.rank >= 3 ? "var(--hrc-alert)" : i.rank === 2 ? "var(--hrc-warn)" : i.rank === 1 ? "var(--hrc-open)" : "var(--hrc-ok)";
                const meas = [i.co2 != null ? t("m_co2", { v: numFmt(h, i.co2, 0) }) : "", i.pm != null ? t("m_pm", { v: numFmt(h, i.pm) }) : "", i.hum != null ? `${t("humid")} ${Math.round(i.hum)} %` : "", i.mould && i.mould !== "low" ? `${t("mould")}: ${t("risk_" + i.mould)}` : ""].filter(Boolean).join(" · ");
        const extra = [i.venting ? t("venting_for", { t: fmtDuration(i.ventMin || 0) }) : "", i.reason].filter(Boolean).join(" · ");
        const label = this._airLabel(i);
        return `<div class="row">${name(i, esc(meas) + (extra ? `<br>${esc(extra)}` : ""))}${status(col, label)}</div>`;
      };
    } else if (cat === "power") {
      rowFn = (i) => `<div class="row">${name(i)}<div class="s" style="margin:0;white-space:nowrap">${esc(fmtPower(h, i.w))}</div></div>`;
    } else if (CHRONO.includes(cat)) {
      rowFn = (i) => {
        const id = esc(i.id), isA = cat === "automations";
        const lr = i.lt ? t("last_run", { t: fmtDuration((now - i.lt) / 60000) }) : t("never_run");
        if (i.error) return `<div class="row">${name(i)}${status("var(--hrc-alert)", t("auto_error") + " · " + t("unavailable"))}</div>`;
        const info = i.running ? t("running") + " · " + lr : (i.enabled ? "" : t("disabled") + " · ") + lr;
        const armed = arm === "run:" + i.id;
        const run = i.running && !isA ? `<button class="btn" data-act="script-stop" data-id="${id}">${t("stop")}</button>` : `<button class="btn${armed ? " arm" : ""}" data-act="run" data-id="${id}">${armed ? t("tap_again") : t("run")}</button>`;
        const sw = isA ? `<div class="sw ${i.enabled ? "on" : ""}" data-act="auto-toggle" data-id="${id}" role="switch" aria-checked="${i.enabled}" tabindex="0"></div>` : "";
        return `<div class="row">${name(i, esc(info))}${run}${sw}</div>`;
      };
    } else if (cat === "covers" || cat === "awnings") {
      const aw = cat === "awnings";
      head = `<button class="btn" data-act="all-up">${t(aw ? "all_extend" : "all_up")}</button><button class="btn" data-act="all-down">${t(aw ? "all_retract" : "all_down")}</button>`;
      rowFn = (i) => {
        let info = t("unknown");
        if (i.state === "opening") info = t(aw ? "extending" : "opening");
        else if (i.state === "closing") info = t(aw ? "retracting" : "closing");
        else if (i.state === "closed" || i.pos === 0) info = t(aw ? "retracted" : "closed");
        else if (i.pos != null) info = t(aw ? "pct_extended" : "pct_open", { n: Math.round(i.pos) });
        else if (i.state === "open") info = t(aw ? "extended" : "open");
        if (aw && i.storm) info += " · " + t("storm", { v: i.stormText });
        const id = esc(i.id), b = (act, ic) => `<button class="ib" data-act="${act}" data-id="${id}">${icoPx(ic, 18, "currentColor")}</button>`;
        const sl = i.pos != null && i.canPos ? `<input class="rng" type="range" min="0" max="100" value="${Math.round(i.pos)}" data-pos="${id}" aria-label="${esc(i.name)}">` : "";
        // Lamellen: nur bei Beschattung (nicht Markisen) und nur, wenn der Cover die Lamellenposition setzen kann und einen Zahlenwert meldet
        const at = h.states[i.id]?.attributes || {}, tilt = at.current_tilt_position;
        const tl = !aw && ((Number(at.supported_features) || 0) & 128) && typeof tilt === "number"
          ? `<div class="tilt" style="width:100%;display:flex;align-items:center;gap:10px;font-size:12px;color:var(--hrc-text2)"><span>${t("tilt")}</span><input class="rng" type="range" min="0" max="100" value="${Math.round(tilt)}" data-tilt="${id}" aria-label="${esc(t("tilt") + " " + i.name)}" style="flex:1;width:auto;min-width:0"></div>`
          : "";
        return `<div class="row">${name(i, esc(info))}<div class="ibs">${b("cover-open", aw ? "mdi:unfold-more-horizontal" : "mdi:arrow-up")}${b("cover-stop", "mdi:stop")}${b("cover-close", aw ? "mdi:unfold-less-horizontal" : "mdi:arrow-down")}</div>${sl}${tl}</div>`;
      };
    } else if (cat === "windows" || cat === "doors") {
      rowFn = (i) => {
        const lvl = i.active && !i.quiet ? this._stage(i) : "";
        const col = i.quiet ? "var(--hrc-muted)" : !i.active ? (i.state === "on" || i.state === "off" ? "var(--hrc-ok)" : "var(--hrc-muted)") : lvl === "alert" ? "var(--hrc-alert)" : lvl === "warn" ? "var(--hrc-warn)" : "var(--hrc-open)";
        const txt = (i.quiet ? t("inner_door") + " · " : "") + (i.active ? t("open") + " · " + sinceTxt(i) : t("closed"));
        const icon = i.dc === "door" ? (i.active ? "mdi:door-open" : "mdi:door-closed") : i.dc === "opening" ? (i.active ? "mdi:square-rounded-outline" : "mdi:square-rounded") : i.active ? "mdi:window-open" : "mdi:window-closed";
        return `<div class="row"><span style="display:flex">${icoPx(icon, 22, col)}</span>${name(i)}${status(col, txt)}</div>`;
      };
    } else if (cat === "garage") {
      rowFn = (i) => {
        const opening = i.state === "opening", closing = i.state === "closing";
        const lvl = i.active ? this._stage(i) : "";
        const col = opening || closing ? "var(--hrc-moving)" : !i.active ? "var(--hrc-ok)" : lvl === "alert" ? "var(--hrc-alert)" : lvl === "warn" ? "var(--hrc-warn)" : "var(--hrc-open)";
        const label = opening ? t("door_opening") : closing ? t("door_closing") : i.active ? t("open") : t("closed");
        if (i.ctl === false) return `<div class="row">${name(i)}${status(col, label + (i.active ? " · " + sinceTxt(i) : ""))}</div>`;
        const id = esc(i.id), armed = arm === "open:" + i.id;
        return `<div style="padding:8px 0 4px"><div style="text-align:center">${icoPx(i.active ? "mdi:garage-open" : "mdi:garage", 72, col).replace("display:flex", "display:flex;margin:0 auto")}
          <div style="font-size:20px;font-weight:600;color:${col}">${esc(label)}</div><div class="s" data-more="${esc(i.id)}" style="cursor:pointer">${esc(i.name)}${areaMode && this._areaName(i) ? " · " + esc(this._areaName(i)) : ""}${i.active ? " · " + esc(sinceTxt(i)) : ""}</div></div>
          <div style="display:flex;gap:8px;margin-top:12px"><button class="btn big${armed ? " arm" : ""}" data-act="cover-open" data-id="${id}">${armed ? t("door_confirm") : t("up")}</button>
          <button class="btn big" data-act="cover-stop" data-id="${id}">${t("stop")}</button><button class="btn big" data-act="cover-close" data-id="${id}">${t("down")}</button></div></div>`;
      };
    } else if (cat === "locks") {
      rowFn = (i) => {
        const col = i.active ? "var(--hrc-warn)" : "var(--hrc-ok)", id = esc(i.id), armed = arm === "unlock:" + i.id;
        const btn = i.ctl === false ? "" : i.active ? `<button class="btn" data-act="lock-lock" data-id="${id}">${t("lock")}</button>` : `<button class="btn${armed ? " arm" : ""}" data-act="lock-unlock" data-id="${id}">${armed ? t("tap_again") : t("unlock")}</button>`;
        return `<div class="row">${name(i)}${status(col, i.active ? t("unlocked_s") : t("locked_s"))}${btn}</div>`;
      };
    } else if (cat === "smoke" || cat === "water") {
      rowFn = (i) => {
        const col = i.fault ? "var(--hrc-warn)" : i.active ? "var(--hrc-alert)" : "var(--hrc-ok)";
        const e = h.states[i.id], base = i.fault ? t("unavailable") : h.formatEntityState && e ? h.formatEntityState(e) : i.state;
        return `<div class="row">${name(i)}${status(col, base + (i.active ? " · " + sinceTxt(i) : ""))}</div>`;
      };
    } else if (cat === "batteries") {
      rowFn = (i) => {
        const v = i.value, ok = v != null && isFinite(v);
        const crit = Number(this._cfg.battery_critical ?? 15), low = Number(this._cfg.battery_threshold ?? 20);
        const col = !ok ? (i.active ? "var(--hrc-warn)" : "var(--hrc-muted)") : v < crit ? "var(--hrc-alert)" : v < low ? "var(--hrc-warn)" : "var(--hrc-ok)";
        return `<div class="row">${name(i)}<div class="s" style="color:${col};margin:0;display:flex;align-items:center;gap:4px;white-space:nowrap">${icoPx(batteryIcon(ok ? v : NaN), 16, col)}${ok ? Math.round(v) + " %" : t("on")}</div></div>`;
      };
      items.sort((a, b) => (a.value ?? 101) - (b.value ?? 101));
    } else if (cat === "motion") {
      rowFn = (i) => {
        const col = i.active ? "var(--hrc-ok)" : "var(--hrc-muted)";
        return `<div class="row">${name(i)}${status(col, i.active ? t("detected") : t("clear"))}</div>`;
      };
    } else {
      rowFn = (i) => {
        const col = i.active ? "var(--hrc-ok)" : "var(--hrc-muted)";
        return `<div class="row">${name(i)}${status(col, t(i.active ? "home" : "away"))}</div>`;
      };
    }

    // Aktive Einträge zuerst (mit Raumname), darunter die übrigen nach Raum gruppiert; Beschattung und Anwesenheit bleiben nach Raum gruppiert
    let custom = "";
    if (CHRONO.includes(cat)) {
      const byLt = (a, b) => (b.running - a.running) || ((b.lt || 0) - (a.lt || 0)) || a.name.localeCompare(b.name);
      const sec = (list, key) => (list.length ? `<div class="sec">${esc(t(key, { n: list.length }))}</div>` + list.map(rowFn).join("") : "");
      custom = sec(items.filter((i) => i.error), "err_n") + sec(items.filter((i) => !i.error && i.enabled).sort(byLt), "recent_n") + sec(items.filter((i) => !i.error && !i.enabled).sort(byLt), "off_n");
    }
    if (cat === "offline") {
      const bad = items.filter((i) => i.active), groups = {};
      for (const i of bad) (groups[i.integ] ||= []).push(i);
      const label = (k) => (k ? h.localize?.(`component.${k}.title`) || k.replace(/_/g, " ").replace(/^./, (m) => m.toUpperCase()) : t("no_room"));
      custom = bad.length ? Object.keys(groups).sort((a, b) => label(a).localeCompare(label(b))).map((k) => `<div class="sec">${esc(label(k))} (${groups[k].length})</div>` + groups[k].sort((a, b) => Date.parse(a.since) - Date.parse(b.since)).map((i) => `<div class="row">${name(i, esc(this._areaName(i)))}<div class="s" style="margin:0;white-space:nowrap">${esc(t("off_for", { t: dur(i) }))}</div></div>`).join("")).join("") : `<div class="empty">${t("all_reachable")}</div>`;
    }
    if (cat === "air" && items.length) {
      areaMode = false;
      const need = items.filter((i) => i.active), okr = items.filter((i) => !i.active);
      custom = (need.length ? `<div class="sec">${esc(t("active_n", { n: need.length }))}</div>` + need.map(rowFn).join("") : "") + (okr.length ? `<div class="sec">${esc(need.length ? t("more_n", { n: okr.length }) : t("all_ok_n", { n: okr.length }))}</div>` + okr.map(rowFn).join("") : "");
    }
    if (cat === "power" && items.length) {
      const live = items.filter((i) => i.active), total = items.reduce((a, i) => a + i.w, 0), byArea = new Map();
      for (const i of items) { const k = i.area || "", g = byArea.get(k) || { sum: 0, rows: [] }; g.sum += i.w; if (i.active) g.rows.push(i); byArea.set(k, g); }
      const alabel = (k) => (k && h.areas?.[k]?.name) || t("no_room");
      areaMode = false;
      custom = `<div class="row"><div class="n"><b>${esc(t("total"))}</b></div><div class="s" style="margin:0;font-size:20px;font-weight:600;color:var(--hrc-text);white-space:nowrap">${esc(fmtPower(h, total))}</div></div>`
        + (live.length ? [...byArea.entries()].filter(([, g]) => g.rows.length).sort((a, b) => b[1].sum - a[1].sum).map(([k, g]) => `<div class="sec">${esc(alabel(k))} · ${esc(fmtPower(h, g.sum))}</div>` + g.rows.map(rowFn).join("")).join("") : `<div class="empty">${t("no_consumers")}</div>`);
    }
    const split = !custom && !["covers", "awnings", "presence"].includes(cat);
    const act = split ? items.filter((i) => i.active) : [], rest = custom ? [] : split ? items.filter((i) => !i.active) : items;
    if (cat === "windows" || cat === "doors" || cat === "garage") act.sort((x, y) => Date.parse(x.since) - Date.parse(y.since));
    const groups = new Map();
    for (const i of rest) { const k = i.area || ""; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); }
    const label = (k) => (k && h.areas?.[k]?.name) || t("no_room");
    const keys = [...groups.keys()].sort((a, b) => (a === "" ? 1 : b === "" ? -1 : label(a).localeCompare(label(b))));
    const showSec = cat !== "presence" && keys.length > 1;
    let body = custom;
    if (act.length) {
      areaMode = true;
      body += `<div class="sec">${esc(t("active_n", { n: act.length }))}</div>` + act.map(rowFn).join("");
      areaMode = false;
    }
    if (rest.length) {
      if (act.length && !showSec) body += `<div class="sec">${esc(t("more_n", { n: rest.length }))}</div>`;
      body += keys.map((k) => (showSec ? `<div class="sec">${esc(label(k))}</div>` : "") + groups.get(k).map(rowFn).join("")).join("");
    }
    if (!body) { body = `<div class="empty">${t("empty")}</div>`; head = ""; }
    const rooms = arr(this._cfg.rooms), room = rooms.length === 1 ? h.areas?.[rooms[0]]?.name || "" : "";
    return this._dialog(`${esc(room)}${room ? " · " : ""}${esc(catTitle(h, cat))}`, head, body);
  }


  _render() {
    if (!this._cfg || !this._hass) return;
    if (this._drag) return;
    this._lastRender = Date.now();
    const h = this._hass, c = this._cfg;
    const data = this._collect(), issues = this._issues(data), hd = this._header(), flow = this._flow(), apps = this._appliances();
    const sev = issues.some((i) => i.sev === "alert") ? "alert" : issues.length ? "warn" : "";
    const sig = JSON.stringify([hd, flow, apps, CATS.map((k) => data[k].map((i) => [i.id, i.active, i.value, i.bri, i.pos, i.cat === "covers" ? h.states[i.id]?.attributes?.current_tilt_position ?? null : null, i.state, i.lt, i.title, i.running, Math.floor(Date.parse(i.since) / 60000)])), issues.map((i) => i.t), this._popup, this._armed, h.language, c])
      + Math.floor(Date.now() / 30000);
    if (sig === this._sig) return;
    this._sig = sig;

    const cols = c.columns || 3, hide = arr(c.autohide), cells = [];
    for (const cat of this._layout) {
      if (!cat) { cells.push("<div></div>"); continue; }
      if (hide.includes(cat) && ["ok", "idle", "none"].includes(this._tileState(cat, data[cat]))) continue;
      cells.push(this._tile(cat, data[cat]));
    }
    while (cells.length && cells[cells.length - 1] === "<div></div>") cells.pop();
    const tiles = cells.join("");
    const shown = issues.slice(0, 2).map((i) => i.t).join(" · "), rest = issues.length - 2;
    const summary = issues.length
      ? `${issues.length === 1 ? tr(h, "hint") : tr(h, "hints", { n: issues.length })}: ${esc(shown)}${rest > 0 ? " " + tr(h, "more", { n: rest }) : ""}`
      : tr(h, "ok");
    let details = "";
    for (const cat of this._cats) {
      const items = data[cat].filter((i) => cat === "presence" || (CHRONO.includes(cat) ? i.error || i.running : i.active || i.fault));
      if (!items.length) continue;
      details += `<div class="grp"><div class="gh"><ha-icon icon="${this._icon(cat, TILE_ICONS[cat].active ? "active" : "alert")}"></ha-icon>${esc(tr(h, cat))}</div>${items.map((i) => this._infoRow(cat, i)).join("")}</div>`;
    }
    if (!details) details = `<div class="empty">${tr(h, "none_here")}</div>`;

    const img = IMAGE_RE.test(c.image || "") ? c.image : "";
    const dim = Math.max(0, Math.min(90, Number(c.image_dim))) / 100;
    const accent = colorOf(c.accent);
    this.setAttribute("design", ["theme", "dark", "light", "glass"].includes(c.design) ? c.design : "theme");
    if (accent) this.style.setProperty("--acc", accent); else this.style.removeProperty("--acc");
    const bg = img ? `<div class="bg" style="background-image:url('${img}');background-size:${c.image_size === "contain" ? "contain" : "cover"};background-position:${POSITIONS.includes(c.image_position) ? c.image_position : "center"}"></div><div class="dim" style="background:rgba(0,0,0,${dim})"></div>` : "";
    const openCls = this._expanded ? "open" : "";
    const pick = (v, list) => (list.includes(v) ? v : list[0]), num = (v, lo, hi, d) => { const n = Number(v); return v === undefined || v === "" || isNaN(n) ? d : Math.max(lo, Math.min(hi, n)); };
    const dyn = [`.grid{gap:${num(c.tile_gap, 0, 32, 8)}px}`, `ha-card{--tint:${num(c.tile_tint, 5, 60, 18)}%}`, `.tile,.head,.flow,.sum,.app{border-radius:${num(c.radius, 0, 32, 16)}px}`, num(c.scale, 50, 200, 100) !== 100 ? `.in{zoom:${num(c.scale, 50, 200, 100) / 100}}` : ""].join("");
    const hid = arr(c.section_hidden), blocks = orderOf(c.section_order).filter((k) => !hid.includes(k));
    const parts = {
      weather: hd.wx, energy: hd.en + flow, alarm: this._alarm(data), appliances: apps,
      tiles: cells.length ? `<div class="grid${cols >= 5 ? " dense" : ""}" style="--cols:${cols}">${tiles}</div>` : "",
      summary: `<div class="sumwrap"><div class="sum ${sev}" data-toggle="1" role="button" tabindex="0"><span class="sd"></span><span class="st">${summary}</span><ha-icon class="chev ${openCls}" icon="mdi:chevron-down"></ha-icon></div>
      <div class="details ${openCls}"><div class="dc">${details}</div></div></div>`,
    };
    const oldDlg = this.shadowRoot.querySelector(".dlg"), keep = oldDlg && this._shown === this._popup ? oldDlg.scrollTop : 0;
    // Anker: erster sichtbare Eintrag (unterhalb der fixierten Kopfzeile) und sein Abstand, damit die Ansicht bei neuen oder entfernten Einträgen nicht verrutscht
    let anchor = null;
    if (keep > 0) {
      const top = oldDlg.getBoundingClientRect().top + (oldDlg.querySelector(".dh")?.offsetHeight || 0);
      for (const el of oldDlg.querySelectorAll("[data-more]")) { const r = el.getBoundingClientRect(); if (r.bottom > top + 1) { anchor = { id: el.getAttribute("data-more"), off: r.top - top }; break; } }
    }
    this._shown = this._popup;
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><style>${dyn}</style><ha-card class="${[c.calm ? "calm" : "", "ts-" + pick(c.tile_style, STYLE_OPTS.tile_style), "tc-" + pick(c.tile_fill, STYLE_OPTS.tile_fill), "bs-" + pick(c.badge_style, STYLE_OPTS.badge_style)].filter(Boolean).join(" ")}">${bg}<div class="in"><div class="stack">${blocks.map((k) => parts[k]).filter(Boolean).join("")}</div></div></ha-card>${this._popup ? this._popupHtml(data) : ""}`;
    if (keep) {
      const dlg = this.shadowRoot.querySelector(".dlg");
      if (dlg) {
        dlg.scrollTop = keep;
        const el = anchor && [...dlg.querySelectorAll("[data-more]")].find((e) => e.getAttribute("data-more") === anchor.id);
        if (el) dlg.scrollTop += el.getBoundingClientRect().top - (dlg.getBoundingClientRect().top + (dlg.querySelector(".dh")?.offsetHeight || 0)) - anchor.off;
      }
    }
  }

  _closePopup() { this._popup = null; this._armed = null; this._sig = ""; this._render(); }

  _arm(key) {
    this._armed = key; this._sig = ""; this._render();
    clearTimeout(this._armT);
    this._armT = setTimeout(() => { this._armed = null; this._sig = ""; this._render(); }, 4000);
  }

  _call(domain, service, data) {
    Promise.resolve(this._hass.callService(domain, service, data)).catch((err) => console.warn("shfd-house-status-card:", domain + "." + service, err));
  }

  _items(cat) { return (this._collect()[cat] || []).filter((i) => i.state !== "unavailable"); }

  _click(e) {
    const t = e.target, act = t.closest("[data-act]");
    if (act && !act.matches("input")) {
      const id = act.dataset.id, a = act.dataset.act;
      if (a === "light-toggle") this._call("light", "toggle", { entity_id: id });
      else if (a === "switch-toggle") this._call("switch", "toggle", { entity_id: id });
      else if (a === "auto-toggle") this._call("automation", "toggle", { entity_id: id });
      else if (a === "media-prev") this._call("media_player", "media_previous_track", { entity_id: id });
      else if (a === "media-next") this._call("media_player", "media_next_track", { entity_id: id });
      else if (a === "media-pp") this._call("media_player", "media_play_pause", { entity_id: id });
      else if (a === "all-pause") {
        const ids = this._items("media").filter((i) => i.playing).map((i) => i.id);
        if (ids.length) this._call("media_player", "media_pause", { entity_id: ids });
      } else if (a === "script-stop") this._call("script", "turn_off", { entity_id: id });
      else if (a === "run") {
        if (this._armed !== "run:" + id) { this._arm("run:" + id); return; }
        this._armed = null;
        if (id.startsWith("automation.")) this._call("automation", "trigger", { entity_id: id, skip_condition: true });
        else this._call("script", "turn_on", { entity_id: id });
      } else if (a === "all-on" || a === "all-off") {
        const sw = this._popup === "switches", ids = this._items(sw ? "switches" : "lights").map((i) => i.id);
        if (ids.length) this._call(sw ? "switch" : "light", a === "all-on" ? "turn_on" : "turn_off", { entity_id: ids });
      } else if (a === "all-up" || a === "all-down") {
        const ids = this._items(this._popup === "awnings" ? "awnings" : "covers").map((i) => i.id);
        if (ids.length) this._call("cover", a === "all-up" ? "open_cover" : "close_cover", { entity_id: ids });
      } else if (a === "cover-open") {
        const garage = this._popup === "garage";
        if (garage && this._armed !== "open:" + id) { this._arm("open:" + id); return; }
        this._armed = null; this._call("cover", "open_cover", { entity_id: id });
      } else if (a === "cover-close") this._call("cover", "close_cover", { entity_id: id });
      else if (a === "cover-stop") this._call("cover", "stop_cover", { entity_id: id });
      else if (a === "temp-up" || a === "temp-down") {
        const at = this._hass.states[id]?.attributes || {}, cur = Number(at.temperature), step = Number(at.target_temp_step) || (tempUnit(this._hass) === "°F" ? 1 : 0.5);
        if (!isNaN(cur)) {
          let nv = cur + (a === "temp-up" ? step : -step);
          if (at.min_temp != null) nv = Math.max(Number(at.min_temp), nv);
          if (at.max_temp != null) nv = Math.min(Number(at.max_temp), nv);
          this._call("climate", "set_temperature", { entity_id: id, temperature: Math.round(nv * 10) / 10 });
        }
      } else if (a === "lock-lock") this._call("lock", "lock", { entity_id: id });
      else if (a === "lock-unlock") {
        if (this._armed !== "unlock:" + id) { this._arm("unlock:" + id); return; }
        this._armed = null; this._call("lock", "unlock", { entity_id: id });
      }
      return;
    }
    if (t.closest("input")) return;
    if (t.closest("[data-wx]") && !t.closest("[data-more]")) { this._popup = "weather"; this._sig = ""; this._render(); return; }
    const more = t.closest("[data-more]");
    if (more) {
      if (this._popup) this._closePopup();
      this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: more.dataset.more } }));
      return;
    }
    if (t.closest(".dlg") && !t.closest(".cl")) return;
    if (t.closest("[data-close]")) { this._closePopup(); return; }
    const tile = t.closest("[data-cat]");
    if (tile) { this._popup = tile.dataset.cat; this._sig = ""; this._render(); return; }
    if (t.closest("[data-toggle]")) {
      this._expanded = !this._expanded;
      this.shadowRoot.querySelector(".details")?.classList.toggle("open", this._expanded);
      this.shadowRoot.querySelector(".chev")?.classList.toggle("open", this._expanded);
    }
  }

  _change(e) {
    const el = e.target.closest?.(".rng");
    if (!el) return;
    if (el.dataset.vol) this._call("media_player", "volume_set", { entity_id: el.dataset.vol, volume_level: Number(el.value) / 100 });
    else if (el.dataset.tilt) this._call("cover", "set_cover_tilt_position", { entity_id: el.dataset.tilt, tilt_position: Number(el.value) });
    else this._call("cover", "set_cover_position", { entity_id: el.dataset.pos, position: Number(el.value) });
    this._drag = false;
  }
}


const STYLE = `
  :host {
    display: block;
    --acc: #2dd4bf;
    --hrc-bg: #0f172a; --hrc-dlg-bg: #0f172a; --hrc-surface: #1e293b; --hrc-surface2: #334155; --hrc-line: #1e293b;
    --hrc-text: #f8fafc; --hrc-text2: #94a3b8; --hrc-text3: #cbd5e1; --hrc-muted: #64748b;
    --hrc-ok: #4ade80; --hrc-warn: #f59e0b; --hrc-alert: #ef4444; --hrc-heat: #f97316; --hrc-moving: #facc15; --hrc-open: #38bdf8; --hrc-light: #facc15;
    --hrc-radius: 24px; --hrc-border-w: 1px; --hrc-border-c: color-mix(in srgb, var(--acc) 18%, transparent);
    --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c); --hrc-shadow: 0 0 24px color-mix(in srgb, var(--acc) 8%, transparent);
    --hrc-font: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
  }
  :host([design="theme"]) {
    --acc: var(--primary-color, #2dd4bf);
    --hrc-bg: var(--ha-card-background, var(--card-background-color, #fff)); --hrc-dlg-bg: var(--card-background-color, #fff);
    --hrc-surface: color-mix(in srgb, var(--primary-text-color, #888) 14%, transparent);
    --hrc-surface2: var(--switch-unchecked-track-color, color-mix(in srgb, var(--primary-text-color, #888) 30%, transparent));
    --hrc-line: var(--divider-color, rgba(128,128,128,0.3));
    --hrc-text: var(--primary-text-color, #212121); --hrc-text2: var(--secondary-text-color, #727272); --hrc-text3: var(--primary-text-color, #212121);
    --hrc-muted: color-mix(in srgb, var(--secondary-text-color, #727272) 80%, transparent);
    --hrc-ok: var(--success-color, #43a047); --hrc-warn: var(--warning-color, #ffa600); --hrc-alert: var(--error-color, #db4437);
    --hrc-heat: var(--state-climate-heat-color, #ff8c3a); --hrc-moving: var(--warning-color, #ffa600); --hrc-open: var(--info-color, #039be5); --hrc-light: var(--state-light-active-color, #ffc107);
    --hrc-radius: var(--ha-card-border-radius, 12px); --hrc-border-w: var(--ha-card-border-width, 1px);
    --hrc-border-c: var(--ha-card-border-color, var(--divider-color, rgba(128,128,128,0.3)));
    --hrc-shadow: var(--ha-card-box-shadow, none);
    --hrc-font: var(--primary-font-family, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
  }
  :host([design="light"]) {
    --hrc-bg: #ffffff; --hrc-dlg-bg: #ffffff; --hrc-surface: #f1f5f9; --hrc-surface2: #cbd5e1; --hrc-line: #e2e8f0;
    --hrc-text: #0f172a; --hrc-text2: #64748b; --hrc-text3: #334155; --hrc-muted: #94a3b8;
    --hrc-ok: #16a34a; --hrc-warn: #d97706; --hrc-alert: #dc2626; --hrc-open: #0284c7;
    --hrc-border-c: color-mix(in srgb, var(--acc) 22%, transparent); --hrc-shadow: 0 1px 8px rgba(15,23,42,.08);
  }
  :host([design="glass"]) {
    --hrc-bg: #0f172a; --hrc-dlg-bg: rgba(15,23,42,.92); --hrc-surface: rgba(255,255,255,.10); --hrc-surface2: rgba(255,255,255,.22); --hrc-line: rgba(255,255,255,.14);
    --hrc-text2: #cbd5e1; --hrc-border-c: rgba(255,255,255,.18);
  }
  ha-card { position: relative; overflow: hidden; background: var(--hrc-bg); color: var(--hrc-text); border-radius: var(--hrc-radius); border: var(--hrc-border); box-shadow: var(--hrc-shadow); font-family: var(--hrc-font); }
  .bg, .dim { position: absolute; inset: 0; background-repeat: no-repeat; pointer-events: none; }
  .in { position: relative; padding: 14px; }
  :host([design="glass"]) .tile, :host([design="glass"]) .sum, :host([design="glass"]) .head { -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
  .alarm { display: flex; align-items: center; gap: 12px; padding: 12px; margin-bottom: 10px; border-radius: 16px; background: var(--hrc-surface); cursor: pointer; }
  .alarm .al { flex: 1; min-width: 0; }
  .alarm .an { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .alarm .as { font-size: 12px; color: var(--hrc-muted); }
  .alarm.armed ha-icon:first-child { color: var(--hrc-ok); }
  .alarm.pending { background: color-mix(in srgb, var(--hrc-warn) 18%, var(--hrc-surface)); }
  .alarm.pending ha-icon:first-child { color: var(--hrc-warn); }
  .alarm.triggered { background: color-mix(in srgb, var(--hrc-alert) 26%, var(--hrc-surface)); }
  .alarm.triggered ha-icon:first-child, .alarm.triggered .as { color: var(--hrc-alert); }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; margin-bottom: 10px; border-radius: 16px; flex-wrap: wrap; background: var(--hrc-surface); transition: background .6s; }
  .head.sun { background: linear-gradient(120deg, rgba(250,204,21,.20), var(--hrc-surface) 70%); }
  .head.night { background: linear-gradient(120deg, rgba(59,91,219,.28), var(--hrc-surface) 70%); }
  .head.cloud { background: linear-gradient(120deg, rgba(148,163,184,.22), var(--hrc-surface) 70%); }
  .head.wet { background: linear-gradient(120deg, rgba(56,117,200,.25), var(--hrc-surface) 70%); }
  .hd { display: flex; align-items: center; gap: 8px; cursor: pointer; min-width: 0; }
  .hd ha-icon { --mdc-icon-size: 28px; color: var(--hrc-text2); }
  .hd.wx ha-icon { color: var(--acc); } .hd.sol ha-icon { color: var(--hrc-light); }
  .hd.bat.ok ha-icon { color: var(--hrc-ok); } .hd.bat.warn ha-icon { color: var(--hrc-warn); } .hd.bat.alert ha-icon { color: var(--hrc-alert); }
  .hv { font-size: 1.15em; font-weight: 600; line-height: 1.1; } .hl { font-size: .75em; color: var(--hrc-text2); }
  .bw { min-width: 74px; } .bar { height: 4px; border-radius: 2px; background: var(--hrc-surface2); margin: 3px 0 2px; overflow: hidden; }
  .bar i { display: block; height: 100%; border-radius: 2px; background: var(--hrc-ok); transition: width .6s; }
  .bat.warn .bar i { background: var(--hrc-warn); } .bat.alert .bar i { background: var(--hrc-alert); }
  .grid { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: 8px; }
  .grid.dense .tile { min-height: 92px; padding: 8px 4px; } .grid.dense .ti ha-icon { --mdc-icon-size: 34px; } .grid.dense .lbl { font-size: 11px; }
  .lbl { overflow-wrap: anywhere; }
  .tile { all: unset; box-sizing: border-box; cursor: pointer; position: relative; display: flex; flex-direction: column; align-items: center; min-height: 112px;
    padding: 10px 6px 9px; border-radius: 16px; background: var(--hrc-surface); text-align: center; transition: background .3s, box-shadow .3s; -webkit-tap-highlight-color: transparent; }
  .tile:active { background: color-mix(in srgb, var(--acc) 22%, transparent); }
  .tile:focus-visible, .sum:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; }
  .tile.dis { opacity: .5; }
  .ti { flex: 1; display: grid; place-items: center; margin-top: 6px; }
  .ti ha-icon { --mdc-icon-size: 46px; color: var(--tc, var(--hrc-muted)); transition: color .4s; }
  .lbl { font-size: 12px; color: var(--hrc-text2); line-height: 1.2; }
  .bdg { position: absolute; top: 8px; right: 8px; font-size: 11px; font-weight: 600; line-height: 1; padding: 4px 7px; border-radius: 999px; background: var(--hrc-surface2); color: var(--hrc-text3); transition: background .4s, color .4s; }
  .tile.warn .bdg, .tile.alert .bdg { background: color-mix(in srgb, var(--tc) 24%, transparent); color: var(--tc); }
  .tile.alert { box-shadow: 0 0 0 1px color-mix(in srgb, var(--tc) 55%, transparent); }
  .tile.alert .ti ha-icon { animation: soft 2s ease-in-out infinite; }
  .sum { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 10px 12px; border-radius: 14px; cursor: pointer; background: var(--hrc-surface); }
  .sd { flex: none; width: 9px; height: 9px; border-radius: 50%; background: var(--hrc-ok); transition: background .4s; }
  .sum.warn .sd { background: var(--hrc-warn); } .sum.alert .sd { background: var(--hrc-alert); }
  .st { flex: 1; font-size: .85em; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chev { --mdc-icon-size: 20px; color: var(--hrc-text2); transition: transform .3s; } .chev.open { transform: rotate(180deg); }
  .details { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; } .details.open { grid-template-rows: 1fr; }
  .dc { overflow: hidden; min-height: 0; }
  .grp { margin-top: 10px; } .gh { display: flex; align-items: center; gap: 6px; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--acc); padding: 0 4px 2px; }
  .gh ha-icon { --mdc-icon-size: 16px; }
  .apps { display: flex; flex-direction: column; gap: 6px; margin: 0 0 8px; }
  .app { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 14px; background: var(--hrc-surface); cursor: pointer; }
  .app > ha-icon { --mdc-icon-size: 30px; color: var(--acc); flex: none; }
  .app.done > ha-icon, .app.done .aw b { color: var(--hrc-ok); }
  .app.alert > ha-icon, .app.alert .aw b { color: var(--hrc-alert); }
  .ai { flex: 1; min-width: 0; }
  .an { font-size: 14px; font-weight: 600; color: var(--hrc-text); display: flex; flex-direction: column; }
  .an small { font-size: 12px; font-weight: 400; color: var(--hrc-text2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ab { height: 4px; border-radius: 2px; background: var(--hrc-surface2); margin-top: 6px; overflow: hidden; }
  .ab i { display: block; height: 100%; background: var(--acc); border-radius: 2px; transition: width .6s; }
  .aw { display: flex; flex-direction: column; align-items: flex-end; flex: none; text-align: right; }
  .aw b { font-size: 14px; color: var(--hrc-text); }
  .aw small { font-size: 12px; color: var(--hrc-text2); }
  .drow.err .rr { color: var(--hrc-alert); }
  .drow { position: relative; display: flex; justify-content: space-between; gap: 10px; padding: 10px 4px 12px; border-top: 1px solid var(--hrc-line); font-size: 14px; }
  .rn { display: flex; flex-direction: column; min-width: 0; cursor: pointer; } .rn small { color: var(--hrc-text2); font-size: 12px; }
  .rr { color: var(--hrc-text2); white-space: nowrap; font-size: 12px; align-self: center; } .drow.act .rr { color: var(--hrc-text); }
  .pb { position: absolute; left: 4px; right: 4px; bottom: 3px; height: 3px; border-radius: 2px; background: var(--hrc-surface2); overflow: hidden; }
  .pb i { display: block; height: 100%; border-radius: 2px; background: var(--hrc-warn); transition: width .6s; } .pb.alert i { background: var(--hrc-alert); }
  .empty { padding: 8px 4px; color: var(--hrc-text2); font-size: 14px; }

  .flow { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr) minmax(44px, auto) minmax(0, 1fr) minmax(44px, auto) minmax(0, 1fr); container-type: inline-size; align-items: center; justify-items: center; gap: 4px 4px; padding: 12px 10px 10px; margin-bottom: 10px; border-radius: 16px; background: var(--hrc-surface); }
  .sunbg { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; border-radius: inherit; }
  .sunbg svg { width: 100%; height: 100%; display: block; }
  .sunbg path { fill: none; stroke: var(--hrc-light); stroke-opacity: .25; stroke-width: 1.5; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .sunbg .suntm { position: absolute; top: 7px; display: flex; align-items: center; gap: 3px; font-size: 10.5px; line-height: 1; color: var(--hrc-text2); }
  .sunbg.sunnight path { stroke: var(--hrc-open); stroke-opacity: .35; }
  .sunbg .moonbg { position: absolute; width: 18px; height: 18px; margin: -9px 0 0 -9px; display: flex; opacity: .9; filter: drop-shadow(0 0 5px rgba(200,215,255,.5)); }
  .sunbg .star { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: var(--hrc-text); opacity: .5; animation: twinkle 3.2s ease-in-out infinite; }
  @keyframes twinkle { 50% { opacity: .12; } }
  .sunbg .suntm.suntm-on { color: var(--hrc-text); } .sunbg .suntm.suntm-off { opacity: .55; }
  .sunbg .suntm.l { left: 12px; } .sunbg .suntm.r { right: 12px; }
  .sunbg .sundot { position: absolute; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: var(--hrc-light); opacity: .8; box-shadow: 0 0 9px 2px var(--hrc-light); }
  .c1 { grid-column: 1; } .c2 { grid-column: 2; } .c3 { grid-column: 3; } .c4 { grid-column: 4; } .c5 { grid-column: 5; }
  .r1 { grid-row: 1; } .r2 { grid-row: 2; } .r3 { grid-row: 3; } .r4 { grid-row: 4; } .r5 { grid-row: 5; }
  .nd { display: flex; flex-direction: column; align-items: center; min-width: 0; cursor: pointer; text-align: center; }
  .nv { font-size: 15px; font-weight: 600; line-height: 1.2; white-space: nowrap; } .nl { font-size: 11px; color: var(--hrc-text2); }
  .flow .nl { font-size: 10.5px; line-height: 1.25; }
  .cn { display: flex; flex-direction: column; gap: 1px; grid-row: 1; min-width: 0; }
  .cn.l { grid-column: 1 / 3; justify-self: end; align-items: flex-end; text-align: right; padding-right: 8px; }
  .cn.r { grid-column: 4 / 6; justify-self: start; align-items: flex-start; text-align: left; padding-left: 8px; }
  .cn.hb { grid-row: 5; }
  .cn .sbar { width: 84px; }
  .fcap { font-size: 9.5px; letter-spacing: .07em; color: var(--hrc-muted); line-height: 1.2; }
  .cn .bar.nb { margin: 2px 0; } .cn .nl { overflow-wrap: anywhere; }
  @container (max-width: 300px) { .flow .nv { font-size: 13px; } .flow .nl { font-size: 10px; } .cn.l { padding-right: 4px; } .cn.r { padding-left: 4px; } }
  .flow .src span { white-space: nowrap; }
  .sbar { display: flex; width: 64px; height: 4px; border-radius: 2px; overflow: hidden; background: var(--hrc-surface2); margin: 3px 0 2px; }
  .sbar i { display: block; height: 100%; }
  .nd.wr { padding: 0; gap: 1px; max-width: 100%; box-sizing: border-box; min-width: 0; }
  .nd.wr .inv { color: var(--hrc-text2); }
  .nd.wr .nl { color: var(--hrc-text2); font-weight: 500; font-size: 9.5px; letter-spacing: .06em; white-space: nowrap; max-width: 100%; }
  .lossf .ar { opacity: .6; margin: 0 auto; } .lossf .ar line { animation-duration: 3s; } .lossf .pl { font-weight: 500; opacity: .9; } .lossf .pl.pc { font-size: 9px; opacity: .75; }
  .lossi { justify-self: start; margin-left: 2px; opacity: .8; }
  .vc { position: relative; display: flex; justify-content: center; align-items: center; height: 44px; width: 100%; }
  .vc .pl { position: absolute; left: calc(50% + 14px); top: 50%; transform: translateY(-50%); }
  .pl { font-size: 10px; font-weight: 600; line-height: 1.15; white-space: nowrap; text-align: center; }
  .ft { grid-column: 1 / -1; grid-row: 4; display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 12px; width: 100%; box-sizing: border-box; font-size: 10.5px; color: var(--hrc-text2); margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--hrc-line); }
  .ft b { font-weight: 600; text-transform: uppercase; letter-spacing: .05em; font-size: 10px; }
  .ar { display: block; opacity: .35; } .ar.on { opacity: 1; } .ar:not(.on):not(.faint) path { display: none; } .ar.faint { opacity: .9; }
  .ar.l { transform: scaleX(-1); } .ar.v.u { transform: scaleY(-1); }
  .ar.on line { animation: flow 1.4s linear infinite; }
  @keyframes flow { to { stroke-dashoffset: -9; } }

  .hv .fa, .nv .fa { display: inline-flex; vertical-align: middle; margin-left: 2px; animation: soft 1.6s ease-in-out infinite; }
  .bar i { position: relative; overflow: hidden; }
  .bat.chg .bar i::after, .bat.dis .bar i::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent); }
  .bat.chg .bar i::after { transform: translateX(-100%); animation: sweepR 1.8s linear infinite; }
  .bat.dis .bar i::after { transform: translateX(100%); animation: sweepL 1.8s linear infinite; }
  .bar.nb { width: 56px; margin: 3px 0 2px; }
  .nd.live ha-icon { animation: soft 2s ease-in-out infinite; }
  @keyframes sweepR { to { transform: translateX(100%); } } @keyframes sweepL { to { transform: translateX(-100%); } }
  @keyframes soft { 50% { opacity: .5; } }

  .head.wxh { gap: 8px; flex-wrap: nowrap; } .head.wxh .hd { flex: 1 1 0; min-width: 0; }
  .wv { min-width: 0; } .wv .hv, .wv .hl { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .hd.wnd ha-icon { color: var(--acc); transition: transform .8s ease; } .hd.rain ha-icon, .hd.hum ha-icon { color: var(--hrc-open); }
  .head.en { margin-top: -2px; }
  .hd.hse ha-icon { color: var(--acc); }
  .bar.sb i { background: var(--hrc-light); } .bar.sb.done i { background: var(--hrc-ok); }

  /* Popups: Design der Room Tile Card */
  .overlay {
    position: fixed; inset: 0; z-index: 8; background: rgba(0,0,0,0.6);
    -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box;
    color: var(--hrc-text); font-family: var(--hrc-font);
  }
  .dlg {
    width: min(400px, 100%); max-height: 80vh; overflow: auto; box-sizing: border-box;
    background: var(--hrc-dlg-bg); border: 1px solid color-mix(in srgb, var(--acc) 25%, transparent);
    border-radius: var(--hrc-radius); box-shadow: 0 10px 40px rgba(0,0,0,0.5); color: var(--hrc-text); padding: 16px; font-family: var(--hrc-font);
  }
  .dh { display: flex; align-items: center; gap: 8px; margin: -16px -16px 4px; padding: 16px 16px 10px; flex-wrap: wrap; position: sticky; top: -16px; z-index: 3; background: var(--hrc-dlg-bg); border-bottom: 1px solid var(--hrc-line); }
  .dh .t { flex: 1; font-size: 16px; font-weight: 600; min-width: 120px; }
  .btn { border: none; background: var(--hrc-surface); color: var(--hrc-text3); border-radius: 999px; padding: 6px 12px; font-size: 13px; cursor: pointer; font-family: inherit; }
  .sec { font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--acc); margin: 12px 4px 2px; }
  .row { display: flex; align-items: center; gap: 12px; padding: 10px 4px; border-top: 1px solid var(--hrc-line); flex-wrap: wrap; }
  .row .n { flex: 1; font-size: 14px; cursor: pointer; min-width: 100px; }
  .row .s, .s { font-size: 12px; color: var(--hrc-text2); margin-top: 2px; }
  .sw { width: 44px; height: 24px; border-radius: 999px; background: var(--hrc-surface2); position: relative; cursor: pointer; flex: none; }
  .sw::after { content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: left 0.15s; }
  .sw.on { background: var(--acc); } .sw.on::after { left: 23px; }
  .ibs { display: flex; gap: 6px; flex: none; }
  .ib { width: 32px; height: 32px; border: none; border-radius: 50%; background: var(--hrc-surface); color: var(--hrc-text3); display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; overflow: hidden; }
  .btn.big { flex: 1; padding: 16px 8px; font-size: 16px; font-weight: 600; border-radius: 16px; }
  .btn.arm { background: var(--hrc-alert); color: #fff; }
  .rng { width: 100%; accent-color: var(--acc); margin: 2px 0 0; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; }
  [data-act]:focus-visible, [data-more]:focus-visible, .btn:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; border-radius: 8px; }
  ha-card.calm *, ha-card.calm ~ .overlay * { animation: none !important; transition: none !important; }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

  .stack { display: flex; flex-direction: column; gap: 10px; }
  .stack > * { margin: 0 !important; }
  .sumwrap > .sum { margin: 0; }
  .ts-compact .tile { min-height: 72px; padding: 8px 4px; justify-content: center; }
  .ts-compact .lbl { display: none; }
  .ts-compact .ti { margin-top: 0; }
  .ts-compact .ti ha-icon { --mdc-icon-size: 34px; }
  .ts-wide .tile { flex-direction: row; min-height: 56px; padding: 8px 12px; gap: 12px; text-align: left; align-items: center; }
  .ts-wide .ti { flex: none; margin-top: 0; }
  .ts-wide .ti ha-icon { --mdc-icon-size: 32px; }
  .ts-wide .lbl { flex: 1; font-size: 13px; }
  .ts-wide .bdg { position: static; flex: none; }
  .ts-compact .grid.dense .tile { min-height: 64px; }
  .ts-wide .grid.dense .tile { min-height: 52px; }
  .tc-tint .tile.st-active, .tc-tint .tile.st-warn, .tc-tint .tile.st-alert { background: color-mix(in srgb, var(--tc) var(--tint, 18%), var(--hrc-surface)); }
  .tc-outline .tile { background: transparent; box-shadow: inset 0 0 0 1px var(--hrc-line); }
  .tc-outline .tile.st-active, .tc-outline .tile.st-warn, .tc-outline .tile.st-alert { box-shadow: inset 0 0 0 2px var(--tc); }
  .bs-none .bdg { display: none; }
  .bs-dot .tile .bdg { font-size: 0; padding: 0; width: 10px; height: 10px; top: 10px; right: 10px; background: var(--tc); }
  .bs-dot .tile.st-ok .bdg, .bs-dot .tile.st-idle .bdg, .bs-dot .tile.st-none .bdg { display: none; }
`;


class ShfdHouseStatusCardEditor extends HTMLElement {
  setConfig(config) { this._config = { ...config }; this._draw(); }
  set hass(hass) { this._hass = hass; if (this._form) this._form.hass = hass; else this._draw(); }

  _roomsTitle() {
    const h = this._hass, inc = arr(this._config?.rooms).length, exc = arr(this._config?.rooms_exclude).length;
    const v = inc ? ed(h, "rooms_n", { n: inc }) : exc ? ed(h, "rooms_x", { n: exc }) : ed(h, "rooms_all");
    return `${ed(h, "e_rooms_title")}: ${v}`;
  }

  _devEntities(dev) {
    const h = this._hass;
    return Object.keys(h.entities || {}).filter((id) => h.entities[id].device_id === dev && !h.entities[id].hidden && h.states[id]);
  }

  // Geräte-IDs aus der Konfiguration, die es in Home Assistant nicht mehr gibt (z. B. nach dem erneuten Einrichten einer Integration)
  _missingDevices() {
    const h = this._hass, c = this._config || {};
    if (!h?.devices || !Object.keys(h.devices).length) return [];
    const out = arr(c.appliance_devices).filter((d) => !h.devices[d]).map((id) => ({ id, where: ed(h, "sec_appliances") }));
    if (c.station_device && !h.devices[c.station_device]) out.push({ id: c.station_device, where: ed(h, "e_station_device") });
    if (c.energy_device && !h.devices[c.energy_device]) out.push({ id: c.energy_device, where: ed(h, "e_energy_device") });
    return out;
  }

  // Auswahl für die Statuswerte: Optionen des Status-Sensors plus die aktuell eingestellten Werte
  _stateOptions(dev, k) {
    const h = this._hass, ro = resolveAppliance(h, this._devEntities(dev), dev, this._config), st = ro.status ? h.states[ro.status] : null;
    const opts = [...arr(st?.attributes?.options), ...arr(this._config?.appliance_map?.[dev]?._states?.[k] ?? DEF_STATES[k])];
    return [...new Set(opts.map(String))];
  }

  _autoIcon(dev) {
    const h = this._hass, d = h.devices?.[dev], ro = resolveAppliance(h, this._devEntities(dev), dev, this._config);
    return applianceIcon(d?.name_by_user || d?.name || "", !!ro.temp);
  }


  // Je Gerät eine Gruppe mit den Rollen der Karte; angeboten werden nur passende Entitäten dieses Geräts (optional alle)
  _applianceSchema() {
    const h = this._hass;
    return arr(this._config?.appliance_devices).map((dev, i) => {
      const d = h.devices?.[dev], all = this._devEntities(dev), showAll = !!this._config?.appliance_map?.[dev]?._all;
      const opts = (role) => {
        const ids = showAll ? all : all.filter((id) => APP_PRED[role](h, id));
        return ids.length ? ids : ["_none_._none_"];
      };
      return { type: "expandable", name: "", title: ed(h, "e_appliance") + ": " + (d ? d.name_by_user || d.name || dev : "⚠ " + ed(h, "e_dev_missing_short")), schema: [
        { name: `ap_${i}_all`, selector: { boolean: {} } },
        ...APP_ROLES.map((role) => ({ name: `ap_${i}_${role}`, selector: { entity: { include_entities: opts(role) } } })),
        ...STATE_LISTS.map((k) => ({ name: `ap_${i}_st_${k}`, selector: { select: { multiple: true, custom_value: true, mode: "dropdown", options: this._stateOptions(dev, k) } } })),
        { name: `ap_${i}_icon`, selector: { icon: {} } },
      ] };
    });
  }

  // Reihenfolge der Bereiche; jeder Bereich kommt nur einmal vor, ein bereits belegter Bereich tauscht die Position
  _blockSchema() {
    const h = this._hass, options = SECTIONS.map((k) => ({ value: k, label: ed(h, "blk_" + k) }));
    return [...SECTIONS.map((_, i) => ({ name: `blk_${i + 1}`, selector: { select: { mode: "dropdown", options } } })), { name: "section_hidden", selector: { select: { multiple: true, mode: "list", options } } }];
  }

  _cols() { return Math.max(1, Math.min(6, Math.round(Number(this._config?.columns)) || 3)); }

  _layoutNow() {
    const out = layoutOf(this._config), n = Math.ceil(CATS.length / this._cols()) * this._cols();
    while (out.length < n) out.push("");
    return out;
  }

  // Jede Position bietet alle Kacheln an; eine bereits belegte Kachel tauscht den Platz (keine Doppelbelegung)
  _posSchema() {
    const h = this._hass, options = [{ value: "none", label: ed(h, "pos_none") }, ...CATS.map((c) => ({ value: c, label: tr(h, c) }))];
    return this._layoutNow().map((_, i) => ({ name: `pos_${i + 1}`, selector: { select: { mode: "dropdown", options } } }));
  }

  _schema() {
    const h = this._hass, opt = (k, list) => list.map((v) => ({ value: v, label: ed(h, k + v.replace(/ /g, "_")) }));
    const perCat = CATS.flatMap((cat) => [
      { name: cat + "_labels", selector: { label: { multiple: true } } },
      { name: cat + "_exclude_labels", selector: { label: { multiple: true } } },
      ...(cat === "doors" ? [{ name: "doors_quiet_labels", selector: { label: { multiple: true } } }] : []),
    ]);
    const sec = (title, icon, schema) => ({ type: "expandable", name: "", title: ed(h, title), icon, schema });
    const num = (name, min, max, step = 1) => ({ name, selector: { number: { min, max, step, mode: "box" } } });
    const pwr = (name) => ({ name, selector: { entity: { domain: "sensor", device_class: "power" } } });
    const grp = (title, schema, expanded = false) => ({ type: "expandable", name: "", title, expanded, schema });
    // Reihenfolge wie auf der Karte von oben nach unten: Filter, Wetter, Energie, Alarm, Geräte, Layout, Kachel-Einstellungen, Darstellung
    return [
      sec("sec_filter", "mdi:filter-variant", [
        grp(this._roomsTitle(), [
          { name: "rooms", selector: { area: { multiple: true } } },
          { name: "rooms_exclude", selector: { area: { multiple: true } } },
        ]),
        { name: "labels_exclude", selector: { label: { multiple: true } } },
        grp(ed(h, "e_labels"), perCat),
      ]),
      sec("sec_weather", "mdi:weather-partly-cloudy", [
        { name: "weather", selector: { entity: { domain: "weather" } } },
        { name: "station_device", selector: { device: {} } },
        num("storm_gust", 20, 150),
        num("heavy_rain", 1, 100),
        grp(ed(h, "e_station"), this._stationSchema()),
      ]),
      sec("sec_energy", "mdi:lightning-bolt", [
        { name: "energy_device", selector: { device: {} } },
        { name: "energy_flow", selector: { boolean: {} } },
         { name: "sun_arc", selector: { boolean: {} } },
         { name: "sun_times", selector: { boolean: {} } },
         { name: "sun_night", selector: { boolean: {} } },
        grp(ed(h, "e_en_solar"), [
          { name: "solar_power", selector: { entity: { domain: "sensor", device_class: "power", multiple: true } } },
          pwr("inverter_ac"),
          { name: "solar_today", selector: { entity: { domain: "sensor" } } },
          { name: "solar_forecast", selector: { entity: { domain: "sensor" } } },
        ], true),
        grp(ed(h, "e_en_battery"), [
          { name: "battery", selector: { entity: { domain: "sensor", device_class: "battery" } } },
          { name: "battery_capacity", selector: { number: { min: 0.5, max: 100, step: 0.1, mode: "box", unit_of_measurement: "kWh" } } },
          pwr("battery_power"),
          { name: "battery_power_invert", selector: { boolean: {} } },
          pwr("battery_charge"),
          pwr("battery_discharge"),
        ], true),
        grp(ed(h, "e_en_grid"), [
          pwr("grid_power"),
          { name: "grid_power_invert", selector: { boolean: {} } },
          pwr("grid_import"),
          pwr("grid_export"),
        ], true),
        grp(ed(h, "e_en_house"), [
          pwr("house_power"),
          { name: "house_today", selector: { entity: { domain: "sensor" } } },
        ], true),
        grp(ed(h, "e_en_limits"), [
          num("flow_min_power", 1, 1000),
          num("loss_min_solar", 0, 5000),
          num("loss_max_pct", 1, 100),
          num("loss_warn_pct", 1, 100),
          num("share_min_pct", 1, 50),
          num("soc_alert", 1, 100),
          num("soc_warn", 1, 100),
        ]),
      ]),
      sec("sec_alarm", "mdi:shield-home", [
        { name: "alarm_entity", selector: { entity: { domain: "alarm_control_panel" } } },
      ]),
      sec("sec_appliances", "mdi:washing-machine", [
        { name: "appliance_devices", selector: { device: { multiple: true } } },
        ...this._applianceSchema(),
      ]),
      sec("sec_tiles", "mdi:view-grid-outline", [
        num("columns", 1, 6),
        grp(ed(h, "e_layout"), this._posSchema()),
        { name: "autohide", selector: { select: { multiple: true, mode: "list", options: CATS.map((cat) => ({ value: cat, label: catTitle(h, cat) })) } } },
        grp(ed(h, "e_blocks"), this._blockSchema()),
        { name: "expanded", selector: { boolean: {} } },
      ]),
      sec("sec_tilecfg", "mdi:tune", [
        grp(ed(h, "e_thresholds"), [
          num("battery_threshold", 5, 50),
          num("battery_critical", 0, 50),
          num("windows_warn_after", 0, 480),
          num("windows_alert_after", 0, 1440),
          num("doors_warn_after", 0, 480),
          num("doors_alert_after", 0, 1440),
          num("garage_warn_after", 0, 480),
          num("garage_alert_after", 0, 1440),
          num("recent_hours", 1, 720),
        ]),
        grp(catTitle(h, "air"), [
          ...["air_co2_warn", "air_co2_alert", "air_pm_warn", "air_pm_alert", "air_hum_warn", "air_hum_alert"].map((n) => num(n, 0, 5000)),
          { name: "air_fallback", selector: { boolean: {} } },
        ]),
        grp(catTitle(h, "power"), [
          { name: "power_exclude", selector: { entity: { multiple: true, filter: { domain: "sensor", device_class: "power" } } } },
          num("power_min", 0, 5000),
          num("power_warn", 0, 50000, 100),
          num("power_alert", 0, 50000, 100),
        ]),
        grp(catTitle(h, "offline"), [
          num("offline_after", 0, 1440),
          { name: "offline_exclude_integrations", selector: { select: { multiple: true, custom_value: true, options: [] } } },
        ]),
        grp(ed(h, "e_icons"), CATS.map((cat) => grp(catTitle(h, cat), Object.keys(TILE_ICONS[cat]).map((st) => ({ name: `ico_${cat}_${st}`, selector: { icon: {} } }))))),
        grp(ed(h, "e_colors"), CATS.map((cat) => grp(catTitle(h, cat), TILE_STATES[cat].map((st) => ({ name: `col_${cat}_${st}`, selector: { color_rgb: {} } }))))),
      ]),
      sec("sec_look", "mdi:palette-outline", [
        { name: "design", selector: { select: { mode: "dropdown", options: opt("d_", ["theme", "dark", "light", "glass"]) } } },
        { name: "accent", selector: { color_rgb: {} } },
        { name: "apply_preset", selector: { select: { mode: "dropdown", options: opt("pr_", [...PRESET_NAMES, "custom"]) } } },
        { name: "tile_style", selector: { select: { mode: "dropdown", options: opt("ts_", STYLE_OPTS.tile_style) } } },
        { name: "tile_fill", selector: { select: { mode: "dropdown", options: opt("tf_", STYLE_OPTS.tile_fill) } } },
        num("tile_tint", 5, 60),
        { name: "badge_style", selector: { select: { mode: "dropdown", options: opt("bd_", STYLE_OPTS.badge_style) } } },
        num("radius", 0, 32),
        num("tile_gap", 0, 32),
        num("scale", 50, 200, 5),
        { name: "name_mode", selector: { select: { mode: "dropdown", options: opt("n_", ["full", "entity", "device"]) } } },
        { name: "name_strip_area", selector: { boolean: {} } },
        grp(ed(h, "e_bg"), [
          { name: "image", selector: { text: {} } },
          { name: "image_size", selector: { select: { mode: "dropdown", options: opt("s_", ["cover", "contain"]) } } },
          { name: "image_position", selector: { select: { mode: "dropdown", options: opt("p_", POSITIONS) } } },
          { name: "image_dim", selector: { number: { min: 0, max: 90, step: 5, mode: "slider", unit_of_measurement: "%" } } },
        ]),
        { name: "calm", selector: { boolean: {} } },
        { name: "update_interval", selector: { number: { min: 0, max: 60, step: 1, mode: "box", unit_of_measurement: "s" } } },
      ]),
    ];
  }

  // Wetterstation: erkannte Sensoren sind vorbelegt; angeboten werden nur passende Sensoren (des Geräts, optional alle)
  _stationSchema() {
    const h = this._hass, c = this._config || {}, dev = c.station_device || "", all = !!c.station_all;
    const pool = Object.keys(h.states).filter((id) => id.startsWith("sensor.") || (all && dev));
    const devIds = dev ? this._devEntities(dev) : null;
    const base = dev ? (all ? devIds : devIds.filter((id) => id.startsWith("sensor."))) : pool;
    return [
      ...(dev ? [{ name: "station_all", selector: { boolean: {} } }] : []),
      ...STATION_KEYS.map((k) => {
        const ids = all && dev ? base : base.filter((id) => STATION_FILTER[k](h.states[id], id));
        return { name: k, selector: { entity: { include_entities: ids.length ? ids : ["_none_._none_"] } } };
      }),
    ];
  }


  _rgb(css) {
    const parse = (v) => {
      v = String(v || "").trim();
      let m = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})([0-9a-f]{2})?$/i);
      if (m) { const x = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1]; return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)); }
      m = v.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/i);
      return m ? [m[1], m[2], m[3]].map((n) => Math.round(Number(n))) : null;
    };
    const vm = String(css).match(/^var\(\s*(--[\w-]+)\s*,\s*(.+)\)$/);
    if (!vm) return parse(css);
    let live = "";
    // Theme-Variablen können je nach Dashboard auf einem anderen Element liegen als :root.
    // Deshalb zuerst am Editor selbst suchen, dann an home-assistant, zuletzt am Dokument.
    const hosts = [this?.isConnected ? this : null, document.querySelector("home-assistant"), document.documentElement].filter(Boolean);
    for (const el of hosts) {
      try { live = getComputedStyle(el).getPropertyValue(vm[1]).trim(); } catch (_) { live = ""; }
      if (live) break;
    }
    return parse(live) || parse(vm[2]);
  }

  _defColor(cat, key, design) {
    const P = PALETTE[design] || PALETTE.dark, T = TILE_ACTIVE[cat], vn = T ? (T.match(/--(hrc-)?([a-z]+)/) || [])[2] : "";
    const name = key === "active" ? (vn === "acc" ? "acc" : vn || "open") : key === "idle" ? "muted" : key;
    return this._rgb(P[name] || PALETTE.dark[name] || "#888888") || this._rgb(PALETTE.dark[name] || "#888888");
  }

  // Vom Energiegerät erkannte Entitäten (für Vorbelegung und Hinweise)
  _energyAuto() {
    const h = this._hass, dev = this._config?.energy_device;
    if (!dev || !h) return { ...energyAuto({}), cap: 0, m: {} };
    const m = detectEnergy(h, this._devEntities(dev).filter((id) => id.startsWith("sensor.")));
    return { ...energyAuto(m), cap: m.capacity ? Math.round((kwhOf(entState(h, m.capacity)) || 0) * 100) / 100 : 0, m };
  }

  _help(s) {
    const n = (s.name || "").replace(/^ap_\d+_/, "ap_"), k = "h_" + n, v = ed(this._hass, k);
    return v === k ? "" : v;
  }

  _label(s) {
    const h = this._hass, n = s.name || "";
    const am = n.match(/^ap_(\d+)_(.+)$/);
    if (am) return ed(h, am[2] === "all" ? "e_ap_all" : "ap_" + am[2]);
    const bm = n.match(/^blk_(\d+)$/);
    if (bm) return ed(h, "e_blk_n", { n: bm[1] });
    const pm = n.match(/^pos_(\d+)$/);
    if (pm) { const i = Number(pm[1]) - 1, cs = this._cols(); return ed(h, "e_pos_rc", { r: Math.floor(i / cs) + 1, c: (i % cs) + 1 }); }
    const cm = n.match(/^(?:col|ico)_([a-z]+)_([a-z]+)$/);
    if (cm && CATS.includes(cm[1])) return ed(h, "sl_" + cm[1] + "_" + cm[2]);
    const m = n.match(/^(\w+?)_(exclude_)?labels$/);
    if (m && CATS.includes(m[1])) return `${catTitle(h, m[1])}: ${ed(h, m[2] ? "e_exc" : "e_inc")}`;
    return n.startsWith("st_") ? tr(h, n) : ed(h, "e_" + n);
  }

  _draw() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (e) => {
        const next = { ...this._config, ...e.detail.value };
        if (STATION_KEYS.some((k) => k in e.detail.value)) {
          if ((next.station_device || "") !== (this._config.station_device || "")) STATION_KEYS.forEach((k) => delete next[k]);
          else {
            const auto = next.station_device ? detectStation(this._hass, next.station_device) : {};
            for (const k of STATION_KEYS) { const v = next[k] || "", a = auto[k] || ""; if (v === a) delete next[k]; else next[k] = v || "-"; }
          }
        }
        if (ENERGY_FIELDS.some((k) => k in e.detail.value) || "energy_device" in e.detail.value) {
          if ((next.energy_device || "") !== (this._config.energy_device || "")) { ENERGY_FIELDS.forEach((k) => delete next[k]); delete next.battery_capacity; delete next.grid_power_invert; delete next.battery_power_invert; }
          else {
            const auto = this._energyAuto();
            const same = (a, b) => (Array.isArray(a) || Array.isArray(b) ? arr(a).join("|") === arr(b).join("|") : (a || "") === (b || ""));
            for (const k of ENERGY_FIELDS) {
              const v = next[k], a = auto[k];
              const empty = Array.isArray(v) ? v.length === 0 : !v;
              if (!next.energy_device) { if (empty) delete next[k]; }
              else if (same(v, a)) delete next[k];
              else if (empty) { if (arr(a).length && a) next[k] = k === "solar_power" ? ["-"] : "-"; else delete next[k]; }
            }
            if (!(Number(next.battery_capacity) > 0) || Math.abs(Number(next.battery_capacity) - auto.cap) < 0.005) delete next.battery_capacity;
          }
        }
        const oldDevs = arr(this._config.appliance_devices), newDevs = arr(next.appliance_devices), apKeys = Object.keys(next).filter((k) => /^ap_\d+_/.test(k));
        if (apKeys.length) {
          const map = {};
          oldDevs.forEach((dev, i) => {
            if (!newDevs.includes(dev)) return;
            const auto = detectAppliance(this._hass, this._devEntities(dev)), ov = { ...(this._config.appliance_map?.[dev] || {}) };
            if (!(`ap_${i}_all` in next)) { if (this._config.appliance_map?.[dev]) map[dev] = this._config.appliance_map[dev]; return; }
            for (const role of APP_ROLES) {
              const v = next[`ap_${i}_${role}`] || "", a = auto[role] || "";
              if (v === a) delete ov[role]; else ov[role] = v;
            }
            if (next[`ap_${i}_all`]) ov._all = true; else delete ov._all;
            if (STATE_LISTS.some((k) => `ap_${i}_st_${k}` in next)) {
              const stov = {};
              for (const k of STATE_LISTS) {
                const val = arr(next[`ap_${i}_st_${k}`]).map(String), norm = (a) => a.map((x) => x.toLowerCase()).sort().join("|");
                if (norm(val) !== norm(DEF_STATES[k])) stov[k] = val;
              }
              if (Object.keys(stov).length) ov._states = stov; else delete ov._states;
            }
            if (`ap_${i}_icon` in next) { const ic = String(next[`ap_${i}_icon`] || ""); if (ic && ic !== this._autoIcon(dev)) ov._icon = ic; else delete ov._icon; }
            if (Object.keys(ov).length) map[dev] = ov;
          });
          apKeys.forEach((k) => delete next[k]);
          next.appliance_map = map;
          if (!Object.keys(map).length) delete next.appliance_map;
        }
        const blkKeys = Object.keys(next).filter((k) => /^blk_\d+$/.test(k));
        if (blkKeys.length) {
          const old = orderOf(this._config?.section_order), nw = blkKeys.map((_, i) => next["blk_" + (i + 1)] || old[i]);
          const ci = nw.findIndex((v, k) => v !== old[k]), cj = ci < 0 ? -1 : old.findIndex((v, k) => k !== ci && v === nw[ci]);
          if (cj >= 0) nw[cj] = old[ci];
          const ord = orderOf(nw);
          blkKeys.forEach((k) => delete next[k]);
          if (ord.every((v, i) => v === SECTIONS[i])) delete next.section_order; else next.section_order = ord;
        }
        if (next.apply_preset && PRESETS[next.apply_preset] && next.apply_preset !== activePreset(this._config)) {
          for (const k of PRESET_KEYS) delete next[k];
          Object.assign(next, JSON.parse(JSON.stringify(PRESETS[next.apply_preset])));
        }
        delete next.apply_preset;
        for (const k of [...PRESET_KEYS, "update_interval"]) if (next[k] === DEFAULTS[k]) delete next[k];
        const posKeys = Object.keys(next).filter((k) => /^pos_\d+$/.test(k));
        if (posKeys.length) {
          // Wird eine bereits belegte Kachel gewählt, tauschen beide Positionen ihre Kacheln
          const old = this._layoutNow(), lay = posKeys.map((_, i) => (next["pos_" + (i + 1)] === "none" ? "" : next["pos_" + (i + 1)] || ""));
          const i = lay.findIndex((v, k) => v !== (old[k] || "")), j = i < 0 || !lay[i] ? -1 : old.findIndex((v, k) => k !== i && v === lay[i]);
          if (j >= 0) lay[j] = old[i] || "";
          next.layout = normLayout(lay); next.layout_v = LAYOUT_V;
          posKeys.forEach((k) => delete next[k]);
        }
        const dsg = next.design || DEFAULTS.design;
        for (const k of Object.keys(next)) {
          const cm = k.match(/^col_([a-z]+)_([a-z]+)$/);
          if (cm && CATS.includes(cm[1])) { const d = this._defColor(cm[1], cm[2], dsg), v = next[k]; if (d && Array.isArray(v) && v.length === 3 && v.every((n, i) => Math.round(n) === d[i])) delete next[k]; }
          const im = k.match(/^ico_([a-z]+)_([a-z]+)$/);
          if (im && CATS.includes(im[1]) && next[k] === TILE_ICONS[im[1]]?.[im[2]]) delete next[k];
        }
        for (const k of Object.keys(next)) {
          const v = next[k];
          if (v === undefined || v === "" || v === null || (Array.isArray(v) && !v.length)) delete next[k];
        }
        this._config = next;
        this._draw();
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: next }, bubbles: true, composed: true }));
      });
      this._warn = document.createElement("div");
      this.appendChild(this._warn);
      this.appendChild(this._form);
      this._actions = document.createElement("div");
      this._actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;padding:12px 0 4px";
      this._resetBtns = [["col_", "e_reset_colors"], ["ico_", "e_reset_icons"], ["accent", "e_reset_accent"]].map(([prefix, key]) => {
        const b = document.createElement("ha-button");
        b.setAttribute("appearance", "outlined");
        b.addEventListener("click", () => {
          if (b.hasAttribute("disabled")) return;
          const next = { ...this._config };
          for (const k of Object.keys(next)) if (k.startsWith(prefix)) delete next[k];
          this._config = next;
          this._draw();
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: next }, bubbles: true, composed: true }));
        });
        this._actions.appendChild(b);
        return { b, prefix, key };
      });
      this.appendChild(this._actions);
    }
    this._warn.textContent = "";
    for (const m of this._missingDevices()) {
      const al = document.createElement("ha-alert");
      al.setAttribute("alert-type", "error");
      al.textContent = ed(this._hass, "e_dev_missing", { w: m.where, id: m.id });
      this._warn.appendChild(al);
    }
    for (const { b, prefix, key } of this._resetBtns) {
      b.textContent = ed(this._hass, key);
      if (Object.keys(this._config).some((k) => k.startsWith(prefix))) b.removeAttribute("disabled"); else b.setAttribute("disabled", "");
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    const lay = this._layoutNow(), pos = {};
    lay.forEach((v, i) => { pos["pos_" + (i + 1)] = v || "none"; });
    const apd = {};
    arr(this._config.appliance_devices).forEach((dev, i) => {
      const r = resolveAppliance(this._hass, this._devEntities(dev), dev, this._config);
      apd[`ap_${i}_all`] = !!this._config.appliance_map?.[dev]?._all;
      for (const role of APP_ROLES) apd[`ap_${i}_${role}`] = r[role] || "";
      const ovs = this._config.appliance_map?.[dev] || {};
      for (const k of STATE_LISTS) apd[`ap_${i}_st_${k}`] = arr(ovs._states?.[k] ?? DEF_STATES[k]);
      apd[`ap_${i}_icon`] = ovs._icon || this._autoIcon(dev);
    });
    const ena = this._energyAuto(), end = {};
    for (const k of ENERGY_FIELDS) {
      const cv = this._config[k], none = cv === "-" || (Array.isArray(cv) && cv.includes("-")), has = Array.isArray(cv) ? cv.length > 0 : !!cv;
      end[k] = none ? (k === "solar_power" ? [] : "") : has ? cv : ena[k];
    }
    if (this._config.energy_device && !(Number(this._config.battery_capacity) > 0) && ena.cap > 0) end.battery_capacity = ena.cap;
    const std = {}, stAuto = this._config.station_device ? detectStation(this._hass, this._config.station_device) : {};
    for (const k of STATION_KEYS) std[k] = this._config[k] === "-" ? "" : this._config[k] || stAuto[k] || "";
    const dsg = this._config.design || DEFAULTS.design, cdef = {};
    for (const cat of CATS) {
      for (const st of TILE_STATES[cat]) { const k = `col_${cat}_${st}`; if (!colorOf(this._config[k])) cdef[k] = this._defColor(cat, st, dsg) || [128, 128, 128]; }
      for (const [st, ic] of Object.entries(TILE_ICONS[cat])) { const k = `ico_${cat}_${st}`; if (!this._config[k]) cdef[k] = ic; }
    }
    const ordNow = orderOf(this._config.section_order), blk = {};
    SECTIONS.forEach((_, i) => { blk[`blk_${i + 1}`] = ordNow[i]; });
    this._form.data = { ...DEFAULTS, ...cdef, ...this._config, ...pos, ...apd, ...std, ...end, ...blk, apply_preset: activePreset(this._config) };
    this._form.computeLabel = (s) => this._label(s);
    this._form.computeHelper = (s) => this._help(s);
  }
}


if (!customElements.get(TYPE)) customElements.define(TYPE, ShfdHouseStatusCard);
if (!customElements.get(EDITOR)) customElements.define(EDITOR, ShfdHouseStatusCardEditor);
