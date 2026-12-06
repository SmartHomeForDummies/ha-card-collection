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

