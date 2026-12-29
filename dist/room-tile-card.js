/* Design-Tokens aus src/shared/design-tokens.css */
const BUILD_ID = "e8987fe";
const DESIGN_TOKENS_CSS = "/* SHFD Design-Tokens – gemeinsame Quelle\n   Der Build bettet diese Datei als DESIGN_TOKENS_CSS in jede Karte ein.\n   Enthalten sind nur Tokens, die Karten verwenden.\n   Die Namen sind eine Schnittstelle: Nutzer können sie per card-mod überschreiben.\n   Umbenennen oder Entfernen nur mit Ankündigung (siehe docs/entwicklung/karten-howto.md).\n   Das Design wählt das Host-Attribut design=\"theme|light|glass\". Ohne Attribut gilt dark. */\n\n:host {\n  --acc: #2dd4bf;\n  --hrc-bg-base: #0f172a;\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: #0f172a;\n  --hrc-surface: #1e293b;\n  --hrc-surface2: #334155;\n  --hrc-track: #1e293b;\n  --hrc-line: #1e293b;\n  --hrc-text: #f8fafc;\n  --hrc-text2: #94a3b8;\n  --hrc-text3: #cbd5e1;\n  --hrc-muted: #64748b;\n  --hrc-ok: #4ade80;\n  --hrc-warn: #f59e0b;\n  --hrc-alert: #ef4444;\n  --hrc-heat: #f97316;\n  --hrc-moving: #facc15;\n  --hrc-open: #38bdf8;\n  --hrc-light: #facc15;\n  --hrc-risk-cold: #4dd0e1;\n  --hrc-risk-heat: #ff7043;\n  --hrc-v-red: #ef9a9a;\n  --hrc-v-orange: #ffb74d;\n  --hrc-v-blue: #90caf9;\n  --hrc-v-yellow: #ffe082;\n  --hrc-v-green: #a5d6a7;\n  --hrc-v-cyan: #80deea;\n  --hrc-v-grey: #b0bec5;\n  --hrc-radius: 24px;\n  --hrc-border-w: 1px;\n  --hrc-border-c: color-mix(in srgb, var(--acc) 18%, transparent);\n  --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);\n  --hrc-shadow: 0 0 24px color-mix(in srgb, var(--acc) 8%, transparent);\n  --hrc-font: var(--paper-font-body1_-_font-family, Roboto, sans-serif);\n}\n\n:host([design=\"theme\"]) {\n  --hrc-bg-base: var(--ha-card-background, var(--card-background-color, #fff));\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: var(--card-background-color, #fff);\n  --hrc-surface: color-mix(in srgb, var(--primary-text-color, #888) 14%, transparent);\n  --hrc-surface2: var(--switch-unchecked-track-color, color-mix(in srgb, var(--primary-text-color, #888) 30%, transparent));\n  --hrc-track: color-mix(in srgb, var(--primary-text-color, #888) 22%, transparent);\n  --hrc-line: var(--divider-color, rgba(128, 128, 128, 0.3));\n  --hrc-text: var(--primary-text-color, #212121);\n  --hrc-text2: var(--secondary-text-color, #727272);\n  --hrc-text3: var(--primary-text-color, #212121);\n  --hrc-muted: color-mix(in srgb, var(--secondary-text-color, #727272) 80%, transparent);\n  --hrc-ok: var(--success-color, #43a047);\n  --hrc-warn: var(--warning-color, #ffa600);\n  --hrc-alert: var(--error-color, #db4437);\n  --hrc-heat: var(--state-climate-heat-color, #ff8c3a);\n  --hrc-moving: var(--warning-color, #ffa600);\n  --hrc-open: var(--info-color, #039be5);\n  --hrc-light: var(--state-light-active-color, #ffc107);\n  --hrc-risk-cold: var(--state-climate-cool-color, #039be5);\n  --hrc-risk-heat: var(--state-climate-heat-color, #ff8c3a);\n  --hrc-v-red: var(--error-color, #db4437);\n  --hrc-v-orange: color-mix(in srgb, var(--warning-color, #ffa600) 60%, var(--error-color, #db4437));\n  --hrc-v-blue: var(--info-color, #039be5);\n  --hrc-v-yellow: var(--warning-color, #ffa600);\n  --hrc-v-green: var(--success-color, #43a047);\n  --hrc-v-cyan: var(--state-climate-cool-color, #00bcd4);\n  --hrc-v-grey: var(--secondary-text-color, #727272);\n  --hrc-radius: var(--ha-card-border-radius, 12px);\n  --hrc-border-w: var(--ha-card-border-width, 1px);\n  --hrc-border-c: var(--ha-card-border-color, var(--divider-color, rgba(128, 128, 128, 0.3)));\n  --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);\n  --hrc-shadow: var(--ha-card-box-shadow, none);\n  --hrc-font: var(--primary-font-family, var(--paper-font-body1_-_font-family, Roboto, sans-serif));\n}\n\n:host([design=\"light\"]) {\n  --hrc-bg-base: #ffffff;\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: #ffffff;\n  --hrc-surface: #f1f5f9;\n  --hrc-surface2: #cbd5e1;\n  --hrc-track: #e2e8f0;\n  --hrc-line: #e2e8f0;\n  --hrc-text: #0f172a;\n  --hrc-text2: #64748b;\n  --hrc-text3: #334155;\n  --hrc-muted: #94a3b8;\n  --hrc-ok: #16a34a;\n  --hrc-warn: #d97706;\n  --hrc-alert: #dc2626;\n  --hrc-heat: #ea580c;\n  --hrc-moving: #ca8a04;\n  --hrc-open: #0284c7;\n  --hrc-light: #ca8a04;\n  --hrc-risk-cold: #0891b2;\n  --hrc-risk-heat: #ea580c;\n  --hrc-border-c: color-mix(in srgb, var(--acc) 22%, transparent);\n  --hrc-shadow: 0 1px 8px rgba(15, 23, 42, 0.08);\n}\n\n:host([design=\"glass\"]) {\n  --hrc-bg-base: #0f172a;\n  --hrc-bg: color-mix(in srgb, var(--hrc-bg-base) 70%, transparent);\n  --hrc-dlg-bg: rgba(15, 23, 42, 0.92);\n  --hrc-surface: rgba(255, 255, 255, 0.10);\n  --hrc-surface2: rgba(255, 255, 255, 0.22);\n  --hrc-track: rgba(255, 255, 255, 0.14);\n  --hrc-line: rgba(255, 255, 255, 0.14);\n  --hrc-text2: #cbd5e1;\n  --hrc-border-c: rgba(255, 255, 255, 0.18);\n  --hrc-blur: blur(12px);\n}";
const DEV_BADGE_CSS = "/* Entwicklungs-Badge: oben mittig auf der Karte. Sichtbar nur, wenn die Karte --hrc-dev setzt (Version mit -dev).\n   Bewusste Ausnahme von \"keine festen Farben\": Der Marker soll in jedem Design und Theme gleich auffallen und lesbar sein.\n   Er steckt nie in einem Release-Build (die Version endet dann nicht auf -dev).\n   .card: Room Tile Card (Container-Einheiten), ha-card: House Status Card (feste Schriftgröße, ganz oben am Rand, damit die Kopfzeile frei bleibt). */\n.card::after,\nha-card::after {\n  content: var(--hrc-dev, none);\n  position: absolute;\n  top: 1%;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 1;\n  max-width: 50%;\n  box-sizing: border-box;\n  padding: 0.15em 0.7em;\n  overflow: hidden;\n  border-radius: 999px;\n  background: #ffb300;\n  color: #000;\n  box-shadow: 0 0 0 1px #000;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  line-height: 1.3;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  pointer-events: none;\n}\n.card::after {\n  font-size: calc(10 * 100cqw / 400);\n}\nha-card::after {\n  top: 0;\n  font-size: 10px;\n}";
// Build-Kennung: BUILD_ID setzt der Build. Endet die Version auf -dev, hängt buildInfo die Kennung als +<commit> an.
// Nur solche Entwicklungsstände zeigen das Badge. Release-Versionen ohne -dev bleiben unverändert.
const buildInfo = (version) => {
  const v = String(version);
  const dev = /-dev(?:[.+]|$)/.test(v);
  return { dev, id: BUILD_ID, full: dev ? `${v}+${BUILD_ID}` : v };
};

/* SHFD Room Tile Card (shfd-room-tile-card) | ha-card-collection | 0.13.1
   Raumkachel mit Thermostat, Garagentor oder Sensor-Wert im Zentrum (eigenständig, ohne button-card)

   Aufbau der Datei:
   1. Konstanten, Standard-Icons, Positionen der Symbole (Slots), öffentliche Konfiguration (USER_PATH)
   2. Hilfsfunktionen (Icons, Farben, Batterie, Dauer, Sprache)
   3. Texte der Karte (I18N) und Stile
   4. RoomTileCard: Zustand (Thermostate, Batterien, Tor), Aktionen, Popups, Darstellung
   5. Texte des Editors (ED) und RoomTileCardEditor

   Konfiguration (gruppiert; intern rechnen Karte und Editor mit flachen Schlüsseln, die Umsetzung steht in USER_PATH):
   mode: thermostat (Standard) | garage (Tor mit Warnstufen "offen seit", Öffnen nur mit Bestätigung, confirm_open) | sensor (ein Messwert im Ring)
   sensor: { preset: temperature (Standard) | humidity | co2 | power | custom, entity (co2, custom), min, max (Leistung: Orange ab 80 %, Rot ab 100 % der Skala), icon (Standard an) } · Temperatur und Luftfeuchte nutzen temperature / humidity, Leistung die Leistungssensoren des Raums · Größe des Inhalts: appearance.center_scale
   Temperatureinheit: Alle Temperaturen und Schwellen gelten in der Einheitensystem-Einstellung von Home Assistant (°C oder °F). Standardwerte sind in °C beschrieben und werden bei °F umgerechnet (Fenster-Warnung: Differenz 18 °F / 5,5 °F, Raum mindestens 61 °F; Sensor-Skala 60–90 °F; Farbvorschläge 64 / 75 / 81 °F); Sensoren mit anderer Einheit werden umgerechnet
   thermostats: [climate, ...] alle gleichwertig · door: cover (Garagen-Modus) · batteries: { <climate>: <sensor> } (sonst automatisch: gleiches Gerät, Geräteklasse battery)
   room: { area, filter_by_area, show_name, show_icon, name, icon } · temperature, humidity, vent (in jedem Modus), vent_aware (Standard an: Lüftungsempfehlung als Kontext der Fensterwarnung)
   windows, covers, motion: Listen · schedule, schedule_enabled, comfort, eco · light_labels, heat_label (Standard je Sprache, siehe DEFAULT_LABELS) · scene_labels, switch_labels, power_labels, battery_labels, media_labels, safety_labels (nur Entitäten mit diesen Labels; leer = alle des Raums)
   Labels ausschließen: labels_exclude (global, Entitäten mit diesen Labels erscheinen nirgends) · je Gruppe <gruppe>_exclude_labels (zusätzlich zu den globalen), heat_exclude_labels · Ausschließen schlägt Einschließen · heat_label darf eine Liste sein
   Fenster/Türen, Beschattung, Melder: window_labels, cover_labels, motion_labels (nur diese als Vorschlag und in der Auswahl) und window_exclude_labels, cover_exclude_labels, motion_exclude_labels · Labels zählen an der Entität und an ihrem Gerät
   outdoor: { temperature, cold_diff, heat_diff, min_room_temp } Fenster-Warnung nach Außentemperatur (Standard 10 K / 3 K / 16 °C)
   warn_after / alert_after: { door, window, cover } in Minuten, 0 = Stufe aus (Standard Tor und Fenster 15 / 30, Beschattung aus)
   slots: Belegung der 14 Plätze (type u. a. comfort / eco für die Sollwert-Pills, temp_down / temp_up für die Plus-/Minus-Tasten; je Slot type, entity, unit (Leistung: auto | W | kW), on_is_active (Medien: Zustand „an“ zählt als aktiv, Standard an), label, tap_action, hold_action, state_colors, ranges, color)
   colors: { ring, risk, door, vent: { states, ranges, base }, battery: { ranges, base }, temperature: { ranges, base }, humidity: { ranges, base }, sensor: { ranges, base } }
           ranges: [{ above, color }] (Batterie: [{ below, color }]), base = Grundfarbe; Farben immer als Hex. Standardfarben sind CSS-Variablen (--hrc-ok, ...), im Theme-Design die Farben des Dashboards.
   icons: { window, window_open, light, ... } · appearance: { design (dark | theme | light | glass), accent, icon_size, text_size, icon_style (none | circle | rounded), font (theme | sans | rounded | serif | mono | condensed | custom), font_custom, value_weight (300–700, Standard 600), ring_width (Standard 4, 0 = ohne Ring), center_scale (Standard 100 %), sub_row (Standard an), temp_buttons, radius, border_width, border_color, background, opacity, blur, shadow }
   Der Editor zeigt Standardwerte an, gespeichert werden nur Abweichungen. Veraltete flache Schlüssel (z. B. climate, card_radius) setzt die Karte nicht um: sie meldet Schlüssel und neuen Namen;
   der Editor übernimmt sie beim nächsten Ändern in die neue Struktur.
   Sprache: Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch.
   Tastatur: Tab erreicht alle Symbole; Enter/Leertaste = Tippen, Umschalt + Enter/Leertaste = langer Druck; Escape schließt Popups. */

// Endet die Version auf -dev, hängt der Build die Commit-ID an (+<commit>) und die Karte zeigt oben mittig ein Badge.
// Zum Release das -dev entfernen.
const VERSION = '0.13.1';
const BUILD = buildInfo(VERSION);

const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));


// Standard-Labels je Sprache. Beide lassen sich pro Karte im Editor überschreiben (light_labels / heat_label).
// Gibt es keines der Labels in der eigenen Sprache, gelten die der anderen.
const DEFAULT_LABELS = {
  de: { light: ['Hauptbeleuchtung', 'Ambiente Beleuchtung'], heat: 'Heizung' },
  en: { light: ['Main lighting', 'Ambient lighting'], heat: 'Heating' },
};
const otherLang = (lang) => (lang === 'de' ? 'en' : 'de');
const DEFAULT_ACCENT = '#2dd4bf';
const DEFAULT_ICON_SIZE = 34;
const DEFAULT_TEXT_SIZE = 11;
// Geräteklassen, die als Bewegungs-/Präsenzmelder gelten
const MOTION_CLASSES = ['motion', 'occupancy', 'presence'];
// Fenster und Türen (z. B. Terrassentüren) werden gleich behandelt
const OPENING_CLASSES = ['window', 'door', 'opening'];

// Standard-Icons (alle im Editor frei änderbar, leer = Standard)
const DEFAULT_ICONS = {
  icon_window: 'mdi:window-closed',
  icon_window_open: 'mdi:window-open',
  icon_light: 'mdi:lightbulb-on',
  icon_light_off: 'mdi:lightbulb-outline',
  icon_safety: 'mdi:shield-check',
  icon_safety_alarm: 'mdi:shield-alert',
  icon_media: 'mdi:speaker-wireless',
  icon_media_off: 'mdi:speaker-off',
  icon_power: 'mdi:flash',
  icon_switch: 'mdi:toggle-switch',
  icon_switch_off: 'mdi:toggle-switch-off-outline',
  icon_scene: 'mdi:palette-outline',
  icon_scene_active: 'mdi:palette',
  icon_cover: 'mdi:blinds',
  icon_cover_open: 'mdi:blinds-open',
  icon_presence: 'mdi:motion-sensor',
  icon_presence_off: 'mdi:motion-sensor-off',
  icon_mode: 'mdi:fire',
  icon_mode_off: 'mdi:fire-off',
  icon_schedule: 'mdi:calendar-clock',
  icon_comfort: 'mdi:white-balance-sunny',
  icon_eco: 'mdi:leaf',
  icon_temp: 'mdi:thermometer',
  icon_vent: 'mdi:air-filter',
  icon_risk_cold: 'mdi:snowflake',
  icon_risk_heat: 'mdi:fire',
  icon_risk_low: 'mdi:snowflake-alert',
  icon_humidity: 'mdi:water-percent',
  icon_door: 'mdi:garage',
  icon_door_open: 'mdi:garage-open',
  icon_sensor: 'mdi:gauge',
};
// Welche Icon-Felder zu welcher festen Funktion gehören (werden im Slot-Formular angezeigt)
const SLOT_ICON_KEYS = {
  window: ['icon_window', 'icon_window_open'],
  light: ['icon_light', 'icon_light_off'],
  scene: ['icon_scene_active', 'icon_scene'],
  switch: ['icon_switch', 'icon_switch_off'],
  power: ['icon_power'],
  media: ['icon_media', 'icon_media_off'],
  safety: ['icon_safety', 'icon_safety_alarm'],
  cover: ['icon_cover', 'icon_cover_open'],
  presence: ['icon_presence', 'icon_presence_off'],
  mode: ['icon_mode', 'icon_mode_off'],
  schedule: ['icon_schedule'],
  comfort: ['icon_comfort'],
  eco: ['icon_eco'],
};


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


// Gruppen im Raum: Entitäten einer Domain im Bereich der Karte, ohne Labels alle, mit Labels nur die mit diesen Labels.
// Eine Gruppe braucht nur einen Eintrag hier, ihre Darstellung (Symbol, Popup) steht in groupTile und _groupPopup.
// Melder der Sicherheits-Gruppe (Geräteklassen von binary_sensor; „an“ = Alarm)
const SAFETY_CLASSES = ['smoke', 'moisture', 'gas', 'carbon_monoxide', 'safety'];
const GROUP_DEFS = {
  light: { popup: 'lights', labels: 'light_labels', title: 'light', none: 'no_lights', noneLabels: 'no_lights_labels', domain: 'light.', service: 'light' },
  switch: { popup: 'switches', labels: 'switch_labels', title: 'switches', none: 'no_switches', noneLabels: 'no_switches_labels', domain: 'switch.', service: 'switch' },
  scene: { popup: 'scenes', labels: 'scene_labels', title: 'scenes', none: 'no_scenes', noneLabels: 'no_scenes_labels', domain: 'scene.' },
  safety: { popup: 'safety', labels: 'safety_labels', title: 'safety', none: 'no_safety', noneLabels: 'no_safety_labels', domain: 'binary_sensor.', test: (e) => SAFETY_CLASSES.includes(e?.attributes?.device_class) },
  media: { popup: 'media', labels: 'media_labels', title: 'media', none: 'no_media', noneLabels: 'no_media_labels', domain: 'media_player.' },
  battery: { popup: 'batteries', labels: 'battery_labels', title: 'batteries', none: 'no_batteries', noneLabels: 'no_batteries_labels', domain: 'sensor.', test: (e) => e?.attributes?.device_class === 'battery' },
  power: { popup: 'power', labels: 'power_labels', title: 'power', none: 'no_power', noneLabels: 'no_power_labels', domain: 'sensor.', test: (e) => e?.attributes?.device_class === 'power' },
};
// Ausschluss-Labels je Gruppe: <gruppe>_exclude_labels (zusätzlich zu labels_exclude)
Object.entries(GROUP_DEFS).forEach(([tp, d]) => {
  d.exclude = `${tp}_exclude_labels`;
});
const GROUP_BY_POPUP = Object.fromEntries(Object.entries(GROUP_DEFS).map(([type, d]) => [d.popup, type]));
// Leistung: Umrechnung in Watt und Anzeige (auto: unter 100 W in Watt, sonst kW mit höchstens 2 Nachkommastellen)
const POWER_UNITS = { mW: 0.001, W: 1, kW: 1000, MW: 1000000, GW: 1000000000 };
const toWatt = (e) => (e && isNum(e.state) && POWER_UNITS[e.attributes?.unit_of_measurement ?? 'W'] ? Number(e.state) * POWER_UNITS[e.attributes?.unit_of_measurement ?? 'W'] : NaN);
const fmtPower = (w, unit, lang) => {
  if (!isFinite(w)) return '–';
  const num = (x, d) => {
    const f = 10 ** d;
    return (Math.round(x * f) / f + 0).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', { maximumFractionDigits: d });
  };
  const kw = unit === 'kW' || (unit !== 'W' && Math.abs(w) >= 100);
  return kw ? `${num(w / 1000, 2)} kW` : `${num(w, 0)} W`;
};
const effectiveSlots = (cfg) =>
  cfg && cfg.slots && typeof cfg.slots === 'object'
    ? {
        corner_tl: { type: 'room' },
        // Eigene Belegungen ohne die zusätzlichen Plätze behalten Komfort, Eco und die Plus-/Minus-Tasten wie bisher (Thermostat-Modus)
        ...(isThermo(cfg) && cfg.comfort ? { bottom_left: { type: 'comfort' } } : {}),
        ...(isThermo(cfg) && cfg.eco ? { bottom_right: { type: 'eco' } } : {}),
        ...(isThermo(cfg) && cfg.temp_buttons !== false ? { middle_left: { type: 'temp_down' }, middle_right: { type: 'temp_up' } } : {}),
        ...cfg.slots,
      }
    : cfg?.mode === 'garage'
    ? DEFAULT_SLOTS_GARAGE
    : cfg?.mode === 'sensor'
    ? DEFAULT_SLOTS_SENSOR
    : DEFAULT_SLOTS;

const SLOT_ICON_KEY = Object.fromEntries(Object.entries(SLOT_ICON_KEYS).map(([type, keys]) => [type, keys[0]]));
// Ersatz-Icons, falls das Home-Assistant-Icon-Element nicht verfügbar ist
const DEVICE_CLASS_ICONS = {
  carbon_dioxide: 'mdi:molecule-co2', carbon_monoxide: 'mdi:molecule-co',
  pm1: 'mdi:molecule', pm25: 'mdi:molecule', pm4: 'mdi:molecule', pm10: 'mdi:molecule',
  aqi: 'mdi:air-filter', temperature: 'mdi:thermometer', humidity: 'mdi:water-percent',
  battery: 'mdi:battery', illuminance: 'mdi:brightness-5', pressure: 'mdi:gauge',
  power: 'mdi:flash', energy: 'mdi:lightning-bolt', voltage: 'mdi:sine-wave', current: 'mdi:current-ac',
  volatile_organic_compounds: 'mdi:molecule', volatile_organic_compounds_parts: 'mdi:molecule',
  nitrogen_dioxide: 'mdi:molecule', ozone: 'mdi:molecule', sulphur_dioxide: 'mdi:molecule',
  sound_pressure: 'mdi:ear-hearing', signal_strength: 'mdi:wifi', speed: 'mdi:speedometer',
  window: 'mdi:window-closed', door: 'mdi:door-closed', motion: 'mdi:motion-sensor',
  smoke: 'mdi:smoke-detector', moisture: 'mdi:water-alert', occupancy: 'mdi:home',
};
const DOMAIN_ICONS = {
  light: 'mdi:lightbulb', switch: 'mdi:toggle-switch', fan: 'mdi:fan', lock: 'mdi:lock',
  sensor: 'mdi:eye', binary_sensor: 'mdi:radiobox-blank', input_boolean: 'mdi:toggle-switch',
  cover: 'mdi:window-shutter', climate: 'mdi:thermostat', media_player: 'mdi:speaker',
  scene: 'mdi:palette', script: 'mdi:script-text', button: 'mdi:gesture-tap-button',
  input_button: 'mdi:gesture-tap-button', automation: 'mdi:robot', humidifier: 'mdi:air-humidifier',
  vacuum: 'mdi:robot-vacuum', camera: 'mdi:video', person: 'mdi:account', device_tracker: 'mdi:account',
  water_heater: 'mdi:water-boiler', siren: 'mdi:bullhorn', valve: 'mdi:valve',
};
const INACTIVE_STATES = ['off', 'closed', 'unavailable', 'unknown', 'idle', 'standby', 'locked', 'not_home', 'none', 'paused', 'disarmed', ''];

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

// Standardwerte der Editor-Felder: sie werden angezeigt, aber nicht in die Konfiguration geschrieben (nur Abweichungen)
const FORM_DEFAULTS = {
  mode: 'thermostat',
  sensor_preset: 'temperature',
  sensor_icon: true,
  icon_style: 'none',
  font: 'theme',
  value_weight: 600,
  ring_width: 4,
  center_scale: 100,
  sub_row: true,
  area_filter: true,
  show_room_name: true,
  show_room_icon: true,
  temp_buttons: true,
  design: 'dark',
  icon_size: DEFAULT_ICON_SIZE,
  text_size: DEFAULT_TEXT_SIZE,
  vent_aware: true,
  card_shadow: true,
  warn_after: 15,
  alert_after: 30,
  window_warn_after: OPEN_LIMIT_DEFAULTS.window[0],
  window_alert_after: OPEN_LIMIT_DEFAULTS.window[1],
  cover_warn_after: OPEN_LIMIT_DEFAULTS.cover[0],
  cover_alert_after: OPEN_LIMIT_DEFAULTS.cover[1],
  ...RISK_DEFAULTS,
};
// Standardwerte eigener Entitäten (Slot): Beschriftung, Tippen, Langer Druck
const SLOT_FORM_DEFAULTS = { label: 'state', tap_action: 'more-info', hold_action: 'none' };

// Öffentliche Konfiguration (gruppiert) <-> interne Schlüssel (flach). Karte und Editor rechnen intern mit den flachen Schlüsseln;
// nur an den Rändern (setConfig, config-changed, Picker) wird umgesetzt. Thermostate stehen öffentlich als Liste (thermostats),
// intern als climate + climates.
const USER_PATH = {
  light_area: 'room.area', area_filter: 'room.filter_by_area', show_room_name: 'room.show_name', show_room_icon: 'room.show_icon', room_name: 'room.name', room_icon: 'room.icon',
  window: 'windows', cover: 'covers',
  outdoor_temperature: 'outdoor.temperature', cold_diff: 'outdoor.cold_diff', heat_diff: 'outdoor.heat_diff', min_room_temp: 'outdoor.min_room_temp',
  warn_after: 'warn_after.door', window_warn_after: 'warn_after.window', cover_warn_after: 'warn_after.cover',
  alert_after: 'alert_after.door', window_alert_after: 'alert_after.window', cover_alert_after: 'alert_after.cover',
  ring_colors: 'colors.ring', risk_colors: 'colors.risk', door_colors: 'colors.door',
  vent_colors: 'colors.vent.states', vent_ranges: 'colors.vent.ranges', vent_color: 'colors.vent.base',
  battery_ranges: 'colors.battery.ranges', battery_color: 'colors.battery.base',
  temp_ranges: 'colors.temperature.ranges', temp_color: 'colors.temperature.base',
  humidity_ranges: 'colors.humidity.ranges', humidity_color: 'colors.humidity.base',
  sensor_preset: 'sensor.preset', sensor_entity: 'sensor.entity', sensor_min: 'sensor.min', sensor_max: 'sensor.max', sensor_icon: 'sensor.icon',
  sensor_ranges: 'colors.sensor.ranges', sensor_color: 'colors.sensor.base',
  ...Object.fromEntries(Object.keys(DEFAULT_ICONS).map((k) => [k, `icons.${k.slice(5)}`])),
  design: 'appearance.design', accent: 'appearance.accent', icon_size: 'appearance.icon_size', text_size: 'appearance.text_size', temp_buttons: 'appearance.temp_buttons',
  icon_style: 'appearance.icon_style', font: 'appearance.font', font_custom: 'appearance.font_custom', value_weight: 'appearance.value_weight',
  ring_width: 'appearance.ring_width', center_scale: 'appearance.center_scale', sub_row: 'appearance.sub_row',
  card_radius: 'appearance.radius', card_border_width: 'appearance.border_width', card_border_color: 'appearance.border_color',
  card_background: 'appearance.background', card_opacity: 'appearance.opacity', card_blur: 'appearance.blur', card_shadow: 'appearance.shadow',
  card_image: 'appearance.image', card_image_size: 'appearance.image_size', card_image_position: 'appearance.image_position', card_image_dim: 'appearance.image_dim',
};
const INTERNAL_KEY = Object.fromEntries(Object.entries(USER_PATH).map(([k, p]) => [p, k]));
const USER_ORDER = ['type', 'mode', 'thermostats', 'door', 'confirm_open', 'sensor', 'room', 'temperature', 'humidity', 'vent', 'vent_aware', 'windows', 'covers', 'motion', 'schedule', 'schedule_enabled', 'comfort', 'eco', 'light_labels', 'scene_labels', 'switch_labels', 'power_labels', 'battery_labels', 'media_labels', 'safety_labels', 'heat_label', 'labels_exclude', 'light_exclude_labels', 'scene_exclude_labels', 'switch_exclude_labels', 'power_exclude_labels', 'battery_exclude_labels', 'media_exclude_labels', 'safety_exclude_labels', 'heat_exclude_labels', 'window_labels', 'window_exclude_labels', 'cover_labels', 'cover_exclude_labels', 'motion_labels', 'motion_exclude_labels', 'batteries', 'outdoor', 'warn_after', 'alert_after', 'slots', 'colors', 'icons', 'appearance'];
const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const fromUser = (cfg) => {
  if (!isObj(cfg)) return cfg;
  const out = {};
  const walk = (obj, prefix) =>
    Object.entries(obj).forEach(([k, v]) => {
      const path = prefix + k;
      if (INTERNAL_KEY[path]) out[INTERNAL_KEY[path]] = v;
      else if (isObj(v) && Object.keys(INTERNAL_KEY).some((p) => p.startsWith(`${path}.`))) walk(v, `${path}.`);
      else if (!prefix && path !== 'thermostats') out[path] = v;
    });
  walk(cfg, '');
  const list = [].concat(cfg.thermostats || []).filter(Boolean);
  if (list[0]) out.climate = list[0];
  if (list.length > 1) out.climates = list.slice(1);
  return out;
};
// Veraltete (flache) Schlüssel und unbekannte Schlüssel in den Gruppen; Schlüssel auf oberster Ebene, die Home Assistant selbst ergänzt, bleiben unberührt
const GROUPS = [...new Set(Object.values(USER_PATH).filter((p) => p.includes('.')).map((p) => p.split('.')[0]))];
const badKeys = (cfg) => {
  if (!isObj(cfg)) return [];
  const hint = (k) => (USER_PATH[k] ? `${k} → ${USER_PATH[k]}` : k === 'climate' || k === 'climates' ? `${k} → thermostats` : k);
  const group = (k) => GROUPS.includes(k) && isObj(cfg[k]);
  const bad = Object.keys(cfg)
    .filter((k) => k === 'climate' || k === 'climates' || ((USER_PATH[k] || GROUPS.includes(k)) && !group(k)))
    .map(hint);
  const walk = (obj, prefix) =>
    Object.entries(obj).forEach(([k, v]) => {
      const path = prefix + k;
      if (INTERNAL_KEY[path]) return;
      if (isObj(v) && Object.keys(INTERNAL_KEY).some((p) => p.startsWith(`${path}.`))) walk(v, `${path}.`);
      else bad.push(path);
    });
  GROUPS.filter(group).forEach((g) => walk(cfg[g], `${g}.`));
  return bad;
};
const toUser = (cfg) => {
  const out = {};
  Object.entries(cfg || {}).forEach(([k, v]) => {
    if (v === undefined || k === 'climate' || k === 'climates') return;
    const parts = (USER_PATH[k] || k).split('.');
    let o = out;
    parts.slice(0, -1).forEach((p) => (o = o[p] ??= {}));
    o[parts[parts.length - 1]] = v;
  });
  const list = [cfg?.climate, ...[].concat(cfg?.climates || [])].filter(Boolean);
  if (list.length) out.thermostats = list;
  const rank = (k) => (USER_ORDER.includes(k) ? USER_ORDER.indexOf(k) : USER_ORDER.length);
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => rank(a) - rank(b)));
};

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


const I18N = {
  de: {
    heat: 'Heizen', off: 'Aus', auto: 'Auto', cool: 'Kühlen', dry: 'Entfeuchten', fan_only: 'Lüften', heat_cool: 'Heizen/Kühlen',
    heating: 'Heizt', ready: 'Bereit', climates: 'Thermostate', t_now: 'Ist', t_set: 'Soll',
    need_climate: 'Bitte ein Thermostat (climate) angeben.',
    missing: 'Entität nicht gefunden: ',
    light: 'Licht', shading: 'Beschattung', windows: 'Fenster & Türen', motion: 'Bewegung',
    all_on: 'Alle an', all_off: 'Alle aus', all_up: 'Alle auf', all_down: 'Alle zu',
    open: 'Offen', closed: 'Geschlossen', unknown: 'Unbekannt', unavailable: 'nicht verfügbar',
    detected: 'Erkannt', clear: 'Frei',
    unavail_short: 'Offline', unknown_short: 'Unbekannt',
    opening: 'öffnet', closing: 'schließt', pct_open: '{n} % offen',
    c_open: 'offen', c_closed: 'geschlossen', c_unknown: 'unbekannt',
    on_s: 'an', off_s: 'aus',
    no_lights: 'Keine Lichter in diesem Bereich.',
    no_lights_labels: 'Keine Lichter mit den Labels {l} in diesem Bereich.',
    scenes: 'Szenen', no_scenes: 'Keine Szenen in diesem Bereich.', no_scenes_labels: 'Keine Szenen mit den Labels {l} in diesem Bereich.',
    scene_last: 'Zuletzt vor {t}', scene_never: 'Noch nicht aktiviert', scene_active: 'Aktiv',
    switches: 'Schalter', no_switches: 'Keine Schalter in diesem Bereich.', no_switches_labels: 'Keine Schalter mit den Labels {l} in diesem Bereich.',
    since_on: 'An seit {t}', since_off: 'Aus seit {t}',
    safety: 'Sicherheit', no_safety: 'Keine Rauch-, Wasser- oder Gasmelder in diesem Bereich.', no_safety_labels: 'Keine Melder mit den Labels {l} in diesem Bereich.',
    media: 'Medien', no_media: 'Keine Mediaplayer in diesem Bereich.', no_media_labels: 'Keine Mediaplayer mit den Labels {l} in diesem Bereich.', media_pause_all: 'Alle pausieren', media_play: 'Wiedergabe', media_pause: 'Pause', media_prev: 'Zurück', media_next: 'Weiter', media_volume: 'Lautstärke',
    batteries: 'Batterien', no_batteries: 'Keine Batteriesensoren in diesem Bereich.', no_batteries_labels: 'Keine Batteriesensoren mit den Labels {l} in diesem Bereich.',
    power: 'Leistung', no_power: 'Keine Leistungssensoren in diesem Bereich.', no_power_labels: 'Keine Leistungssensoren mit den Labels {l} in diesem Bereich.', power_total: 'Summe',
    no_covers: 'Keine Beschattung konfiguriert.', tilt: 'Lamellen',
    no_windows: 'Keine Fenster oder Türen konfiguriert.',
    no_motion: 'Keine Bewegungsmelder konfiguriert.',
    warmer: 'Wärmer', colder: 'Kälter', window_warn: 'Fenster/Tür offen – Heizung läuft', window_since: 'Fenster/Tür offen seit {t}', window_vent: 'Lüftungsempfehlung: {r}', risk_cold: 'Raum kühlt aus (außen {o}, {d} {k} kälter)', risk_heat: 'Raum überhitzt (außen {o}, {d} {k} wärmer)',
    outdoor: 'Außentemperatur', out_colder: '{o}° · {d} {k} kälter als der Raum', out_warmer: '{o}° · {d} {k} wärmer als der Raum', out_same: '{o}° · ähnlich wie der Raum', window_heat: 'Heizung läuft',
    battery_low: 'Batterie schwach: {n}',
    need_door: 'Bitte ein Tor (cover) angeben.',
    sensor_temperature: 'Temperatur', sensor_humidity: 'Luftfeuchtigkeit', sensor_co2: 'Luftqualität', sensor_power: 'Leistung', sensor_pick: 'Sensor wählen',
    bad_keys: 'Veraltete oder unbekannte Schlüssel: {k}',
    close: 'Schließen',
    action_failed: 'Aktion fehlgeschlagen: {m}',
    log_loaded: 'SHFD Raumkachel {v} geladen',
    log_failed: 'room-tile-card: {d}.{s} fehlgeschlagen',
    door_title: 'Tor', door_opening: 'Öffnet', door_closing: 'Schließt', door_since: 'seit {t}',
    door_btn_open: 'Auf', door_btn_close: 'Zu', door_btn_stop: 'Stopp', door_confirm: 'Nochmal tippen',
  },
  en: {
    heat: 'Heating', off: 'Off', auto: 'Auto', cool: 'Cooling', dry: 'Dry', fan_only: 'Fan', heat_cool: 'Heat/Cool',
    heating: 'Heating', ready: 'Idle', climates: 'Thermostats', t_now: 'Now', t_set: 'Set',
    need_climate: 'Please select a thermostat (climate).',
    missing: 'Entity not found: ',
    light: 'Lights', shading: 'Shading', windows: 'Windows & doors', motion: 'Motion',
    all_on: 'All on', all_off: 'All off', all_up: 'All open', all_down: 'All close',
    open: 'Open', closed: 'Closed', unknown: 'Unknown', unavailable: 'unavailable',
    detected: 'Detected', clear: 'Clear',
    unavail_short: 'Offline', unknown_short: 'Unknown',
    opening: 'opening', closing: 'closing', pct_open: '{n} % open',
    c_open: 'open', c_closed: 'closed', c_unknown: 'unknown',
    on_s: 'on', off_s: 'off',
    no_lights: 'No lights in this area.',
    no_lights_labels: 'No lights with labels {l} in this area.',
    scenes: 'Scenes', no_scenes: 'No scenes in this area.', no_scenes_labels: 'No scenes with labels {l} in this area.',
    scene_last: 'Last used {t} ago', scene_never: 'Not used yet', scene_active: 'Active',
    switches: 'Switches', no_switches: 'No switches in this area.', no_switches_labels: 'No switches with labels {l} in this area.',
    since_on: 'On for {t}', since_off: 'Off for {t}',
    safety: 'Safety', no_safety: 'No smoke, water or gas detectors in this area.', no_safety_labels: 'No detectors with labels {l} in this area.',
    media: 'Media', no_media: 'No media players in this area.', no_media_labels: 'No media players with labels {l} in this area.', media_pause_all: 'Pause all', media_play: 'Play', media_pause: 'Pause', media_prev: 'Previous', media_next: 'Next', media_volume: 'Volume',
    batteries: 'Batteries', no_batteries: 'No battery sensors in this area.', no_batteries_labels: 'No battery sensors with labels {l} in this area.',
    power: 'Power', no_power: 'No power sensors in this area.', no_power_labels: 'No power sensors with labels {l} in this area.', power_total: 'Total',
    no_covers: 'No shading configured.', tilt: 'Slats',
    no_windows: 'No windows or doors configured.',
    no_motion: 'No motion sensors configured.',
    warmer: 'Warmer', colder: 'Colder', window_warn: 'Window/door open – heating active', window_since: 'Window/door open for {t}', window_vent: 'Ventilation recommendation: {r}', risk_cold: 'Room is cooling down (outside {o}, {d} {k} colder)', risk_heat: 'Room is overheating (outside {o}, {d} {k} warmer)',
    outdoor: 'Outdoor temperature', out_colder: '{o}° · {d} {k} colder than the room', out_warmer: '{o}° · {d} {k} warmer than the room', out_same: '{o}° · similar to the room', window_heat: 'heating active',
    battery_low: 'Low battery: {n}',
    need_door: 'Please select a door (cover).',
    sensor_temperature: 'Temperature', sensor_humidity: 'Humidity', sensor_co2: 'Air quality', sensor_power: 'Power', sensor_pick: 'Choose a sensor',
    bad_keys: 'Obsolete or unknown keys: {k}',
    close: 'Close',
    action_failed: 'Action failed: {m}',
    log_loaded: 'SHFD Room Tile Card {v} loaded',
    log_failed: 'room-tile-card: {d}.{s} failed',
    door_title: 'Door', door_opening: 'Opening', door_closing: 'Closing', door_since: 'for {t}',
    door_btn_open: 'Open', door_btn_close: 'Close', door_btn_stop: 'Stop', door_confirm: 'Tap again',
  },
};


const STYLE = `
  ${DESIGN_TOKENS_CSS}
  :host {
    display: block;
    --acc: ${DEFAULT_ACCENT};
  }
  .card {
    position: relative; aspect-ratio: 1 / 1; overflow: hidden; box-sizing: border-box;
    container-type: inline-size;
    border-radius: var(--hrc-radius); background: var(--hrc-bg);
    background-image: var(--hrc-img, none); background-size: var(--hrc-img-size, cover); background-position: var(--hrc-img-pos, center); background-repeat: no-repeat;
    border: var(--hrc-border); box-shadow: var(--hrc-shadow);
    -webkit-backdrop-filter: var(--hrc-blur, none); backdrop-filter: var(--hrc-blur, none);
    cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
    font-family: var(--hrc-font);
  }
  .abs { position: absolute; }
  .px { pointer-events: none; }
  .hit { pointer-events: auto; cursor: pointer; }
  .cx { transform: translateX(-50%); }
  .stack { display: flex; flex-direction: column; align-items: center; gap: ${U(2)}; }
  .stack span { color: var(--hrc-text2); white-space: nowrap; }
  .pill {
    display: flex; align-items: center; gap: ${U(5)}; background: var(--hrc-surface); border-radius: 999px;
    padding: ${U(5)} ${U(12)}; font-size: ${U(14)}; color: var(--hrc-text3); white-space: nowrap;
  }
  .pill.on { background: color-mix(in srgb, var(--acc) 28%, transparent); box-shadow: inset 0 0 0 ${U(1.5)} var(--acc); color: var(--hrc-text); }
  .tb {
    display: flex; align-items: center; justify-content: center;
    width: ${U(34)}; height: ${U(34)}; border-radius: 50%; background: var(--hrc-surface);
  }
  .tb:active { background: color-mix(in srgb, var(--acc) 35%, transparent); }
  .blink { animation: blink 1.1s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { .blink { animation: none; } }
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
  .err { padding: 16px; color: var(--hrc-alert); font-size: 13px; }
  [data-tap]:focus-visible, [data-pop]:focus-visible, .btn:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; border-radius: 8px; }

  .overlay {
    position: fixed; inset: 0; z-index: 8; background: rgba(0,0,0,0.6);
    -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    padding: 16px; box-sizing: border-box;
  }
  .overlay[hidden] { display: none; }
  .dlg {
    width: min(400px, 100%); max-height: 80vh; overflow: auto; box-sizing: border-box;
    background: var(--hrc-dlg-bg); border: 1px solid color-mix(in srgb, var(--acc) 25%, transparent);
    border-radius: var(--hrc-radius);
    box-shadow: 0 10px 40px rgba(0,0,0,0.5); color: var(--hrc-text); padding: 16px;
    font-family: var(--hrc-font);
  }
  .dh { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
  .dh .t { flex: 1; font-size: 16px; font-weight: 600; min-width: 120px; }
  .btn {
    border: none; background: var(--hrc-surface); color: var(--hrc-text3); border-radius: 999px;
    padding: 6px 12px; font-size: 13px; cursor: pointer;
  }
  .sec { font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--acc); margin: 12px 4px 2px; }
  .row { display: flex; align-items: center; gap: 12px; padding: 10px 4px; border-top: 1px solid var(--hrc-line); flex-wrap: wrap; }
  .row .n { flex: 1; font-size: 14px; cursor: pointer; min-width: 100px; }
  .row .s { font-size: 12px; color: var(--hrc-text2); margin-top: 2px; }
  .sw { width: 44px; height: 24px; border-radius: 999px; background: var(--hrc-surface2); position: relative; cursor: pointer; flex: none; }
  .sw::after {
    content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px;
    border-radius: 50%; background: #fff; transition: left 0.15s;
  }
  .sw.on { background: var(--acc); }
  .sw.on::after { left: 23px; }
  .ibs { display: flex; gap: 6px; flex: none; }
  .ib {
    width: 32px; height: 32px; border: none; border-radius: 50%; background: var(--hrc-surface); color: var(--hrc-text3);
    display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; overflow: hidden;
  }
  .btn.big { flex: 1; padding: 16px 8px; font-size: 16px; font-weight: 600; border-radius: 16px; }
  .btn.arm { background: ${ALERT_COLOR}; color: #fff; }
  .btn:disabled { opacity: 0.4; cursor: default; }
  .rng { width: 100%; accent-color: var(--acc); margin: 2px 0 0; }
  .tilt { width: 100%; display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--hrc-text2); }
  .tilt .rng { flex: 1; width: auto; min-width: 0; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; }
  .empty { padding: 8px 4px; color: var(--hrc-text2); font-size: 14px; }
  .row.med .n { min-width: 0; overflow: hidden; }
  .row.med .nm, .row.med .n .s { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row.scn { flex-wrap: nowrap; cursor: pointer; }
  .row.scn .n { min-width: 0; overflow: hidden; }
  .row.scn .nm, .row.scn .n .s { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row.scn.on { background: color-mix(in srgb, var(--acc) 12%, transparent); border-radius: 8px; }
`;

// Entitäten eines Bereichs (direkt oder über das Gerät zugeordnet)
const entitiesInArea = (hass, areaId) => {
  const out = new Set();
  Object.entries(hass?.entities || {}).forEach(([id, ent]) => {
    const a = ent.area_id || hass.devices?.[ent.device_id]?.area_id;
    if (a === areaId) out.add(id);
  });
  return out;
};

// Labels einer Entität: die eigenen und die ihres Geräts (Labels an Bereichen zählen nicht)
const entLabels = (hass, id) => {
  const e = hass?.entities?.[id];
  const d = e?.device_id ? hass?.devices?.[e.device_id] : null;
  return [...(e?.labels || []), ...(d?.labels || [])];
};

// Befüllt leere Felder anhand eines Bereichs (gesetzte Werte bleiben). labelId: Heizungs-Label (oder Liste) für Zeitplan und Automation.
// Entitäten mit Ausschluss-Labels (labels_exclude, für Thermostat-Entitäten zusätzlich heat_exclude_labels) werden nicht vorgeschlagen;
// für Fenster/Türen, Beschattung und Melder gelten zusätzlich deren eigene Einschluss- und Ausschluss-Labels.
const autoFillFromArea = (hass, cfg, labelId, prevArea, opts = {}) => {
  if (!hass || !cfg.light_area) return cfg;
  const entities = hass.entities || {};
  const states = hass.states || {};
  const inArea = entitiesInArea(hass, cfg.light_area);
  const excl = new Set([].concat(cfg.labels_exclude || []).filter(Boolean));
  const heatExcl = new Set([...excl, ...[].concat(cfg.heat_exclude_labels || []).filter(Boolean)]);
  const heatIds = [].concat(labelId || []).filter(Boolean);
  const labeled = (id, set) => set.size > 0 && entLabels(hass, id).some((l) => set.has(l));
  const grpOk = (id, grp) => {
    const inc = new Set([].concat(cfg[`${grp}_labels`] || []).filter(Boolean));
    const ex = new Set([...excl, ...[].concat(cfg[`${grp}_exclude_labels`] || []).filter(Boolean)]);
    return !labeled(id, ex) && (!inc.size || labeled(id, inc));
  };
  const pick = (domain, classes, grp) =>
    Object.keys(entities)
      .filter((id) => inArea.has(id) && id.split('.')[0] === domain && states[id])
      .filter((id) => (grp ? grpOk(id, grp) : !labeled(id, domain === 'climate' ? heatExcl : excl)))
      .filter((id) => !classes || classes.includes(states[id].attributes?.device_class))
      .sort();
  const out = { ...cfg };

  // Raumwechsel (oder „Entitäten dem Raum neu zuordnen“): Entitäten, die zu einem anderen Raum gehören, werden durch die des neuen Raums ersetzt.
  // Entitäten ohne Raum (z. B. Außentemperatur, Zeitplan) bleiben; hat der neue Raum keinen Thermostat bzw. kein Tor, bleibt die bisherige Auswahl.
  // Beim Neuzuordnen bleiben Entitäten des gewählten Raums und ausdrücklich gewählte Entitäten ohne Raum erhalten.
  const replace = !!opts.replace;
  if (replace || (prevArea && prevArea !== cfg.light_area)) {
    const areaOf = (id) => entities[id]?.area_id || hass.devices?.[entities[id]?.device_id]?.area_id || null;
    const fits = (id) => inArea.has(id) || !areaOf(id);
    const trimmed = new Set();
    // Beim Neuzuordnen fallen auch bereits gewählte Entitäten weg, die Ausschluss-Labels tragen oder (bei Fenstern, Beschattung, Melder) kein verlangtes Einschluss-Label haben
    const heatKeys = new Set(['schedule_enabled', 'schedule', 'comfort', 'eco']);
    const grpKeys = new Set(['window', 'cover', 'motion']);
    const blocked = (key, id) => replace && (grpKeys.has(key) ? !grpOk(id, key) : labeled(id, heatKeys.has(key) ? heatExcl : excl));
    const drop = (key) => {
      if (out[key] === undefined) return;
      const all = [].concat(out[key]).filter(Boolean);
      const keep = all.filter((id) => fits(id) && !blocked(key, id));
      if (keep.length !== all.length) trimmed.add(key);
      if (!keep.length) delete out[key];
      else out[key] = Array.isArray(out[key]) ? keep : keep[0];
    };
    const garage = out.mode === 'garage';
    if (garage) {
      if (pick('cover', ['garage', 'gate']).length) drop('door');
    }
    // Thermostate: im Thermostat-Modus durch die des neuen Raums ersetzen (ohne Thermostat im neuen Raum bleibt die Auswahl), in anderen Modi nur die falschen entfernen
    if (!isThermo(out) || pick('climate').length) {
      const old = [out.climate, ...[].concat(out.climates || [])].filter(Boolean);
      const left = old.filter((id) => fits(id) && !(replace && labeled(id, heatExcl)));
      delete out.climate;
      delete out.climates;
      if (left[0]) out.climate = left[0];
      if (left.length > 1) out.climates = left.slice(1);
      if (out.batteries) {
        const b = Object.fromEntries(Object.entries(out.batteries).filter(([cid]) => left.includes(cid)));
        if (Object.keys(b).length) out.batteries = b;
        else delete out.batteries;
      }
    }
    ['window', 'cover', 'motion', 'temperature', 'humidity', 'sensor_entity'].forEach((k) => drop(k));
    ['schedule_enabled', 'schedule', 'comfort', 'eco', 'vent'].forEach((k) => drop(k));
    // Eigene Entitäten in Slots, die zum bisherigen Raum gehören, entfallen (der Slot bleibt leer)
    if (out.slots && typeof out.slots === 'object') {
      out.slots = Object.fromEntries(
        Object.entries(out.slots).map(([k, sl]) => {
          if (!sl || !sl.entity || fits(sl.entity)) return [k, sl];
          const { entity, ...rest } = sl;
          return [k, rest];
        })
      );
    }
    // Listenfelder mit verbliebener eigener Auswahl: Entitäten des neuen Raums ergänzen
    const merge = (key, list) => {
      if (!trimmed.has(key) || out[key] === undefined || !list.length) return;
      out[key] = [...new Set([...[].concat(out[key]), ...list])];
    };
    merge('window', pick('binary_sensor', OPENING_CLASSES, 'window'));
    if (!garage) merge('cover', pick('cover', null, 'cover'));
    merge('motion', pick('binary_sensor', MOTION_CLASSES, 'motion'));
  }

  const garage = out.mode === 'garage';
  if (garage) {
    const doors = pick('cover', ['garage', 'gate']);
    if (!out.door && doors[0]) out.door = doors[0];
  } else if (isThermo(out)) {
    const climatesInArea = pick('climate');
    if (!out.climate && climatesInArea[0]) out.climate = climatesInArea[0];
    if (!out.climates) {
      const extra = climatesInArea.filter((id) => id !== out.climate);
      if (extra.length) out.climates = extra;
    }
  }
  if (!out.window) {
    const l = pick('binary_sensor', OPENING_CLASSES, 'window');
    if (l.length) out.window = l;
  }
  if (!out.cover && !garage) {
    const l = pick('cover', null, 'cover');
    if (l.length) out.cover = l;
  }
  if (!out.motion) {
    const l = pick('binary_sensor', MOTION_CLASSES, 'motion');
    if (l.length) out.motion = l;
  }
  if (!out.temperature) {
    const l = pick('sensor', ['temperature']);
    if (l[0]) out.temperature = l[0];
  }
  if (!out.humidity) {
    const l = pick('sensor', ['humidity']);
    if (l[0]) out.humidity = l[0];
  }
  // Sensor-Modus mit CO₂: der Sensor des Bereichs wird vorgeschlagen
  const sensorClass = out.mode === 'sensor' ? presetOf(out).device_class : null;
  if (sensorClass && !out.sensor_entity) {
    const l = pick('sensor', [sensorClass]);
    if (l[0]) out.sensor_entity = l[0];
  }
  // Heizplan-Automation und Zeitplan über das Heizungs-Label
  if (heatIds.length && isThermo(out)) {
    const withLabel = (domain, restrictArea) =>
      Object.keys(entities).filter(
        (id) =>
          id.split('.')[0] === domain &&
          states[id] &&
          entLabels(hass, id).some((l) => heatIds.includes(l)) &&
          !labeled(id, heatExcl) &&
          (!restrictArea || inArea.has(id))
      );
    if (!out.schedule_enabled) {
      const l = withLabel('automation', true);
      if (l[0]) out.schedule_enabled = l[0];
    }
    if (!out.schedule) {
      const l = withLabel('schedule', false);
      if (l[0]) out.schedule = l[0];
    }
  }
  return out;
};

// Startkonfiguration für den Karten-Picker: der Raum mit Thermostat und den meisten passenden Entitäten führt, alles Weitere kommt aus dem Raum
const roomStubConfig = (hass) => {
  const empty = { light_area: '', area_filter: true, climate: '' };
  const states = hass?.states || {};
  const entities = hass?.entities || {};
  const usable = (id) => states[id] && !['unavailable', 'unknown'].includes(states[id].state);
  const rooms = Object.keys(hass?.areas || {}).map((areaId) => {
    const ids = [...entitiesInArea(hass, areaId)].filter(usable);
    const dom = (d, cls) => ids.filter((id) => id.split('.')[0] === d && (!cls || cls.includes(states[id].attributes?.device_class))).length;
    const climates = dom('climate');
    const score = dom('binary_sensor', OPENING_CLASSES) * 2 + dom('cover') + dom('binary_sensor', MOTION_CLASSES) + dom('light') + dom('sensor', ['temperature', 'humidity']);
    return { areaId, climates, score, name: String(hass.areas[areaId]?.name || areaId) };
  });
  const best = rooms.filter((r) => r.climates).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))[0];
  if (best) return autoFillFromArea(hass, { light_area: best.areaId, area_filter: true }, DEFAULT_LABELS[resolveLang(hass)].heat.toLowerCase());
  // Kein Raum mit Thermostat: wenigstens einen Thermostat vorbelegen
  const climate = Object.keys(states).filter((id) => id.startsWith('climate.') && usable(id)).sort()[0];
  return climate ? { ...empty, climate } : empty;
};


class RoomTileCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML =
      `<style>${STYLE}${DEV_BADGE_CSS}</style><div class="card" id="card"></div><div class="overlay" id="overlay" hidden></div>`;
    this._bind();
    this._bindOverlay();
  }

  setConfig(input) {
    const bad = badKeys(input);
    if (bad.length) throw new Error(I18N[resolveLang()].bad_keys.replace('{k}', bad.join(', ')));
    const config = fromUser(input);
    const garage = config?.mode === 'garage';
    if (!config || (config.mode === 'sensor' ? false : garage ? !config.door : !config.climate)) {
      throw new Error(I18N[resolveLang()][garage ? 'need_door' : 'need_climate']);
    }
    this._config = config;
    this._styleCfg = null;
    this._last = null;
    this._sig = null;
    this._update();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._loadLabels();
    this._update();
  }

  // Für die Anzeige "offen seit" ist ein Takt nötig, auch wenn sich der Zustand nicht ändert
  connectedCallback() {
    // Entwicklungsstand (Version mit -dev): Badge-Text für das CSS und Build-Kennung als Attribut
    if (BUILD.dev) {
      this.style.setProperty('--hrc-dev', JSON.stringify(`DEV ${BUILD.id}`));
      this.setAttribute('data-build', BUILD.full);
    }
    clearInterval(this._tick);
    this._tick = setInterval(() => {
      if (this._hass && this._config && (this._config.mode === 'garage' || this._timed())) {
        this._sig = null;
        this._update();
      }
    }, 30000);
  }

  disconnectedCallback() {
    clearInterval(this._tick);
  }

  getCardSize() {
    return 5;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 3 };
  }

  _lang() {
    return resolveLang(this._hass);
  }

  _t(key, vars) {
    let s = I18N[this._lang()][key] ?? key;
    Object.entries(vars || {}).forEach(([k, v]) => {
      s = s.replace(`{${k}}`, v);
    });
    return s;
  }

  // Design: dark (Standard), theme, light oder glass; unbekannte Werte gelten als dark.
  // Das Design steht im Attribut "design". "mode" bleibt übergangsweise für bestehende card-mod-Selektoren gesetzt.
  _mode() {
    const d = this._config?.design;
    return ['theme', 'light', 'glass'].includes(d) ? d : 'dark';
  }

  _accent() {
    const a = this._config?.accent;
    if (typeof a === 'string' && a) return a;
    return this._mode() === 'theme' ? 'var(--primary-color, #03a9f4)' : DEFAULT_ACCENT;
  }

  async _loadLabels() {
    const byName = {};
    const byId = {};
    try {
      const list = await this._hass.callWS({ type: 'config/label_registry/list' });
      list.forEach((l) => {
        byName[l.name.toLowerCase()] = l.label_id;
        byId[l.label_id] = l.name;
      });
    } catch (e) {
      /* ohne Label-Registry gelten alle Lichter des Bereichs */
    }
    this._labelByName = byName;
    this._labelById = byId;
    this._labelsReady = true;
    this._sig = null;
    this._update();
  }

  // Ausschluss-Labels einer Gruppe: die globalen (labels_exclude) plus die eigenen; Ausschließen schlägt Einschließen
  _excludeIds(type) {
    return [...new Set([...[].concat(this._config?.labels_exclude || []), ...[].concat(this._config?.[GROUP_DEFS[type].exclude] || [])].filter(Boolean))];
  }

  _lightLabelSpecs() {
    if (!this._labelsReady) return [];
    const cfgLabels = [].concat(this._config?.light_labels || []).filter(Boolean);
    if (cfgLabels.length) {
      return cfgLabels.map((id) => ({ id, name: this._labelById[id] || id }));
    }
    const found = (lang) => DEFAULT_LABELS[lang].light.map((l) => ({ id: this._labelByName[l.toLowerCase()], name: l })).filter((x) => x.id);
    const own = found(this._lang());
    return own.length ? own : found(otherLang(this._lang()));
  }

  _bind() {
    const card = this.shadowRoot.getElementById('card');
    let timer;
    let held = false;
    card.addEventListener('pointerdown', (e) => {
      held = false;
      clearTimeout(timer);
      const el = e.target.closest('[data-hold]');
      if (el) {
        timer = setTimeout(() => {
          held = true;
          if (navigator.vibrate) navigator.vibrate(30);
          this._act(el.dataset.hold, el.dataset.holdEntity || el.dataset.entity);
        }, 500);
      }
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) =>
      card.addEventListener(ev, () => clearTimeout(timer))
    );
    card.addEventListener('click', (e) => {
      if (held) {
        held = false;
        return;
      }
      const el = e.target.closest('[data-tap]');
      this._act(el ? el.dataset.tap : 'more-info', el ? el.dataset.entity : this._config.climate || this._config.door);
    });
    card.addEventListener('contextmenu', (e) => e.preventDefault());
    // Tastatur: Enter/Leertaste = Tippen, Umschalt + Enter/Leertaste = langer Druck
    card.addEventListener('keydown', (e) => {
      const el = e.target.closest?.('[data-tap]');
      if (!el || !['Enter', ' '].includes(e.key)) return;
      e.preventDefault();
      const hold = e.shiftKey && el.dataset.hold;
      this._act(hold || el.dataset.tap, hold ? el.dataset.holdEntity || el.dataset.entity : el.dataset.entity);
    });
  }

  _bindOverlay() {
    const ov = this.shadowRoot.getElementById('overlay');
    // Tastatur: Escape schließt, Enter/Leertaste betätigt Zeilen und Schalter
    ov.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        this._setPopup(false);
        return;
      }
      const el = e.target.closest?.('[data-pop]');
      if (el && ['Enter', ' '].includes(e.key) && el.tagName !== 'BUTTON') {
        e.preventDefault();
        el.click();
      }
    });
    ov.addEventListener('click', (e) => {
      if (e.target === ov) {
        this._setPopup(false);
        return;
      }
      const el = e.target.closest('[data-pop]');
      if (!el) return;
      const act = el.dataset.pop;
      const id = el.dataset.id;
      const hass = this._hass;
      if (act === 'close') {
        this._setPopup(false);
      } else if (act === 'toggle') {
        this._call('homeassistant', 'toggle', { entity_id: id });
      } else if (act === 'all-on' || act === 'all-off') {
        const def = GROUP_DEFS[id];
        const ids = def?.service ? this._groupIds(id) : [];
        if (ids.length) {
          this._call(def.service, act === 'all-on' ? 'turn_on' : 'turn_off', { entity_id: ids });
        }
      } else if (act === 'media-toggle') {
        const st0 = hass.states[id];
        const feat = st0?.attributes?.supported_features || 0;
        if (['playing', 'buffering'].includes(st0?.state)) this._call('media_player', 'media_pause', { entity_id: id });
        else this._call('media_player', feat & 16384 ? 'media_play' : 'media_play_pause', { entity_id: id });
      } else if (act === 'media-prev' || act === 'media-next') {
        this._call('media_player', act === 'media-prev' ? 'media_previous_track' : 'media_next_track', { entity_id: id });
      } else if (act === 'media-pause-all') {
        const ids = this._groupIds('media').filter((x) => ['playing', 'buffering'].includes(hass.states[x]?.state));
        if (ids.length) this._call('media_player', 'media_pause', { entity_id: ids });
      } else if (act === 'scene') {
        this._call('scene', 'turn_on', { entity_id: id });
      } else if (act === 'cover-open') {
        this._call('cover', 'open_cover', { entity_id: id });
      } else if (act === 'cover-close') {
        this._call('cover', 'close_cover', { entity_id: id });
      } else if (act === 'cover-stop') {
        this._call('cover', 'stop_cover', { entity_id: id });
      } else if (act === 'covers-open' || act === 'covers-close') {
        const ids = this._ids('cover');
        if (ids.length) {
          this._call('cover', act === 'covers-open' ? 'open_cover' : 'close_cover', { entity_id: ids });
        }
      } else if (act === 'door-open') {
        // Öffnen erst nach zweitem Tipp (gegen versehentliches Öffnen)
        if (this._config.confirm_open !== false && !this._armed) {
          this._armed = true;
          clearTimeout(this._armT);
          this._armT = setTimeout(() => {
            this._armed = false;
            if (this._popup === 'door') this._renderPopup();
          }, 4000);
        } else {
          this._armed = false;
          clearTimeout(this._armT);
          this._call('cover', 'open_cover', { entity_id: this._config.door });
        }
        this._renderPopup();
      } else if (act === 'door-close' || act === 'door-stop') {
        this._armed = false;
        this._call('cover', act === 'door-close' ? 'close_cover' : 'stop_cover', { entity_id: this._config.door });
        this._renderPopup();
      } else if (act === 'info') {
        this._setPopup(false);
        this.dispatchEvent(
          new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: id } })
        );
      }
    });
    ov.addEventListener('pointerdown', (e) => {
      if (e.target.closest && e.target.closest('[data-pos], [data-vol], [data-tilt]')) this._drag = true;
    });
    ['pointerup', 'pointercancel'].forEach((ev) =>
      ov.addEventListener(ev, () => {
        setTimeout(() => {
          this._drag = false;
        }, 300);
      })
    );
    ov.addEventListener('change', (e) => {
      const tilt = e.target.closest && e.target.closest('[data-tilt]');
      if (tilt) {
        this._drag = false;
        this._call('cover', 'set_cover_tilt_position', { entity_id: tilt.dataset.tilt, tilt_position: Number(tilt.value) });
        return;
      }
      const vol = e.target.closest && e.target.closest('[data-vol]');
      if (vol) {
        this._drag = false;
        this._call('media_player', 'volume_set', { entity_id: vol.dataset.vol, volume_level: Number(vol.value) / 100 });
        return;
      }
      const el = e.target.closest && e.target.closest('[data-pos]');
      this._drag = false;
      if (!el) return;
      this._call('cover', 'set_cover_position', {
        entity_id: el.dataset.pos,
        position: Number(el.value),
      });
    });
  }

  // Zusammenfassung aller Thermostate des Raums (Hauptthermostat + weitere)
  _climateAgg() {
    const st = this._hass.states;
    const v = this._config;
    const num = (x) => (x === null || x === undefined || x === '' ? NaN : Number(x));
    const mean = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN);
    const ids = [...new Set([v.climate, ...[].concat(v.climates || [])])].filter((id) => id && st[id]);
    const live = ids.filter((id) => !['unavailable', 'unknown'].includes(st[id].state));
    const active = live.filter((id) => st[id].state !== 'off');
    const target = mean(active.map((id) => num(st[id].attributes.temperature)).filter(isFinite));
    const current = mean(live.map((id) => num(st[id].attributes.current_temperature)).filter(isFinite));
    const state = !live.length
      ? st[v.climate]?.state
      : live.some((id) => st[id].state === 'heat')
      ? 'heat'
      : live.every((id) => st[id].state === 'off')
      ? 'off'
      : st[live[0]].state;
    const heating = live.some((id) => {
      const x = st[id];
      const a = x.attributes.hvac_action;
      return a ? a === 'heating' : x.state === 'heat' && num(x.attributes.temperature) > num(x.attributes.current_temperature);
    });
    const mins = live.map((id) => num(st[id].attributes.min_temp)).filter(isFinite);
    const maxs = live.map((id) => num(st[id].attributes.max_temp)).filter(isFinite);
    return {
      ids, live, active, target, current, state, heating, batteries: this._batteryInfo(ids),
      min: mins.length ? Math.max(...mins) : NaN,
      max: maxs.length ? Math.min(...maxs) : NaN,
      step: Number(st[v.climate]?.attributes?.target_temp_step) || (isFahrenheit(this._hass) ? 1 : 0.5),
    };
  }

  // Lesbare Schriftfarbe (hell/dunkel) auf einer Hintergrundfarbe, auch für CSS-Variablen
  _ink(c) {
    if (this._inkTheme !== this._hass?.themes) {
      this._inkCache = {};
      this._inkTheme = this._hass?.themes;
    }
    this._inkCache = this._inkCache || {};
    const key = `${this._mode()}|${c}`;
    if (this._inkCache[key]) return this._inkCache[key];
    let out = '#fff';
    try {
      const span = document.createElement('span');
      span.style.color = c;
      span.style.display = 'none';
      this.shadowRoot.appendChild(span);
      const rgba = toRGBA(getComputedStyle(span).color);
      span.remove();
      if (rgba && (0.299 * rgba[0] + 0.587 * rgba[1] + 0.114 * rgba[2]) / 255 > 0.6) out = '#111';
    } catch (e) {
      /* Fallback: helle Schrift */
    }
    this._inkCache[key] = out;
    return out;
  }

  // Zustandsfarbe einer festen Funktion (aus dem ersten Slot dieses Typs), z. B. für die Popups
  _sc(type, key, def) {
    const slot = Object.values(effectiveSlots(this._config)).find((x) => x?.type === type);
    return stateColorOf(slot?.state_colors, key) || def;
  }

  // Ergebnis zwischenspeichern, solange sich die Abhängigkeiten (Objekt-Identität) nicht ändern
  _memo(name, deps, fn) {
    const c = (this._cache ||= {});
    const e = c[name];
    if (e && e.deps.length === deps.length && e.deps.every((d, i) => d === deps[i])) return e.val;
    const val = fn();
    c[name] = { deps, val };
    return val;
  }

  // Batteriesensor eines Thermostats (gleiches Gerät, Geräteklasse battery); wird bis zur nächsten Änderung der Entitätsliste gemerkt
  _findBattery(cid) {
    const hass = this._hass;
    const ents = hass?.entities;
    if (this._batCache?.ents !== ents) this._batCache = { ents, map: {} };
    const e = this._batCache.map[cid];
    const now = Date.now();
    if (e && (e.sensor ? hass.states[e.sensor] : now - e.t < 60000)) return e.sensor;
    const sensor = findBattery(hass, cid);
    this._batCache.map[cid] = { sensor, t: now };
    return sensor;
  }

  _batterySensorIds() {
    try {
      const ids = [...new Set([this._config.climate, ...[].concat(this._config.climates || [])])];
      return ids.map((id) => this._findBattery(id)).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  // Batteriesensor je Thermostat: Überschreibung (batteries[<climate>]) oder automatisch (gleiches Gerät, Geräteklasse battery)
  _batteryInfo(ids) {
    try {
      const hass = this._hass;
      const st = hass.states;
      const v = this._config;
      const list = [];
      ids.forEach((cid) => {
        const own = v.batteries?.[cid];
        const sensor = own && st[own] ? own : this._findBattery(cid);
        if (!sensor || !st[sensor]) return;
        const val = Number(st[sensor].state);
        list.push({ climate: cid, sensor, value: val, ok: isNum(st[sensor].state) && isFinite(val) });
      });
      const known = list.filter((b) => b.ok);
      let lowest = null;
      known.forEach((b) => {
        if (!lowest || b.value < lowest.value) lowest = b;
      });
      return { list, count: known.length, multi: known.length > 1, lowest, min: lowest ? lowest.value : NaN };
    } catch (e) {
      return { list: [], count: 0, multi: false, lowest: null, min: NaN };
    }
  }

  // Zustand des Tors: Text, Farbe, Warnstufe und Dauer seit dem Öffnen
  _garageInfo() {
    const v = this._config;
    const d = this._hass.states[v.door];
    if (!d) return null;
    const t = (k, x) => this._t(k, x);
    const s = d.state;
    const pos = isNum(d.attributes.current_position) ? Number(d.attributes.current_position) : null;
    const down = ['unavailable', 'unknown'].includes(s);
    const moving = s === 'opening' || s === 'closing';
    const closed = s === 'closed';
    const isOpen = !down && !moving && !closed;
    const mins = isOpen && d.last_changed ? (Date.now() - new Date(d.last_changed).getTime()) / 60000 : NaN;
    const warnAt = isNum(v.warn_after) ? Number(v.warn_after) : 15;
    const alertAt = isNum(v.alert_after) ? Number(v.alert_after) : 30;
    // Warnstufe: 0 = offen, 1 = lange offen, 2 = zu lange offen
    const level = !isOpen || isNaN(mins) ? 0 : alertAt > 0 && mins >= alertAt ? 2 : warnAt > 0 && mins >= warnAt ? 1 : 0;
    const doorCols = doorColorsOf(v);
    const pick = (key, def) => colorOf(doorCols[key]) || def;
    const color = down
      ? pick('offline', 'var(--hrc-muted)')
      : moving
      ? pick('moving', MOVING_COLOR)
      : closed
      ? pick('closed', OK_COLOR)
      : [pick('open', OPEN_COLOR), pick('warn', WARN_COLOR), pick('alert', ALERT_COLOR)][level];
    const label = down
      ? s === 'unavailable'
        ? t('unavail_short')
        : t('unknown_short')
      : s === 'opening'
      ? t('door_opening')
      : s === 'closing'
      ? t('door_closing')
      : closed
      ? t('closed')
      : t('open') + (pos != null && pos > 0 && pos < 100 ? ` · ${pos} %` : '');
    const sub = isOpen && !isNaN(mins) ? t('door_since', { t: fmtDuration(mins) }) : '';
    const icon = closed || down ? v.icon_door || DEFAULT_ICONS.icon_door : v.icon_door_open || DEFAULT_ICONS.icon_door_open;
    // Ring: Öffnungsgrad, wenn bekannt; sonst voller Ring in Statusfarbe
    const fill = (isOpen || moving) && pos != null ? Math.max(0.03, pos / 100) : 1;
    return { s, down, moving, closed, isOpen, level, color, label, sub, icon, fill };
  }


  // Service-Aufruf mit Fehlerbehandlung: Fehler landen in der Konsole und als Hinweis im Dashboard; onFail setzt die Anzeige zurück
  _call(domain, service, data, onFail) {
    const fail = (err) => {
      console.warn(this._t('log_failed', { d: domain, s: service }), err);
      try {
        if (onFail) onFail();
        this.dispatchEvent(
          new CustomEvent('hass-notification', { bubbles: true, composed: true, detail: { message: this._t('action_failed', { m: err?.message || String(err) }) } })
        );
      } catch (e) {
        /* Rückmeldung ist optional */
      }
    };
    try {
      const res = this._hass.callService(domain, service, data);
      if (res && typeof res.catch === 'function') res.catch(fail);
    } catch (err) {
      fail(err);
    }
  }

  _stepTemp(dir) {
    const hass = this._hass;
    const agg = this._climateAgg();
    if (!agg.active.length) return;
    const base = this._pend ? this._pend.val : agg.target;
    if (isNaN(base)) return;
    const step = agg.step;
    let nv = Math.round((base + dir * step) / step) * step;
    if (isFinite(agg.min)) nv = Math.max(agg.min, nv);
    if (isFinite(agg.max)) nv = Math.min(agg.max, nv);
    nv = Number(nv.toFixed(2));
    this._pend = { val: nv };
    this._sig = null;
    this._update();
    clearTimeout(this._tt);
    clearTimeout(this._pt);
    this._tt = setTimeout(() => {
      this._call('climate', 'set_temperature', { entity_id: agg.active, temperature: nv }, () => {
        clearTimeout(this._pt);
        this._pend = null;
        this._sig = null;
        this._update();
      });
      this._pt = setTimeout(() => {
        this._pend = null;
        this._sig = null;
        this._update();
      }, 8000);
    }, 700);
  }

  _toggleEntity(ent) {
    const hass = this._hass;
    const domain = String(ent).split('.')[0];
    if (domain === 'scene' || domain === 'script') {
      this._call('homeassistant', 'turn_on', { entity_id: ent });
    } else if (domain === 'button' || domain === 'input_button') {
      this._call(domain, 'press', { entity_id: ent });
    } else {
      this._call('homeassistant', 'toggle', { entity_id: ent });
    }
  }

  _act(action, entity) {
    const hass = this._hass;
    const cfg = this._config;
    if (!hass || !cfg) return;
    if (action === 'noop') return;
    if (['lights', 'switches', 'scenes', 'power', 'batteries', 'media', 'safety', 'covers', 'windows', 'motion', 'climates', 'door'].includes(action)) {
      this._setPopup(action);
      return;
    }
    if (action === 'temp-up' || action === 'temp-down') {
      this._stepTemp(action === 'temp-up' ? 1 : -1);
      return;
    }
    const ent = entity || cfg.climate || cfg.door;
    if (action === 'more-info') {
      this.dispatchEvent(
        new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: ent } })
      );
    } else if (action === 'mode') {
      const agg = this._climateAgg();
      this._call('climate', 'set_hvac_mode', {
        entity_id: agg.ids,
        hvac_mode: agg.state === 'heat' ? 'off' : 'heat',
      });
    } else if (action === 'toggle') {
      this._toggleEntity(ent);
    } else if (action === 'set-temp') {
      // Wert der Komfort-/Eco-Entität auf alle Thermostate des Raums übertragen
      const val = Number(hass.states[ent]?.state);
      if (!isNaN(val)) {
        const agg = this._climateAgg();
        this._call('climate', 'set_temperature', {
          entity_id: agg.live.length ? agg.live : [cfg.climate],
          hvac_mode: 'heat',
          temperature: val,
        });
      }
    }
  }

  _refs() {
    const v = this._config;
    const hass = this._hass;
    const st = hass.states;
    const ids = [
      v.climate, v.door, v.sensor_entity, ...[].concat(v.climates || []), v.temperature, v.humidity, v.outdoor_temperature, ...Object.values(v.batteries || {}), ...this._batterySensorIds(), v.vent, v.schedule, v.schedule_enabled, v.comfort, v.eco,
      ...[].concat(v.window || []),
      ...[].concat(v.cover || []),
      ...[].concat(v.motion || []),
      ...Object.keys(GROUP_DEFS).flatMap((tp) => (this._slotOf(tp) || (tp === 'power' && v.mode === 'sensor' && v.sensor_preset === 'power') ? this._groupRefs(tp) : [])),
      ...Object.values(effectiveSlots(v)).map((s) => s && s.entity),
    ];
    return [hass.areas, hass.entities, hass.devices, sysTempUnit(hass), this._labelsReady, this._pend ? this._pend.val : null, this._lang(),
      ...ids.map((id) => (id ? st[id] : undefined))];
  }

  // Versorgt <ha-state-icon>-Elemente mit hass und Zustand (die Elemente bekommen ihre Daten nur als Eigenschaften)
  _applyStateIcons() {
    const card = this.shadowRoot.getElementById('card');
    card.querySelectorAll('ha-state-icon[data-ent]').forEach((el) => {
      const so = this._hass.states[el.dataset.ent];
      if (el.hass !== this._hass) el.hass = this._hass;
      if (el.stateObj !== so) el.stateObj = so;
    });
  }

  // Kartenstil (Radius, Rahmen, Hintergrund, Weichzeichnung, Schatten) als CSS-Variablen; nur bei neuer Konfiguration
  _applyCardStyle() {
    const c = this._config;
    if (this._styleCfg === c) return;
    this._styleCfg = c;
    const set = (k, v) => (v === null ? this.style.removeProperty(k) : this.style.setProperty(k, v));
    const num = (x, lo, hi) => (isNum(x) ? Math.min(hi, Math.max(lo, Number(x))) : null);
    const radius = num(c.card_radius, 0, 50);
    const bw = num(c.card_border_width, 0, 8);
    const alpha = num(c.card_opacity, 0, 100);
    const blur = num(c.card_blur, 0, 40);
    const bg = colorOf(c.card_background);
    set('--hrc-radius', radius === null ? null : `${radius}px`);
    set('--hrc-border-w', bw === null ? null : `${bw}px`);
    set('--hrc-border-c', colorOf(c.card_border_color));
    set('--hrc-bg-base', bg);
    set('--hrc-dlg-bg', bg);
    set('--hrc-bg', alpha === null || alpha >= 100 ? null : `color-mix(in srgb, var(--hrc-bg-base) ${alpha}%, transparent)`);
    set('--hrc-blur', blur ? `blur(${blur}px)` : null);
    set('--hrc-shadow', c.card_shadow === false ? 'none' : null);
    // Hintergrundbild: nur lokale Pfade (/local/, /media/, /api/image/); darüber Abdunklung und Hintergrundfarbe als Filter
    const img = typeof c.card_image === 'string' ? c.card_image.trim() : '';
    const okImg = /^\/(local|media|api\/image)\/[\w\-./%~]+$/.test(img) && !img.includes('..');
    if (okImg) {
      const dim = num(c.card_image_dim, 0, 90) ?? 30;
      const tint = alpha === null ? 'transparent' : `color-mix(in srgb, var(--hrc-bg-base) ${alpha}%, transparent)`;
      set('--hrc-img', `linear-gradient(${tint}, ${tint}), linear-gradient(rgba(0,0,0,${dim / 100}), rgba(0,0,0,${dim / 100})), url("${img}")`);
      set('--hrc-img-size', c.card_image_size === 'contain' ? 'contain' : 'cover');
      const pos = { center: 'center', top: 'top', bottom: 'bottom', left: 'left', right: 'right', top_left: 'top left', top_right: 'top right', bottom_left: 'bottom left', bottom_right: 'bottom right' };
      set('--hrc-img-pos', pos[c.card_image_position] || null);
      set('--hrc-bg', 'var(--hrc-bg-base)');
    } else {
      ['--hrc-img', '--hrc-img-size', '--hrc-img-pos'].forEach((k) => set(k, null));
    }
    // Schrift: Schrift-Stapel aus FONT_STACKS oder eigener Name (Zeichen, die CSS verändern könnten, werden entfernt); „theme“ = Schrift des Dashboards
    const custom = typeof c.font_custom === 'string' ? c.font_custom.replace(/[^\p{L}\p{N}\s,'"-]/gu, '').trim() : '';
    set('--hrc-font', FONT_STACKS[c.font] || (c.font === 'custom' && custom ? `${custom}, sans-serif` : null));
  }

  _update() {
    if (!this._config || !this._hass) return;
    const design = this._mode();
    this.setAttribute('design', design);
    // Übergangszeit: alte card-mod-Selektoren auf [mode] weiter bedienen
    this.setAttribute('mode', design);
    this.style.setProperty('--acc', this._accent());
    this._applyCardStyle();
    const refs = this._refs();
    const same = this._sig && refs.length === this._sig.length && refs.every((r, i) => r === this._sig[i]);
    if (!same) {
      this._sig = refs;
      const html = this._render();
      if (html !== this._last) {
        this._last = html;
        const card = this.shadowRoot.getElementById('card');
        this._keepFocus(card, '[data-tap]', () => {
          card.innerHTML = html;
          this._focusable(card, '[data-tap]');
        });
      }
      this._applyStateIcons();
    }
    if (this._popup) this._renderPopup();
  }

  // Raumtemperatur wie auf der Karte: Thermostat(e), mit mehreren Thermostaten bevorzugt der Temperatursensor
  _roomTemp() {
    const v = this._config;
    const st = this._hass.states;
    const agg = this._climateAgg();
    let cur = isThermo(v) ? agg.current : NaN;
    if ((agg.ids.length > 1 || !isThermo(v)) && v.temperature && isNum(st[v.temperature]?.state)) cur = tempOf(this._hass, v.temperature);
    return cur;
  }

  // Läuft eine „offen seit“-Stufe? Dann braucht die Karte einen Takt, auch wenn sich kein Zustand ändert
  _timed() {
    if (['lights', 'switches', 'scenes', 'safety'].includes(this._popup)) return true; // Zeitangaben im Popup aktuell halten
    const st = this._hass.states;
    const c = this._config;
    const wi = windowInfo(c, this._hass, this._ids('window'));
    if (wi.open.length && (wi.staged || wi.ctx.role === 'stop')) return true;
    const coverOpen = this._ids('cover').some((id) => !['closed', 'unavailable', 'unknown'].includes(st[id].state) && st[id].attributes.current_position !== 0);
    return coverOpen && limitsOf(c, 'cover').some((x) => x > 0);
  }

  // Konfigurierte Entitäten eines Feldes (window / cover / motion), die im System existieren
  _ids(key) {
    const st = this._hass.states;
    return [].concat(this._config[key] || []).filter((id) => id && st[id]);
  }

  _slotOf(type) {
    return Object.values(effectiveSlots(this._config)).find((x) => x && x.type === type);
  }

  _groupSpecs(type) {
    if (type === 'light') return this._lightLabelSpecs();
    return [].concat(this._config?.[GROUP_DEFS[type].labels] || []).filter(Boolean).map((id) => ({ id, name: this._labelById?.[id] || id }));
  }

  _computeGroups(type) {
    const hass = this._hass;
    const area = this._config?.light_area;
    const def = GROUP_DEFS[type];
    if (!hass || !area) return [];
    const name = (id) => hass.states[id]?.attributes?.friendly_name || id;
    const sort = (list) => list.sort((a, b) => name(a).localeCompare(name(b), this._lang()));
    const excluded = new Set(this._excludeIds(type));
    const all = Object.keys(hass.entities || {}).filter((id) => {
      if (!id.startsWith(def.domain) || (def.test && !def.test(hass.states[id]))) return false;
      const e = hass.entities[id];
      if (excluded.size && entLabels(hass, id).some((l) => excluded.has(l))) return false;
      return (e?.area_id || hass.devices?.[e?.device_id]?.area_id) === area;
    });
    const specs = this._groupSpecs(type);
    if (!specs.length) return [{ name: null, ids: sort(all) }];
    const used = new Set();
    const groups = [];
    specs.forEach((spec) => {
      const g = all.filter((id) => !used.has(id) && entLabels(hass, id).includes(spec.id));
      g.forEach((id) => used.add(id));
      if (g.length) groups.push({ name: spec.name, ids: sort(g) });
    });
    return groups;
  }

  // Entitäten der Gruppe im Raum, nach Labels gruppiert; die Suche läuft nur bei Änderungen an Registry oder Konfiguration
  _groups(type) {
    const hass = this._hass;
    if (!hass || !this._config?.light_area) return [];
    const groups = this._memo(`group:${type}`, [hass.entities, hass.devices, this._config, this._labelsReady, this._lang()], () => this._computeGroups(type));
    const st = hass.states;
    return groups.map((g) => ({ name: g.name, ids: g.ids.filter((id) => st[id]) })).filter((g) => g.ids.length);
  }

  _groupIds(type) {
    return this._groups(type).flatMap((g) => g.ids);
  }

  // Zustandsobjekte, die ein Neuaufbau der Karte beachten muss (bei Szenen auch deren Entitäten)
  _groupRefs(type) {
    const st = this._hass.states;
    const ids = this._groupIds(type);
    return type === 'scene' ? [...ids, ...ids.flatMap((id) => [].concat(st[id]?.attributes?.entity_id || []))] : ids;
  }

  // Der Zustand einer Szene ist der Zeitpunkt der letzten Aktivierung. Aktiv = zuletzt aktivierte Szene, deren Entitäten sich seitdem nicht mehr geändert haben.
  _sceneInfo() {
    const st = this._hass.states;
    const ids = this._groupIds('scene');
    let active = null;
    let best = -Infinity;
    ids.forEach((id) => {
      const at = Date.parse(st[id].state);
      if (!isFinite(at) || at <= best) return;
      const members = [].concat(st[id].attributes?.entity_id || []).map((m) => st[m]).filter(Boolean);
      if (!members.length) return;
      if (members.some((m) => Date.parse(m.last_updated) > at + SCENE_GRACE_MS)) return;
      active = id;
      best = at;
    });
    return { ids, active };
  }

  // Leistung: Summe aller gültigen Werte in Watt (NaN, wenn kein Sensor einen Wert liefert)
  _powerInfo() {
    const st = this._hass.states;
    const ids = this._groupIds('power');
    const items = ids.map((id) => ({ id, w: toWatt(st[id]) })).filter((x) => isFinite(x.w));
    return { ids, items, total: items.length ? items.reduce((a, x) => a + x.w, 0) : NaN };
  }

  // Sensor-Modus: Messwert, Quelle und Anzeige des Rings (Leistung: Summe der Leistungssensoren des Raums)
  _sensorInfo() {
    const v = this._config;
    const st = this._hass.states;
    const lang = this._lang();
    const key = SENSOR_PRESETS[v.sensor_preset] ? v.sensor_preset : 'temperature';
    const id = { temperature: v.temperature, humidity: v.humidity, co2: v.sensor_entity, custom: v.sensor_entity }[key] || '';
    const e = id ? st[id] : null;
    const places = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', { maximumFractionDigits: d });
    let val = NaN;
    let num = '–';
    let unit = '';
    if (key === 'power') {
      val = this._powerInfo().total;
      [num, unit = ''] = fmtPower(val, 'auto', lang).split(' ');
    } else if (e && isNum(e.state)) {
      // Temperatur in der Systemeinheit (°C oder °F), damit Skala und Farben passen
      val = key === 'temperature' ? tempOf(this._hass, id) : Number(e.state);
      unit = key === 'temperature' ? sysTempUnit(this._hass) : e.attributes?.unit_of_measurement || '';
      num = key === 'temperature' ? fmt(val, lang) : places(val, key === 'custom' ? 1 : 0);
    }
    const name = key === 'custom' ? e?.attributes?.friendly_name || '' : this._t(`sensor_${key}`);
    return { key, P: SENSOR_PRESETS[key], id, e, val, ok: isFinite(val), num, unit, name };
  }

  // Batterien im Raum: Prozentwerte (nur Einheit %), niedrigster Stand und Zahl der Geräte unter der ersten Grenze der Batteriefarben
  _batteryGroupInfo() {
    const st = this._hass.states;
    const ids = this._groupIds('battery');
    const items = ids.map((id) => {
      const e = st[id];
      const ok = isNum(e.state) && [undefined, '%'].includes(e.attributes?.unit_of_measurement);
      return { id, ok, value: ok ? Number(e.state) : NaN };
    });
    const known = items.filter((x) => x.ok);
    const lowest = known.reduce((m, x) => (!m || x.value < m.value ? x : m), null);
    const weak = known.filter((x) => batteryHit(x.value, this._config)).length;
    return { ids, items, lowest, weak, min: lowest ? lowest.value : NaN };
  }


  // Popup einer Gruppe: Titel, Kopfzeile (Alle an/aus) und Zeilen
  _groupPopup(type, { t, st, fname, onOff }) {
    const def = GROUP_DEFS[type];
    const groups = this._groups(type);
    const sec = (g) => (g.name ? `<div class="sec">${esc(g.name)}</div>` : '');
    let head = '';
    let body = '';
    if (type === 'light' || type === 'switch') {
      head = `<button class="btn" data-pop="all-on" data-id="${type}">${t('all_on')}</button><button class="btn" data-pop="all-off" data-id="${type}">${t('all_off')}</button>`;
      const row = (id) => {
        const s = st[id];
        const on = s.state === 'on';
        const info = onOff(s, s.attributes.brightness != null ? Math.round(s.attributes.brightness / 2.55) + ' %' : '');
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}<div class="s">${esc(info)}</div></div>
          <div class="sw ${on ? 'on' : ''}" data-pop="toggle" data-id="${esc(id)}"></div></div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.map(row).join('')).join('');
    } else if (type === 'scene') {
      const info = this._sceneInfo();
      const actCol = this._sc('scene', 'active', 'var(--acc)');
      const row = (id) => {
        const s = st[id];
        const name = s.attributes?.friendly_name || id;
        const on = id === info.active;
        const at = Date.parse(s.state);
        const sub = s.state === 'unavailable' ? t('unavailable') : isFinite(at) ? t('scene_last', { t: fmtDuration((Date.now() - at) / 60000) }) : t('scene_never');
        return `<div class="row scn${on ? ' on' : ''}" data-pop="scene" data-id="${esc(id)}" title="${esc(name)}">
          <div class="n"><div class="nm">${esc(name)}</div><div class="s">${esc(sub)}</div></div>
          ${on ? `<div class="s" style="color:${actCol};margin:0;flex:none"><span class="dot" style="background:${actCol}"></span>${t('scene_active')}</div>` : ''}</div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.map(row).join('')).join('');
    } else if (type === 'power') {
      const pi = this._powerInfo();
      const unit = this._slotOf('power')?.unit;
      const lang = this._lang();
      const watts = new Map(pi.items.map((x) => [x.id, x.w]));
      const row = (id) => {
        const w = watts.get(id);
        const txt = isFinite(w) ? fmtPower(w, unit, lang) : st[id].state === 'unavailable' ? t('unavailable') : t('unknown');
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div><div class="s" style="margin:0;color:var(--hrc-text);white-space:nowrap">${esc(txt)}</div></div>`;
      };
      const byValue = (g) => g.ids.slice().sort((a, b) => (watts.has(b) ? watts.get(b) : -Infinity) - (watts.has(a) ? watts.get(a) : -Infinity));
      const total = pi.items.length ? `<div class="row"><div class="n" style="cursor:default;font-weight:600">${t('power_total')}</div><div class="s" style="margin:0;color:var(--hrc-text);font-weight:600;white-space:nowrap">${esc(fmtPower(pi.total, unit, lang))}</div></div>` : '';
      body = groups.length ? total + groups.map((g) => sec(g) + byValue(g).map(row).join('')).join('') : '';
    }
    if (type === 'safety') {
      const hass = this._hass;
      const cols = [this._sc('safety', 'alarm', ALERT_COLOR), this._sc('safety', 'ok', 'var(--hrc-muted)'), this._sc('safety', 'unknown', 'var(--hrc-muted)')];
      const lvl = (e) => (e.state === 'on' ? 0 : e.state === 'off' ? 1 : 2);
      const row = (id) => {
        const e = st[id];
        const l = lvl(e);
        let txt = l === 2 ? (e.state === 'unavailable' ? t('unavailable') : t('unknown')) : hass.formatEntityState ? hass.formatEntityState(e) : e.state;
        if (l === 0 && isFinite(minsSince(e))) txt += ` · ${t('door_since', { t: fmtDuration(minsSince(e)) })}`;
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${cols[l]};margin:0"><span class="dot" style="background:${cols[l]}"></span>${esc(txt)}</div></div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.slice().sort((a, b) => lvl(st[a]) - lvl(st[b])).map(row).join('')).join('');
    }
    if (type === 'media') {
      const hass = this._hass;
      const playing = (s) => ['playing', 'buffering'].includes(s.state);
      head = `<button class="btn" data-pop="media-pause-all">${t('media_pause_all')}</button>`;
      const row = (id) => {
        const s = st[id];
        const a = s.attributes || {};
        const feat = a.supported_features || 0;
        const live = !['off', 'unavailable', 'unknown'].includes(s.state);
        const stateTxt = hass.formatEntityState ? hass.formatEntityState(s) : s.state;
        const track = [a.media_artist, a.media_title].filter(Boolean).join(' – ');
        const sub = live && track && ['playing', 'buffering', 'paused'].includes(s.state) ? `${stateTxt} · ${track}` : stateTxt;
        const btn = (act, icon, key) => `<button class="ib" data-pop="${act}" data-id="${esc(id)}" title="${esc(t(key))}" aria-label="${esc(t(key))}">${icoPx(icon, 18, 'currentColor')}</button>`;
        const ctrl = live
          ? [
              feat & 16 ? btn('media-prev', 'mdi:skip-previous', 'media_prev') : '',
              feat & (1 | 16384) ? btn('media-toggle', playing(s) ? 'mdi:pause' : 'mdi:play', playing(s) ? 'media_pause' : 'media_play') : '',
              feat & 32 ? btn('media-next', 'mdi:skip-next', 'media_next') : '',
            ].join('')
          : '';
        const vol = a.volume_level;
        const slider =
          live && feat & 4 && isNum(vol)
            ? `<input class="rng" type="range" min="0" max="100" value="${Math.round(Number(vol) * 100)}" data-vol="${esc(id)}" aria-label="${esc(t('media_volume'))}">`
            : '';
        const name = a.friendly_name || id;
        return `<div class="row med"><div class="n" data-pop="info" data-id="${esc(id)}" title="${esc(name)}"><div class="nm">${esc(name)}</div><div class="s">${esc(sub)}</div></div>
          ${ctrl ? `<div class="ibs">${ctrl}</div>` : ''}${slider}</div>`;
      };
      const rank = (id) => ['playing', 'buffering', 'paused', 'on'].indexOf(st[id].state) + 1 || 9;
      body = groups.map((g) => sec(g) + g.ids.slice().sort((a, b) => rank(a) - rank(b)).map(row).join('')).join('');
    }
    if (type === 'battery') {
      const bi = this._batteryGroupInfo();
      const vals = new Map(bi.items.map((x) => [x.id, x]));
      const rank = (id) => (vals.get(id)?.ok ? vals.get(id).value : Infinity);
      const row = (id) => {
        const x = vals.get(id);
        const col = x.ok ? batteryColor(x.value, this._config) : 'var(--hrc-muted)';
        const raw = isNum(st[id].state) ? `${st[id].state} ${st[id].attributes?.unit_of_measurement || ''}`.trim() : '';
        const txt = x.ok ? `${Math.round(x.value)} %` : raw || (st[id].state === 'unavailable' ? t('unavailable') : t('unknown'));
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${col};margin:0;display:flex;align-items:center;gap:4px;white-space:nowrap">${icoPx(batteryIcon(x.value), 16, col)}${esc(txt)}</div></div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.slice().sort((a, b) => rank(a) - rank(b)).map(row).join('')).join('');
    }
    if (!body) {
      const labelTxt = this._groupSpecs(type).map((x) => x.name).join(' / ');
      body = `<div class="empty">${labelTxt ? t(def.noneLabels, { l: esc(labelTxt) }) : t(def.none)}</div>`;
      head = '';
    }
    return { title: t(def.title), head, body };
  }

  // Bedienelemente per Tab erreichbar machen; der Fokus bleibt beim Neuaufbau am selben Element
  _focusable(root, selector) {
    root.querySelectorAll(selector).forEach((el) => {
      el.tabIndex = 0;
      if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    });
  }

  _keepFocus(root, selector, replace) {
    const index = [...root.querySelectorAll(selector)].indexOf(this.shadowRoot.activeElement);
    replace();
    if (index >= 0) root.querySelectorAll(selector)[index]?.focus?.();
  }

  _setPopup(kind) {
    this._popup = kind || false;
    const ov = this.shadowRoot.getElementById('overlay');
    ov.hidden = !kind;
    if (kind && !this._opener) this._opener = this.shadowRoot.activeElement;
    if (kind) {
      // Im Theme-Design: deckende Popup-Farbe aus dem Theme berechnen
      if (this._mode() === 'theme' && !colorOf(this._config?.card_background)) {
        try {
          ov.style.setProperty('--hrc-dlg-bg', opaqueThemeBg(this));
        } catch (e) {
          /* Fallback: CSS-Variable des Themes */
        }
      } else {
        ov.style.removeProperty('--hrc-dlg-bg');
      }
      this._renderPopup();
      ov.querySelector('[data-pop="close"]')?.focus();
    } else {
      this._armed = false;
      ov.innerHTML = '';
      ov._html = null;
      this._opener?.focus?.();
      this._opener = null;
    }
  }

  _renderPopup() {
    if (this._drag) return;
    const hass = this._hass;
    const st = hass.states;
    const kind = this._popup;
    const t = (k, v) => this._t(k, v);
    const area = hass.areas?.[this._config.light_area];
    const room = this._config.room_name || area?.name || '';
    const fname = (id) => esc(st[id]?.attributes?.friendly_name || id);
    // Zustand an/aus mit Dauer („An seit 12 min“); extra = zusätzlicher Wert (z. B. Helligkeit)
    const onOff = (s, extra = '') => {
      if (s.state === 'unavailable') return t('unavailable');
      const on = s.state === 'on';
      const m = minsSince(s);
      const base = isFinite(m) ? t(on ? 'since_on' : 'since_off', { t: fmtDuration(m) }) : on ? t('on_s') : t('off_s');
      return base + (on && extra ? ` · ${extra}` : '');
    };
    let title = '';
    let head = '';
    let body = '';

    if (GROUP_BY_POPUP[kind]) {
      ({ title, head, body } = this._groupPopup(GROUP_BY_POPUP[kind], { t, st, fname, onOff }));
    } else if (kind === 'covers') {
      title = t('shading');
      head = `<button class="btn" data-pop="covers-open">${t('all_up')}</button><button class="btn" data-pop="covers-close">${t('all_down')}</button>`;
      const row = (id) => {
        const s = st[id];
        const pos = s.attributes.current_position;
        const tilt = s.attributes.current_tilt_position;
        const tiltRow =
          ((Number(s.attributes.supported_features) || 0) & 128) && isNum(tilt)
            ? `<div class="tilt"><span>${t('tilt')}</span><input class="rng" type="range" min="0" max="100" value="${Math.round(Number(tilt))}" data-tilt="${esc(id)}" aria-label="${esc(t('tilt') + ' ' + (s.attributes.friendly_name || id))}"></div>`
            : '';
        const feat = s.attributes.supported_features || 0;
        let info = t('c_unknown');
        if (s.state === 'opening') info = t('opening');
        else if (s.state === 'closing') info = t('closing');
        else if (s.state === 'unavailable') info = t('unavailable');
        else if (s.state === 'closed' || pos === 0) info = t('c_closed');
        else if (pos != null) info = t('pct_open', { n: pos });
        else if (s.state === 'open') info = t('c_open');
        const slider =
          pos != null && (feat & 4)
            ? `<input class="rng" type="range" min="0" max="100" value="${pos}" data-pos="${esc(id)}" aria-label="${esc(st[id]?.attributes?.friendly_name || id)}">`
            : '';
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}<div class="s">${info}</div></div>
          <div class="ibs">
            <button class="ib" data-pop="cover-open" data-id="${esc(id)}">${icoPx('mdi:arrow-up', 18, 'currentColor')}</button>
            <button class="ib" data-pop="cover-stop" data-id="${esc(id)}">${icoPx('mdi:stop', 18, 'currentColor')}</button>
            <button class="ib" data-pop="cover-close" data-id="${esc(id)}">${icoPx('mdi:arrow-down', 18, 'currentColor')}</button>
          </div>${slider}${tiltRow}</div>`;
      };
      body = this._ids('cover').map(row).join('') || `<div class="empty">${t('no_covers')}</div>`;
    } else if (kind === 'windows') {
      title = t('windows');
      const wInfo = windowInfo(this._config, hass, this._ids('window'));
      const { wW, wA, ctx: ctxW } = wInfo;
      const row = (id) => {
        const s = st[id].state;
        const mins = s === 'on' ? minsSince(st[id]) : NaN;
        const lvl = windowLevel(mins, wW, wA, ctxW);
        const openCol = [this._sc('window', 'open', wW > 0 || wA > 0 || ctxW.role === 'go' ? OPEN_COLOR : ALERT_COLOR), this._sc('window', 'warn', WARN_COLOR), this._sc('window', 'alert', ALERT_COLOR)][lvl];
        const [txt, col] =
          s === 'on'
            ? [t('open') + (isFinite(mins) ? ` · ${t('door_since', { t: fmtDuration(mins) })}` : ''), openCol]
            : s === 'off'
            ? [t('closed'), this._sc('window', 'closed', OK_COLOR)]
            : [t('unknown'), this._sc('window', 'unknown', 'var(--hrc-muted)')];
        // Symbol je Sensorklasse: Tür, Fenster (eigene Icons aus der Konfiguration) oder allgemeine Öffnung
        const cls = st[id].attributes?.device_class;
        const cc = this._config;
        const isOn = s === 'on';
        const icon =
          cls === 'door'
            ? isOn ? 'mdi:door-open' : 'mdi:door-closed'
            : cls === 'opening'
            ? isOn ? 'mdi:square-rounded-outline' : 'mdi:square-rounded'
            : isOn ? cc.icon_window_open || DEFAULT_ICONS.icon_window_open : cc.icon_window || DEFAULT_ICONS.icon_window;
        return `<div class="row"><span style="display:flex">${icoPx(icon, 22, col)}</span><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${txt}</div></div>`;
      };
      // Außentemperatur im Vergleich zum Raum (nur Thermostat-Modus mit Außensensor)
      let outRow = '';
      const cfgW = this._config;
      if (cfgW.mode !== 'garage' && cfgW.outdoor_temperature && isNum(st[cfgW.outdoor_temperature]?.state)) {
        const out = tempOf(hass, cfgW.outdoor_temperature);
        const room = this._roomTemp();
        if (isFinite(room)) {
          const d = room - out;
          const r = windowRiskFor(cfgW, hass, room, wInfo);
          const col = r ? colorOf(cfgW.risk_colors?.[r.kind]) || RISK_VARS[r.kind] : 'var(--hrc-muted)';
          const dd = fmtK(Math.abs(d), this._lang());
          const o = fmtK(out, this._lang());
          const txt = Math.abs(d) < (isFahrenheit(hass) ? 0.9 : 0.5) ? t('out_same', { o }) : d > 0 ? t('out_colder', { o, d: dd, k: diffUnit(hass) }) : t('out_warmer', { o, d: dd, k: diffUnit(hass) });
          outRow = `<div class="row"><div class="n">${t('outdoor')}</div>
            <div class="s" style="color:${col};margin:0">${icoPx(r ? riskIcon(cfgW, r.kind) : 'mdi:thermometer', 16, col)}&nbsp;${txt}</div></div>`;
        }
      }
      body = outRow + (this._ids('window').map(row).join('') || `<div class="empty">${t('no_windows')}</div>`);
    } else if (kind === 'door') {
      title = t('door_title');
      const g = this._garageInfo();
      if (g) {
        const armed = !!this._armed;
        body = `<div style="text-align:center;padding:8px 0 4px">${icoPx(g.icon, 72, g.color)}
          <div style="font-size:20px;font-weight:600;color:${g.color}">${esc(g.label)}</div>
          <div class="s">${esc(g.sub)}</div></div>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn big${armed ? ' arm' : ''}" data-pop="door-open" ${g.down ? 'disabled' : ''}>${armed ? t('door_confirm') : t('door_btn_open')}</button>
            <button class="btn big" data-pop="door-stop" ${g.down ? 'disabled' : ''}>${t('door_btn_stop')}</button>
            <button class="btn big" data-pop="door-close" ${g.down ? 'disabled' : ''}>${t('door_btn_close')}</button>
          </div>
          <div class="row" style="margin-top:12px"><div class="n" data-pop="info" data-id="${esc(this._config.door)}">${fname(this._config.door)}</div></div>`;
      }
    } else if (kind === 'climates') {
      title = t('climates');
      const lang = this._lang();
      const f1 = (x) => (isNaN(x) ? '–' : fmt(x, lang) + '°');
      const bats = this._climateAgg().batteries.list;
      const row = (id) => {
        const b = bats.find((x) => x.climate === id);
        const bc = b && b.ok ? batteryColor(b.value, this._config) : 'var(--hrc-muted)';
        const batHtml = b
          ? `<div class="s" data-pop="info" data-id="${esc(b.sensor)}" style="color:${bc};margin:0;display:flex;align-items:center;gap:4px;cursor:pointer">${icoPx(batteryIcon(b.ok ? b.value : NaN), 16, bc)}${b.ok ? b.value.toFixed(0) + ' %' : t('unavailable')}</div>`
          : '';
        const s = st[id];
        const a = s.attributes;
        const down = ['unavailable', 'unknown'].includes(s.state);
        const heating = a.hvac_action ? a.hvac_action === 'heating' : false;
        const status = down
          ? t('unavailable')
          : s.state === 'off'
          ? t('off')
          : heating
          ? t('heating')
          : s.state === 'heat'
          ? t('ready')
          : s.state;
        const col = down
          ? this._sc('mode', 'offline', ALERT_COLOR)
          : s.state === 'off'
          ? this._sc('mode', 'off', 'var(--hrc-muted)')
          : heating
          ? this._sc('mode', 'heating', ALERT_COLOR)
          : s.state === 'heat'
          ? this._sc('mode', 'ready', HEAT_COLOR)
          : OK_COLOR;
        const nums =
          s.state === 'off' || down
            ? ''
            : `${t('t_now')} ${f1(Number(a.current_temperature))} · ${t('t_set')} ${f1(Number(a.temperature))}`;
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}<div class="s">${nums}</div></div>
          ${batHtml}<div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${esc(status)}</div></div>`;
      };
      body = this._climateAgg().ids.map(row).join('');
    } else if (kind === 'motion') {
      title = t('motion');
      const row = (id) => {
        const s = st[id].state;
        const [txt, col] =
          s === 'on'
            ? [t('detected'), this._sc('presence', 'active', OK_COLOR)]
            : s === 'off'
            ? [t('clear'), this._sc('presence', 'idle', 'var(--hrc-muted)')]
            : [t('unknown'), this._sc('presence', 'unknown', 'var(--hrc-muted)')];
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${txt}</div></div>`;
      };
      body = this._ids('motion').map(row).join('') || `<div class="empty">${t('no_motion')}</div>`;
    }

    const html = `<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
      <div class="dh"><div class="t" id="dlg-title">${esc(room)}${room ? ' · ' : ''}${title}</div>${head}
        <button class="btn" data-pop="close" aria-label="${t('close')}">✕</button></div>${body}</div>`;
    const ov = this.shadowRoot.getElementById('overlay');
    if (ov._html !== html) {
      ov._html = html;
      this._keepFocus(ov, '[data-pop]', () => {
        ov.innerHTML = html;
        this._focusable(ov, '[data-pop]:not(button)');
        ov.querySelectorAll('[data-pop="toggle"]').forEach((el) => {
          el.setAttribute('role', 'switch');
          el.setAttribute('aria-checked', String(el.classList.contains('on')));
          el.setAttribute('aria-label', el.closest('.row')?.querySelector('.n')?.firstChild?.textContent || '');
        });
      });
    }
  }


  _render() {
    const v = this._config;
    const hass = this._hass;
    const st = hass.states;
    const lang = this._lang();
    const t_ = (k, vars) => this._t(k, vars);
    const f = (x) => fmt(x, lang);
    const garage = v.mode === 'garage';
    const noTherm = !isThermo(v);
    const c = st[v.climate];
    if (!c && !noTherm) return `<div class="err">${t_('missing')}${esc(v.climate)}</div>`;

    // Alle Thermostate des Raums zusammenfassen (bei nur einem Thermostat identisch zu dessen Werten)
    const agg = this._climateAgg();
    const multi = agg.ids.length > 1;
    const cstate = agg.state;
    if (this._pend && Math.abs(agg.target - this._pend.val) < 0.001) this._pend = null;
    const t = this._pend ? this._pend.val : agg.target;
    let cur = noTherm ? NaN : agg.current;
    // Mit mehreren Thermostaten ist ein eigener Temperatursensor die genauere Raumtemperatur
    if ((multi || noTherm) && v.temperature && isNum(st[v.temperature]?.state)) cur = tempOf(hass, v.temperature);
    const area = hass.areas?.[v.light_area];

    const ACC = 'var(--acc)';
    const TXT = 'var(--hrc-text)';
    const T2 = 'var(--hrc-text2)';
    const T3 = 'var(--hrc-text3)';
    const MUT = 'var(--hrc-muted)';

    // Zustand ohne Solltemperatur: Aus / nicht verfügbar / unbekannt
    const isOff = cstate === 'off';
    const isDown = !agg.live.length;
    const noTemp = isOff || isDown;
    const stateText = isOff
      ? t_('off')
      : cstate === 'unavailable'
      ? t_('unavail_short')
      : t_('unknown_short');

    // Einstellbare Größen und Icons
    const S = Number(v.icon_size) || DEFAULT_ICON_SIZE;
    const TS = Number(v.text_size) || DEFAULT_TEXT_SIZE;
    const ic = (key) => v[key] || DEFAULT_ICONS[key];
    const stackW = U(Math.max(52, Math.round(S * 1.6)));
    const stackSpan = `font-size:${U(TS)};line-height:${U(TS + 2)}`;
    // Ring und Mitte: Ringstärke (0 = ohne Ring), Größe der Mitte in Prozent, Zeile mit Temperatur und Luftfeuchte
    const RW = isNum(v.ring_width) ? Math.min(12, Math.max(0, Number(v.ring_width))) : 4;
    const CS = isNum(v.center_scale) ? Math.min(150, Math.max(50, Number(v.center_scale))) / 100 : 1;
    const cs = (n) => Math.round(n * CS * 10) / 10;
    const showSub = v.sub_row !== false;
    // Große Zahlen: Gewicht (Standard 600) und gleichbreite Ziffern, damit der Wert beim Wechsel nicht springt
    const VW = FONT_WEIGHTS.includes(Number(v.value_weight)) ? Number(v.value_weight) : 600;
    const NUMSTYLE = `font-weight:${VW};font-variant-numeric:tabular-nums`;
    // Symbolstil der Positionen: ohne Hintergrund, rund oder abgerundet. Das Symbol sitzt in einem Hintergrund aus einer blassen Version seiner Farbe.
    const IS = ['circle', 'rounded'].includes(v.icon_style) ? v.icon_style : 'none';
    const chipWrap = (inner, size, color) => {
      const D = Math.round(size * 1.2);
      const a = color === MUT ? 10 : 18;
      return `<span style="display:flex;align-items:center;justify-content:center;width:${U(D)};height:${U(D)};box-sizing:border-box;border-radius:${IS === 'circle' ? '50%' : U(Math.round(D * 0.3))};background:color-mix(in srgb, ${color} ${a}%, transparent);box-shadow:inset 0 0 0 ${U(1)} color-mix(in srgb, ${color} ${a + 14}%, transparent)">${inner}</span>`;
    };
    const slotIco = (name, size, color, extra = '') => (IS === 'none' ? ico(name, size, color, extra) : chipWrap(ico(name, Math.round(size * 0.68), color, extra), size, color));

    const showName = v.show_room_name !== false;
    const showIcon = v.show_room_icon !== false;
    const roomName = showName ? v.room_name || area?.name || '' : '';
    const roomIcon = v.room_icon || area?.icon || 'mdi:home';

    const badgeHtml = (n, bg, color = this._ink(bg)) =>
      `<span style="position:absolute;top:${U(-5)};right:${U(-11)};min-width:${U(16)};height:${U(16)};padding:0 ${U(2)};box-sizing:border-box;border-radius:999px;background:${bg};color:${color};font-size:${U(11)};line-height:${U(16)};text-align:center;font-weight:600">${n}</span>`;

    // Vorbereitete Daten für die Slot-Renderer
    const covers = this._ids('cover');
    const wins = this._ids('window');
    const motions = this._ids('motion');
    const hum = Number(st[v.humidity]?.state);
    // Schwächster Batteriestand aller Thermostate; Farbe und Icon folgen diesem Wert
    const bat = agg.batteries;
    const b = bat.min;
    const bOk = bat.count > 0;
    const bIcon = batteryIcon(b);
    const bCol = bOk ? batteryColor(b, v) : MUT;
    const bLow = bat.lowest && batteryHit(bat.lowest.value, v) ? st[bat.lowest.climate]?.attributes?.friendly_name || bat.lowest.climate : '';

    let mn = agg.min;
    let mx = agg.max;
    if (!isFinite(mn) || !isFinite(mx) || mx <= mn) {
      mn = tF(5, isFahrenheit(hass));
      mx = tF(30, isFahrenheit(hass));
    }
    const pct = Math.min(1, Math.max(0, ((isNaN(t) ? mn : t) - mn) / (mx - mn)));
    const heating = agg.heating;
    // Ringfarben je Zustand (Standard: Heizt = Heizfarbe, Bereit = Akzent, Aus = grau, Offline/unbekannt = Warnfarbe, gestrichelt)
    const rc = (k, def) => colorOf(v.ring_colors?.[k]) || def;
    const offlineCol = rc('offline', ALERT_COLOR);
    const ring = noTemp ? (isDown ? offlineCol : rc('off', MUT)) : heating ? rc('heating', HEAT_COLOR) : rc('ready', ACC);

    // Marker für die gemessene Temperatur auf dem Ring (Ring beginnt bei 135° und läuft 270° im Uhrzeigersinn)
    let marker = '';
    if (!noTemp && !isNaN(cur) && RW > 0) {
      const pc = Math.min(1, Math.max(0, (cur - mn) / (mx - mn)));
      const ang = ((135 + 270 * pc) * Math.PI) / 180;
      const mxp = (50 + 46 * Math.cos(ang)).toFixed(2);
      const myp = (50 + 46 * Math.sin(ang)).toFixed(2);
      marker = `<circle cx="${mxp}" cy="${myp}" r="${Math.max(2.5, RW * 0.75).toFixed(1)}" style="fill:${rc('marker', 'var(--hrc-text)')};stroke:var(--hrc-bg);stroke-width:1.2"/>`;
    }


    // ---------- Slot-Renderer (p = Positions-Style, s = Slot-Konfiguration, id = Slot-Name) ----------
    // Farbe eines Zustands: eigene Einstellung (state_colors) oder Standardfarbe der Funktion
    const sc = (s, key, def) => stateColorOf(s?.state_colors, key) || def;
    const glowOf = (c, a = 55) => `filter:drop-shadow(0 0 5px color-mix(in srgb, ${c} ${a}%, transparent));`;

    // Komfort-/Eco-Pill: Tippen setzt die Temperatur, langer Druck öffnet die Details zum Bearbeiten des Werts.
    // Die Pill, deren Wert zum aktuellen Sollwert passt, ist hervorgehoben.
    const pillAt = (id, icon, p) => {
      if (!id || !st[id]) return '';
      const val = Number(st[id].state);
      const label = isNaN(val) ? '–' : f(val) + '°';
      const on = !noTemp && isFinite(val) && isFinite(t) && Math.abs(t - val) < 0.05;
      return `<div class="abs cx" style="${p}">
        <div class="pill${on ? ' on' : ''}" data-tap="set-temp" data-entity="${esc(id)}" data-hold="more-info" role="button">${ico(icon, 17, ACC)}${label}</div></div>`;
    };
    // Plus-/Minus-Taste für die Solltemperatur (mit appearance.temp_buttons: false ausgeblendet)
    const tempBtnAt = (act, icon, label, p) =>
      v.temp_buttons !== false && !noTemp && !isNaN(t)
        ? `<div class="abs cx tb" data-tap="${act}" data-entity="${esc(v.climate)}" role="button" aria-label="${label}" style="${p}">${ico(icon, 22, T3)}</div>`
        : '';

    // Symbol einer Gruppe (Licht, Schalter, Szenen, Leistung): Icon, Farbe, optional Badge, Text oder Tooltip; Tippen öffnet das Popup
    const tileHtml = (p, o) => {
      const icon = `<div${o.blink ? ' class="blink"' : ''}${o.title ? ` title="${esc(o.title)}"` : ''} style="position:relative">${slotIco(o.icon, S, o.col, o.glow || '')}${o.badge || ''}</div>`;
      return `<div class="abs cx" data-tap="${GROUP_DEFS[o.type].popup}" data-entity="${esc(v.climate)}" role="button" aria-label="${t_(GROUP_DEFS[o.type].title)}" style="${p}">${
        o.text ? `<div class="stack" style="width:${stackW}">${icon}<span style="${stackSpan}">${esc(o.text)}</span></div>` : icon
      }</div>`;
    };
    const groupTile = (type, p, s) => {
      const ids = this._groupIds(type);
      if (type !== 'light' && !ids.length) return '';
      const o = { type };
      if (type === 'scene') {
        const info = this._sceneInfo();
        const on = !!info.active;
        Object.assign(o, {
          icon: on ? ic('icon_scene_active') : ic('icon_scene'),
          col: on ? sc(s, 'active', ACC) : sc(s, 'idle', MUT),
          title: on ? st[info.active].attributes?.friendly_name || info.active : '',
        });
        o.glow = on ? glowOf(o.col) : '';
      } else if (type === 'safety') {
        const alarms = ids.filter((id) => st[id].state === 'on');
        const known = ids.some((id) => ['on', 'off'].includes(st[id].state));
        const alarm = alarms.length > 0;
        o.icon = alarm ? ic('icon_safety_alarm') : ic('icon_safety');
        o.col = alarm ? sc(s, 'alarm', ALERT_COLOR) : known ? sc(s, 'ok', MUT) : sc(s, 'unknown', MUT);
        o.glow = alarm ? glowOf(o.col, 65) : '';
        o.blink = alarm;
        o.badge = alarm ? badgeHtml(alarms.length, o.col) : '';
        o.title = alarms.map((id) => st[id].attributes?.friendly_name || id).join(', ');
      } else if (type === 'media') {
        const list = ids.map((id) => st[id]);
        const playing = list.filter((e) => ['playing', 'buffering'].includes(e.state));
        const active = playing.length + (s.on_is_active === false ? 0 : list.filter((e) => e.state === 'on').length);
        const paused = list.some((e) => e.state === 'paused');
        const on = active > 0;
        o.icon = on || paused ? ic('icon_media') : ic('icon_media_off');
        o.col = on ? sc(s, 'playing', ACC) : paused ? sc(s, 'paused', OPEN_COLOR) : sc(s, 'idle', MUT);
        o.glow = on ? glowOf(o.col) : '';
        o.badge = active > 1 ? badgeHtml(active, o.col) : '';
        const a = (playing[0] || {}).attributes || {};
        o.title = [a.media_artist, a.media_title].filter(Boolean).join(' – ');
      } else if (type === 'battery') {
        const bi = this._batteryGroupInfo();
        const known = !!bi.lowest;
        const weak = bi.weak > 0;
        o.icon = batteryIcon(bi.min);
        o.col = known ? batteryColor(bi.min, v) : MUT;
        o.glow = weak ? glowOf(o.col) : '';
        o.badge = weak ? badgeHtml(bi.weak, o.col) : '';
        o.text = known ? `${Math.round(bi.min)}%` : '–';
        o.title = known ? st[bi.lowest.id]?.attributes?.friendly_name || bi.lowest.id : '';
      } else if (type === 'power') {
        const pi = this._powerInfo();
        const active = isFinite(pi.total) && Math.abs(pi.total) >= 1;
        const hit = slotRanges(s).filter((r) => pi.total >= r.above).sort((a, b) => b.above - a.above)[0];
        o.icon = ic('icon_power');
        o.col = active ? colorOf(hit?.color) || colorOf(s.color) || ACC : MUT;
        o.glow = active ? glowOf(o.col) : '';
        o.text = fmtPower(pi.total, s.unit, lang);
      } else {
        const n = ids.filter((id) => st[id]?.state === 'on').length;
        const on = n > 0;
        o.icon = on ? ic(`icon_${type}`) : ic(`icon_${type}_off`);
        o.col = on ? sc(s, 'on', type === 'light' ? LIGHT_COLOR : ACC) : sc(s, 'off', MUT);
        o.glow = on ? glowOf(o.col) : '';
        o.badge = on ? badgeHtml(n, o.col) : '';
      }
      return tileHtml(p, o);
    };

    const renderers = {
      // Raum: Icon + Name. Ohne Name wächst das Icon, ohne Icon wächst der Name.
      room: (p, s, id) => {
        if (!roomName && !showIcon) return '';
        const iconSize = roomName ? 22 : 34;
        const nameSize = showIcon ? 14 : 22;
        const inner = `<div style="display:flex;align-items:center;gap:${U(roomName ? 6 : 0)};color:${T2}">
             ${showIcon ? slotIco(roomIcon, iconSize, ACC) : ''}
             ${roomName ? `<span style="font-size:${U(nameSize)};font-weight:500;line-height:1;white-space:nowrap">${esc(roomName)}</span>` : ''}
           </div>`;
        // In der linken oberen Ecke linksbündig, an anderen Positionen zentriert
        return id === 'corner_tl'
          ? `<div class="abs px" style="left:6%;top:5%">${inner}</div>`
          : `<div class="abs px cx" style="${p}">${inner}</div>`;
      },

      comfort: (p) => pillAt(v.comfort, ic('icon_comfort'), p),
      eco: (p) => pillAt(v.eco, ic('icon_eco'), p),
      temp_down: (p) => tempBtnAt('temp-down', TEMP_SLOT_ICONS.temp_down, t_('colder'), p),
      temp_up: (p) => tempBtnAt('temp-up', TEMP_SLOT_ICONS.temp_up, t_('warmer'), p),

      light: (p, s) => groupTile('light', p, s),
      switch: (p, s) => groupTile('switch', p, s),
      scene: (p, s) => groupTile('scene', p, s),
      power: (p, s) => groupTile('power', p, s),
      battery: (p, s) => groupTile('battery', p, s),
      media: (p, s) => groupTile('media', p, s),
      safety: (p, s) => groupTile('safety', p, s),

      cover: (p, s) => {
        if (!covers.length) return '';
        const isClosed = (id) => st[id].state === 'closed' || st[id].attributes.current_position === 0;
        const known = covers.some((id) => !['unavailable', 'unknown'].includes(st[id].state));
        const moving = covers.filter((id) => ['opening', 'closing'].includes(st[id].state));
        const openIds = covers.filter((id) => !isClosed(id) && !['unavailable', 'unknown'].includes(st[id].state));
        let icon = ic('icon_cover');
        let coverLevel = 0;
        let col = sc(s, 'unknown', MUT);
        let glow = '';
        if (known) {
          if (moving.length) {
            icon = st[moving[0]].state === 'opening' ? 'mdi:arrow-up-box' : 'mdi:arrow-down-box';
            col = sc(s, 'moving', MOVING_COLOR);
          } else if (!openIds.length) {
            icon = ic('icon_cover');
            col = sc(s, 'closed', MUT);
          } else {
            icon = ic('icon_cover_open');
            // „Offen seit“ (nur wenn Stufen eingestellt sind): die am längsten offene Beschattung bestimmt die Stufe
            const [cW, cA] = limitsOf(v, 'cover');
            const cMins = Math.max(-1, ...openIds.map((id) => minsSince(st[id])).filter(isFinite));
            coverLevel = cMins >= 0 ? openLevel(cMins, cW, cA) : 0;
            col = [sc(s, 'open', OPEN_COLOR), sc(s, 'warn', WARN_COLOR), sc(s, 'alert', ALERT_COLOR)][coverLevel];
            glow = glowOf(col);
          }
        }
        const badge = covers.length > 1 && openIds.length ? badgeHtml(openIds.length, col) : '';
        return `<div class="abs cx" data-tap="covers" data-entity="${esc(v.climate)}" role="button" aria-label="${t_('shading')}" style="${p}">
        <div class="${coverLevel === 2 ? 'blink' : ''}" style="position:relative">${slotIco(icon, S, col, glow)}${badge}</div></div>`;
      },

      window: (p, s) => {
        if (!wins.length) return '';
        // „Offen seit“: das am längsten offene Fenster bestimmt die Stufe (ohne Stufen gilt sofort Rot und Blinken bei laufender Heizung)
        const wi = windowInfo(v, hass, wins);
        const { open, staged, mins: wMins, ctx: vctx, level: wLevel } = wi;
        const known = wins.some((id) => ['on', 'off'].includes(st[id].state));
        const icon = open.length ? ic('icon_window_open') : ic('icon_window');
        const openCol = [sc(s, 'open', staged || vctx.role === 'go' ? OPEN_COLOR : ALERT_COLOR), sc(s, 'warn', WARN_COLOR), sc(s, 'alert', ALERT_COLOR)][wLevel];
        const col = !known ? sc(s, 'unknown', MUT) : open.length ? openCol : sc(s, 'closed', OK_COLOR);
        const badge = wins.length > 1 && open.length ? badgeHtml(open.length, col) : '';
        const heatWarn = open.length > 0 && !noTherm && cstate !== 'off' && vctx.role !== 'go' && (!staged || wLevel === 2);
        // Sensor-Modus: ohne Heizungsinformation blinkt das Symbol, sobald die rote Zeitstufe erreicht ist
        const warn = heatWarn || (v.mode === 'sensor' && open.length > 0 && vctx.role !== 'go' && staged && wLevel === 2);
        // Außentemperatur: Schneeflocke (Raum kühlt aus) oder Flamme (Raum überhitzt), nur im Thermostat-Modus und nur nach Temperaturen
        const risk = windowRiskFor(v, hass, cur, wi);
        const riskCol = risk ? colorOf(v.risk_colors?.[risk.kind]) || RISK_VARS[risk.kind] : '';
        const riskBadge = risk
          ? `<span style="position:absolute;top:${U(-6)};left:${U(-12)};width:${U(18)};height:${U(18)};border-radius:50%;background:var(--hrc-bg);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 ${U(1)} ${riskCol}">${ico(riskIcon(v, risk.kind), 13, riskCol)}</span>`
          : '';
        const since = open.length && wMins >= 0 ? t_('window_since', { t: fmtDuration(wMins) }) : '';
        const riskTxt = risk ? t_(`risk_${risk.kind === 'heat' ? 'heat' : 'cold'}`, { o: `${fmtK(risk.out, lang)}°`, d: fmtK(Math.abs(risk.diff), lang), k: diffUnit(hass) }) : '';
        const ventTxt = open.length && vctx.role ? t_('window_vent', { r: vctx.text }) : '';
        const wTitle = [since || (heatWarn ? t_('window_warn') : ''), since && heatWarn ? t_('window_heat') : '', ventTxt, riskTxt].filter(Boolean).join(' – ');
        return `<div class="abs cx" data-tap="windows" data-entity="${esc(v.climate)}" role="button" aria-label="${t_('windows')}" style="${p}">
        <div class="${warn ? 'blink' : ''}" ${wTitle ? `title="${esc(wTitle)}"` : ''} style="position:relative">${slotIco(icon, S, col)}${badge}${riskBadge}</div></div>`;
      },

      // Bewegung / Präsenz: ein oder mehrere Melder.
      presence: (p, s) => {
        if (motions.length) {
          const active = motions.filter((id) => st[id].state === 'on');
          const known = motions.some((id) => ['on', 'off'].includes(st[id].state));
          const col = !known ? sc(s, 'unknown', MUT) : active.length ? sc(s, 'active', OK_COLOR) : sc(s, 'idle', MUT);
          const glow = active.length ? glowOf(col) : '';
          const badge = motions.length > 1 && active.length ? badgeHtml(active.length, col) : '';
          const tap = motions.length > 1 ? 'motion' : 'more-info';
          return `<div class="abs cx" data-tap="${tap}" data-entity="${esc(motions[0])}" role="button" aria-label="${t_('motion')}" style="${p}">
        <div style="position:relative">${slotIco(active.length ? ic('icon_presence') : ic('icon_presence_off'), S, col, glow)}${badge}</div></div>`;
        }
        return '';
      },

      // Heizmodus: Beschriftung zeigt, ob gerade geheizt wird (Heizt / Bereit), sonst den Modus
      mode: (p, s) => {
        let mIcon = ic('icon_mode_off');
        let mCol = isDown ? sc(s, 'offline', ALERT_COLOR) : sc(s, 'off', MUT);
        let mGlow = '';
        let mText = I18N[lang][cstate] || cstate;
        if (cstate === 'heat') {
          mIcon = ic('icon_mode');
          mCol = heating ? sc(s, 'heating', ALERT_COLOR) : sc(s, 'ready', HEAT_COLOR);
          mGlow = glowOf(mCol, 65);
          mText = heating ? t_('heating') : t_('ready');
        }
        return `<div class="abs cx" data-tap="mode" data-entity="${esc(v.climate)}" role="button" style="${p}">
      <div class="stack" style="width:${stackW}">${slotIco(mIcon, S, mCol, mGlow)}<span style="${stackSpan}">${esc(mText)}</span></div></div>`;
      },

      // Zeitplan: Tippen = Details des Zeitplans, langer Druck = Automation umschalten
      schedule: (p, s) => {
        if (!v.schedule_enabled) return '';
        const on = st[v.schedule_enabled]?.state === 'on';
        const schCol = on ? sc(s, 'on', ACC) : sc(s, 'off', MUT);
        const sch = st[v.schedule];
        const next = sch?.attributes?.next_event;
        let lbl = next
          ? new Date(next).toLocaleTimeString(hass.locale?.language || (lang === 'de' ? 'de-DE' : 'en-GB'), { hour: '2-digit', minute: '2-digit' })
          : '–';
        // Nächster Schritt: Zeitplan an -> danach Eco-Temperatur, Zeitplan aus -> danach Komfort-Temperatur
        if (next && sch) {
          const nextId = sch.state === 'on' ? v.eco : v.comfort;
          const nextVal = Number(st[nextId]?.state);
          if (nextId && st[nextId] && isFinite(nextVal)) {
            lbl += ` · ${Number.isInteger(nextVal) ? nextVal : f(nextVal)}°`;
          }
        }
        const detail = v.schedule && st[v.schedule] ? v.schedule : v.schedule_enabled;
        return `<div class="abs cx" data-tap="more-info" data-entity="${esc(detail)}"
          data-hold="toggle" data-hold-entity="${esc(v.schedule_enabled)}" style="${p}">
        <div class="stack" style="width:${stackW}">${slotIco(ic('icon_schedule'), S, schCol)}
          <span style="${stackSpan};color:${schCol}">${lbl}</span></div></div>`;
      },

      // Frei wählbare Entität (optional mit Warnfarben ab Schwellwerten)
      custom: (p, s) => {
        const id = s.entity;
        const e = id && st[id];
        if (!e) return '';
        const active = !INACTIVE_STATES.includes(e.state);
        // Farbe je Zustand (hat Vorrang), sonst Schwellwerte bei Zahlen, sonst Standardfarbe
        const stateCol = stateColorOf(s.state_colors, e.state);
        let base = stateCol || colorOf(s.color) || ACC;
        if (!stateCol && active && isNum(e.state)) {
          // Höchste passende Untergrenze gilt (inklusive); ohne eigene Farbe bleibt die Standardfarbe
          const val = Number(e.state);
          const hit = slotRanges(s)
            .filter((r) => val >= r.above)
            .sort((a, b) => b.above - a.above)[0];
          base = colorOf(hit?.color) || base;
        }
        const col = stateCol || (active ? base : MUT);
        const glow = stateCol || active ? `filter:drop-shadow(0 0 5px color-mix(in srgb, ${base} 55%, transparent));` : '';
        // Ohne eigenes Icon: das Icon, das Home Assistant selbst für die Entität nutzt
        const useStateIcon = !s.icon && !(!active && s.icon_off) && hasStateIcon();
        const iconHtml = useStateIcon
          ? IS === 'none' ? stateIco(id, S, col, glow) : chipWrap(stateIco(id, Math.round(S * 0.68), col, glow), S, col)
          : slotIco(slotIcon(v, s, hass, active), S, col, glow);
        let label = '';
        const mode = s.label || 'state';
        if (mode === 'state') {
          const unit = e.attributes.unit_of_measurement;
          label = hass.formatEntityState ? hass.formatEntityState(e) : `${e.state}${unit ? ' ' + unit : ''}`;
        } else if (mode === 'name') {
          label = e.attributes.friendly_name || id;
        } else if (mode === 'text') {
          label = s.label_text || '';
        }
        const tap = s.tap_action || 'more-info';
        const hold = s.hold_action || 'none';
        const tapAttr = tap === 'none' ? 'noop' : tap;
        const holdAttr = hold !== 'none' ? ` data-hold="${hold}" data-hold-entity="${esc(id)}"` : '';
        return `<div class="abs cx" data-tap="${tapAttr}" data-entity="${esc(id)}"${holdAttr} role="button" aria-label="${esc(e.attributes.friendly_name || id)}" style="${p}">
        <div class="stack" style="width:${stackW}">${iconHtml}${
          label ? `<span style="${stackSpan}">${esc(label)}</span>` : ''
        }</div></div>`;
      },
    };

    const slots = effectiveSlots(v);
    let slotsHtml = '';
    SLOT_IDS.forEach((id) => {
      const s = slots[id];
      if (!s || !s.type || s.type === 'none') return;
      if (noTherm && HEATING_SLOT_TYPES.includes(s.type)) return;
      const r = renderers[s.type];
      if (!r) return;
      const pos = SLOT_POS[id];
      // Große Symbol-Texte oder Symbole: untere Positionen nach oben schieben, damit Text nicht aus der Karte ragt (Standardwerte bleiben unverändert)
      const grow = ((S - DEFAULT_ICON_SIZE) * 1.2 + (TS - DEFAULT_TEXT_SIZE)) / 4;
      const lift = pos.y >= 80 && grow > 0 ? grow + 1.5 : 0;
      slotsHtml += r(`left:${pos.x}%;top:${Math.round((pos.y - lift) * 10) / 10}%`, s, id);
    });


    // Lüftungsempfehlung (optional, in jedem Modus): im Thermostat- und im Sensor-Modus unter dem Fenster-Symbol, im Garagen-Modus unter dem Status
    let vent = '';
    let ventInline = '';
    const ve = v.vent ? st[v.vent] : null;
    if (ve && ve.state !== 'unavailable' && ve.state !== 'unknown') {
      const txt = hass.formatEntityState ? hass.formatEntityState(ve) : ve.state;
      const vc = ventColor(v, ve) || T2;
      ventInline = `<div style="display:flex;align-items:center;gap:${U(4)};font-size:${U(TS + 1)};line-height:${U(TS + 3)};color:${vc};white-space:nowrap">${ico(ic('icon_vent'), TS + 4, vc)}${esc(txt)}</div>`;
      vent = `<div class="abs px cx" style="left:50%;top:30%">${ventInline}</div>`;
    }

    // Antippbare Bereiche im Ring: Batterie, Soll-/Ist-Temperatur, Luftfeuchtigkeit -> Details der jeweiligen Entität
    const hit = (entity, inner, style = '') =>
      `<span class="hit" data-tap="more-info" data-entity="${esc(entity)}" style="display:flex;align-items:center;padding:${U(3)} ${U(5)};${style}">${inner}</span>`;
    const tempEntity = v.temperature && st[v.temperature] ? v.temperature : v.climate;
    const humEntity = v.humidity && st[v.humidity] ? v.humidity : v.climate;
    const batEntity = bat.lowest ? bat.lowest.sensor : v.climate;

    // Große Anzeige in der Mitte: Solltemperatur oder Zustandstext (bei mehreren Thermostaten öffnet ein Tipp die Übersicht)
    const bigTap = multi ? 'climates' : 'more-info';
    const bigValue = noTemp
      ? `<span class="hit" data-tap="${bigTap}" data-entity="${esc(v.climate)}" style="font-size:${U(cs(isOff ? 40 : 28))};height:${U(cs(46))};display:flex;align-items:center;gap:${U(6)};${NUMSTYLE};color:${isDown ? offlineCol : MUT};line-height:1">${isDown ? ico('mdi:link-off', cs(26), offlineCol) : ''}${esc(stateText)}</span>`
      : `<span class="hit" data-tap="${bigTap}" data-entity="${esc(v.climate)}" style="font-size:${U(cs(46))};${NUMSTYLE};color:${this._pend ? ACC : TXT};line-height:1">${isNaN(t) ? '–' : f(t)}°</span>`;

    const fillCircle = noTemp
      ? ''
      : `<circle cx="50" cy="50" r="46" fill="none" style="stroke:${ring}" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="${(217 * pct).toFixed(1)} 290" transform="rotate(135 50 50)"/>`;

    const batCount = bat.multi ? `<span style="color:${T2}">&nbsp;· ${bat.count}</span>` : '';
    const batteryRow = `<span class="hit" data-tap="${bat.multi ? 'climates' : 'more-info'}" data-entity="${esc(batEntity)}"${
      bLow ? ` title="${esc(t_('battery_low', { n: bLow }))}"` : ''
    } style="display:flex;align-items:center;padding:${U(3)} ${U(5)};font-size:${U(cs(13))};color:${bCol};gap:${U(2)}">${ico(bIcon, cs(18), bCol)}${
      bOk ? b.toFixed(0) + '%' : '–'
    }${batCount}</span>`;
    // Farbbereiche für Temperatur und Luftfeuchte (ohne Einstellung: Standardfarbe)
    const tCol = numColor(cur, v.temp_ranges, v.temp_color) || T2;
    const hCol = numColor(hum, v.humidity_ranges, v.humidity_color) || T2;
    const tempPart = hit(
      tempEntity,
      `${ico(ic('icon_temp'), cs(18), tCol)}${isNaN(cur) ? '–' : f(cur)}°`,
      `gap:${U(3)};color:${tCol}`
    );
    const humPart = hit(
      humEntity,
      `${ico(ic('icon_humidity'), cs(18), hCol)}${isNaN(hum) ? '–' : hum.toFixed(0) + '%'}`,
      `gap:${U(3)};color:${hCol}`
    );

    // Garagentor-Modus: Tor als Statusanzeige in der Mitte (ohne Heizungs-Elemente)
    if (garage) {
      const g = this._garageInfo();
      if (!g) return `<div class="err">${t_('missing')}${esc(v.door)}</div>`;
      const hasT = !!(v.temperature && st[v.temperature]);
      const hasH = !!(v.humidity && st[v.humidity]);
      const pulse = g.moving || g.level === 2 ? 'class="blink"' : '';
      const arc = (217 * g.fill).toFixed(1);
      const gdial = `<div class="abs px cx" style="left:50%;top:6%;width:88%;aspect-ratio:1/1">
        <div style="position:relative;width:100%;height:100%">
          <svg viewBox="0 0 100 100" style="width:100%;height:100%;filter:drop-shadow(0 0 4px color-mix(in srgb, ${g.color} 50%, transparent))">
            <circle cx="50" cy="50" r="46" fill="none" style="stroke:var(--hrc-track)" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="217 290" transform="rotate(135 50 50)"/>
            <circle ${pulse} cx="50" cy="50" r="46" fill="none" style="stroke:${g.color}" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="${arc} 290" transform="rotate(135 50 50)"/>
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${U(2)};padding-bottom:2%">
            <span class="hit" data-tap="door" data-entity="${esc(v.door)}" role="button" aria-label="${t_('door_title')}" style="display:flex;flex-direction:column;align-items:center;gap:${U(2)};padding:${U(4)} ${U(16)}">
              <span class="${g.level === 2 ? 'blink' : ''}" style="display:flex">${ico(g.icon, cs(84), g.color, g.level || g.isOpen ? `filter:drop-shadow(0 0 6px color-mix(in srgb, ${g.color} 55%, transparent));` : '')}</span>
              <span style="font-size:${U(cs(26))};${NUMSTYLE};color:${g.color};line-height:1">${esc(g.label)}</span>
              <span style="font-size:${U(cs(14))};color:${T2};line-height:${U(16)};min-height:${U(16)}">${esc(g.sub)}</span>
            </span>
            ${ventInline}
            ${showSub && (hasT || hasH) ? `<span style="font-size:${U(cs(15))};color:${T2};display:flex;align-items:center;white-space:nowrap">${hasT ? tempPart : ''}${hasT && hasH ? `<span style="margin:0 ${U(1)}">·</span>` : ''}${hasH ? humPart : ''}</span>` : ''}
          </div></div></div>`;
      return gdial + slotsHtml;
    }

    // Sensor-Modus: ein Messwert im Ring (Farbe nach Farbbereichen, Fortschritt nach der Skala der Voreinstellung; Temperatur in °C oder °F)
    if (v.mode === 'sensor') {
      const si = this._sensorInfo();
      const F = isFahrenheit(hass);
      const sp = NUM_COLOR_SPECS[si.P.colors];
      const own = !!(v[sp.rangesKey] || v[sp.colorKey]);
      const pr = typeof sp.preset === 'function' ? sp.preset(v, F) : sp.preset;
      const col = (si.ok ? numColor(si.val, own ? v[sp.rangesKey] : pr?.ranges, own ? v[sp.colorKey] : pr?.base) || ACC : null) || MUT;
      const dMin = F && si.P.minF !== undefined ? si.P.minF : si.P.min;
      const dMax = F && si.P.maxF !== undefined ? si.P.maxF : si.P.max;
      let lo = isNum(v.sensor_min) ? Number(v.sensor_min) : dMin;
      let hi = isNum(v.sensor_max) ? Number(v.sensor_max) : dMax;
      if (!(hi > lo)) [lo, hi] = [dMin, dMax];
      const fill = si.ok ? Math.min(1, Math.max(0, (si.val - lo) / (hi - lo))) : 0;
      // Hinweis nur, wenn kein Wert da ist
      const hint = !si.e && si.key !== 'power' ? t_('sensor_pick') : si.key !== 'power' && !si.ok ? (si.e.state === 'unavailable' ? t_('unavail_short') : t_('unknown_short')) : '';
      const tap = si.key === 'power' ? 'data-tap="power"' : si.e ? `data-tap="more-info" data-entity="${esc(si.id)}"` : '';
      const hasT = si.key !== 'temperature' && !!(v.temperature && st[v.temperature]);
      const hasH = si.key !== 'humidity' && !!(v.humidity && st[v.humidity]);
      // Ist die Position unten in der Mitte belegt, rückt der Inhalt nach oben; mit Lüftungsempfehlung (sitzt wie im Thermostat-Modus unter dem Fenster-Symbol) nach unten.
      // Ist beides der Fall, werden Icon und Wert etwas kleiner, damit nichts überlappt. Die Gesamtgröße steuert appearance.center_scale.
      const lc = slots.lower_center;
      const lowerBusy = !!(lc && lc.type && lc.type !== 'none' && !HEATING_SLOT_TYPES.includes(lc.type));
      const crowded = lowerBusy && !!vent;
      const iconPx = v.sensor_icon === false ? 0 : cs(crowded ? 30 : 48);
      const valuePx = cs(crowded ? 40 : 46);
      const arc = (217 * fill).toFixed(1);
      return `<div class="abs px cx" style="left:50%;top:6%;width:88%;aspect-ratio:1/1">
        <div style="position:relative;width:100%;height:100%">
          <svg viewBox="0 0 100 100" style="width:100%;height:100%;${si.ok ? `filter:drop-shadow(0 0 4px color-mix(in srgb, ${col} 50%, transparent))` : ''}">
            <circle cx="50" cy="50" r="46" fill="none" style="stroke:var(--hrc-track)" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="217 290" transform="rotate(135 50 50)"/>
            ${fill > 0 ? `<circle cx="50" cy="50" r="46" fill="none" style="stroke:${col}" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="${arc} 290" transform="rotate(135 50 50)"/>` : ''}
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${U(2)};padding:${vent ? '9%' : '0'} 0 ${lowerBusy ? '14%' : '2%'}">
            <span class="hit" ${tap}${tap ? ' role="button"' : ''} aria-label="${esc(si.name)}" style="display:flex;flex-direction:column;align-items:center;gap:${U(2)};padding:${U(4)} ${U(16)}">
              ${iconPx > 0 ? ico(v.icon_sensor || si.P.icon, iconPx, col) : ''}
              <span style="display:flex;align-items:baseline;gap:${U(3)};color:${TXT};line-height:1"><span style="font-size:${U(valuePx)};${NUMSTYLE}">${esc(si.num)}</span>${si.unit ? `<span style="font-size:${U(Math.max(10, Math.round(valuePx * 0.4)))};color:${T2}">${esc(si.unit)}</span>` : ''}</span>
              ${hint ? `<span style="font-size:${U(14)};color:${T2};line-height:${U(16)}">${esc(hint)}</span>` : ''}
            </span>
            ${showSub && (hasT || hasH) ? `<span style="font-size:${U(cs(15))};color:${T2};display:flex;align-items:center;white-space:nowrap">${hasT ? tempPart : ''}${hasT && hasH ? `<span style="margin:0 ${U(1)}">·</span>` : ''}${hasH ? humPart : ''}</span>` : ''}
          </div></div></div>${slotsHtml}${vent}`;
    }

    const dial = `<div class="abs px cx" style="left:50%;top:6%;width:88%;aspect-ratio:1/1">
      <div style="position:relative;width:100%;height:100%">
        <svg viewBox="0 0 100 100" style="width:100%;height:100%;${noTemp ? '' : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${ring} 50%, transparent))`}">
          <circle cx="50" cy="50" r="46" fill="none" style="stroke:${noTemp ? (isDown ? offlineCol : rc('off', 'var(--hrc-track)')) : 'var(--hrc-track)'}" stroke-width="${RW}" stroke-linecap="${isDown ? 'butt' : 'round'}" stroke-dasharray="${isDown ? RING_DASHED : '217 290'}" transform="rotate(135 50 50)"/>
          ${fillCircle}
          ${marker}
        </svg>
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${U(1)};padding-bottom:2%">
          ${batteryRow}
          ${bigValue}
          ${showSub ? `<span style="font-size:${U(cs(15))};color:${T2};display:flex;align-items:center;white-space:nowrap">${tempPart}<span style="margin:0 ${U(1)}">·</span>${humPart}</span>` : ''}
        </div></div></div>`;

    return dial + slotsHtml + vent;
  }

  static getStubConfig(hass) {
    // Nur sinnvolle Werte: leere Felder und Standardwerte bleiben aus der Startkonfiguration
    const stub = Object.entries(roomStubConfig(hass)).filter(([k, v]) => v !== '' && v !== undefined && FORM_DEFAULTS[k] !== v);
    return toUser(Object.fromEntries(stub));
  }

  static getConfigElement() {
    return document.createElement('shfd-room-tile-card-editor');
  }
}


// Hilfetext der Label-Felder der Gruppen: leer = alle Entitäten des Bereichs, mit Labels nur diese
const groupHelp = (lang, what, tip = '') =>
  (lang === 'de'
    ? `Leer = alle ${what} des Bereichs. Mit Labels nur diese, im Popup nach Label gruppiert.`
    : `Empty = all ${what} of the area. With labels only these, grouped by label in the popup.`) + (tip ? ` ${tip}` : '');

const ED = {
  de: {
    labels: {
      room_name: 'Raumname', room_icon: 'Raum-Icon', light_area: 'Bereich (Raum)',
      show_room_name: 'Raumname anzeigen', show_room_icon: 'Raum-Icon anzeigen',
      area_filter: 'Nur Entitäten aus diesem Bereich anbieten', climate: 'Thermostat', thermostats: 'Thermostate',
      temperature: 'Temperatur',
      window: 'Fenster und Türen', humidity: 'Luftfeuchtigkeit', vent: 'Lüftungsempfehlung',
      motion: 'Bewegungs- / Präsenzmelder',
      schedule: 'Zeitplan (Anzeige)', schedule_enabled: 'Heizplan-Automation',
      comfort: 'Komfort-Temperatur', eco: 'Eco-Temperatur', cover: 'Rollläden / Beschattung',
      light_labels: 'Labels für Lichter', scene_labels: 'Labels für Szenen', switch_labels: 'Labels für Schalter', power_labels: 'Labels für Leistungssensoren', battery_labels: 'Labels für Batterien', media_labels: 'Labels für Mediaplayer', safety_labels: 'Labels für Melder', heat_label: 'Label für Heizung (Automation, Zeitplan, Sollwerte)',
      color_door_closed: 'Zu', color_door_open: 'Offen', color_door_warn: 'Lange offen (Orange-Stufe)', color_door_alert: 'Zu lange offen (Rot-Stufe)', color_door_moving: 'Fährt', color_door_offline: 'Offline',
      window_warn_after: 'Fenster/Türen: Orange nach (min)', window_alert_after: 'Fenster/Türen: Rot nach (min)',
      cover_warn_after: 'Beschattung: Orange nach (min)', cover_alert_after: 'Beschattung: Rot nach (min)',
      vent_aware: 'Lüftungsempfehlung berücksichtigen', outdoor_temperature: 'Außentemperatur', cold_diff: 'Kälte-Warnung ab Differenz (K)', heat_diff: 'Hitze-Warnung ab Differenz (K)', min_room_temp: 'Raum mindestens (°C)',
      mode: 'Modus', door: 'Tor', warn_after: 'Orange nach (min)', alert_after: 'Rot nach (min)', confirm_open: 'Öffnen bestätigen',
      icon_door: 'Icon (zu)', icon_door_open: 'Icon (offen)',
      design: 'Design', accent: 'Akzentfarbe', temp_buttons: 'Plus/Minus-Tasten für Solltemperatur', temp_buttons_on: 'Plus/Minus-Tasten (unter Darstellung einschalten)',
      sensor_preset: 'Voreinstellung', sensor_entity: 'Sensor', sensor_min: 'Skala von', sensor_max: 'Skala bis', sensor_icon: 'Icon im Ring anzeigen', icon_sensor: 'Icon (Ring)',
      icon_style: 'Symbolstil', font: 'Schrift', font_custom: 'Eigene Schrift', value_weight: 'Gewicht der großen Zahl', ring_width: 'Ringstärke', center_scale: 'Größe der Mitte', sub_row: 'Zeile mit Temperatur und Luftfeuchte',
      labels_exclude: 'Labels ausschließen (alle Gruppen)', group_include: 'Labels einschließen', group_exclude: 'Labels ausschließen',
      icon_size: 'Größe der Symbole', text_size: 'Größe der Symbol-Texte',
      icon_temp: 'Icon (Temperatur)', icon_humidity: 'Icon (Luftfeuchtigkeit)',
      icon_comfort: 'Icon (Komfort)', icon_eco: 'Icon (Eco)',
      card_border_color: 'Rahmenfarbe', card_image: 'Hintergrundbild', card_image_size: 'Bildgröße', card_image_position: 'Bildposition', card_image_dim: 'Abdunklung des Bildes', card_background: 'Hintergrundfarbe', card_radius: 'Eckenradius', card_border_width: 'Rahmenbreite', card_opacity: 'Deckkraft des Hintergrunds', card_blur: 'Weichzeichnung dahinter', card_shadow: 'Schatten und Leuchten',
      icon_vent: 'Icon (Lüftungsempfehlung)', icon_risk_cold: 'Icon (Kälte)', icon_risk_heat: 'Icon (Hitze)', icon_risk_low: 'Icon (Raum zu kalt)',
    },
    helpers: {
      labels_exclude: 'Entitäten mit diesen Labels erscheinen nirgends: nicht in den Gruppen und nicht in den Vorschlägen des Editors. Schlägt jedes Einschluss-Label.',
      group_exclude: 'Zusätzlich zu den globalen Ausschluss-Labels. Entitäten mit diesen Labels erscheinen hier nicht (Gruppe bzw. Vorschläge und Auswahl). Schlägt jedes Einschluss-Label.',
      pick_include: 'Leer = alle passenden Entitäten des Raums. Mit Labels nur diese als Vorschlag und in der Auswahl; bereits gewählte Entitäten bleiben.',
      sensor_preset: 'Legt Wert, Skala und Farben des Rings fest.',
      sensor_preset_power: 'Summe aller Leistungssensoren im Raum. Welche zählen, bestimmen Bereich und Labels unter „Labels“ im Block „Raum“.',
      sensor_min: 'Leer = Standard der Voreinstellung: Temperatur 16–32 °C (60–90 °F), Luftfeuchtigkeit 20–80 %, CO₂ 400–2000 ppm, Leistung 0–3000 W, eigener Sensor 0–100.',
      sensor_max_power: 'Höchster üblicher Verbrauch im Raum, bei dem der Ring voll ist (Standard 3000 W). Ohne eigene Farben beginnt Orange bei 80 %, Rot bei 100 % davon. Beispiele: 3000 W Wohnzimmer, 11000 W mit Wallbox oder Wärmepumpe.',
      icon_style: 'Hinterlegt die Symbole an den Positionen (auch das Raum-Symbol) mit einem runden oder abgerundeten Hintergrund in ihrer Farbe.',
      font: 'Schriften des Geräts. „Dashboard“ übernimmt die Schrift des Themes.',
      font_custom: 'Name einer Schrift, die im Dashboard geladen ist, z. B. Roboto Condensed.',
      value_weight: 'Dicke der großen Zahl. Je nach Schrift fehlen Zwischenstufen, dann wird die nächste genommen.',
      ring_width: 'Standard 4. 0 blendet den Ring aus.',
      center_scale: 'Skaliert Wert, Icon und Zeile in der Mitte, in allen Modi. Standard 100 %.',
      sub_row: 'Zeigt Temperatur und Luftfeuchte unter dem Wert.',
      card_image: 'Pfad zu einem Bild im Ordner www, z. B. /local/weihnachten/baum.jpg. Leer = kein Bild.',
      card_image_dim: 'Dunkelt das Bild ab, damit Werte lesbar bleiben. Standard 30 %.',
      card_radius: 'Leer = Standard (24 im dunklen Design, Radius des Themes im Theme-Design). 0 bis 50.',
      card_border_width: 'Leer = Standard (1). 0 blendet den Rahmen aus.',
      card_opacity: 'Unter 100 % scheint der Hintergrund durch. Das Popup bleibt deckend.',
      card_blur: 'Verwischt, was hinter der Karte liegt (Glas-Effekt). Wirkt nur mit Transparenz.',
      mode: 'Was im Zentrum der Karte steht.',
      door: 'Cover-Entität des Tors. Ein Tipp öffnet die Bedienung, nicht das Tor selbst.',
      window_warn_after: 'Symbol wird orange, wenn ein Fenster oder eine Tür so lange offen ist. 0 = aus. Standard 15.',
      window_alert_after: 'Symbol wird rot und blinkt (bei laufender Heizung). 0 = aus. Standard 30. Beide 0: Fenster und Türen sind sofort rot, ohne Stufen.',
      cover_warn_after: 'Symbol wird orange, wenn die Beschattung so lange offen ist. 0 = aus (Standard).',
      cover_alert_after: 'Symbol wird rot und blinkt. 0 = aus (Standard).',
      vent_aware: 'Bei „Lüften“-Empfehlungen ruhen die Zeitwarnungen und die Schneeflocke oder Flamme. Bei „Schließen“ warnt ein offenes Fenster nach 3 Minuten. Die Mindesttemperatur gilt immer.',
      outdoor_temperature: 'Optional. Mit offenem Fenster oder offener Tür erscheint eine Schneeflocke (Raum kühlt aus) oder Flamme (Raum überhitzt), abhängig vom Unterschied zur Raumtemperatur.',
      cold_diff: 'Schneeflocke, wenn es draußen mindestens so viel kälter ist als im Raum und Fenster oder Tür die Orange-Zeit offen sind. Standard 10. 0 = aus.',
      heat_diff: 'Flamme sofort, wenn es draußen mindestens so viel wärmer ist als im Raum. Standard 3. 0 = aus.',
      min_room_temp: 'Fällt der Raum bei offenem Fenster oder offener Tür und Kälte darunter, wird das Symbol sofort rot (Schimmelschutz). Standard 16. 0 = aus.',
      warn_after: 'Ring wird orange, wenn das Tor so lange offen ist. 0 = aus.',
      alert_after: 'Ring wird rot und blinkt. 0 = aus.',
      confirm_open: 'Öffnen erst nach einem zweiten Tipp in der Bedienung.',
      room_name: 'Leer = Name des Bereichs.',
      room_icon: 'Leer = Icon des Bereichs.',
      show_room_name: 'Gilt für die Funktion „Raum“ in der Symbol-Anordnung.',
      show_room_icon: 'Gilt für die Funktion „Raum“ in der Symbol-Anordnung.',
      light_area: 'Füllt leere Felder automatisch (Thermostate, Fenster und Türen, Rollläden, Melder, Sensoren). Gesetzte Werte bleiben.',
      thermostats: 'Alle gleichwertig. Bei mehreren zeigt die Karte den Durchschnitt und steuert alle gemeinsam. Ein Tipp auf die Solltemperatur öffnet die Übersicht.',
      temperature: 'Optional. Leer = Thermostat. Bei mehreren Thermostaten dient er als Raumtemperatur.',
      humidity: 'Optional.',
      window: 'Ein Tipp auf das Symbol öffnet die Übersicht.',
      cover: 'Ein Tipp auf das Symbol öffnet die Steuerung.',
      motion: 'Gefiltert nach Bereich und Geräteklasse (Bewegung, Belegung, Präsenz). Ein Tipp öffnet die Übersicht.',
      vent: 'Optional, in jedem Modus. Zeigt den Wert (z. B. „Jetzt lüften“) als Hinweis in der Mitte. Bei gewählten Fenstern bestimmt er die Fensterwarnung mit (Schalter „Lüftungsempfehlung berücksichtigen“).',
      schedule: 'Zeitplan mit Heizungs-Label. Tippen öffnet die Details. Zeitplan an → danach Eco, aus → danach Komfort.',
      schedule_enabled: 'Automation mit Heizungs-Label im Bereich. Langer Druck auf das Zeitplan-Symbol schaltet sie um.',
      comfort: 'Input-Number mit Heizungs-Label. Tippen setzt die Temperatur, langer Druck öffnet den Wert.',
      eco: 'Input-Number mit Heizungs-Label. Tippen setzt die Temperatur, langer Druck öffnet den Wert.',
      light_labels: `Leer = Standard (${DEFAULT_LABELS.de.light.join(', ')}).`,
      scene_labels: groupHelp('de', 'Szenen'),
      safety_labels: groupHelp('de', 'Rauch-, Wasser- und Gasmelder'),
      media_labels: groupHelp('de', 'Mediaplayer', 'Gruppen- und Einzelplayer erscheinen beide.'),
      battery_labels: groupHelp('de', 'Batteriesensoren'),
      power_labels: groupHelp('de', 'Leistungssensoren', 'Sensoren, die dasselbe messen, nur einmal labeln.'),
      switch_labels: groupHelp('de', 'Schalter'),
      heat_label: `Leer = Standard („${DEFAULT_LABELS.de.heat}“).`,
      design: 'Dunkel = eigenes Design. Theme = Farben, Rundung und Rahmen des Dashboards.',
      accent: 'Leer = Türkis bzw. Primärfarbe des Themes.',
      icon_size: `Standard ${DEFAULT_ICON_SIZE}. Gilt für alle Symbole rund um den Ring.`,
      text_size: `Standard ${DEFAULT_TEXT_SIZE}. Gilt für die Texte unter den Symbolen.`,
    },
    styleColorsTitle: 'Rahmen- und Hintergrundfarbe', styleReset: 'Kartenstil zurücksetzen',
    styleInfo: 'Leere Farbe = Standard. Die Hintergrundfarbe gilt auch für das Popup. Im Theme-Design bestimmt das Theme den Hintergrund, solange hier nichts gesetzt ist.',
    titles: { door: 'Warnstufen', doorColors: 'Farben je Zustand', modes: { thermostat: 'Thermostat', garage: 'Garagentor', sensor: 'Sensor' }, sensor: 'Ring-Anzeige', room: 'Raum', climate: 'Temperatur und Luftfeuchte', windows: 'Fenster und Türen', sensors: 'Beschattung und Melder', heating: 'Heizplan und Sollwerte', labels: 'Labels (optional)', look: 'Darstellung', style: 'Kartenstil' },
    batLabel: 'Batterie', batAutoTxt: 'Leer = automatisch: {s} ({v})', batNone: 'Leer = automatisch: kein Batteriesensor gefunden, Thermostat wird übersprungen.',
    dark: 'Dunkel (Standard)',
    theme: 'Theme des Dashboards',
    mapTitle: 'Anordnung der Symbole',
    mapHint: 'Tippe auf eine Position und wähle, was dort erscheint: eine feste Funktion oder eine beliebige Entität.',
    centerText: 'Thermostat',
    centerGarage: 'Garagentor',
    centerSensor: 'Sensor',
    labelsInfo: 'Filter für die Entitäten des Raums. Es zählen Labels an Entitäten und an deren Geräten, nicht an Bereichen. Die Gruppen auf der Karte folgen sofort; Fenster, Beschattung, Melder und bereits befüllte Felder im Editor ändern sich erst mit „Entitäten dem Raum neu zuordnen“.',
    labelGroups: { light: 'Licht', switch: 'Schalter', scene: 'Szenen', power: 'Leistung', battery: 'Batterien', media: 'Medien', safety: 'Melder (Rauch, Wasser …)', window: 'Fenster und Türen', cover: 'Beschattung', motion: 'Melder (Bewegung, Präsenz)', heat: 'Thermostat-Entitäten (Zeitplan, Automation, Sollwerte)' },
    leftoverInfo: 'Gespeichert, im aktuellen Modus aber ungenutzt (beim Zurückschalten sofort wieder da):',
    leftoverNames: { thermostat: 'Thermostat', batteries: 'Batterien', schedule: 'Zeitplan', scheduleAuto: 'Heizplan-Automation', comfort: 'Komfort', eco: 'Eco', door: 'Tor', sensor: 'Sensor-Einstellungen' },
    leftoverRemove: 'Jetzt entfernen',
    numKindInfo: 'Farbe des angezeigten Werts nach Bereichen: „ab Wert“, darunter die Grundfarbe.',
    ringNumTitle: 'Farben des Rings', ringNumInfo: 'Farbe des Rings nach Wert: „ab Wert“, darunter die Grundfarbe. Ohne eigene Bereiche gelten die Vorschläge der Voreinstellung.',
    batSharedSlot: 'Gilt auch für Positionen vom Typ „Batterie“.', batSharedThermo: 'Gilt auch für die Batterie-Anzeige der Thermostate.',
    sensorPresets: { temperature: 'Temperatur', humidity: 'Luftfeuchtigkeit', co2: 'Luftqualität (CO₂)', power: 'Leistung', custom: 'Eigener Sensor' },
    imageSizes: { cover: 'Füllen', contain: 'Ganz zeigen' },
    imagePositions: { center: 'Mitte', top: 'Oben', bottom: 'Unten', left: 'Links', right: 'Rechts', top_left: 'Oben links', top_right: 'Oben rechts', bottom_left: 'Unten links', bottom_right: 'Unten rechts' },
    iconStyles: { none: 'Ohne Hintergrund', circle: 'Rund', rounded: 'Abgerundet' },
    fonts: { theme: 'Dashboard (Standard)', sans: 'Serifenlos', rounded: 'Rund', serif: 'Serif', mono: 'Monospace', condensed: 'Schmal', custom: 'Eigene …' },
    weights: { 300: 'Dünn (300)', 400: 'Normal (400)', 500: 'Mittel (500)', 600: 'Halbfett (600, Standard)', 700: 'Fett (700)' },
    appearanceReset: 'Darstellung auf Standard zurücksetzen', appearanceResetConfirm: 'Wirklich zurücksetzen? Noch einmal tippen',
    appearanceResetInfo: 'Setzt Design, Akzent, Größen, Schrift, Symbolstil, Ring und Kartenstil zurück. Farben der Werte und Slots, Entitäten, Positionen und Icons bleiben.',
    refill: 'Entitäten dem Raum neu zuordnen', refillInfo: 'Ersetzt Thermostat, Fenster, Beschattung, Melder und Sensoren durch die Entitäten des gewählten Raums. Eigene Auswahl ohne Raum (z. B. Außentemperatur) bleibt.',
    slotNames: {
      corner_tl: 'Ecke oben links',
      top: 'Oben Mitte', upper_left: 'Oben links', upper_right: 'Oben rechts',
      lower_left: 'Unten links', lower_center: 'Unten Mitte', lower_right: 'Unten rechts',
      corner_tr: 'Ecke oben rechts', corner_bl: 'Ecke unten links', corner_br: 'Ecke unten rechts',
      bottom_left: 'Unten außen links', bottom_right: 'Unten außen rechts', middle_left: 'Mitte links', middle_right: 'Mitte rechts',
    },
    types: {
      none: 'Leer', room: 'Raum (Icon + Name)', window: 'Fenster / Türen', light: 'Licht', switch: 'Schalter', scene: 'Szenen', power: 'Leistung', battery: 'Batterien', media: 'Medien', safety: 'Sicherheit', cover: 'Beschattung',
      presence: 'Bewegung / Präsenz', mode: 'Heizmodus', schedule: 'Zeitplan', comfort: 'Komfort-Temperatur', eco: 'Eco-Temperatur', temp_down: 'Solltemperatur −', temp_up: 'Solltemperatur +', custom: 'Eigene Entität',
    },
    where: {
      window: 'Fenster- und Türsensoren', light: 'Bereich und Licht-Labels', scene: 'Bereich und Szenen-Labels', switch: 'Bereich und Schalter-Labels', power: 'Bereich und Leistungs-Labels', battery: 'Bereich und Batterie-Labels (Farben unter „Batteriefarben“)', media: 'Bereich und Medien-Labels', safety: 'Bereich und Melder-Labels (Rauch, Wasser, Gas)', cover: 'Rollläden / Beschattung',
      presence: 'Bewegungs- / Präsenzmelder', mode: 'Thermostat', schedule: 'Zeitplan und Heizplan-Automation', comfort: 'Komfort-Temperatur (Sollwert)', eco: 'Eco-Temperatur (Sollwert)', temp_down: 'Thermostate', temp_up: 'Thermostate',
    },
    presetHint: 'Dieser Typ nutzt die oben gewählten Entitäten ({w}). Leere Icon-Felder verwenden das Standard-Icon, Farben zeigen ihre Standardfarbe.',
    roomHint: 'Zeigt Raum-Icon und Raumname aus dem gewählten Bereich. Name und Icon kannst du oben ändern oder ausblenden.',
    customHint: 'Ohne eigenes Icon zeigt die Karte das Icon von Home Assistant. Zahlenwerte färben sich über Farbbereiche, alle anderen Entitäten per Zustand.',
    noneHint: 'Dieser Platz bleibt leer.',
    slotLabels: {
      type: 'Funktion', entity: 'Entität', icon: 'Icon (aktiv)', icon_off: 'Icon (inaktiv)',
      label: 'Beschriftung', label_text: 'Text', color: 'Standardfarbe',
      stateColors: 'Farben je Zustand', state_extra: 'Weiterer Zustand', stateExtraHelp: 'Zustand eintragen, der noch nicht in der Liste steht. Er erscheint danach mit Farbwähler. Leere Farbe = Standard.',
      tap_action: 'Tippen', hold_action: 'Langer Druck',
      icon_window: 'Icon (geschlossen)', icon_window_open: 'Icon (offen)',
      icon_light: 'Icon (an)', icon_light_off: 'Icon (aus)',
      icon_switch: 'Icon (an)', icon_switch_off: 'Icon (aus)', icon_power: 'Icon', unit: 'Anzeige', icon_media: 'Icon (aktiv)', icon_media_off: 'Icon (inaktiv)', icon_safety: 'Icon (in Ordnung)', icon_safety_alarm: 'Icon (Alarm)', on_is_active: 'Zustand „an“ als aktiv zählen', icon_scene_active: 'Icon (Szene aktiv)', icon_scene: 'Icon (keine Szene aktiv)',
      icon_cover: 'Icon (zu)', icon_cover_open: 'Icon (offen)',
      icon_presence: 'Icon (Bewegung)', icon_presence_off: 'Icon (keine Bewegung)',
      icon_mode: 'Icon (aktiv)', icon_mode_off: 'Icon (aus)',
      icon_schedule: 'Icon',
    },
    changed: '(angepasst)', missingHint: 'Es fehlt noch: {w}.',
    colorDefault: 'Standard', colorValue: 'Farbwert', colorDefaultHint: 'Standardfarbe', colorInvalid: 'Ungültige Farbe, z. B. #FFB74D.',
    rangesTitle: 'Farbbereiche', rangeBase: 'Grundbereich', rangeAll: 'Alle', rangeFrom: 'Ab Wert', rangeBelow: 'Unter Wert', rangeColor: 'Farbe', rangeAdd: 'Bereich hinzufügen',
    rangeRemove: 'Bereich entfernen', rangeReset: 'Farbbereiche zurücksetzen', statesReset: 'Farben zurücksetzen', doorReset: 'Torfarben zurücksetzen', stateAdd: 'Hinzufügen',
    rangeDup: 'Die Grenze {n} ist mehrfach vorhanden.',
    rangesInfo: 'Der Grundbereich gilt für alle Werte. Jede Untergrenze nur einmal; die höchste passende Untergrenze gilt (inklusive). Leere Farbe = Standardfarbe.',
    statesInfo: 'Leere Farbe = Standardfarbe. Angezeigt wird die Standardfarbe, gespeichert nur eine Abweichung.',
    statesInfoCustom: 'Leere Farbe = Standardfarbe. Zustände ohne eigene Farbe nutzen die Standardfarbe, inaktive Zustände sind grau.',
    riskColorsTitle: 'Farben der Außentemperatur-Warnung', riskReset: 'Warnfarben zurücksetzen',
    riskInfo: 'Farbe der kleinen Symbole am Fenster: Schneeflocke (Raum kühlt aus), Flamme (Raum überhitzt) und Rot-Stufe, wenn der Raum unter die Mindesttemperatur fällt. Im Theme-Design folgen die Standardfarben dem Theme (Klima-, Warn- und Fehlerfarbe).',
    riskLabels: { cold: 'Kälte (Schneeflocke)', heat: 'Hitze (Flamme)', low: 'Raum zu kalt (Rot-Stufe)' },
    numBase: 'Darunter',
    tempColorsTitle: 'Temperaturfarben', tempReset: 'Temperaturfarben zurücksetzen', tempPreset: 'Vorschlag einsetzen (blau, grün, orange, rot)',
    numColorsTitle: 'Farben für Temperatur und Luftfeuchte',
    numInfo: 'Farbe der angezeigten Raumtemperatur und Luftfeuchte. Die höchste passende Untergrenze gilt (inklusive), „Darunter“ gilt unterhalb des ersten Bereichs. Ohne Eintrag bleibt die Standardfarbe.',
    humColorsTitle: 'Luftfeuchtefarben', humReset: 'Luftfeuchtefarben zurücksetzen', humPreset: 'Vorschlag einsetzen (trocken, gut, feucht, kritisch)',
    sensorReset: 'Farben des Rings zurücksetzen', sensorPreset: 'Vorschlag der Voreinstellung einsetzen',
    ringColorsTitle: 'Ringfarben', ringReset: 'Ringfarben zurücksetzen',
    ringInfo: 'Farbe des Rings je Zustand des Thermostats. „Aus“ färbt den leeren Ring. „Offline / unbekannt“ (Thermostat nicht erreichbar oder Zustand unbekannt) zeigt den Ring gestrichelt. Der Marker zeigt die gemessene Temperatur.',
    ringLabels: { heating: 'Heizt', ready: 'Bereit', off: 'Aus', offline: 'Offline / unbekannt', marker: 'Marker (Ist-Temperatur)' },
    batColorsTitle: 'Batteriefarben', batBase: 'Grundfarbe', batReset: 'Batteriefarben zurücksetzen',
    batColorsInfo: 'Gilt für Anzeige und Übersicht, auch für das Batterie-Symbol. Die Grundfarbe gilt für alle Werte, die keine Grenze unterschreiten; bei mehreren passenden Grenzen gilt die niedrigste. Standard: unter 15 % rot, unter 30 % orange.',
    ventColorsTitle: 'Farben der Lüftungsempfehlung', ventBase: 'Grundfarbe', ventReset: 'Empfehlungsfarben zurücksetzen',
    ventInfo: 'Farbe je Empfehlung, z. B. der FreshAirIQ-Entität. Leere Farbe = Standardfarbe; Zustände ohne Standard bleiben neutral. Zahlenwerte nutzen Farbbereiche. Im Theme-Design folgen die Standardfarben dem Theme.',
    ventActions: {
      check_sensor: 'Sensor prüfen', close: 'Schließen', continue_ventilating: 'Weiterlüften', ventilate: 'Lüften', do_not_ventilate: 'Nicht lüften',
      wait: 'Warten', okay: 'In Ordnung', ventilate_for_cooling: 'Zum Kühlen lüften', monitor_only: 'Nur beobachten', ventilate_indirectly: 'Indirekt lüften', open_fully: 'Vollständig öffnen',
    },
    stateNames: {
      window: { closed: 'Geschlossen', open: 'Offen', warn: 'Lange offen (Orange-Stufe)', alert: 'Zu lange offen (Rot-Stufe)', unknown: 'Unbekannt' },
      light: { on: 'An', off: 'Aus' },
      scene: { active: 'Szene aktiv', idle: 'Keine Szene aktiv' },
      switch: { on: 'An', off: 'Aus' },
      media: { playing: 'Spielt', paused: 'Pausiert', idle: 'Inaktiv' },
      safety: { alarm: 'Alarm', ok: 'In Ordnung', unknown: 'Unbekannt' },
      cover: { closed: 'Zu', open: 'Offen', warn: 'Lange offen (Orange-Stufe)', alert: 'Zu lange offen (Rot-Stufe)', moving: 'Fährt', unknown: 'Unbekannt' },
      presence: { idle: 'Keine Bewegung', active: 'Bewegung', unknown: 'Unbekannt' },
      mode: { heating: 'Heizt', ready: 'Bereit', off: 'Aus', offline: 'Offline / unbekannt' },
      schedule: { on: 'Zeitplan an', off: 'Zeitplan aus' },
    },
    labelOpts: { none: 'Keine', state: 'Zustand', name: 'Name', text: 'Eigener Text' },
    unitOpts: { auto: 'Automatisch (W unter 100 W, sonst kW)', W: 'Watt', kW: 'Kilowatt' },
    powerRangesHint: 'Die Grenzen gelten für die Summe in Watt (1 kW = 1000).',
    actions: { 'more-info': 'Details öffnen', toggle: 'Umschalten', none: 'Keine Aktion' },
  },

  en: {
    labels: {
      room_name: 'Room name', room_icon: 'Room icon', light_area: 'Area (room)',
      show_room_name: 'Show room name', show_room_icon: 'Show room icon',
      area_filter: 'Only offer entities from this area', climate: 'Thermostat', thermostats: 'Thermostats',
      temperature: 'Temperature',
      window: 'Windows and doors', humidity: 'Humidity', vent: 'Ventilation recommendation',
      motion: 'Motion / presence sensors',
      schedule: 'Schedule (display)', schedule_enabled: 'Heating schedule automation',
      comfort: 'Comfort temperature', eco: 'Eco temperature', cover: 'Blinds / shading',
      light_labels: 'Labels for lights', scene_labels: 'Labels for scenes', switch_labels: 'Labels for switches', power_labels: 'Labels for power sensors', battery_labels: 'Labels for batteries', media_labels: 'Labels for media players', safety_labels: 'Labels for detectors', heat_label: 'Heating label (automation, schedule, setpoints)',
      color_door_closed: 'Closed', color_door_open: 'Open', color_door_warn: 'Open a while (orange level)', color_door_alert: 'Open too long (red level)', color_door_moving: 'Moving', color_door_offline: 'Offline',
      window_warn_after: 'Windows/doors: orange after (min)', window_alert_after: 'Windows/doors: red after (min)',
      cover_warn_after: 'Shading: orange after (min)', cover_alert_after: 'Shading: red after (min)',
      vent_aware: 'Consider ventilation recommendation', outdoor_temperature: 'Outdoor temperature', cold_diff: 'Cold warning from difference (K)', heat_diff: 'Heat warning from difference (K)', min_room_temp: 'Minimum room temperature (°C)',
      mode: 'Mode', door: 'Door', warn_after: 'Orange after (min)', alert_after: 'Red after (min)', confirm_open: 'Confirm opening',
      icon_door: 'Icon (closed)', icon_door_open: 'Icon (open)',
      design: 'Design', accent: 'Accent color', temp_buttons: 'Plus/minus buttons for target temperature', temp_buttons_on: 'Plus/minus buttons (switch on under Appearance)',
      sensor_preset: 'Preset', sensor_entity: 'Sensor', sensor_min: 'Scale from', sensor_max: 'Scale to', sensor_icon: 'Show icon in the ring', icon_sensor: 'Icon (ring)',
      icon_style: 'Icon style', font: 'Font', font_custom: 'Custom font', value_weight: 'Weight of the large number', ring_width: 'Ring width', center_scale: 'Size of the center', sub_row: 'Row with temperature and humidity',
      labels_exclude: 'Exclude labels (all groups)', group_include: 'Include labels', group_exclude: 'Exclude labels',
      icon_size: 'Icon size', text_size: 'Icon text size',
      icon_temp: 'Icon (temperature)', icon_humidity: 'Icon (humidity)',
      icon_comfort: 'Icon (comfort)', icon_eco: 'Icon (eco)',
      card_border_color: 'Border color', card_image: 'Background image', card_image_size: 'Image size', card_image_position: 'Image position', card_image_dim: 'Image dimming', card_background: 'Background color', card_radius: 'Corner radius', card_border_width: 'Border width', card_opacity: 'Background opacity', card_blur: 'Blur behind the card', card_shadow: 'Shadow and glow',
      icon_vent: 'Icon (ventilation recommendation)', icon_risk_cold: 'Icon (cold)', icon_risk_heat: 'Icon (heat)', icon_risk_low: 'Icon (room too cold)',
    },
    helpers: {
      labels_exclude: 'Entities with these labels appear nowhere: neither in the groups nor in the editor suggestions. Beats every include label.',
      group_exclude: 'In addition to the global exclude labels. Entities with these labels do not appear here (group, or suggestions and selection). Beats every include label.',
      pick_include: 'Empty = all matching entities of the room. With labels, only these as suggestion and in the selection; entities already chosen stay.',
      sensor_preset: 'Sets value, scale and colors of the ring.',
      sensor_preset_power: 'Sum of all power sensors in the room. Which ones count is set by area and labels under “Labels” in the “Room” block.',
      sensor_min: 'Empty = preset default: temperature 16–32 °C (60–90 °F), humidity 20–80 %, CO₂ 400–2000 ppm, power 0–3000 W, custom sensor 0–100.',
      sensor_max_power: 'Highest usual consumption in the room, where the ring is full (default 3000 W). Without custom colors, orange starts at 80 % and red at 100 % of it. Examples: 3000 W living room, 11000 W with wallbox or heat pump.',
      icon_style: 'Puts the icons at the positions (including the room icon) on a round or rounded background in their color.',
      font: 'Fonts of the device. “Dashboard” takes the font of the theme.',
      font_custom: 'Name of a font that is loaded in the dashboard, for example Roboto Condensed.',
      value_weight: 'Thickness of the large number. Some fonts lack intermediate steps; the nearest one is used.',
      ring_width: 'Default 4. 0 hides the ring.',
      center_scale: 'Scales value, icon and row in the center, in all modes. Default 100 %.',
      sub_row: 'Shows temperature and humidity below the value.',
      card_image: 'Path to an image in the www folder, e.g. /local/xmas/tree.jpg. Empty = no image.',
      card_image_dim: 'Darkens the image so values stay readable. Default 30 %.',
      card_radius: 'Empty = default (24 in the dark design, the theme radius in the theme design). 0 to 50.',
      card_border_width: 'Empty = default (1). 0 hides the border.',
      card_opacity: 'Below 100 % the background shows through. The popup stays opaque.',
      card_blur: 'Blurs what is behind the card (glass effect). Only visible with transparency.',
      mode: 'What is shown in the center of the card.',
      door: 'Cover entity of the door. Tapping opens the controls, not the door itself.',
      window_warn_after: 'Icon turns orange when a window or door has been open this long. 0 = off. Default 15.',
      window_alert_after: 'Icon turns red and blinks (while heating). 0 = off. Default 30. Both 0: windows and doors are red immediately, without levels.',
      cover_warn_after: 'Icon turns orange when the shading has been open this long. 0 = off (default).',
      cover_alert_after: 'Icon turns red and blinks. 0 = off (default).',
      vent_aware: 'With a ventilate recommendation the time warnings and snowflake or flame rest. With close, an open window warns after 3 minutes. The minimum temperature always applies.',
      outdoor_temperature: 'Optional. With an open window or door a snowflake (room cooling down) or flame (room overheating) appears, based on the difference to the room temperature.',
      cold_diff: 'Snowflake when it is at least this much colder outside than in the room and the window or door has been open for the orange time. Default 10. 0 = off.',
      heat_diff: 'Flame immediately when it is at least this much warmer outside than in the room. Default 3. 0 = off.',
      min_room_temp: 'If the room falls below this with an open window or door in the cold, the symbol turns red immediately (mold protection). Default 16. 0 = off.',
      warn_after: 'Ring turns orange when the door has been open this long. 0 = off.',
      alert_after: 'Ring turns red and blinks. 0 = off.',
      confirm_open: 'Opening needs a second tap in the controls.',
      room_name: 'Empty = area name.',
      room_icon: 'Empty = area icon.',
      show_room_name: 'Applies to the "Room" function in the icon layout.',
      show_room_icon: 'Applies to the "Room" function in the icon layout.',
      light_area: 'Fills empty fields automatically (thermostats, windows and doors, blinds, sensors). Existing values stay.',
      thermostats: 'All equal. With several, the card shows the average and controls them together. Tapping the target temperature opens the overview.',
      temperature: 'Optional. Empty = thermostat. With several thermostats it serves as room temperature.',
      humidity: 'Optional.',
      window: 'Tapping the icon opens the overview.',
      cover: 'Tapping the icon opens the controls.',
      motion: 'Filtered by area and device class (motion, occupancy, presence). Tapping opens the overview.',
      vent: 'Optional, in every mode. Shows the value (e.g. "Ventilate now") as a hint in the center. With windows selected it also shapes the window warning (switch "Consider ventilation recommendation").',
      schedule: 'Schedule with the heating label. Tap opens details. Schedule on → eco next, off → comfort next.',
      schedule_enabled: 'Automation with the heating label in the area. Long press on the schedule icon toggles it.',
      comfort: 'Input number with the heating label. Tap sets the temperature, long press opens the value.',
      eco: 'Input number with the heating label. Tap sets the temperature, long press opens the value.',
      light_labels: `Empty = default (${DEFAULT_LABELS.en.light.join(', ')}).`,
      scene_labels: groupHelp('en', 'scenes'),
      safety_labels: groupHelp('en', 'smoke, water and gas detectors'),
      media_labels: groupHelp('en', 'media players', 'Group and single players both appear.'),
      battery_labels: groupHelp('en', 'battery sensors'),
      power_labels: groupHelp('en', 'power sensors', 'Label sensors that measure the same load only once.'),
      switch_labels: groupHelp('en', 'switches'),
      heat_label: `Empty = default ("${DEFAULT_LABELS.en.heat}").`,
      design: 'Dark = own design. Theme = colors, radius and border of the dashboard.',
      accent: 'Empty = teal, or the theme\'s primary color.',
      icon_size: `Default ${DEFAULT_ICON_SIZE}. Applies to all icons around the ring.`,
      text_size: `Default ${DEFAULT_TEXT_SIZE}. Applies to the texts below the icons.`,
    },
    styleColorsTitle: 'Border and background color', styleReset: 'Reset card style',
    styleInfo: 'Empty color = default. The background color also applies to the popup. In the theme design the theme sets the background while nothing is set here.',
    titles: { door: 'Warning levels', doorColors: 'Colors per state', modes: { thermostat: 'Thermostat', garage: 'Garage door', sensor: 'Sensor' }, sensor: 'Ring display', room: 'Room', climate: 'Temperature and humidity', windows: 'Windows and doors', sensors: 'Shading and sensors', heating: 'Schedule and setpoints', labels: 'Labels (optional)', look: 'Appearance', style: 'Card style' },
    batLabel: 'Battery', batAutoTxt: 'Empty = automatic: {s} ({v})', batNone: 'Empty = automatic: no battery sensor found, thermostat is skipped.',
    dark: 'Dark (default)',
    theme: 'Dashboard theme',
    mapTitle: 'Icon layout',
    mapHint: 'Tap a position and choose what appears there: a built-in function or any entity.',
    centerText: 'Thermostat',
    centerGarage: 'Garage door',
    centerSensor: 'Sensor',
    labelsInfo: 'Filters for the entities of the room. Labels on entities and on their devices count, not labels on areas. The groups on the card follow immediately; windows, shading, detectors and fields already filled in the editor only change with “Reassign entities to the room”.',
    labelGroups: { light: 'Lights', switch: 'Switches', scene: 'Scenes', power: 'Power', battery: 'Batteries', media: 'Media', safety: 'Detectors (smoke, water …)', window: 'Windows and doors', cover: 'Shading', motion: 'Detectors (motion, presence)', heat: 'Thermostat entities (schedule, automation, setpoints)' },
    leftoverInfo: 'Saved, but unused in the current mode (back again as soon as you switch back):',
    leftoverNames: { thermostat: 'Thermostat', batteries: 'Batteries', schedule: 'Schedule', scheduleAuto: 'Heating schedule automation', comfort: 'Comfort', eco: 'Eco', door: 'Door', sensor: 'Sensor settings' },
    leftoverRemove: 'Remove now',
    numKindInfo: 'Color of the displayed value by ranges: “from value”, with the base color below.',
    ringNumTitle: 'Ring colors', ringNumInfo: 'Color of the ring by value: “from value”, with the base color below. Without custom ranges, the suggestions of the preset apply.',
    batSharedSlot: 'Also applies to positions of type “Battery”.', batSharedThermo: 'Also applies to the battery display of the thermostats.',
    sensorPresets: { temperature: 'Temperature', humidity: 'Humidity', co2: 'Air quality (CO₂)', power: 'Power', custom: 'Custom sensor' },
    imageSizes: { cover: 'Fill', contain: 'Show whole' },
    imagePositions: { center: 'Center', top: 'Top', bottom: 'Bottom', left: 'Left', right: 'Right', top_left: 'Top left', top_right: 'Top right', bottom_left: 'Bottom left', bottom_right: 'Bottom right' },
    iconStyles: { none: 'No background', circle: 'Round', rounded: 'Rounded' },
    fonts: { theme: 'Dashboard (default)', sans: 'Sans-serif', rounded: 'Rounded', serif: 'Serif', mono: 'Monospace', condensed: 'Condensed', custom: 'Custom …' },
    weights: { 300: 'Light (300)', 400: 'Regular (400)', 500: 'Medium (500)', 600: 'Semi-bold (600, default)', 700: 'Bold (700)' },
    appearanceReset: 'Reset appearance to defaults', appearanceResetConfirm: 'Really reset? Tap again',
    appearanceResetInfo: 'Resets design, accent, sizes, font, icon style, ring and card style. Colors of values and slots, entities, positions and icons stay.',
    refill: 'Reassign entities to the room', refillInfo: 'Replaces thermostat, windows, shading, detectors and sensors with the entities of the selected room. Your own choices without a room (for example outdoor temperature) stay.',
    slotNames: {
      corner_tl: 'Top left corner',
      top: 'Top center', upper_left: 'Upper left', upper_right: 'Upper right',
      lower_left: 'Lower left', lower_center: 'Lower center', lower_right: 'Lower right',
      corner_tr: 'Top right corner', corner_bl: 'Bottom left corner', corner_br: 'Bottom right corner',
      bottom_left: 'Bottom outer left', bottom_right: 'Bottom outer right', middle_left: 'Middle left', middle_right: 'Middle right',
    },
    types: {
      none: 'Empty', room: 'Room (icon + name)', window: 'Window / door', light: 'Light', switch: 'Switches', scene: 'Scenes', power: 'Power', battery: 'Batteries', media: 'Media', safety: 'Safety', cover: 'Shading',
      presence: 'Motion / presence', mode: 'Heating mode', schedule: 'Schedule', comfort: 'Comfort temperature', eco: 'Eco temperature', temp_down: 'Target temperature −', temp_up: 'Target temperature +', custom: 'Custom entity',
    },
    where: {
      window: 'window and door sensors', light: 'area and light labels', scene: 'area and scene labels', switch: 'area and switch labels', power: 'area and power labels', battery: 'area and battery labels (colors under “Battery colors”)', media: 'area and media labels', safety: 'area and detector labels (smoke, water, gas)', cover: 'blinds / shading',
      presence: 'motion / presence sensors', mode: 'thermostat', schedule: 'schedule and heating automation', comfort: 'comfort temperature (setpoint)', eco: 'eco temperature (setpoint)', temp_down: 'thermostats', temp_up: 'thermostats',
    },
    presetHint: 'This type uses the entities chosen above ({w}). Empty icon fields use the default icon, colors show their default.',
    roomHint: 'Shows the room icon and name of the selected area. You can change or hide both above.',
    customHint: 'Without its own icon, the card shows the icon Home Assistant uses. Numbers change color via color ranges, all other entities per state.',
    noneHint: 'This position stays empty.',
    slotLabels: {
      type: 'Function', entity: 'Entity', icon: 'Icon (active)', icon_off: 'Icon (inactive)',
      label: 'Label', label_text: 'Text', color: 'Default color',
      stateColors: 'Colors per state', state_extra: 'Additional state', stateExtraHelp: 'Enter a state that is not listed yet. It then appears with a color picker. Empty color = default.',
      tap_action: 'Tap', hold_action: 'Long press',
      icon_window: 'Icon (closed)', icon_window_open: 'Icon (open)',
      icon_light: 'Icon (on)', icon_light_off: 'Icon (off)',
      icon_switch: 'Icon (on)', icon_switch_off: 'Icon (off)', icon_power: 'Icon', unit: 'Display', icon_media: 'Icon (active)', icon_media_off: 'Icon (inactive)', icon_safety: 'Icon (all clear)', icon_safety_alarm: 'Icon (alarm)', on_is_active: 'Count state “on” as active', icon_scene_active: 'Icon (scene active)', icon_scene: 'Icon (no scene active)',
      icon_cover: 'Icon (closed)', icon_cover_open: 'Icon (open)',
      icon_presence: 'Icon (motion)', icon_presence_off: 'Icon (no motion)',
      icon_mode: 'Icon (active)', icon_mode_off: 'Icon (off)',
      icon_schedule: 'Icon',
    },
    changed: '(changed)', missingHint: 'Still missing: {w}.',
    colorDefault: 'Default', colorValue: 'Color value', colorDefaultHint: 'Default color', colorInvalid: 'Invalid color, e.g. #FFB74D.',
    rangesTitle: 'Color ranges', rangeBase: 'Base range', rangeAll: 'All', rangeFrom: 'From value', rangeBelow: 'Below value', rangeColor: 'Color', rangeAdd: 'Add range',
    rangeRemove: 'Remove range', rangeReset: 'Reset color ranges', statesReset: 'Reset colors', doorReset: 'Reset door colors', stateAdd: 'Add',
    rangeDup: 'The limit {n} appears more than once.',
    rangesInfo: 'The base range applies to all values. Each lower limit only once; the highest matching lower limit wins (inclusive). Empty color = default color.',
    statesInfo: 'Empty color = default color. The default is shown, only a deviation is saved.',
    statesInfoCustom: 'Empty color = default color. States without their own color use the default color, inactive states are gray.',
    riskColorsTitle: 'Outdoor temperature warning colors', riskReset: 'Reset warning colors',
    riskInfo: 'Color of the small symbols on the window: snowflake (room cooling down), flame (room overheating) and the red level when the room falls below the minimum temperature. In the theme design the default colors follow the theme (climate, warning and error colors).',
    riskLabels: { cold: 'Cold (snowflake)', heat: 'Heat (flame)', low: 'Room too cold (red level)' },
    numBase: 'Below',
    tempColorsTitle: 'Temperature colors', tempReset: 'Reset temperature colors', tempPreset: 'Use suggestion (blue, green, orange, red)',
    numColorsTitle: 'Colors for temperature and humidity',
    numInfo: 'Color of the displayed room temperature and humidity. The highest matching lower limit applies (inclusive); "Below" applies under the first range. Without entries the default color stays.',
    humColorsTitle: 'Humidity colors', humReset: 'Reset humidity colors', humPreset: 'Use suggestion (dry, good, humid, critical)',
    sensorReset: 'Reset ring colors', sensorPreset: 'Use the suggestion of the preset',
    ringColorsTitle: 'Ring colors', ringReset: 'Reset ring colors',
    ringInfo: 'Ring color per thermostat state. "Off" colors the empty ring. "Offline / unknown" (thermostat unreachable or state unknown) shows a dashed ring. The marker shows the measured temperature.',
    ringLabels: { heating: 'Heating', ready: 'Ready', off: 'Off', offline: 'Offline / unknown', marker: 'Marker (current temperature)' },
    batColorsTitle: 'Battery colors', batBase: 'Base color', batReset: 'Reset battery colors',
    batColorsInfo: 'Applies to the display and the overview, including the battery icon. The base color applies to all values above every limit; with several matching limits the lowest wins. Default: below 15 % red, below 30 % orange.',
    ventColorsTitle: 'Ventilation recommendation colors', ventBase: 'Base color', ventReset: 'Reset recommendation colors',
    ventInfo: 'Color per recommendation, e.g. of the FreshAirIQ entity. Empty color = default; states without a default stay neutral. Numbers use color ranges. In the theme design the default colors follow the theme.',
    ventActions: {
      check_sensor: 'Check sensor', close: 'Close', continue_ventilating: 'Keep ventilating', ventilate: 'Ventilate', do_not_ventilate: 'Do not ventilate',
      wait: 'Wait', okay: 'OK', ventilate_for_cooling: 'Ventilate for cooling', monitor_only: 'Monitor only', ventilate_indirectly: 'Ventilate indirectly', open_fully: 'Open fully',
    },
    stateNames: {
      window: { closed: 'Closed', open: 'Open', warn: 'Open for long (orange level)', alert: 'Open too long (red level)', unknown: 'Unknown' },
      light: { on: 'On', off: 'Off' },
      scene: { active: 'Scene active', idle: 'No scene active' },
      switch: { on: 'On', off: 'Off' },
      media: { playing: 'Playing', paused: 'Paused', idle: 'Inactive' },
      safety: { alarm: 'Alarm', ok: 'All clear', unknown: 'Unknown' },
      cover: { closed: 'Closed', open: 'Open', warn: 'Open for long (orange level)', alert: 'Open too long (red level)', moving: 'Moving', unknown: 'Unknown' },
      presence: { idle: 'No motion', active: 'Motion', unknown: 'Unknown' },
      mode: { heating: 'Heating', ready: 'Ready', off: 'Off', offline: 'Offline / unknown' },
      schedule: { on: 'Schedule on', off: 'Schedule off' },
    },
    labelOpts: { none: 'None', state: 'State', name: 'Name', text: 'Custom text' },
    unitOpts: { auto: 'Automatic (W below 100 W, otherwise kW)', W: 'Watt', kW: 'Kilowatt' },
    powerRangesHint: 'The limits apply to the total in watts (1 kW = 1000).',
    actions: { 'more-info': 'Open details', toggle: 'Toggle', none: 'No action' },
  },
};


// „Darstellung zurücksetzen“ betrifft nur die Optik: Design, Akzent, Größen, Schrift, Symbolstil, Ring und Kartenstil.
// Farbzuordnungen (Farbbereiche, Slot-Farben), Entitäten, Positionen, Icons und Slot-Einstellungen bleiben.
const APPEARANCE_RESET_KEYS = [
  'design', 'accent', 'icon_size', 'text_size', 'icon_style', 'font', 'font_custom', 'value_weight', 'ring_width', 'center_scale', 'sub_row', 'temp_buttons',
  'card_radius', 'card_border_width', 'card_border_color', 'card_background', 'card_opacity', 'card_blur', 'card_shadow',
  'card_image', 'card_image_size', 'card_image_position', 'card_image_dim',
];
// Felder mit Einschluss-Labels je Gruppe
const LABEL_INCLUDE_KEYS = new Set([...Object.values(GROUP_DEFS).map((d) => d.labels), 'heat_label', 'window_labels', 'cover_labels', 'motion_labels']);
const EDITOR_STYLE = `
  :host { display: block; }
  .mapsec { margin: 16px 0; }
  .mapsec h3 { margin: 0 0 4px; font-size: 16px; font-weight: 500; color: var(--primary-text-color); }
  .hint { color: var(--secondary-text-color); font-size: 13px; margin: 4px 0 8px; }
  .subh { font-size: 16px; font-weight: 500; color: var(--primary-text-color); margin: 20px 0 8px; }
  .mapbox {
    position: relative; width: min(100%, 320px); aspect-ratio: 1 / 1; margin: 8px auto;
    background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 16px;
    box-sizing: border-box;
  }
  .mapbox svg { position: absolute; inset: 6%; width: 88%; height: 88%; pointer-events: none; }
  .mapbox .ct {
    position: absolute; left: 50%; top: 40%; transform: translateX(-50%);
    color: var(--secondary-text-color); font-size: 12px; pointer-events: none; text-align: center;
  }
  .sl {
    position: absolute; transform: translateX(-50%); width: 13%; aspect-ratio: 1 / 1; padding: 0;
    border-radius: 50%; border: 1px dashed var(--secondary-text-color);
    background: var(--card-background-color, #fff); color: var(--primary-text-color);
    display: flex; align-items: center; justify-content: center; cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .sl.empty { opacity: 0.55; }
  .sl.sel { border: 2px solid var(--primary-color); opacity: 1; box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 25%, transparent); }
  .cdet { border: 1px solid var(--divider-color); border-radius: 12px; margin: 8px 0 16px; background: var(--card-background-color, transparent); }
  .cdet > summary { cursor: pointer; padding: 12px 16px; font-weight: 500; color: var(--primary-text-color); list-style: none; display: flex; align-items: center; gap: 8px; }
  .cdet > summary::-webkit-details-marker { display: none; }
  .cdet > summary::before { content: '▸'; color: var(--secondary-text-color); transition: transform 0.15s; }
  .cdet[open] > summary::before { transform: rotate(90deg); }
  .cbody { padding: 0 16px 8px; }
  ha-expansion-panel { display: block; margin: 8px 0 16px; }
  ha-expansion-panel[hidden], .cdet[hidden] { display: none; }
  .colors { margin: 8px 0 16px; }
  .colors[hidden] { display: none; }
  .colors h4 { margin: 12px 0 4px; font-size: 15px; font-weight: 500; color: var(--primary-text-color); }
  .crow, .rrow { margin: 0 0 12px; }
  .rrow { display: grid; grid-template-columns: minmax(90px, 30%) 1fr; gap: 12px; align-items: start; }
  .clabel { font-size: 14px; color: var(--primary-text-color); margin-bottom: 4px; }
  .cmain, .addrow { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .colors input[type=color] { width: 48px; height: 36px; padding: 0; border: none; border-radius: 6px; background: none; cursor: pointer; }
  .colors input.hex, .colors input.num {
    min-width: 0; width: 110px; flex: 1; padding: 8px 10px; border-radius: 6px; box-sizing: border-box;
    border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit;
  }
  .colors input.num { width: 100%; flex: none; }
  .colors input.bad { border-color: var(--error-color, #db4437); }
  .cbtn {
    padding: 8px 12px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--secondary-background-color);
    color: var(--primary-text-color); font: inherit; cursor: pointer;
  }
  .cbtn:disabled { opacity: 0.45; cursor: default; }
  .cbtn.wide { display: block; margin: 8px 0; }
  .chint { font-size: 12px; color: var(--secondary-text-color); margin-top: 4px; }
  .cerr { color: var(--error-color, #db4437); font-size: 13px; margin: 4px 0 8px; }
  .slotname { font-weight: 500; margin: 8px 0 0; color: var(--primary-text-color); }
`;


// Zusätzliche Designs (Hell, Glas) und angepasster Hilfetext für die Auswahl "Design"
ED.de.light = 'Hell';
ED.de.glass = 'Glas';
ED.de.helpers.design = 'Dunkel = eigenes Design. Hell = helle Flächen mit dunkler Schrift. Glas = dunkel, halbtransparent mit Weichzeichnung. Theme = Farben, Rundung und Rahmen des Dashboards.';
ED.en.light = 'Light';
ED.en.glass = 'Glass';
ED.en.helpers.design = 'Dark = own design. Light = light surfaces with dark text. Glass = dark, semi-transparent with blur. Theme = colors, radius and border of the dashboard.';


class RoomTileCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._sel = 'top';

    const style = document.createElement('style');
    style.textContent = EDITOR_STYLE;

    this._formTop = this._mkForm();
    this._formRoom = this._mkForm();
    this._formSpec = this._mkForm();
    this._formHum = this._mkForm();
    this._formHeat = this._mkForm();
    this._formLabels = this._mkForm();
    // Hinweis nach einem Moduswechsel: Einstellungen anderer Modi sind noch gespeichert, mit „Jetzt entfernen“
    this._modeNote = mk('div', 'colors');
    this._modeNote.hidden = true;
    // Block „Raum“ (aufklappbar): Optionen, der Knopf „Entitäten dem Raum neu zuordnen“ und darin der Unterblock „Labels“
    this._fillBox = mk('div', 'colors');
    this._fillBox.hidden = true;
    this._labelsHint = mk('div', 'hint', '');
    this._labelsPanel = this._panel('labels', '', false);
    this._labelsPanel.body.append(this._labelsHint, this._formLabels);
    this._labelsBox = this._labelsPanel.el;
    this._roomPanel = this._panel('room', '', false);
    this._roomPanel.body.append(this._formRoom, this._fillBox, this._labelsBox);
    this._roomBox = this._roomPanel.el;
    // Sensor-Modus: Block „Ring-Anzeige“ mit Voreinstellung, Sensor und Skala, den Farben des Rings direkt darunter und dem Icon
    this._formSensA = this._mkForm();
    this._formSensB = this._mkForm();
    this._sensColors = mk('div', 'colors');
    this._sensColors.hidden = true;
    this._sensPanel = this._panel('sens', '', true);
    this._sensPanel.body.append(this._formSensA, this._sensColors, this._formSensB);
    this._sensBox = this._sensPanel.el;
    this._sensBox.hidden = true;
    // Block „Temperatur und Luftfeuchte“: je Sensor mit seinen Farben direkt darunter (Temperatur-Formular ist _formRest)
    this._numTempBox = mk('div', 'colors');
    this._numTempBox.hidden = true;
    this._numHumBox = mk('div', 'colors');
    this._numHumBox.hidden = true;
    this._batBox = document.createElement('div');
    this._formRest = this._mkForm();
    this._formRest2 = this._mkForm();
    this._formLook = this._mkForm();
    this._formRest3 = this._mkForm();
    this._formView = this._mkForm();
    this._formCard = this._mkForm();
    this._styleBox = mk('div', 'colors');
    this._styleBox.hidden = true;
    this._formVent = this._mkForm();

    this._mapSec = document.createElement('div');
    this._mapSec.className = 'mapsec';
    this._mapSec.innerHTML =
      '<h3 id="mt"></h3><div class="hint" id="mh"></div><div class="mapbox" id="mb"></div>' +
      '<div class="slotname" id="sn"></div><div class="hint" id="sh"></div><div id="sw"></div>';
    this._mapSec.querySelector('#mb').addEventListener('click', (e) => {
      const b = e.target.closest('[data-slot]');
      if (!b) return;
      this._sel = b.dataset.slot;
      this._apply();
    });

    this._slotForm = document.createElement('ha-form');
    this._slotForm.computeLabel = (s) => {
      const ed = this._ed();
      return ed.slotLabels[s.name] || ed.labels[s.name] || s.name;
    };
    this._slotForm.addEventListener('value-changed', (e) => {
      e.stopPropagation();
      this._onSlot(e.detail.value || {});
    });
    this._mapSec.querySelector('#sw').appendChild(this._slotForm);
    this._colorBox = mk('div', 'colors');
    this._mapSec.querySelector('#sw').appendChild(this._colorBox);
    this._doorBox = mk('div', 'colors');
    this._doorBox.hidden = true;
    this._batColorBox = mk('div', 'colors');
    this._batColorBox.hidden = true;
    this._ringBox = mk('div', 'colors');
    this._ringBox.hidden = true;
    this._riskBox = mk('div', 'colors');
    this._riskBox.hidden = true;
    this._ventBox = mk('div', 'colors');
    this._ventBox.hidden = true;
    this._accentBox = mk('div', 'colors');

    // „Darstellung“ fasst Design, Akzentfarbe, Größen und Kartenstil in einem ausklappbaren Bereich zusammen
    this._cardHead = mk('div', 'subh');
    this._lookPanel = document.createElement('ha-expansion-panel');
    this._lookPanel.outlined = true;
    this._lookPanel.expanded = false;
    this._lookPanel.addEventListener('expanded-changed', (e) => {
      if (e.target === this._lookPanel) this._open = { ...(this._open || {}), look: !!e.detail?.expanded };
    });
    this._resetBox = mk('div', 'colors');
    this._resetBox.hidden = true;
    this._lookPanel.append(this._formLook, this._accentBox, this._formView, this._cardHead, this._formCard, this._styleBox, this._resetBox);

    // Farben stehen direkt bei dem, was sie färben: Tor und Ring unter Tor bzw. Thermostaten, Batteriefarben unter den Batterien, Akzentfarbe unter „Aussehen“
    this._climPanel = this._panel('clim', '', true);
    this._climPanel.body.append(this._formRest, this._numTempBox, this._formHum, this._numHumBox);
    this._climBox = this._climPanel.el;
    this.shadowRoot.append(style, this._formTop, this._modeNote, this._roomBox, this._formSpec, this._sensBox, this._doorBox, this._ringBox, this._batBox, this._batColorBox, this._formHeat, this._climBox, this._formVent, this._ventBox, this._formRest2, this._riskBox, this._formRest3, this._mapSec, this._lookPanel);
  }

  _mkForm() {
    const form = document.createElement('ha-form');
    form.computeLabel = (s) => {
      const L = this._ed().labels;
      if (LABEL_INCLUDE_KEYS.has(s.name)) return L.group_include;
      if (s.name.endsWith('_exclude_labels')) return L.group_exclude;
      const text = L[s.name] || s.name;
      // Einheiten der Fenster-Warnung: in °F stehen °F-Differenzen und °F statt K und °C in den Beschriftungen
      if (isFahrenheit(this._hass) && ['cold_diff', 'heat_diff'].includes(s.name)) return text.replace('(K)', '(°F)');
      if (isFahrenheit(this._hass) && s.name === 'min_room_temp') return text.replace('(°C)', '(°F)');
      return text;
    };
    // Bei der Voreinstellung „Leistung“ erklären die Hinweise zu Preset und Skala, woher der Wert kommt und wie die Farben entstehen
    form.computeHelper = (s) => {
      const power = this._config?.sensor_preset === 'power';
      const h = this._ed().helpers;
      if (power && s.name === 'sensor_max') return h.sensor_max_power;
      if (power && s.name === 'sensor_preset') return h.sensor_preset_power;
      if (['window_labels', 'cover_labels', 'motion_labels'].includes(s.name)) return h.pick_include;
      if (s.name.endsWith('_exclude_labels')) return h.group_exclude;
      return h[s.name];
    };
    form.addEventListener('value-changed', (e) => {
      e.stopPropagation();
      let cfg = {};
      const value = e.detail.value || {};
      Object.entries(value).forEach(([k, val]) => {
        const empty =
          val === '' || val === undefined || val === null || (Array.isArray(val) && !val.length);
        if (!empty && !['thermostats', 'climate', 'climates'].includes(k)) cfg[k] = val;
      });
      // Das Auswahlfeld liefert das Gewicht als Text, gespeichert wird die Zahl; ein einzelnes Heizungs-Label bleibt ein Text
      if (cfg.value_weight !== undefined) cfg.value_weight = Number(cfg.value_weight);
      if (Array.isArray(cfg.heat_label) && cfg.heat_label.length === 1) cfg.heat_label = cfg.heat_label[0];
      // Nur Abweichungen speichern: Standardwerte bleiben aus der Konfiguration
      Object.entries(this._formDefaults()).forEach(([k, d]) => {
        if (cfg[k] === d) delete cfg[k];
      });
      // Diese Werte pflegen eigene Eingabeblöcke, nicht die Formulare
      ['battery_ranges', 'battery_color', 'accent', 'card_border_color', 'card_background', 'ring_colors', 'risk_colors', 'door_colors', 'temp_ranges', 'temp_color', 'humidity_ranges', 'humidity_color', 'vent_colors', 'vent_ranges', 'vent_color', 'sensor_ranges', 'sensor_color'].forEach((k) => {
        if (this._config?.[k] !== undefined) cfg[k] = this._config[k];
        else delete cfg[k];
      });
      // Alle Thermostate sind gleichwertig: das erste wird intern als "climate" geführt
      const th = [].concat(value.thermostats || []).filter(Boolean);
      if (th[0]) cfg.climate = th[0];
      if (th.length > 1) cfg.climates = th.slice(1);
      // Neuer Bereich gewählt: leere Felder automatisch befüllen
      // Moduswechsel: die Einstellungen der anderen Modi bleiben gespeichert (Sommer-/Winter-Umschalten); der Editor bietet „Jetzt entfernen“ an.
      // Der neue Modus befüllt seine leeren Felder aus dem Raum.
      const switched = !!this._config && ((this._config.mode || 'thermostat') !== (cfg.mode || 'thermostat') || cfg.sensor_preset !== this._config.sensor_preset);
      if (cfg.light_area && (cfg.light_area !== this._config?.light_area || switched)) {
        cfg = this._autoFill(cfg, this._config?.light_area);
      }
      this._config = cfg;
      this._fire();
      this._apply();
    });
    return form;
  }

  _fire() {
    this.dispatchEvent(
      new CustomEvent('config-changed', { detail: { config: toUser(this._config) }, bubbles: true, composed: true })
    );
  }

  _ed() {
    return ED[resolveLang(this._hass)];
  }

  setConfig(config) {
    this._config = fromUser(config);
    this._apply();
  }

  set hass(hass) {
    const prev = this._hass;
    this._hass = hass;
    if (!prev) this._loadLabel();
    // Zustände ändern sich ständig: dann bekommen die Formulare nur das neue hass. Neu aufgebaut wird bei Registries oder Sprache.
    if (!prev || prev.entities !== hass.entities || prev.areas !== hass.areas || prev.devices !== hass.devices || resolveLang(prev) !== resolveLang(hass) || sysTempUnit(prev) !== sysTempUnit(hass)) this._apply();
    else [...this._forms(), this._slotForm, ...Object.values(this._batForms || {})].forEach((f) => (f.hass = hass));
  }

  _forms() {
    return [this._formTop, this._formRoom, this._formSpec, this._formSensA, this._formSensB, this._formRest, this._formHum, this._formHeat, this._formLabels, this._formVent, this._formRest2, this._formRest3, this._formLook, this._formView, this._formCard];
  }

  async _loadLabel() {
    try {
      const list = await this._hass.callWS({ type: 'config/label_registry/list' });
      const lang = resolveLang(this._hass);
      const find = (l) => list.find((x) => x.name.toLowerCase() === DEFAULT_LABELS[l].heat.toLowerCase());
      const hit = find(lang) || find(otherLang(lang));
      this._defaultLabelId = hit ? hit.label_id : null;
    } catch (e) {
      this._defaultLabelId = DEFAULT_LABELS[resolveLang(this._hass)].heat.toLowerCase();
    }
    this._labelReady = true;
    this._schemaKey = null;
    this._apply();
  }

  // Befüllt nur leere Felder anhand des gewählten Bereichs (bereits gesetzte Werte bleiben)
  // Labels der Thermostat-Entitäten (Zeitplan, Automation, Sollwerte): die eigene Auswahl oder das Standard-Label der Sprache
  _heatIds(cfg) {
    const own = [].concat(cfg?.heat_label || []).filter(Boolean);
    return own.length ? own : this._labelReady && this._defaultLabelId ? [this._defaultLabelId] : [];
  }

  // Standardwerte der Editor-Felder; die Fenster-Warnung hat in °F eigene Standardwerte
  _formDefaults() {
    return isFahrenheit(this._hass) ? { ...FORM_DEFAULTS, ...riskDefaults(this._hass) } : FORM_DEFAULTS;
  }

  _autoFill(cfg, prevArea) {
    return autoFillFromArea(this._hass, cfg, this._heatIds(cfg), prevArea);
  }



  // Das Slot-Formular enthält Slot-Eigenschaften und die Icon-Felder der festen Funktionen.
  // Die Icon-Felder gehören zur Karten-Konfiguration (icon_window usw.), alles andere zum Slot.
  _onSlot(val) {
    const slot = {};
    const cfg = { ...this._config };
    // Farben je Zustand und Farbbereiche gelten nur für die gewählte Funktion und Entität
    const prev = effectiveSlots(cfg)[this._sel] || {};
    const sameEntity = prev.entity === val.entity && (prev.type || 'none') === (val.type || 'none');
    Object.entries(val).forEach(([k, x]) => {
      const empty = x === '' || x === undefined || x === null || (Array.isArray(x) && !x.length);
      if (DEFAULT_ICONS[k] !== undefined) {
        if (empty) delete cfg[k];
        else cfg[k] = x;
        return;
      }
      if (!empty) slot[k] = x;
    });
    if (!slot.type) slot.type = 'none';
    // Standardwerte nicht speichern; Beschriftung und Aktionen gibt es nur bei eigenen Entitäten
    Object.entries(SLOT_FORM_DEFAULTS).forEach(([k, d]) => {
      if (slot.type !== 'custom' || slot[k] === d) delete slot[k];
    });
    if (slot.type !== 'custom') delete slot.label_text;
    if (slot.type !== 'power' || slot.unit === 'auto') delete slot.unit;
    if (slot.type !== 'media' || slot.on_is_active !== false) delete slot.on_is_active;
    if (!sameEntity) ['state_colors', 'ranges'].forEach((k) => delete slot[k]);
    const slots = JSON.parse(JSON.stringify(effectiveSlots(cfg)));
    slots[this._sel] = slot;
    this._config = { ...cfg, slots };
    this._fire();
    this._apply();
  }

  // Zustände einer Entität: feste Liste der Domain, Attribut options / hvac_modes, vorhandene Farben, aktueller Zustand.
  // Bei Textsensoren ohne Liste kommen die Zustände der letzten 7 Tage aus dem Verlauf dazu.
  _statesFor(id, own = this._config?.slots?.[this._sel]?.state_colors) {
    const e = id && this._hass?.states?.[id];
    if (!e) return [];
    const dom = id.split('.')[0];
    const a = e.attributes || {};
    const list = [
      ...(a.options || a.hvac_modes || a.operation_list || a.preset_modes || DOMAIN_STATES[dom] || []),
      ...Object.keys(own || {}),
      ...(this._hist?.[id] || []),
      e.state,
      'unavailable',
      'unknown',
    ];
    const noList = !(a.options || a.hvac_modes || a.operation_list || DOMAIN_STATES[dom]);
    if (noList && ['sensor', 'input_text', 'text'].includes(dom) && !this._numeric(e) && !this._histLoading?.[id]) this._loadHistory(id);
    return [...new Set(list.map(String))];
  }

  // Zahlen (mit Einheit oder state_class) bekommen Schwellwerte, alles andere Farben je Zustand
  _numeric(e) {
    return !!e && (isNum(e.state) || !!e.attributes?.unit_of_measurement || !!e.attributes?.state_class);
  }

  async _loadHistory(id) {
    this._histLoading = { ...(this._histLoading || {}), [id]: true };
    try {
      const end = new Date();
      const res = await this._hass.callWS({
        type: 'history/history_during_period',
        start_time: new Date(end.getTime() - 7 * 86400000).toISOString(),
        end_time: end.toISOString(),
        entity_ids: [id],
        include_start_time_state: true,
        significant_changes_only: false,
        minimal_response: true,
        no_attributes: true,
      });
      const states = (res?.[id] || []).map((x) => x.s ?? x.state).filter((x) => x !== undefined && x !== null && x !== '');
      this._hist = { ...(this._hist || {}), [id]: [...new Set(states.map(String))] };
      this._slotKey = null;
      this._apply();
    } catch (err) {
      /* ohne Verlauf bleiben nur die bekannten Zustände */
    }
  }

  // "Standardfarbe" wird nur gebraucht, solange ein Zustand ohne eigene Farbe auftreten kann.
  // Bei geschlossener Zustandsmenge (Liste der Domain bzw. options) und Farben für alle echten Zustände entfällt sie.
  _stdColorHidden(slot) {
    const e = this._hass?.states?.[slot.entity];
    if (!e || this._numeric(e)) return false;
    const a = e.attributes || {};
    if (!(a.options || a.hvac_modes || a.operation_list || DOMAIN_STATES[slot.entity.split('.')[0]])) return false;
    const real = this._statesFor(slot.entity).filter((x) => !['unavailable', 'unknown'].includes(x));
    return real.length > 0 && real.every((x) => rawStateColor(slot.state_colors, x));
  }

  _accentRgb() {
    return toRgb(this._config?.accent) || toRgb(DEFAULT_ACCENT);
  }

  // Standardfarbe eines Zustands als [r, g, b]
  _stateDefault(slot, key) {
    if (STATE_DEFS[slot.type]) {
      const hex = STATE_DEFAULTS[slot.type][key];
      return hex ? toRgb(hex) : this._accentRgb();
    }
    return INACTIVE_STATES.includes(key) ? toRgb(HEX.muted) : toRgb(slot.color) || this._accentRgb();
  }

  // Anzeigename eines Zustands im Editor
  _stateLabel(slot, key) {
    const own = this._ed().stateNames[slot.type]?.[key];
    if (own) return own;
    const ent = this._hass?.states?.[slot.entity];
    let txt = key;
    try {
      if (ent && this._hass.formatEntityState && !['unavailable', 'unknown'].includes(key)) txt = this._hass.formatEntityState(ent, key);
    } catch (err) {
      /* Rohwert bleibt */
    }
    return txt && txt !== key ? `${txt} (${key})` : key;
  }

  // Bausteine der Farbbereiche: Wert setzen/entfernen, Zustandsfarbe in einer Zuordnung, mehrere Werte entfernen, Farbbereiche speichern.
  // mut ist _mutCfg (Karte) oder _mutSlot (Symbol); on/off gelten auch als true/false (YAML).
  _put(key, mut = this._mutCfg) {
    return (hex) =>
      mut.call(this, (o) => {
        if (hex) o[key] = hex;
        else delete o[key];
      });
  }

  _putMap(key, state, mut = this._mutCfg) {
    return (hex) =>
      mut.call(this, (o) => {
        const m = { ...(o[key] || {}) };
        [state, state === 'on' ? 'true' : state === 'off' ? 'false' : null].forEach((k) => k && delete m[k]);
        if (hex) m[state] = hex;
        if (Object.keys(m).length) o[key] = m;
        else delete o[key];
      });
  }

  _clear(keys, mut = this._mutCfg) {
    return () => mut.call(this, (o) => keys.forEach((k) => delete o[k]));
  }

  // Sortiert, ohne Zeilen ohne Zahl; leer = Eintrag entfällt (keepEmpty: leere Liste bleibt, isDefault: Standard wird nicht gespeichert)
  _rows(key, dir, { mut = this._mutCfg, keepEmpty = false, isDefault } = {}) {
    return (list) =>
      mut.call(this, (o) => {
        const valid = list.filter((r) => isNum(r.lim));
        const out = valid.map((r) => ({ [dir]: Number(r.lim), ...(r.color ? { color: r.color } : {}) })).sort((a, b) => a[dir] - b[dir]);
        if ((isDefault && isDefault(valid)) || (!out.length && !keepEmpty)) delete o[key];
        else o[key] = out;
      });
  }

  _button(parent, label, fn) {
    const b = mk('button', 'cbtn wide', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    parent.append(b);
    return b;
  }

  // Bereich nur neu aufbauen, wenn sich Sichtbarkeit, Eingaben oder Sprache ändern
  _section(box, cache, show, deps, build) {
    box.hidden = !show;
    const key = JSON.stringify([show, ...deps, resolveLang(this._hass)]);
    if (key === this[cache]) return;
    this[cache] = key;
    box.replaceChildren();
    if (show) build(this._ed());
  }

  // Farbe je Zustand in einer Zuordnung (Tor, Ring, Fenster-Warnung)
  _stateMap(box, cache, o) {
    const c = this._config;
    this._section(box, cache, o.show, [c[o.key] || null, ...(o.deps || [])], (ed) => {
      const map = c[o.key];
      const changed = !!(map && Object.keys(map).length);
      const body = this._detail(box, o.id, o.title(ed), changed);
      body.append(mk('div', 'hint', o.info(ed)));
      Object.entries(o.defs).forEach(([k, def]) => body.append(this._colorRow(o.label(ed, k), rawStateColor(map, k), toRgb(def), this._putMap(o.key, k))));
      if (changed) this._button(body, o.reset(ed), this._clear([o.key]));
    });
  }

  // Ausklappbarer Block für Farben; der Zustand (offen/zu) bleibt beim Neuaufbau erhalten
  // Aufklappbarer Bereich im Stil der Home-Assistant-Blöcke (ha-expansion-panel); ohne diese Komponente ein einfaches details-Element
  _panel(id, title, expanded = false) {
    const body = mk('div', 'cbody');
    const remember = (open) => {
      this._open = { ...(this._open || {}), [id]: !!open };
    };
    let el;
    if (customElements.get('ha-expansion-panel')) {
      el = document.createElement('ha-expansion-panel');
      el.outlined = true;
      el.header = title;
      el.expanded = expanded;
      el.addEventListener('expanded-changed', (e) => {
        e.stopPropagation();
        remember(e.detail?.expanded ?? el.expanded);
      });
      el.append(body);
      el.setTitle = (t) => {
        el.header = t;
      };
    } else {
      el = mk('details', 'cdet');
      el.open = expanded;
      const sum = mk('summary', '', title);
      el.addEventListener('toggle', () => remember(el.open));
      el.append(sum, body);
      el.setTitle = (t) => {
        sum.textContent = t;
      };
    }
    return { el, body };
  }

  _detail(box, id, title, changed = false) {
    const { el, body } = this._panel(id, changed ? `${title} ${this._ed().changed}` : title, !!this._open?.[id]);
    box.append(el);
    return body;
  }


  // Farbzeile: Farbfeld, Hex-Eingabe und Knopf "Standard". Gespeichert wird Hex (#rrggbb); leer = Standardfarbe (onChange(null)).
  _colorRow(label, value, def, onChange) {
    const ed = this._ed();
    const cur = toRgb(value);
    const shown = cur || def || [128, 128, 128];
    const row = mk('div', 'crow');
    if (label) row.append(mk('div', 'clabel', label));
    const main = mk('div', 'cmain');
    const pick = mk('input');
    pick.type = 'color';
    pick.value = rgbToHex(shown);
    const txt = mk('input', 'hex');
    txt.type = 'text';
    txt.value = cur ? rgbToHex(cur) : '';
    txt.placeholder = rgbToHex(def || shown);
    const btn = mk('button', 'cbtn', ed.colorDefault);
    btn.type = 'button';
    btn.disabled = !cur;
    const hint = mk('div', 'chint', `${cur ? ed.colorValue : ed.colorDefaultHint}: ${rgbToHex(shown).toUpperCase()}`);
    const commit = (rgb) => onChange(rgb && def && sameRgb(rgb, def) ? null : rgb ? rgbToHex(rgb) : null);
    pick.addEventListener('change', () => commit(toRgb(pick.value)));
    txt.addEventListener('change', () => {
      const t = txt.value.trim();
      if (!t) return commit(null);
      const rgb = toRgb(t);
      if (!rgb) {
        txt.classList.add('bad');
        hint.textContent = ed.colorInvalid;
        return;
      }
      commit(rgb);
    });
    btn.addEventListener('click', () => onChange(null));
    main.append(pick, txt, btn);
    row.append(main, hint);
    return row;
  }

  _mutSlot(fn) {
    const slots = JSON.parse(JSON.stringify(effectiveSlots(this._config)));
    const cur = slots[this._sel] || { type: 'none' };
    fn(cur);
    slots[this._sel] = cur;
    this._config = { ...this._config, slots };
    this._fire();
    this._apply();
  }

  _mutCfg(fn) {
    const cfg = { ...this._config };
    fn(cfg);
    this._config = cfg;
    this._fire();
    this._apply();
  }

  // Farbbereiche: Grundbereich + Zeilen "Ab Wert" / "Unter Wert" mit Farbe, "×", Hinzufügen und Zurücksetzen.
  // o: { dir 'above'|'below', rows [{ lim, color }], baseValue, baseDef, baseLabel, onBase(hex|null), onRows(list), newColor, canReset, onReset, resetLabel }
  _rangesUI(box, o) {
    const ed = this._ed();
    const base = mk('div', 'rrow');
    const bl = mk('div', 'rlabel');
    bl.append(mk('div', 'clabel', ed.rangeBase));
    const all = mk('input', 'num');
    all.value = ed.rangeAll;
    all.disabled = true;
    bl.append(all);
    base.append(bl, this._colorRow(o.baseLabel, o.baseValue, o.baseDef, o.onBase));
    box.append(base);
    o.rows.forEach((r, i) => {
      const line = mk('div', 'rrow');
      const left = mk('div', 'rlabel');
      left.append(mk('div', 'clabel', o.dir === 'below' ? ed.rangeBelow : ed.rangeFrom));
      const num = mk('input', 'num');
      num.type = 'number';
      num.step = 'any';
      num.value = String(r.lim);
      num.addEventListener('change', () => {
        if (isNum(num.value)) o.onRows(o.rows.map((x, j) => (j === i ? { ...x, lim: Number(num.value) } : x)));
      });
      left.append(num);
      const cr = this._colorRow(ed.rangeColor, r.color, o.baseDef, (hex) => o.onRows(o.rows.map((x, j) => (j === i ? { ...x, color: hex || undefined } : x))));
      const del = mk('button', 'cbtn x', '×');
      del.type = 'button';
      del.title = ed.rangeRemove;
      del.addEventListener('click', () => o.onRows(o.rows.filter((_, j) => j !== i)));
      cr.querySelector('.cmain').append(del);
      line.append(left, cr);
      box.append(line);
    });
    const dup = o.rows.map((r) => r.lim).filter((a, i, arr) => arr.indexOf(a) !== i);
    if (dup.length) box.append(mk('div', 'cerr', ed.rangeDup.replace('{n}', [...new Set(dup)].join(', '))));
    const add = mk('button', 'cbtn wide', ed.rangeAdd);
    add.type = 'button';
    add.addEventListener('click', () => {
      const lims = o.rows.map((r) => r.lim);
      const next = lims.length ? Math.max(...lims) + (o.step ?? 10) : o.start ?? (o.dir === 'below' ? 20 : 0);
      o.onRows([...o.rows, { lim: next, color: o.newColor }]);
    });
    box.append(add);
    if (o.canReset) {
      const reset = mk('button', 'cbtn wide', o.resetLabel);
      reset.type = 'button';
      reset.addEventListener('click', o.onReset);
      box.append(reset);
    }
  }

  // Farben des gewählten Slots: je Zustand (feste Funktionen, Entitäten mit Zuständen) oder als Bereiche (Zahlenwerte)
  _renderColors(slot) {
    const ed = this._ed();
    const box = this._colorBox;
    // Slot „Batterie“: die Batteriefarben stehen hier wie die Farben der anderen Gruppen (dieselbe Einstellung wie bei den Thermostat-Batterien)
    if (slot.type === 'battery') {
      this._colorKey = null;
      box.hidden = false;
      this._batColorsInto(box, '_slotBatKey', true, 'slotbat', isThermo(this._config) && this._thermostats().length > 0 ? 'batSharedThermo' : null);
      return;
    }
    this._slotBatKey = null;
    const ent = this._hass.states[slot.entity];
    const custom = slot.type === 'custom' && !!ent;
    const power = slot.type === 'power';
    const numeric = power || (custom && this._numeric(ent));
    const incomplete = this._slotMissing(slot).length > 0;
    const mode = incomplete ? null : STATE_DEFS[slot.type] ? 'states' : numeric ? 'ranges' : custom ? 'states' : null;
    const states = incomplete ? [] : STATE_DEFS[slot.type] || (custom && !numeric ? this._statesFor(slot.entity) : []);
    const hidden = custom && !numeric && this._stdColorHidden(slot);
    const key = JSON.stringify([this._sel, mode, slot.type, slot.entity, slot.state_colors || null, slot.ranges || null, slot.color || null, states, hidden, resolveLang(this._hass), this._config.accent || null]);
    if (key === this._colorKey) return;
    this._colorKey = key;
    box.replaceChildren();
    if (!mode) return;

    const std = this._accentRgb();
    const mut = this._mutSlot;
    const resetAll = this._clear(['state_colors', 'ranges', 'color'], mut);
    const changed = !!(slot.state_colors || slot.ranges || slot.color);
    const body = this._detail(box, `slot:${this._sel}`, mode === 'ranges' ? ed.rangesTitle : ed.slotLabels.stateColors, changed);
    body.append(mk('div', 'hint', mode === 'ranges' ? ed.rangesInfo + (power ? ` ${ed.powerRangesHint}` : '') : custom ? ed.statesInfoCustom : ed.statesInfo));

    if (mode === 'states') {
      states.forEach((st) => body.append(this._colorRow(this._stateLabel(slot, st), rawStateColor(slot.state_colors, st), this._stateDefault(slot, st), this._putMap('state_colors', st, mut))));
      if (custom && !hidden) body.append(this._colorRow(ed.slotLabels.color, slot.color, std, this._put('color', mut)));
      if (custom) {
        const add = mk('div', 'addrow');
        const inp = mk('input', 'hex');
        inp.type = 'text';
        inp.placeholder = ed.slotLabels.state_extra;
        const btn = mk('button', 'cbtn', ed.stateAdd);
        btn.type = 'button';
        btn.addEventListener('click', () => {
          const name = inp.value.trim();
          if (!name) return;
          this._mutSlot((cur) => {
            cur.state_colors = { ...(cur.state_colors || {}), [name]: rgbToHex(this._accentRgb()) };
          });
        });
        add.append(inp, btn);
        body.append(add, mk('div', 'chint', ed.slotLabels.stateExtraHelp));
      }
      if (changed) this._button(body, ed.statesReset, resetAll);
    } else {
      this._rangesUI(body, {
        dir: 'above', rows: slotRanges(slot).map((r) => ({ lim: r.above, color: r.color })), baseLabel: ed.slotLabels.color, baseValue: slot.color, baseDef: std, newColor: HEX.warn,
        onBase: this._put('color', mut), onRows: this._rows('ranges', 'above', { mut }), canReset: changed, onReset: resetAll, resetLabel: ed.rangeReset,
      });
    }
  }


  // Farben des Garagentors je Zustand
  _renderDoorColors() {
    const c = this._config;
    this._stateMap(this._doorBox, '_doorKey', {
      id: 'door', key: 'door_colors', show: c.mode === 'garage' && !!c.door, defs: DOOR_DEFAULTS,
      title: (ed) => ed.titles.doorColors, info: (ed) => ed.statesInfo, label: (ed, k) => ed.labels[`color_door_${k}`], reset: (ed) => ed.doorReset,
    });
  }

  // Batteriefarben: Bereiche "unter Wert". Ohne eigene Einstellung gelten die Standardwerte (15 % rot, 30 % orange, sonst grün).
  // Batteriefarben: eine Einstellung für die Thermostat-Batterien und für Positionen vom Typ „Batterie“. Sie erscheint im Thermostat-Bereich
  // (Thermostat-Modus mit Batteriesensor) und beim Slot „Batterie“; der Hinweis zeigt, wo sie sonst noch gilt.
  _batColorsInto(box, cache, show, id, note) {
    const c = this._config;
    this._section(box, cache, show, [c.battery_ranges || null, c.battery_color || null, note || null], (ed) => {
      const rows = Array.isArray(c.battery_ranges)
        ? c.battery_ranges.filter((r) => r && isNum(r.below)).map((r) => ({ lim: Number(r.below), color: r.color }))
        : BATTERY_DEFAULTS.map((r) => ({ lim: r.below, color: r.color }));
      const isDefault = (list) =>
        list.length === BATTERY_DEFAULTS.length &&
        [...list].sort((a, b) => a.lim - b.lim).every((r, i) => r.lim === BATTERY_DEFAULTS[i].below && sameRgb(toRgb(r.color), toRgb(BATTERY_DEFAULTS[i].color)));
      const body = this._detail(box, id, ed.batColorsTitle, !!(c.battery_ranges || c.battery_color));
      body.append(mk('div', 'hint', note ? `${ed.batColorsInfo} ${ed[note]}` : ed.batColorsInfo));
      this._rangesUI(body, {
        dir: 'below', rows, baseLabel: ed.batBase, baseValue: c.battery_color, baseDef: toRgb(HEX.ok), newColor: HEX.warn,
        onBase: this._put('battery_color'), onRows: this._rows('battery_ranges', 'below', { keepEmpty: true, isDefault }),
        canReset: !!(c.battery_ranges || c.battery_color), onReset: this._clear(['battery_ranges', 'battery_color']), resetLabel: ed.batReset,
      });
    });
  }

  _renderBatteryColors() {
    const c = this._config;
    // Nur sinnvoll, wenn mindestens ein Thermostat einen Batteriesensor hat (automatisch gefunden oder gewählt)
    const show = isThermo(c) && this._thermostats().some((id) => c.batteries?.[id] || findBattery(this._hass, id));
    const slotBat = Object.values(effectiveSlots(c)).some((x) => x && x.type === 'battery');
    this._batColorsInto(this._batColorBox, '_batColorKey', show, 'bat', slotBat ? 'batSharedSlot' : null);
  }

  // Farben der Außentemperatur-Warnung am Fenster-Symbol
  _renderRiskColors() {
    const c = this._config;
    this._stateMap(this._riskBox, '_riskKey', {
      id: 'risk', key: 'risk_colors', show: c.mode !== 'garage' && !!c.outdoor_temperature && [].concat(c.window || []).length > 0, defs: RISK_COLORS,
      title: (ed) => ed.riskColorsTitle, info: (ed) => ed.riskInfo, label: (ed, k) => ed.riskLabels[k], reset: (ed) => ed.riskReset,
    });
  }

  // Farbbereiche für Zahlenwerte: „ab Wert“, Grundfarbe darunter. Temperatur und Luftfeuchte haben je einen Block direkt unter ihrem Sensor,
  // die Farben des Rings im Sensor-Modus (je nach Voreinstellung Temperatur, Luftfeuchte oder Sensor) stehen in der „Ring-Anzeige“ direkt unter der Skala.
  // Vorschläge für Temperatur gelten in der Einheit von Home Assistant (°C oder °F).
  _renderNumColors() {
    const c = this._config;
    const shows = { temp: !!c.temperature || (isThermo(c) && this._thermostats().length > 0), hum: !!c.humidity, sensor: c.mode === 'sensor' && presetOf(c).colors === 'sensor' };
    const ringKind = c.mode === 'sensor' && shows[presetOf(c).colors] ? presetOf(c).colors : null;
    this._numColorsInto(this._numTempBox, '_numTKey', shows.temp && ringKind !== 'temp' ? ['temp'] : [], 'detail');
    this._numColorsInto(this._numHumBox, '_numHKey', shows.hum && ringKind !== 'hum' ? ['hum'] : [], 'detail');
    this._numColorsInto(this._sensColors, '_sensKey', ringKind ? [ringKind] : [], 'ring');
  }

  _numColorsInto(box, cache, kinds, mode) {
    const c = this._config;
    const F = isFahrenheit(this._hass);
    const used = (k) => !!(c[NUM_COLOR_SPECS[k].rangesKey] || c[NUM_COLOR_SPECS[k].colorKey]);
    const deps = [kinds, c.sensor_preset || null, c.sensor_max ?? null, F, kinds.map((k) => [c[NUM_COLOR_SPECS[k].rangesKey] || null, c[NUM_COLOR_SPECS[k].colorKey] || null])];
    this._section(box, cache, kinds.length > 0, deps, (ed) => {
      const body = mode === 'detail' ? this._detail(box, `num:${kinds[0]}`, ed[`${kinds[0]}ColorsTitle`], used(kinds[0])) : box;
      if (mode === 'detail') body.append(mk('div', 'hint', ed.numKindInfo));
      else body.append(mk('h4', '', ed.ringNumTitle), mk('div', 'chint', ed.ringNumInfo));
      kinds.forEach((kind) => {
        const sp = NUM_COLOR_SPECS[kind];
        const val = (x) => (typeof x === 'function' ? x(c, F) : x);
        const changed = used(kind);
        this._rangesUI(body, {
          dir: 'above', rows: slotRanges({ ranges: c[sp.rangesKey] }).map((r) => ({ lim: r.above, color: r.color })),
          baseLabel: ed.numBase, baseValue: c[sp.colorKey], baseDef: toRgb('#94a3b8'), newColor: HEX.warn, start: val(sp.start), step: val(sp.step),
          onBase: this._put(sp.colorKey), onRows: this._rows(sp.rangesKey, 'above'),
          canReset: changed, onReset: this._clear([sp.rangesKey, sp.colorKey]), resetLabel: ed[`${kind}Reset`],
        });
        const pr = val(sp.preset);
        if (!changed && pr) {
          this._button(body, ed[`${kind}Preset`], () =>
            this._mutCfg((cfg) => {
              if (pr.base) cfg[sp.colorKey] = pr.base;
              cfg[sp.rangesKey] = pr.ranges.map((r) => ({ ...r }));
            })
          );
        }
      });
    });
  }

  // Ringfarben im Thermostat-Modus: Heizt, Bereit, Aus, Offline/unbekannt (gestrichelt) und der Marker der gemessenen Temperatur
  _renderRingColors() {
    const c = this._config;
    this._stateMap(this._ringBox, '_ringKey', {
      id: 'ring', key: 'ring_colors', show: isThermo(c) && this._thermostats().length > 0, deps: [c.accent || null],
      defs: { heating: HEX.heat, ready: rgbToHex(this._accentRgb()), off: '#1e293b', offline: HEX.alert, marker: '#f8fafc' },
      title: (ed) => ed.ringColorsTitle, info: (ed) => ed.ringInfo, label: (ed, k) => ed.ringLabels[k], reset: (ed) => ed.ringReset,
    });
  }

  // Farben der Lüftungsempfehlung: je Empfehlung (Standard wie in der FreshAirIQ-Raumkarte) oder als Bereiche bei Zahlenwerten
  _renderVentColors() {
    const c = this._config;
    const ent = c.vent ? this._hass.states[c.vent] : null;
    const numeric = !!ent && this._numeric(ent);
    const extras = ent && !numeric ? this._statesFor(c.vent, c.vent_colors).filter((x) => !['unavailable', 'unknown'].includes(x) && !VENT_ACTIONS.includes(ventKey(x))) : [];
    this._section(this._ventBox, '_ventKey', !!ent, [c.vent || null, numeric, extras, c.vent_colors || null, c.vent_ranges || null, c.vent_color || null], (ed) => {
      const neutral = toRgb('#94a3b8');
      const changed = !!(c.vent_colors || c.vent_ranges || c.vent_color);
      const reset = this._clear(['vent_colors', 'vent_ranges', 'vent_color']);
      const body = this._detail(this._ventBox, 'vent', ed.ventColorsTitle, changed);
      body.append(mk('div', 'hint', ed.ventInfo));
      if (numeric) {
        this._rangesUI(body, {
          dir: 'above', rows: slotRanges({ ranges: c.vent_ranges }).map((r) => ({ lim: r.above, color: r.color })),
          baseLabel: ed.ventBase, baseValue: c.vent_color, baseDef: neutral, newColor: HEX.warn,
          onBase: this._put('vent_color'), onRows: this._rows('vent_ranges', 'above'), canReset: changed, onReset: reset, resetLabel: ed.ventReset,
        });
        return;
      }
      const row = (k, label, def) => body.append(this._colorRow(label, rawStateColor(c.vent_colors, k), def, this._putMap('vent_colors', k)));
      VENT_ACTIONS.forEach((k) => row(k, ed.ventActions[k], toRgb(VENT_DEFAULTS[k])));
      extras.forEach((k) => row(k, k, toRgb(c.vent_color) || neutral));
      if (changed) this._button(body, ed.ventReset, reset);
    });
  }

  // Akzentfarbe (Standard: Türkis; im Theme-Design die Primärfarbe des Themes)
  _renderAccent() {
    const c = this._config;
    const theme = c.design === 'theme';
    this._section(this._accentBox, '_accentKey', !(theme && !c.accent), [c.accent || null, theme], (ed) => {
      const body = this._detail(this._accentBox, 'accent', ed.labels.accent, !!c.accent);
      body.append(this._colorRow(ed.labels.accent, c.accent, toRgb(DEFAULT_ACCENT), this._put('accent')), mk('div', 'chint', ed.helpers.accent));
    });
  }

  // „Darstellung zurücksetzen“: zweiter Tipp bestätigt (kein Dialog, damit es auch in der App funktioniert)
  _renderAppearanceReset() {
    const c = this._config;
    if (this._armedFor !== c) this._armed = false;
    const used = APPEARANCE_RESET_KEYS.some((k) => c[k] !== undefined);
    this._section(this._resetBox, '_resetKey', used, [this._armed], (ed) => {
      this._button(this._resetBox, this._armed ? ed.appearanceResetConfirm : ed.appearanceReset, () => {
        if (!this._armed) {
          this._armed = true;
          this._armedFor = this._config;
          this._resetKey = null;
          this._renderAppearanceReset();
          return;
        }
        this._armed = false;
        this._mutCfg((cfg) => APPEARANCE_RESET_KEYS.forEach((k) => delete cfg[k]));
      });
      this._resetBox.append(mk('div', 'chint', ed.appearanceResetInfo));
    });
  }

  // „Entitäten dem Raum neu zuordnen“ (im Block „Raum“): ersetzt Thermostat, Fenster, Beschattung, Melder und Sensoren durch die des gewählten Raums
  _renderRefill() {
    const c = this._config;
    this._section(this._fillBox, '_fillKey', !!c.light_area, [c.light_area || null], (ed) => {
      this._button(this._fillBox, ed.refill, () =>
        this._mutCfg((cfg) => {
          const out = autoFillFromArea(this._hass, cfg, this._heatIds(cfg), cfg.light_area, { replace: true });
          Object.keys(cfg).forEach((k) => delete cfg[k]);
          Object.assign(cfg, out);
        })
      );
      this._fillBox.append(mk('div', 'chint', ed.refillInfo));
    });
  }

  // Hinweis unter Bereich und Modus: Einstellungen anderer Modi bleiben gespeichert und können mit einem Tipp entfernt werden
  _renderLeftovers() {
    const keys = modeLeftoverKeys(this._config);
    this._section(this._modeNote, '_noteKey', keys.length > 0, [keys.join(',')], (ed) => {
      const names = [...new Set(keys.map((k) => ed.leftoverNames[LEFTOVER_NAMES[k]]))].join(', ');
      this._modeNote.append(mk('div', 'hint', `${ed.leftoverInfo} ${names}`));
      this._button(this._modeNote, ed.leftoverRemove, () =>
        this._mutCfg((cfg) => {
          keys.forEach((k) => delete cfg[k]);
        })
      );
    });
  }

  // Rahmen- und Hintergrundfarbe der Karte, dazu „Kartenstil zurücksetzen“
  _renderStyleColors() {
    const c = this._config;
    const dark = c.design !== 'theme';
    const keys = ['card_radius', 'card_border_width', 'card_opacity', 'card_blur', 'card_border_color', 'card_background', 'card_image', 'card_image_size', 'card_image_position', 'card_image_dim'];
    const set = keys.some((k) => c[k] !== undefined) || c.card_shadow === false;
    this._section(this._styleBox, '_styleKey', true, [dark, c.card_border_color || null, c.card_background || null, set, c.accent || null], (ed) => {
      const body = this._detail(this._styleBox, 'cardstyle', ed.styleColorsTitle, !!(c.card_border_color || c.card_background));
      body.append(mk('div', 'hint', ed.styleInfo));
      body.append(this._colorRow(ed.labels.card_border_color, c.card_border_color, this._accentRgb(), this._put('card_border_color')));
      if (dark || c.card_background) body.append(this._colorRow(ed.labels.card_background, c.card_background, toRgb('#0f172a'), this._put('card_background')));
      if (set) this._button(body, ed.styleReset, this._clear([...keys, 'card_shadow']));
    });
  }

  _inArea(areaId) {
    return entitiesInArea(this._hass, areaId);
  }



  _schemas() {
    const cfg = this._config || {};
    const hass = this._hass;
    const ed = this._ed();
    const areaId = cfg.light_area;
    const inArea = cfg.area_filter !== false && areaId ? this._inArea(areaId) : null;
    const labelIds = this._heatIds(cfg);
    const exclG = new Set([].concat(cfg.labels_exclude || []).filter(Boolean));
    const exclH = new Set([...exclG, ...[].concat(cfg.heat_exclude_labels || []).filter(Boolean)]);
    const areaIcon = areaId ? hass.areas?.[areaId]?.icon : undefined;
    const garage = cfg.mode === 'garage';
    const thermo = isThermo(cfg);
    const F = isFahrenheit(hass);
    const preset = SENSOR_PRESETS[cfg.sensor_preset] ? cfg.sensor_preset : 'temperature';

    // deviceClass: einzelne Klasse oder Liste von Klassen
    const ent = (domain, deviceClass, opt = {}) => {
      const { area = true, device = null, label = false, multiple = false, grp = null } = opt;
      const doms = Array.isArray(domain) ? domain : [domain];
      const classes = deviceClass ? [].concat(deviceClass) : null;
      const sel = { domain };
      if (multiple) sel.multiple = true;
      if (deviceClass) sel.device_class = deviceClass;

      const useArea = area && inArea && !device;
      const useLabel = label && labelIds.length > 0;
      // Ausschluss: global (und bei Thermostat-Entitäten zusätzlich Heizung); Fenster, Beschattung und Melder haben außerdem eigene Einschluss- und Ausschluss-Labels
      const ex = label ? exclH : grp ? new Set([...exclG, ...[].concat(cfg[`${grp}_exclude_labels`] || []).filter(Boolean)]) : exclG;
      const inc = grp ? new Set([].concat(cfg[`${grp}_labels`] || []).filter(Boolean)) : new Set();
      if (useArea || device || useLabel || ex.size || inc.size) {
        const list = Object.keys(hass.entities || {}).filter((id) => {
          if (!doms.includes(id.split('.')[0])) return false;
          if (classes && !classes.includes(hass.states[id]?.attributes?.device_class)) return false;
          const e = hass.entities[id];
          if (device && e.device_id !== device) return false;
          if (useArea && !inArea.has(id)) return false;
          if (useLabel && !entLabels(hass, id).some((l) => labelIds.includes(l))) return false;
          if (ex.size && entLabels(hass, id).some((l) => ex.has(l))) return false;
          if (inc.size && !entLabels(hass, id).some((l) => inc.has(l))) return false;
          return true;
        });
        sel.include_entities = list.length ? list : ['none.none'];
      }
      return { entity: sel };
    };

    const iconField = (key) => ({ name: key, selector: { icon: { placeholder: DEFAULT_ICONS[key] } } });
    const twoCols = (schema) => ({ type: 'grid', name: '', flatten: true, column_min_width: '200px', schema });

    const top = [
      { name: 'light_area', selector: { area: {} } },
      {
        name: 'mode',
        selector: {
          select: {
            mode: 'dropdown',
            options: ['thermostat', 'garage', 'sensor'].map((m) => ({ value: m, label: ed.titles.modes[m] })),
          },
        },
      },
    ];
    // Block „Raum“: Optionen, der Knopf „Entitäten dem Raum neu zuordnen“ und die Labels
    const room = [
      ...(areaId ? [{ name: 'area_filter', selector: { boolean: {} } }] : []),
      twoCols([
        { name: 'show_room_name', selector: { boolean: {} } },
        { name: 'show_room_icon', selector: { boolean: {} } },
      ]),
      ...(cfg.show_room_name !== false ? [{ name: 'room_name', selector: { text: {} } }] : []),
      ...(cfg.show_room_icon !== false ? [{ name: 'room_icon', selector: { icon: areaIcon ? { placeholder: areaIcon } : {} } }] : []),
    ];
    // Je Modus: Tor, Thermostate oder (Sensor-Modus) nichts; die Sensor-Anzeige hat einen eigenen Block
    const spec = [
      ...(garage
        ? [
            { name: 'door', required: true, selector: ent('cover') },
            {
              type: 'expandable', name: '', flatten: true, title: ed.titles.door, expanded: true,
              schema: [
                twoCols([
                  { name: 'warn_after', selector: { number: { min: 0, max: 600, step: 1, mode: 'box' } } },
                  { name: 'alert_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
                ]),
                { name: 'confirm_open', selector: { boolean: {} } },
                twoCols([iconField('icon_door'), iconField('icon_door_open')]),
              ],
            },
          ]
        : cfg.mode === 'sensor'
        ? []
        : [{ name: 'thermostats', required: true, selector: ent('climate', null, { multiple: true }) }]),
    ];
    // Sensor-Modus: der Block „Ring-Anzeige“ besteht aus zwei Formularen mit den Farben des Rings dazwischen (direkt unter der Skala).
    // Der Sensor der Voreinstellung steht im Block: Temperatur und Luftfeuchte als Auswahl, CO₂ und Eigener Sensor ebenfalls, Leistung kommt aus den Gruppen.
    const ringField = cfg.mode === 'sensor' ? presetOf(cfg).field : null;
    const sensA = [
      { name: 'sensor_preset', selector: { select: { mode: 'dropdown', options: Object.keys(SENSOR_PRESETS).map((k) => ({ value: k, label: ed.sensorPresets[k] })) } } },
      ...(ringField ? [{ name: ringField, selector: ent('sensor', ringField) }] : []),
      ...(['co2', 'custom'].includes(preset) ? [{ name: 'sensor_entity', required: true, selector: ent('sensor', SENSOR_PRESETS[preset].device_class || null) }] : []),
      twoCols([
        { name: 'sensor_min', selector: { number: { mode: 'box', step: 'any' } } },
        { name: 'sensor_max', selector: { number: { mode: 'box', step: 'any' } } },
      ]),
    ];
    const sensB = [
      { name: 'sensor_icon', selector: { boolean: {} } },
      ...(cfg.sensor_icon !== false ? [{ name: 'icon_sensor', selector: { icon: { placeholder: SENSOR_PRESETS[preset].icon } } }] : []),
    ];

    // Temperatur und Luftfeuchte: je Sensor mit eigenem Farbblock darunter. Im Sensor-Modus steht der Sensor der Voreinstellung in der Ring-Anzeige.
    const rest = ringField === 'temperature'
      ? []
      : [
          { name: 'temperature', selector: ent('sensor', 'temperature') },
          ...(cfg.temperature || thermo ? [iconField('icon_temp')] : []),
        ];
    const hum = ringField === 'humidity'
      ? []
      : [
          { name: 'humidity', selector: ent('sensor', 'humidity') },
          ...(cfg.humidity ? [iconField('icon_humidity')] : []),
        ];

    const vent = [{ name: 'vent', selector: ent('sensor') }, ...(cfg.vent ? [iconField('icon_vent')] : [])];

    const rest2 = [
      {
        type: 'expandable', name: '', flatten: true, title: ed.titles.windows, expanded: true,
        schema: [
          { name: 'window', selector: ent('binary_sensor', OPENING_CLASSES, { multiple: true, grp: 'window' }) },
          // „Offen seit“-Warnstufen und Außentemperatur nur, wenn Fenster gewählt sind
          ...([].concat(cfg.window || []).length
            ? [twoCols([
                { name: 'window_warn_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
                { name: 'window_alert_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
              ])]
            : []),
          ...([].concat(cfg.window || []).length && !garage && cfg.vent ? [{ name: 'vent_aware', selector: { boolean: {} } }] : []),
          ...([].concat(cfg.window || []).length && !garage ? [{ name: 'outdoor_temperature', selector: ent('sensor', 'temperature', { area: false }) }] : []),
          ...([].concat(cfg.window || []).length && !garage && cfg.outdoor_temperature
            ? [
                twoCols([
                  { name: 'cold_diff', selector: { number: { min: 0, max: dF(40, F), step: 0.5, mode: 'box', unit_of_measurement: diffUnit(hass) } } },
                  { name: 'heat_diff', selector: { number: { min: 0, max: dF(40, F), step: 0.5, mode: 'box', unit_of_measurement: diffUnit(hass) } } },
                ]),
                { name: 'min_room_temp', selector: { number: { min: tF(0, F), max: tF(25, F), step: 0.5, mode: 'box', unit_of_measurement: sysTempUnit(hass) } } },
                twoCols([iconField('icon_risk_cold'), iconField('icon_risk_heat')]),
                iconField('icon_risk_low'),
              ]
            : []),
        ],
      },
    ];

    const rest3 = [
      {
        type: 'expandable', name: '', flatten: true, title: ed.titles.sensors, expanded: true,
        schema: [
          { name: 'cover', selector: ent('cover', null, { multiple: true, grp: 'cover' }) },
          ...([].concat(cfg.cover || []).length
            ? [twoCols([
                { name: 'cover_warn_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
                { name: 'cover_alert_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
              ])]
            : []),
          { name: 'motion', selector: ent('binary_sensor', MOTION_CLASSES, { multiple: true, grp: 'motion' }) },
        ],
      },
    ];
    // Heizplan und Sollwerte nur mit gewähltem Thermostat; der Block steht direkt hinter den Thermostaten und Batterien
    const heat = [
      ...(!thermo || !this._thermostats().length
        ? []
        : [
            {
              type: 'expandable', name: '', flatten: true, title: ed.titles.heating, expanded: true,
              schema: [
                twoCols([
                  { name: 'schedule', selector: ent('schedule', null, { area: false, label: true }) },
                  { name: 'schedule_enabled', selector: ent('automation', null, { label: true }) },
                ]),
                twoCols([
                  { name: 'comfort', selector: ent('input_number', null, { label: true }) },
                  { name: 'eco', selector: ent('input_number', null, { label: true }) },
                ]),
                ...(cfg.comfort || cfg.eco
                  ? [twoCols([...(cfg.comfort ? [iconField('icon_comfort')] : []), ...(cfg.eco ? [iconField('icon_eco')] : [])])]
                  : []),
              ],
            },
          ]),
    ];

    // Labels (im Block „Raum“): globaler Ausschluss, dazu je Gruppe Einschluss und Ausschluss. Einschließen: nur Entitäten mit diesen Labels (leer = alle des Raums);
    // Ausschließen: ergänzt den globalen Ausschluss und schlägt jedes Einschluss-Label. Gruppen erscheinen nur, wenn sie gebraucht werden: Licht mit Bereich, Heizung mit Thermostat.
    const lab = (name) => ({ name, selector: { label: { multiple: true } } });
    const groupBlock = (key, inc, exc) => ({ type: 'expandable', name: '', flatten: true, title: ed.labelGroups[key], schema: [lab(inc), lab(exc)] });
    const usedGroups = ['switch', 'scene', 'power', 'battery', 'media', 'safety'].filter(
      (tp) => cfg.light_area && (Object.values(effectiveSlots(cfg)).some((x) => x && x.type === tp) || (tp === 'power' && cfg.mode === 'sensor' && cfg.sensor_preset === 'power'))
    );
    const labels = [
      ...(cfg.light_area
        ? [
            lab('labels_exclude'),
            groupBlock('light', GROUP_DEFS.light.labels, GROUP_DEFS.light.exclude),
            ...usedGroups.map((tp) => groupBlock(tp, GROUP_DEFS[tp].labels, GROUP_DEFS[tp].exclude)),
            groupBlock('window', 'window_labels', 'window_exclude_labels'),
            groupBlock('cover', 'cover_labels', 'cover_exclude_labels'),
            groupBlock('motion', 'motion_labels', 'motion_exclude_labels'),
          ]
        : []),
      ...(!thermo || !this._thermostats().length ? [] : [groupBlock('heat', 'heat_label', 'heat_exclude_labels')]),
    ];
    const look = [
      {
        name: 'design',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'dark', label: ed.dark },
              { value: 'theme', label: ed.theme },
              { value: 'light', label: ed.light },
              { value: 'glass', label: ed.glass },
            ],
          },
        },
      },
    ];
    const view = [
      { name: 'icon_size', selector: { number: { min: 20, max: 52, step: 1, mode: 'slider' } } },
      { name: 'text_size', selector: { number: { min: 8, max: 18, step: 1, mode: 'slider' } } },
      { name: 'icon_style', selector: { select: { mode: 'dropdown', options: ['none', 'circle', 'rounded'].map((k) => ({ value: k, label: ed.iconStyles[k] })) } } },
      { name: 'font', selector: { select: { mode: 'dropdown', options: ['theme', 'sans', 'rounded', 'serif', 'mono', 'condensed', 'custom'].map((k) => ({ value: k, label: ed.fonts[k] })) } } },
      ...(cfg.font === 'custom' ? [{ name: 'font_custom', selector: { text: {} } }] : []),
      { name: 'value_weight', selector: { select: { mode: 'dropdown', options: FONT_WEIGHTS.map((w) => ({ value: String(w), label: ed.weights[w] })) } } },
      { name: 'ring_width', selector: { number: { min: 0, max: 12, step: 1, mode: 'slider' } } },
      { name: 'center_scale', selector: { number: { min: 50, max: 150, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
      { name: 'sub_row', selector: { boolean: {} } },
      ...(thermo ? [{ name: 'temp_buttons', selector: { boolean: {} } }] : []),
    ];
    const card = [
      twoCols([
        { name: 'card_radius', selector: { number: { min: 0, max: 50, step: 1, mode: 'box', unit_of_measurement: 'px' } } },
        { name: 'card_border_width', selector: { number: { min: 0, max: 8, step: 1, mode: 'box', unit_of_measurement: 'px' } } },
      ]),
      { name: 'card_opacity', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
      ...(cfg.card_opacity !== undefined && cfg.card_opacity < 100
        ? [{ name: 'card_blur', selector: { number: { min: 0, max: 40, step: 1, mode: 'slider', unit_of_measurement: 'px' } } }]
        : []),
      { name: 'card_shadow', selector: { boolean: {} } },
      { name: 'card_image', selector: { text: {} } },
      ...(cfg.card_image ? [
        twoCols([
          { name: 'card_image_size', selector: { select: { mode: 'dropdown', options: ['cover', 'contain'].map((v) => ({ value: v, label: ed.imageSizes[v] })) } } },
          { name: 'card_image_position', selector: { select: { mode: 'dropdown', options: Object.keys(ed.imagePositions).map((v) => ({ value: v, label: ed.imagePositions[v] })) } } },
        ]),
        { name: 'card_image_dim', selector: { number: { min: 0, max: 90, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
      ] : []),
    ];
    return { top, room, spec, sensA, sensB, rest, hum, heat, vent, rest2, rest3, labels, look, view, card };
  }

  _slotSchema(slot) {
    const ed = this._ed();
    const hass = this._hass;
    const type = slot.type || 'none';
    const schema = [
      {
        name: 'type',
        selector: {
          select: {
            mode: 'dropdown',
            options: SLOT_TYPES.filter((tp) => isThermo(this._config) || !HEATING_SLOT_TYPES.includes(tp)).map((tp) => ({ value: tp, label: ed.types[tp] })),
          },
        },
      },
    ];

    // Fehlt eine Voraussetzung (z. B. Sensor nicht gewählt), bleiben nur die Funktion (und bei eigenen Entitäten die Entität)
    if (type === 'custom') schema.push({ name: 'entity', selector: { entity: {} } });
    if (this._slotMissing(slot).length) return schema;

    // Feste Funktionen: Icon-Felder mit dem Standard-Icon als Platzhalter
    if (SLOT_ICON_KEYS[type]) {
      schema.push({
        type: 'grid', name: '', flatten: true, column_min_width: '180px',
        schema: SLOT_ICON_KEYS[type].map((k) => ({
          name: k,
          selector: { icon: { placeholder: DEFAULT_ICONS[k] } },
        })),
      });
    }

    if (type === 'media') schema.push({ name: 'on_is_active', selector: { boolean: {} } });

    if (type === 'power') {
      schema.push({ name: 'unit', selector: { select: { mode: 'dropdown', options: ['auto', 'W', 'kW'].map((o) => ({ value: o, label: ed.unitOpts[o] })) } } });
    }

    if (type === 'custom') {
      const placeholder = slotIcon({}, { ...slot, icon: undefined }, hass);
      schema.push(
        {
          type: 'grid', name: '', flatten: true, column_min_width: '180px',
          schema: [
            { name: 'icon', selector: { icon: { placeholder } } },
            { name: 'icon_off', selector: { icon: { placeholder } } },
          ],
        },
        {
          name: 'label',
          selector: {
            select: {
              mode: 'dropdown',
              options: ['state', 'name', 'text', 'none'].map((o) => ({ value: o, label: ed.labelOpts[o] })),
            },
          },
        }
      );
      if (slot.label === 'text') schema.push({ name: 'label_text', selector: { text: {} } });
      schema.push(
        {
          type: 'grid', name: '', flatten: true, column_min_width: '180px',
          schema: [
            {
              name: 'tap_action',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: ['more-info', 'toggle', 'none'].map((o) => ({ value: o, label: ed.actions[o] })),
                },
              },
            },
            {
              name: 'hold_action',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: ['none', 'more-info', 'toggle'].map((o) => ({ value: o, label: ed.actions[o] })),
                },
              },
            },
          ],
        }
      );
    }
    return schema;
  }

  // Was für die gewählte Funktion eines Slots noch fehlt (Bezeichnungen der Felder); leer = alles vorhanden
  _slotMissing(slot) {
    const c = this._config || {};
    const ed = this._ed();
    const has = (v) => [].concat(v || []).filter(Boolean).length > 0;
    const need = {
      window: [has(c.window), ed.labels.window],
      light: [!!c.light_area, ed.labels.light_area],
      scene: [!!c.light_area, ed.labels.light_area],
      switch: [!!c.light_area, ed.labels.light_area],
      power: [!!c.light_area, ed.labels.light_area],
      battery: [!!c.light_area, ed.labels.light_area],
      media: [!!c.light_area, ed.labels.light_area],
      safety: [!!c.light_area, ed.labels.light_area],
      cover: [has(c.cover), ed.labels.cover],
      presence: [has(c.motion), ed.labels.motion],
      mode: [this._thermostats().length > 0 && isThermo(c), ed.labels.thermostats],
      schedule: [!!c.schedule_enabled, ed.labels.schedule_enabled],
      comfort: [this._thermostats().length > 0 && isThermo(c) && !!c.comfort, ed.labels.comfort],
      eco: [this._thermostats().length > 0 && isThermo(c) && !!c.eco, ed.labels.eco],
      temp_down: [this._thermostats().length > 0 && isThermo(c) && c.temp_buttons !== false, ed.labels.temp_buttons_on],
      temp_up: [this._thermostats().length > 0 && isThermo(c) && c.temp_buttons !== false, ed.labels.temp_buttons_on],
    }[slot.type];
    if (need) return need[0] ? [] : [need[1]];
    if (slot.type === 'custom' && !this._hass?.states?.[slot.entity]) return [ed.slotLabels.entity];
    return [];
  }

  _thermostats() {
    const c = this._config || {};
    return [...new Set([c.climate, ...[].concat(c.climates || [])])].filter(Boolean);
  }


  // Je Thermostat ein Batterie-Feld (leer = automatisch gefunden). Alle Thermostate sind gleichwertig.
  _renderBatteries() {
    const hass = this._hass;
    const ed = this._ed();
    const c = this._config;
    this._batBox.hidden = !isThermo(c);
    const ids = this._thermostats();
    const key = `${ids.join(',')}|${resolveLang(hass)}`;
    const name = (id) => hass.states[id]?.attributes?.friendly_name || id;
    if (key !== this._batKey) {
      this._batKey = key;
      this._batForms = {};
      const forms = ids.map((cid) => {
        const f = document.createElement('ha-form');
        const dev = hass.entities?.[cid]?.device_id;
        const own = Object.keys(hass.entities || {}).filter(
          (id) => id.startsWith('sensor.') && dev && hass.entities[id].device_id === dev && hass.states[id]?.attributes?.device_class === 'battery'
        );
        const sel = { domain: 'sensor', device_class: 'battery' };
        if (own.length) sel.include_entities = own;
        f.schema = [{ name: 'battery', selector: { entity: sel } }];
        f.computeLabel = () => `${ed.batLabel} – ${name(cid)}`;
        f.addEventListener('value-changed', (e) => {
          e.stopPropagation();
          const val = e.detail.value?.battery;
          const batteries = { ...(this._config.batteries || {}) };
          if (val) batteries[cid] = val;
          else delete batteries[cid];
          const cfg = { ...this._config };
          if (Object.keys(batteries).length) cfg.batteries = batteries;
          else delete cfg.batteries;
          this._config = cfg;
          this._fire();
          this._apply();
        });
        this._batForms[cid] = f;
        return f;
      });
      this._batBox.replaceChildren(...forms);
    }
    ids.forEach((cid) => {
      const f = this._batForms[cid];
      const auto = findBattery(hass, cid);
      const helper = auto
        ? ed.batAutoTxt.replace('{s}', name(auto)).replace('{v}', `${hass.states[auto]?.state ?? '?'} ${hass.states[auto]?.attributes?.unit_of_measurement || ''}`.trim())
        : ed.batNone;
      f.hass = hass;
      f.data = { battery: c.batteries?.[cid] || '' };
      if (f._h !== helper) {
        f._h = helper;
        f.computeHelper = () => helper;
      }
    });
  }

  _renderMap() {
    const ed = this._ed();
    const cfg = this._config;
    const slots = effectiveSlots(cfg);
    const sec = this._mapSec;
    sec.querySelector('#mt').textContent = ed.mapTitle;
    sec.querySelector('#mh').textContent = ed.mapHint;

    const buttons = SLOT_IDS.map((id) => {
      const s = slots[id];
      const empty = !s || !s.type || s.type === 'none';
      const pos = SLOT_POS[id];
      // Eigene Entität ohne eigenes Icon: das Icon, das Home Assistant selbst verwendet
      const useStateIcon =
        !empty && s.type === 'custom' && s.entity && !s.icon && this._hass?.states?.[s.entity] && hasStateIcon();
      const inner = useStateIcon
        ? `<ha-state-icon data-ent="${esc(s.entity)}"></ha-state-icon>`
        : `<ha-icon icon="${slotIcon(cfg, empty ? { type: 'none' } : s, this._hass)}"></ha-icon>`;
      return `<button class="sl ${empty ? 'empty' : ''} ${id === this._sel ? 'sel' : ''}" data-slot="${id}" title="${esc(ed.slotNames[id])}" style="left:${pos.x}%;top:${pos.y}%">${inner}</button>`;
    }).join('');

    const mb = sec.querySelector('#mb');
    mb.innerHTML =
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="var(--divider-color)" stroke-width="3" stroke-linecap="round" stroke-dasharray="217 290" transform="rotate(135 50 50)"/></svg>' +
      `<div class="ct">${esc(cfg.mode === 'garage' ? ed.centerGarage : cfg.mode === 'sensor' ? ed.centerSensor : ed.centerText)}</div>` +
      buttons;
    mb.querySelectorAll('ha-state-icon[data-ent]').forEach((el) => {
      el.hass = this._hass;
      el.stateObj = this._hass.states[el.dataset.ent];
    });

    const cur = slots[this._sel] || { type: 'none' };
    const type = cur.type || 'none';
    sec.querySelector('#sn').textContent = ed.slotNames[this._sel];
    sec.querySelector('#sh').textContent =
      type === 'none'
        ? ed.noneHint
        : type === 'custom'
        ? ed.customHint
        : type === 'room'
        ? ed.roomHint
        : ed.presetHint.replace('{w}', ed.where[type] || '');
    const miss = this._slotMissing(cur);
    if (miss.length) sec.querySelector('#sh').textContent += ` ${ed.missingHint.replace('{w}', miss.join(', '))}`;
  }

  _apply() {
    if (!this._hass || !this._config) return;
    const c = this._config;
    const flags = [c.show_room_name !== false, c.show_room_icon !== false, !!c.temperature, !!c.humidity, !!c.comfort, !!c.eco, this._thermostats().length > 0, [].concat(c.window || []).length > 0, [].concat(c.cover || []).length > 0, !!c.outdoor_temperature, !!c.vent, (c.card_opacity ?? 100) < 100, Object.values(effectiveSlots(c)).map((x) => x && x.type).filter((x) => GROUP_DEFS[x] && x !== 'light').join('+')].join(',');
    const key = `${c.light_area}|${c.area_filter}|${c.climate}|${c.heat_label}|${c.mode}|${c.sensor_preset}|${c.sensor_icon !== false}|${c.font === 'custom'}|${sysTempUnit(this._hass)}|${JSON.stringify([c.labels_exclude, c.heat_exclude_labels, c.window_labels, c.window_exclude_labels, c.cover_labels, c.cover_exclude_labels, c.motion_labels, c.motion_exclude_labels])}|${flags}|${this._labelReady}|${resolveLang(this._hass)}`;
    const data = {
      ...this._formDefaults(),
      ...c,
      thermostats: this._thermostats(),
    };
    data.value_weight = String(data.value_weight);
    data.heat_label = [].concat(c.heat_label || []).filter(Boolean);
    this._forms().forEach((f) => {
      f.hass = this._hass;
      f.data = data;
    });
    this._renderBatteries();
    this._sensBox.hidden = c.mode !== 'sensor';
    this._roomBox.setTitle(this._ed().titles.room);
    this._labelsBox.setTitle(this._ed().titles.labels);
    this._labelsHint.textContent = this._ed().labelsInfo;
    this._sensBox.setTitle(this._ed().titles.sensor);
    this._climBox.setTitle(this._ed().titles.climate);
    // include_entities depends on registries as well as configuration. Rebuild when either changes.
    const registries = [this._hass.entities, this._hass.devices, this._hass.areas];
    const registriesChanged = !this._schemaRegistries || registries.some((r, i) => r !== this._schemaRegistries[i]);
    if (key !== this._schemaKey || registriesChanged) {
      this._schemaRegistries = registries;
      this._schemaKey = key;
      const s = this._schemas();
      this._formTop.schema = s.top;
      this._formRoom.schema = s.room;
      this._formSpec.schema = s.spec;
      this._formSensA.schema = s.sensA;
      this._formSensB.schema = s.sensB;
      this._formHum.schema = s.hum;
      this._formHeat.schema = s.heat;
      this._formLabels.schema = s.labels;
      this._labelsBox.hidden = !s.labels.length;
      this._formRest.schema = s.rest;
      this._formRest2.schema = s.rest2;
      this._formVent.schema = s.vent;
      this._formLook.schema = s.look;
      this._lookPanel.header = this._ed().titles.look;
      this._cardHead.textContent = this._ed().titles.style;
      this._formRest3.schema = s.rest3;
      this._formView.schema = s.view;
      this._formCard.schema = s.card;
    }

    this._renderMap();

    // Slot-Daten + Icon-Werte der gewählten festen Funktion aus der Karten-Konfiguration
    const slots = effectiveSlots(c);
    const base = { type: 'none', label: 'state', tap_action: 'more-info', hold_action: 'none', unit: 'auto', on_is_active: true, ...(slots[this._sel] || {}) };
    const iconVals = {};
    (SLOT_ICON_KEYS[base.type] || []).forEach((k) => {
      if (c[k]) iconVals[k] = c[k];
    });
    const slot = { ...base, ...iconVals };
    const sKey = `${this._sel}|${slot.type}|${slot.label}|${slot.entity}|${this._slotMissing(slot).join(',')}|${resolveLang(this._hass)}`;
    if (sKey !== this._slotKey) {
      this._slotKey = sKey;
      this._slotForm.schema = this._slotSchema(slot);
    }
    this._slotForm.hass = this._hass;
    this._slotForm.data = slot;
    this._renderColors(slot);
    this._renderDoorColors();
    this._renderBatteryColors();
    this._renderRingColors();
    this._renderRiskColors();
    this._renderNumColors();
    this._renderVentColors();
    this._renderAccent();
    this._renderStyleColors();
    this._renderAppearanceReset();
    this._renderRefill();
    this._renderLeftovers();
  }
}


customElements.define('shfd-room-tile-card', RoomTileCard);
customElements.define('shfd-room-tile-card-editor', RoomTileCardEditor);
console.info(I18N[resolveLang()].log_loaded.replace('{v}', BUILD.full));
