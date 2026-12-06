const colorOf = (c) => (typeof c === 'string' && c ? c : null);
const findBattery = (hass, entityId) => {
  const ents = hass?.entities || {};
  const dev = ents[entityId]?.device_id;
  if (!dev) return null;
  return (
    Object.keys(ents).find(
      (id) => id.startsWith('sensor.') && ents[id].device_id === dev && hass.states[id]?.attributes?.device_class === 'battery'
    ) || null
  );
};
// Dauer in Minuten als Text (z. B. "12 min", "1 h 05 min", "2 d 3 h")
const fmtDuration = (min) => {
  const m = Math.max(0, Math.floor(min));
  if (m < 1) return '< 1 min';
  if (m < 60) return `${m} min`;
  if (m < 1440) return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min`;
  return `${Math.floor(m / 1440)} d ${Math.floor((m % 1440) / 60)} h`;
};
const batteryIcon = (v) => (!isFinite(v) ? 'mdi:battery-unknown' : v >= 95 ? 'mdi:battery' : v < 5 ? 'mdi:battery-outline' : 'mdi:battery-' + Math.round(v / 10) * 10);
// Batteriefarben: Bereiche "unter Wert" (strengste passende Grenze gilt), sonst Grundfarbe.
// Standard: unter 15 % rot, unter 30 % orange, sonst grün (Editor zeigt dieselben Werte als Hex).
const BATTERY_DEFAULTS = [{ below: 15, color: HEX.alert }, { below: 30, color: HEX.warn }];
const BATTERY_DEFAULT_ROWS = [{ below: 15, color: ALERT_COLOR }, { below: 30, color: WARN_COLOR }];
const batteryRows = (cfg) =>
  Array.isArray(cfg?.battery_ranges)
    ? cfg.battery_ranges.filter((r) => r && isNum(r.below)).map((r) => ({ below: Number(r.below), color: r.color }))
    : BATTERY_DEFAULT_ROWS;
const batteryHit = (v, cfg) => batteryRows(cfg).filter((r) => v < r.below).sort((a, b) => a.below - b.below)[0] || null;
const batteryColor = (v, cfg) => {
  const base = colorOf(cfg?.battery_color) || OK_COLOR;
  const hit = batteryHit(v, cfg);
  return (hit && colorOf(hit.color)) || base;
};
// Kleine Hilfe zum Bauen von Elementen im Editor
const mk = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
// Gestrichelter Ring (Offline): 26 Striche auf dem 270°-Bogen (Länge 217), danach die Lücke bis zum Kreisumfang (290)
const RING_DASHED = (() => {
  const n = 26;
  const d = 5;
  const g = ((217 - n * d) / (n - 1)).toFixed(2);
  return [...Array(n - 1).fill(`${d} ${g}`), `${d} ${290 - 217}`].join(' ');
})();
const hasStateIcon = () => !!customElements.get('ha-state-icon');
const isNum = (x) => x !== '' && x !== null && x !== undefined && !isNaN(Number(x));

// Maße der Karte sind für 400 px Breite entworfen und skalieren mit ihr (nur innerhalb der Karte nutzbar).
const U = (n) => `calc(${n} * 100cqw / 400)`;
const ico = (name, size, color, extra = '') =>
  `<ha-icon icon="${name}" style="--mdc-icon-size:${U(size)};width:${U(size)};height:${U(size)};display:flex;color:${color};${extra}"></ha-icon>`;
// Icon, das Home Assistant selbst für die Entität wählt (Geräteklasse, Zustand, Icon-Übersetzungen)
const stateIco = (entityId, size, color, extra = '') =>
  `<ha-state-icon data-ent="${esc(entityId)}" style="--mdc-icon-size:${U(size)};width:${U(size)};height:${U(size)};display:flex;color:${color};${extra}"></ha-state-icon>`;
// Feste Pixelgröße für Popups (liegen außerhalb des Karten-Containers).
const icoPx = (name, size, color) =>
  `<ha-icon icon="${name}" style="--mdc-icon-size:${size}px;width:${size}px;height:${size}px;display:flex;color:${color}"></ha-icon>`;

// Farbe -> [r,g,b,a] (über Canvas, versteht auch rgba(), hsl(), color-mix() usw.)
let _cx = null;
const toRGBA = (str) => {
  if (!str) return null;
  if (!_cx) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 1;
    _cx = cv.getContext('2d', { willReadFrequently: true });
  }
  _cx.clearRect(0, 0, 1, 1);
  _cx.fillStyle = '#010203';
  _cx.fillStyle = str;
  if (_cx.fillStyle === '#010203') return null;
  _cx.fillRect(0, 0, 1, 1);
  const d = _cx.getImageData(0, 0, 1, 1).data;
  return [d[0], d[1], d[2], d[3] / 255];
};

// Deckende Hintergrundfarbe für Popups aus dem aktiven Theme ableiten
const opaqueThemeBg = (el) => {
  const cs = getComputedStyle(el);
  const get = (n) => cs.getPropertyValue(n).trim();
  const text = toRGBA(get('--primary-text-color'));
  const dark = text ? (0.299 * text[0] + 0.587 * text[1] + 0.114 * text[2]) / 255 > 0.5 : true;
  let base = toRGBA(get('--primary-background-color'));
  if (!base || base[3] < 0.99) base = dark ? [17, 24, 22, 1] : [255, 255, 255, 1];
  for (const n of ['--card-background-color', '--ha-card-background']) {
    const c = toRGBA(get(n));
    if (c) {
      const a = c[3];
      const rgb = [0, 1, 2].map((i) => Math.round(c[i] * a + base[i] * (1 - a)));
      return `rgb(${rgb.join(',')})`;
    }
  }
  return `rgb(${base.slice(0, 3).join(',')})`;
};

// Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch (ohne hass: Sprache des Home-Assistant-Frontends)
const langOf = (h) => {
  const l = h?.locale?.language ?? h?.language;
  return typeof l === 'string' && l ? (l.toLowerCase().startsWith('de') ? 'de' : 'en') : null;
};
const resolveLang = (hass) => langOf(hass) ?? langOf(document.querySelector('home-assistant')?.hass) ?? 'en';
const fmt = (v, lang) => (lang === 'de' ? v.toFixed(1).replace('.', ',') : v.toFixed(1));

