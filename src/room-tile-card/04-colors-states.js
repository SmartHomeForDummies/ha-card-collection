// Standardfarben als Hex-Werte (Anzeige im Editor)
const HEX = { ok: '#4ade80', warn: '#f59e0b', alert: '#ef4444', heat: '#f97316', moving: '#facc15', open: '#38bdf8', light: '#facc15', muted: '#64748b' };
// Auf der Karte gelten CSS-Variablen: im dunklen Design feste Werte, im Theme-Design die Farben des Dashboards (siehe STYLE)
const WARN_COLOR = 'var(--hrc-warn)';
const ALERT_COLOR = 'var(--hrc-alert)';
const OK_COLOR = 'var(--hrc-ok)';
const HEAT_COLOR = 'var(--hrc-heat)';
const MOVING_COLOR = 'var(--hrc-moving)';
const OPEN_COLOR = 'var(--hrc-open)';
const LIGHT_COLOR = 'var(--hrc-light)';

// Icon eines Slots als Text (Ersatz-Icon). Eigene Entitäten ohne eigenes Icon nutzen in der Karte
// bevorzugt <ha-state-icon>, damit sie exakt das Icon zeigen, das Home Assistant selbst verwendet.
const slotIcon = (cfg, slot, hass, active = true) => {
  const type = slot?.type;
  if (SLOT_ICON_KEY[type]) return cfg?.[SLOT_ICON_KEY[type]] || DEFAULT_ICONS[SLOT_ICON_KEY[type]];
  if (TEMP_SLOT_ICONS[type]) return TEMP_SLOT_ICONS[type];
  if (type === 'room') return cfg?.room_icon || hass?.areas?.[cfg?.light_area]?.icon || 'mdi:home';
  if (type === 'custom') {
    const e = slot.entity && hass?.states?.[slot.entity];
    const base =
      slot.icon ||
      e?.attributes?.icon ||
      DEVICE_CLASS_ICONS[e?.attributes?.device_class] ||
      DOMAIN_ICONS[String(slot.entity || '').split('.')[0]] ||
      'mdi:shape-outline';
    return !active && slot.icon_off ? slot.icon_off : base;
  }
  return 'mdi:plus';
};
// Farbe zu einem Zustand aus state_colors. YAML wandelt unquotiertes on/off in true/false um, daher auch diese Schreibweise prüfen.
const rawStateColor = (map, state) => {
  if (!map || typeof map !== 'object') return null;
  const alt = state === 'on' ? 'true' : state === 'off' ? 'false' : null;
  return map[state] || (alt ? map[alt] : null) || null;
};
const stateColorOf = (map, state) => colorOf(rawStateColor(map, state));
// Standardfarben je Zustand (Anzeige im Editor; auf der Karte gelten dieselben Werte)
const STATE_DEFAULTS = {
  window: { closed: HEX.ok, open: HEX.open, warn: HEX.warn, alert: HEX.alert, unknown: HEX.muted },
  light: { on: HEX.light, off: HEX.muted },
  scene: { active: null, idle: HEX.muted }, // null = Akzentfarbe
  switch: { on: null, off: HEX.muted },
  media: { playing: null, paused: HEX.open, idle: HEX.muted }, // null = Akzentfarbe
  safety: { alarm: HEX.alert, ok: HEX.muted, unknown: HEX.muted },
  cover: { closed: HEX.muted, open: HEX.open, warn: HEX.warn, alert: HEX.alert, moving: HEX.moving, unknown: HEX.muted },
  presence: { idle: HEX.muted, active: HEX.ok, unknown: HEX.muted },
  mode: { heating: HEX.alert, ready: HEX.heat, off: HEX.muted, offline: HEX.alert },
  schedule: { on: null, off: HEX.muted }, // null = Akzentfarbe
};
// Torfarben: door_colors { closed, open, warn, alert, moving, offline }
const doorColorsOf = (cfg) => {
  const out = {};
  ['closed', 'open', 'warn', 'alert', 'moving', 'offline'].forEach((k) => {
    if (cfg?.door_colors?.[k]) out[k] = cfg.door_colors[k];
  });
  return out;
};
const DOOR_DEFAULTS = { closed: HEX.ok, open: HEX.open, warn: HEX.warn, alert: HEX.alert, moving: HEX.moving, offline: HEX.muted };
// Zustände der festen Funktionen (Reihenfolge = Reihenfolge im Editor). Je Zustand lässt sich eine Farbe festlegen (state_colors).
const STATE_DEFS = {
  window: ['closed', 'open', 'warn', 'alert', 'unknown'],
  light: ['on', 'off'],
  scene: ['active', 'idle'],
  switch: ['on', 'off'],
  media: ['playing', 'paused', 'idle'],
  safety: ['alarm', 'ok', 'unknown'],
  cover: ['closed', 'open', 'warn', 'alert', 'moving', 'unknown'],
  presence: ['idle', 'active', 'unknown'],
  mode: ['heating', 'ready', 'off', 'offline'],
  schedule: ['on', 'off'],
};
// Farbe als [r, g, b] (aus #rgb oder #rrggbb); sonst null
const toRgb = (c) => {
  const m = typeof c === 'string' ? /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c.trim()) : null;
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = [...h].map((x) => x + x).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const rgbToHex = (c) => '#' + (c || [0, 0, 0]).map((n) => Math.max(0, Math.min(255, Math.round(Number(n)))).toString(16).padStart(2, '0')).join('');
const sameRgb = (a, b) => !!a && !!b && a.length === 3 && b.length === 3 && a.every((x, i) => Number(x) === Number(b[i]));
// Farbbereiche einer eigenen Entität mit Zahlenwert: [{ above, color }]
const slotRanges = (s) => (Array.isArray(s?.ranges) ? s.ranges.filter((r) => r && isNum(r.above)).map((r) => ({ above: Number(r.above), color: r.color })) : []);
// „Offen seit“-Warnstufen für Fenster und Beschattung: [orange nach min, rot nach min], 0 = Stufe aus.
// Fenster: Standard 15 / 30 min, Beschattung: Standard aus (offen ist dort normal).
const OPEN_LIMIT_DEFAULTS = { window: [15, 30], cover: [0, 0] };
const limitsOf = (cfg, kind) => {
  const [dw, da] = OPEN_LIMIT_DEFAULTS[kind];
  const w = cfg?.[`${kind}_warn_after`];
  const a = cfg?.[`${kind}_alert_after`];
  return [isNum(w) ? Number(w) : dw, isNum(a) ? Number(a) : da];
};
const minsSince = (e) => (e?.last_changed ? (Date.now() - new Date(e.last_changed).getTime()) / 60000 : NaN);
// Stufe: 0 = offen, 1 = lange offen (orange), 2 = zu lange offen (rot)
const openLevel = (mins, warnAt, alertAt) => (!isFinite(mins) ? 0 : alertAt > 0 && mins >= alertAt ? 2 : warnAt > 0 && mins >= warnAt ? 1 : 0);
// Fenster und Außentemperatur: Risiko, wenn offenes Fenster den Raum auskühlen (cold) oder überhitzen (heat) lässt. Standard in °F: 18 °F / 5,5 °F / 61 °F.
// Differenz = Raumtemperatur minus Außentemperatur. Standard: Kälte ab 10 K, Hitze ab 3 K, darunter 16 °C Raum = Rot-Stufe.
const RISK_DEFAULTS = { cold_diff: 10, heat_diff: 3, min_room_temp: 16 };
const RISK_COLORS = { cold: '#4DD0E1', heat: '#FF7043', low: HEX.alert };
// Auf der Karte gelten CSS-Variablen (dunkel: obige Werte, Theme-Design: Farben des Themes)
const RISK_VARS = { cold: 'var(--hrc-risk-cold)', heat: 'var(--hrc-risk-heat)', low: 'var(--hrc-alert)' };
const RISK_ICON_KEYS = { cold: 'icon_risk_cold', heat: 'icon_risk_heat', low: 'icon_risk_low' };
const riskIcon = (cfg, kind) => cfg?.[RISK_ICON_KEYS[kind]] || DEFAULT_ICONS[RISK_ICON_KEYS[kind]];
const fmtK = (x, lang) => Number(x).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', { maximumFractionDigits: 1 });
const riskDefaults = (hass) => (isFahrenheit(hass) ? { cold_diff: dF(RISK_DEFAULTS.cold_diff, true), heat_diff: dF(RISK_DEFAULTS.heat_diff, true), min_room_temp: tF(RISK_DEFAULTS.min_room_temp, true) } : RISK_DEFAULTS);
const riskLimit = (cfg, k, hass) => (isNum(cfg?.[k]) ? Number(cfg[k]) : riskDefaults(hass)[k]);
// mins: Dauer des am längsten offenen Fensters (unbekannt/negativ = sofort zeigen), delay: Mindestdauer für die Kälte-Warnung
const windowRisk = (room, out, cfg, mins, delay, onlyLow = false, hass = null) => {
  if (!isFinite(room) || !isFinite(out)) return null;
  const diff = room - out; // positiv: draußen kälter
  const heatAt = riskLimit(cfg, 'heat_diff', hass);
  const coldAt = riskLimit(cfg, 'cold_diff', hass);
  const minRoom = riskLimit(cfg, 'min_room_temp', hass);
  if (!onlyLow && heatAt > 0 && -diff >= heatAt) return { kind: 'heat', diff: -diff, out };
  if (coldAt > 0 && diff >= coldAt) {
    const low = minRoom > 0 && room < minRoom;
    if (low || (!onlyLow && (!(mins >= 0) || mins >= delay))) return { kind: low ? 'low' : 'cold', diff, out };
  }
  return null;
};
