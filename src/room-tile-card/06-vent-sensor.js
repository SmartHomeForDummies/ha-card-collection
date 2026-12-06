// Lüftungsempfehlung als Kontext für die Fensterwarnung (nur lesen, keine eigene Empfehlung):
// „go“ = Lüften erwünscht, „stop“ = Schließen/Nicht lüften, sonst neutral (wie ohne Lüftungssensor).
const VENT_GO = ['continue_ventilating', 'ventilate', 'ventilate_for_cooling', 'ventilate_indirectly', 'open_fully'];
const VENT_STOP = ['close', 'do_not_ventilate'];
const VENT_GRACE_MIN = 3; // Schonfrist in Minuten, bis ein offenes Fenster gegen „Schließen“ warnt
const ventContext = (cfg, hass) => {
  const e = cfg?.vent && cfg.vent_aware !== false ? hass?.states?.[cfg.vent] : null;
  if (!e || isNum(e.state)) return { role: null, mins: NaN, text: '' };
  const k = ventKey(e.state);
  const role = VENT_GO.includes(k) ? 'go' : VENT_STOP.includes(k) ? 'stop' : null;
  let text = '';
  try {
    text = (hass.formatEntityState && hass.formatEntityState(e)) || e.state;
  } catch (err) {
    text = e.state;
  }
  return { role, mins: minsSince(e), text };
};
// Stufe eines offenen Fensters: bei „Lüften“ ruhen die Zeitstufen, bei „Schließen“ gilt nach der Schonfrist mindestens Orange
const windowLevel = (mins, wW, wA, ctx) => {
  if (ctx.role === 'go') return 0;
  let lvl = openLevel(mins, wW, wA);
  if (ctx.role === 'stop' && Math.min(mins, ctx.mins) >= VENT_GRACE_MIN) lvl = Math.max(lvl, 1);
  return lvl;
};
// Gemeinsame Auswertung offener Fenster und Türen (Symbol, Popup und Takt)
const windowInfo = (cfg, hass, ids) => {
  const st = hass.states;
  const open = ids.filter((id) => st[id].state === 'on');
  const [wW, wA] = limitsOf(cfg, 'window');
  const ctx = ventContext(cfg, hass);
  const mins = Math.max(-1, ...open.map((id) => minsSince(st[id])).filter(isFinite));
  return { open, wW, wA, staged: wW > 0 || wA > 0, ctx, mins, level: open.length && mins >= 0 ? windowLevel(mins, wW, wA, ctx) : 0 };
};
// Risiko durch die Außentemperatur (Schneeflocke oder Flamme) für den Raum; null ohne offenes Fenster, Außensensor oder im Garagen-Modus
const windowRiskFor = (cfg, hass, room, info) => {
  const e = cfg.outdoor_temperature ? hass.states[cfg.outdoor_temperature] : null;
  if (cfg.mode === 'garage' || !info.open.length || !e || !isNum(e.state)) return null;
  const out = tempOf(hass, cfg.outdoor_temperature);
  return (
    windowRisk(room, out, cfg, info.mins, info.wW, info.ctx.role === 'go', hass) ||
    (info.ctx.role === 'stop' ? windowRisk(room, out, cfg, Math.min(info.mins, info.ctx.mins), VENT_GRACE_MIN, false, hass) : null)
  );
};
// Vorschläge für Zahlenfarben (Ranges „ab Wert“, Grundfarbe darunter)
const NUM_COLOR_SPECS = {
  // Temperatur: Vorschlag 18 / 24 / 27 °C bzw. 64 / 75 / 81 °F (F = Fahrenheit)
  temp: {
    rangesKey: 'temp_ranges', colorKey: 'temp_color',
    start: (c, F) => tF(18, F), step: (c, F) => (F ? 4 : 2),
    preset: (c, F) => ({ base: '#64B5F6', ranges: [{ above: tF(18, F), color: '#81C784' }, { above: tF(24, F), color: HEX.warn }, { above: tF(27, F), color: HEX.alert }] }),
  },
  hum: {
    rangesKey: 'humidity_ranges', colorKey: 'humidity_color', start: 40, step: 10,
    preset: { base: '#FFB74D', ranges: [{ above: 40, color: '#81C784' }, { above: 60, color: HEX.warn }, { above: 70, color: HEX.alert }] },
  },
  // Sensor-Modus (co2, power, custom): Vorschlag, Start und Schritt hängen von der Voreinstellung (und bei Leistung von der Skala) ab
  sensor: {
    rangesKey: 'sensor_ranges', colorKey: 'sensor_color',
    start: (c) => presetVal(c, 'start'), step: (c) => presetVal(c, 'step'), preset: (c) => presetVal(c, 'defaults'),
  },
};
// Voreinstellungen des Sensor-Modus: Icon, Skala des Rings, Farbvorschlag (NUM_COLOR_SPECS) und bei co2 die Geräteklasse für die Vorauswahl.
// Temperatur und Luftfeuchte lesen die Sensoren temperature / humidity, Leistung die Leistungssensoren des Raums, co2 und custom sensor.entity.
// Leistung: Skala bis sensor.max (Standard 3000 W); die Farbvorschläge folgen der Skala (Orange ab 80 %, Rot ab 100 %).
// Temperatur: Skala 16–32 °C bzw. 60–90 °F (minF / maxF).
const powerMax = (c) => (isNum(c?.sensor_max) && Number(c.sensor_max) > 0 ? Number(c.sensor_max) : 3000);
const niceW = (x) => {
  const st = x >= 1000 ? 100 : 10;
  return Math.max(st, Math.round(x / st) * st);
};
const SENSOR_PRESETS = {
  temperature: { icon: 'mdi:thermometer', min: 16, max: 32, minF: 60, maxF: 90, colors: 'temp', field: 'temperature' },
  humidity: { icon: 'mdi:water-percent', min: 20, max: 80, colors: 'hum', field: 'humidity' },
  co2: {
    icon: 'mdi:molecule-co2', min: 400, max: 2000, colors: 'sensor', device_class: 'carbon_dioxide', start: 1000, step: 200,
    defaults: { base: HEX.ok, ranges: [{ above: 1000, color: HEX.warn }, { above: 1400, color: HEX.alert }] },
  },
  power: {
    icon: 'mdi:flash', min: 0, max: 3000, colors: 'sensor',
    start: (c) => niceW(powerMax(c) * 0.8),
    step: (c) => niceW(powerMax(c) * 0.1),
    defaults: (c) => ({ base: null, ranges: [{ above: powerMax(c) * 0.8, color: HEX.warn }, { above: powerMax(c), color: HEX.alert }] }),
  },
  custom: { icon: 'mdi:gauge', min: 0, max: 100, colors: 'sensor', start: 50, step: 10, defaults: null },
};
const presetOf = (cfg) => SENSOR_PRESETS[cfg?.sensor_preset] || SENSOR_PRESETS.temperature;
const presetVal = (cfg, key) => {
  const x = presetOf(cfg)[key];
  return typeof x === 'function' ? x(cfg) : x;
};
// Farbe zu einem Zahlenwert: höchste passende Untergrenze (ab Wert, inklusive), sonst Grundfarbe; null = Standarddarstellung
const numColor = (val, ranges, base) => {
  if (val === null || val === undefined || val === '' || !isFinite(val)) return null;
  const hit = slotRanges({ ranges }).filter((r) => val >= r.above).sort((a, b) => b.above - a.above)[0];
  return (hit && colorOf(hit.color)) || colorOf(base) || null;
};
// Lüftungsempfehlung: Standardfarben je Empfehlung (wie in der FreshAirIQ-Raumkarte) in der Reihenfolge des Editors
const VENT_ACTIONS = ['check_sensor', 'close', 'continue_ventilating', 'ventilate', 'do_not_ventilate', 'wait', 'okay', 'ventilate_for_cooling', 'monitor_only', 'ventilate_indirectly', 'open_fully'];
const VENT_GROUPS = { red: '#EF9A9A', orange: '#FFB74D', blue: '#90CAF9', yellow: '#FFE082', green: '#A5D6A7', cyan: '#80DEEA', grey: '#B0BEC5' };
const VENT_GROUP_OF = {
  check_sensor: 'red', close: 'orange', continue_ventilating: 'blue', ventilate: 'blue', do_not_ventilate: 'red', wait: 'yellow',
  okay: 'green', ventilate_for_cooling: 'cyan', monitor_only: 'grey', ventilate_indirectly: 'blue', open_fully: 'blue',
};
// Editor: Hex-Werte; Karte: CSS-Variablen (im Theme-Design die Farben des Themes)
const VENT_DEFAULTS = Object.fromEntries(Object.entries(VENT_GROUP_OF).map(([k, g]) => [k, VENT_GROUPS[g]]));
const VENT_VARS = Object.fromEntries(Object.entries(VENT_GROUP_OF).map(([k, g]) => [k, `var(--hrc-v-${g})`]));
const ventKey = (x) => {
  const k = String(x ?? '').trim().toLowerCase().replace(/[ -]+/g, '_');
  return k === 'ok' ? 'okay' : k;
};
// Farbe der Lüftungsempfehlung: Zahlenwerte über Farbbereiche, sonst je Empfehlung; ohne Treffer null (neutral)
const ventColor = (cfg, e) => {
  if (!e) return null;
  const base = colorOf(cfg?.vent_color);
  if (isNum(e.state)) {
    const val = Number(e.state);
    const hit = slotRanges({ ranges: cfg?.vent_ranges })
      .filter((r) => val >= r.above)
      .sort((a, b) => b.above - a.above)[0];
    return colorOf(hit?.color) || base;
  }
  const k = ventKey(e.state);
  return stateColorOf(cfg?.vent_colors, k) || VENT_VARS[k] || base;
};
// Mögliche Zustände je Domain (für die Farbauswahl im Editor)
const DOMAIN_STATES = {
  binary_sensor: ['on', 'off'],
  switch: ['on', 'off'], input_boolean: ['on', 'off'], light: ['on', 'off'], fan: ['on', 'off'], siren: ['on', 'off'],
  automation: ['on', 'off'], humidifier: ['on', 'off'], remote: ['on', 'off'],
  cover: ['open', 'opening', 'closing', 'closed'],
  valve: ['open', 'opening', 'closing', 'closed'],
  lock: ['locked', 'locking', 'unlocking', 'unlocked', 'open', 'opening', 'jammed'],
  person: ['home', 'not_home'], device_tracker: ['home', 'not_home'],
  alarm_control_panel: ['disarmed', 'armed_home', 'armed_away', 'armed_night', 'armed_vacation', 'armed_custom_bypass', 'arming', 'pending', 'triggered'],
  media_player: ['off', 'on', 'idle', 'standby', 'playing', 'paused', 'buffering'],
  vacuum: ['cleaning', 'docked', 'idle', 'paused', 'returning', 'error'],
  sun: ['above_horizon', 'below_horizon'],
};
