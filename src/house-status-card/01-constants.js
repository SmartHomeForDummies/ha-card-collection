// Endet die Version auf -dev, hängt der Build die Commit-ID an (+<commit>) und die Karte zeigt oben mittig ein Badge.
// Zum Release das -dev entfernen.
const VERSION = "1.1.0-dev";
const BUILD = buildInfo(VERSION);
const TYPE = "shfd-house-status-card";
const EDITOR = TYPE + "-editor";
const BASE_CATS = ["windows", "doors", "covers", "lights", "batteries", "smoke", "water", "garage", "locks", "presence", "motion"];
const CATS = [...BASE_CATS, "switches", "media", "awnings", "thermostats", "power", "air", "automations", "scripts", "offline"];
const CHRONO = ["automations", "scripts"];
const WEATHER_ICONS = {
  "clear-night": "mdi:weather-night", cloudy: "mdi:weather-cloudy", exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog", hail: "mdi:weather-hail", lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy", partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring", rainy: "mdi:weather-rainy", snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy", sunny: "mdi:weather-sunny", windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};
const SHADING = ["shutter", "blind", "shade", "curtain", "damper"]; // Markisen (awning) sind eine eigene Kachel
const SECTIONS = ["weather", "energy", "alarm", "appliances", "tiles", "summary"];
const STYLE_OPTS = { tile_style: ["standard", "compact", "wide"], tile_fill: ["icon", "tint", "outline"], badge_style: ["number", "dot", "none"] };
const PRESET_KEYS = ["tile_style", "tile_fill", "tile_tint", "badge_style", "radius", "tile_gap", "scale", "autohide"];
const QUIET_CATS = ["smoke", "water", "locks", "batteries", "garage"];
const PRESETS = {
  standard: {},
  minimal: { tile_style: "compact", badge_style: "dot", radius: 12, tile_gap: 6, autohide: QUIET_CATS },
  contrast: { tile_fill: "tint", tile_tint: 30, radius: 12 },
  soft: { tile_fill: "tint", tile_tint: 14, radius: 22, tile_gap: 10 },
  panel: { scale: 130, tile_fill: "tint", tile_tint: 22, autohide: QUIET_CATS },
};
const PRESET_NAMES = ["standard", "minimal", "contrast", "soft", "panel"];
