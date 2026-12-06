const ROOM_APPEARANCE_SHADOW = "0 8px 24px rgba(0, 0, 0, 0.28), 0 2px 6px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.08)";

const ROOM_APPEARANCE_SHADOW_PRESETS = Object.freeze({
  subtle: { label: "Dezent", value: "0 1px 3px rgba(0, 0, 0, 0.18)" },
  soft: { label: "Weich", value: "0 4px 12px rgba(0, 0, 0, 0.22)" },
  strong: { label: "Deutlich", value: "0 8px 24px rgba(0, 0, 0, 0.30)" },
  floating: { label: "Schwebend", value: "0 12px 32px rgba(0, 0, 0, 0.35)" },
});

function roomAppearance(config) {
  const object = v => v !== null && typeof v === "object" && !Array.isArray(v);
  const fail = (path, message) => { throw new Error(`${path}: ${message}`); };
  const shape = (value, path, keys) => {
    if (value === undefined) return {};
    if (!object(value)) fail(path, "muss ein Objekt sein.");
    for (const key of Object.keys(value)) if (!keys.includes(key)) fail(path + "." + key, "unbekannte Option.");
    return value;
  };
  const a = shape(config, "appearance", ["padding", "section_spacing", "item_gap", "status_item_gap", "device_item_gap", "dividers", "background", "border", "shadow"]);
  const dividers = shape(a.dividers, "appearance.dividers", ["enabled", "color", "width"]);
  const background = shape(a.background, "appearance.background", ["mode", "color"]);
  const border = shape(a.border, "appearance.border", ["enabled", "color", "width", "radius"]);
  const shadow = shape(a.shadow, "appearance.shadow", ["mode", "value"]);
  const dimension = (value, fallback, max, path) => {
    if (value === undefined) return fallback;
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > max) fail(path, `muss eine Zahl zwischen 0 und ${max} sein.`);
    return value;
  };
  const boolean = (value, path) => {
    if (value === undefined) return true;
    if (typeof value !== "boolean") fail(path, "muss true oder false sein.");
    return value;
  };
  const mode = (value, fallback, choices, path) => {
    if (value === undefined) return fallback;
    if (!choices.includes(value)) fail(path, "ungültige Auswahl.");
    return value;
  };
  const css = (value, fallback, property, path) => {
    if (value === undefined) return fallback;
    if (typeof value !== "string" || !value.trim() || value.length > 512
        || /[;{}<>\\]/.test(value) || /\/\*|\*\/|url\s*\(|expression\s*\(|@/i.test(value)
        || !CSS.supports(property, value.trim())) fail(path, "ungültiger CSS-Wert.");
    return value.trim();
  };
  const backgroundMode = mode(background.mode, "theme", ["theme", "transparent", "custom"], "appearance.background.mode");
  const backgroundColor = css(background.color, undefined, "color", "appearance.background.color");
  if (backgroundMode === "custom" && backgroundColor === undefined) fail("appearance.background.color", "für einen eigenen Hintergrund erforderlich.");
  const shadowMode = mode(shadow.mode, "default", ["default", "none", ...Object.keys(ROOM_APPEARANCE_SHADOW_PRESETS), "custom"], "appearance.shadow.mode");
  const shadowValue = css(shadow.value, undefined, "box-shadow", "appearance.shadow.value");
  if (shadowMode === "custom" && shadowValue === undefined) fail("appearance.shadow.value", "für einen eigenen Schatten erforderlich.");
  return {
    padding: dimension(a.padding, 6, 100, "appearance.padding"),
    sectionSpacing: dimension(a.section_spacing, null, 100, "appearance.section_spacing"),
    itemGap: dimension(a.item_gap, null, 100, "appearance.item_gap"),
    statusItemGap: dimension(a.status_item_gap, null, 100, "appearance.status_item_gap"),
    deviceItemGap: dimension(a.device_item_gap, null, 100, "appearance.device_item_gap"),
    dividerEnabled: boolean(dividers.enabled, "appearance.dividers.enabled"),
    dividerColor: css(dividers.color, "rgba(255,255,255,0.12)", "color", "appearance.dividers.color"),
    dividerWidth: dimension(dividers.width, 1, 10, "appearance.dividers.width"),
    background: backgroundMode === "theme" ? "var(--ha-card-background, var(--card-background-color))" : backgroundMode === "transparent" ? "transparent" : backgroundColor,
    borderEnabled: boolean(border.enabled, "appearance.border.enabled"),
    borderColor: css(border.color, "rgba(255, 255, 255, 0.20)", "color", "appearance.border.color"),
    borderWidth: dimension(border.width, 1, 10, "appearance.border.width"),
    radius: dimension(border.radius, 18, 100, "appearance.border.radius"),
    shadow: shadowMode === "default" ? ROOM_APPEARANCE_SHADOW : shadowMode === "none" ? "none" : ROOM_APPEARANCE_SHADOW_PRESETS[shadowMode]?.value ?? shadowValue,
  };
}

