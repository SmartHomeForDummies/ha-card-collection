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

