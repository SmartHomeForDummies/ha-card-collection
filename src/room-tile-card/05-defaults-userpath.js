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
