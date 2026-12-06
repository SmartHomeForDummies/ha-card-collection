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
