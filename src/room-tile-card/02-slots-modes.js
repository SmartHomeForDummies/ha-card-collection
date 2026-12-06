// Positionen (Slots) rund um den Ring: x/y in Prozent der Kartenbreite (y = Oberkante des Symbols)
const SLOT_POS = {
  corner_tl: { x: 10, y: 5 },
  top: { x: 50, y: 17 },
  upper_left: { x: 32, y: 27 },
  upper_right: { x: 68, y: 27 },
  lower_left: { x: 27, y: 62 },
  lower_center: { x: 50, y: 62 },
  lower_right: { x: 73, y: 62 },
  corner_tr: { x: 92, y: 5 },
  corner_bl: { x: 9, y: 86 },
  corner_br: { x: 91, y: 86 },
  bottom_left: { x: 36, y: 82 },
  bottom_right: { x: 64, y: 82 },
  middle_left: { x: 24, y: 44 },
  middle_right: { x: 76, y: 44 },
};
const SLOT_IDS = Object.keys(SLOT_POS);
const SLOT_TYPES = ['none', 'room', 'window', 'light', 'scene', 'switch', 'power', 'battery', 'media', 'safety', 'cover', 'presence', 'mode', 'schedule', 'comfort', 'eco', 'temp_down', 'temp_up', 'custom'];
const DEFAULT_SLOTS = {
  corner_tl: { type: 'room' },
  top: { type: 'window' },
  upper_left: { type: 'light' },
  upper_right: { type: 'cover' },
  lower_left: { type: 'presence' },
  lower_center: { type: 'mode' },
  lower_right: { type: 'schedule' },
  bottom_left: { type: 'comfort' },
  bottom_right: { type: 'eco' },
  middle_left: { type: 'temp_down' },
  middle_right: { type: 'temp_up' },
};
// Ohne eigene Belegung gilt die Standardbelegung.
// Fehlt in einer gespeicherten Belegung die linke obere Ecke, bleibt dort wie bisher der Raum (Icon + Name).
const DEFAULT_SLOTS_SENSOR = {
  corner_tl: { type: 'room' },
  top: { type: 'window' },
  upper_left: { type: 'light' },
  upper_right: { type: 'cover' },
  lower_left: { type: 'presence' },
};
const DEFAULT_SLOTS_GARAGE = {
  corner_tl: { type: 'room' },
  top: { type: 'window' },
  upper_left: { type: 'light' },
  lower_left: { type: 'presence' },
};
// Ohne Thermostat arbeiten der Garagen- und der Sensor-Modus; Sollwert-Funktionen und Heizplan gibt es nur im Thermostat-Modus
const isThermo = (cfg) => !['garage', 'sensor'].includes(cfg?.mode);
// Beim Moduswechsel bleiben die Einstellungen der anderen Modi gespeichert (Sommer-/Winter-Umschalten). Der Editor zeigt sie an
// und bietet „Jetzt entfernen“ an; die Karte ignoriert sie. LEFTOVER_NAMES ordnet jeden Schlüssel einem Anzeigenamen im Editor zu.
const MODE_LEFTOVERS = {
  thermostat: ['climate', 'climates', 'batteries', 'schedule', 'schedule_enabled', 'comfort', 'eco'],
  garage: ['door', 'confirm_open'],
  sensor: ['sensor_preset', 'sensor_entity', 'sensor_min', 'sensor_max'],
};
const LEFTOVER_NAMES = {
  climate: 'thermostat', climates: 'thermostat', batteries: 'batteries', schedule: 'schedule', schedule_enabled: 'scheduleAuto', comfort: 'comfort', eco: 'eco',
  door: 'door', confirm_open: 'door', sensor_preset: 'sensor', sensor_entity: 'sensor', sensor_min: 'sensor', sensor_max: 'sensor',
};
const modeLeftoverKeys = (cfg) => {
  const cur = cfg?.mode || 'thermostat';
  const filled = (v) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length) && !(typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);
  return Object.entries(MODE_LEFTOVERS).filter(([m]) => m !== cur).flatMap(([, ks]) => ks).filter((k) => filled(cfg?.[k]));
};
// Schriften der Karte (appearance.font): Schrift-Stapel aus dem Betriebssystem; „theme“ = Schrift des Dashboards, „custom“ = font_custom
const FONT_STACKS = {
  sans: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  rounded: 'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Arial Rounded MT Bold", Nunito, Quicksand, system-ui, sans-serif',
  serif: 'Georgia, "Times New Roman", Times, serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  condensed: '"Roboto Condensed", "Arial Narrow", "Helvetica Neue Condensed", "Segoe UI Narrow", sans-serif',
};
const FONT_WEIGHTS = [300, 400, 500, 600, 700];
// Temperatureinheit: Home Assistant liefert Thermostate und Temperatursensoren in der Einheit des Einheitensystems (°C oder °F). Alle Schwellen der Karte
// gelten in dieser Einheit; Standardwerte sind in °C beschrieben und werden bei °F umgerechnet. Sensoren mit eigener Einheit werden umgerechnet.
const sysTempUnit = (hass) => (/F/i.test(String(hass?.config?.unit_system?.temperature || '')) ? '°F' : '°C');
const isFahrenheit = (hass) => sysTempUnit(hass) === '°F';
const diffUnit = (hass) => (isFahrenheit(hass) ? '°F' : 'K');
const tempUnitOf = (hass, id) => {
  const u = id ? hass?.states?.[id]?.attributes?.unit_of_measurement : null;
  return u === '°F' || u === '°C' ? u : sysTempUnit(hass);
};
// Wert eines Temperatursensors in der Systemeinheit (NaN ohne gültigen Zustand)
const tempOf = (hass, id) => {
  const e = id ? hass?.states?.[id] : null;
  if (!e || e.state === '' || e.state === null || !isFinite(Number(e.state))) return NaN;
  const v = Number(e.state);
  const from = tempUnitOf(hass, id);
  const to = sysTempUnit(hass);
  return from === to ? v : from === '°F' ? ((v - 32) * 5) / 9 : (v * 9) / 5 + 32;
};
// °C-Standardwert für °F umrechnen (ganze Grad) bzw. eine Temperaturdifferenz (Faktor 1,8, auf halbe Grad)
const tF = (c, F) => (F ? Math.round((c * 9) / 5 + 32) : c);
const dF = (d, F) => (F ? Math.round(d * 1.8 * 2) / 2 : d);
// Slot-Typen, die nur im Thermostat-Modus sinnvoll sind
const HEATING_SLOT_TYPES = ['mode', 'schedule', 'comfort', 'eco', 'temp_down', 'temp_up'];
// Feste Symbole ohne Icon-Einstellung: Plus-/Minus-Tasten der Solltemperatur; Batterie (das Symbol auf der Karte folgt dem niedrigsten Stand)
const TEMP_SLOT_ICONS = { temp_down: 'mdi:minus', temp_up: 'mdi:plus', battery: 'mdi:battery-60' };
// Szene gilt als aktiv, wenn seit ihrer Aktivierung (plus Nachlaufzeit der Geräte) keine ihrer Entitäten mehr geändert wurde
const SCENE_GRACE_MS = 10000;

