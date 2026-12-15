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
