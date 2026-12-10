/*
 * SHFD Room Card | ha-card-collection | 1.0.0
 *
 * Card type: custom:shfd-room-card (alias: custom:raum-karte)
 *
 * Dependencies:
 * - Mushroom
 * - UIX
 *
 * Visual editor: included in this file.
 */

const ROOM_LISTS = [
  "status_items",
  "wecker",
  "szenen",
  "lampen",
  "schalter",
  "rolllaeden",
  "thermostate",
  "mediaplayer",
];


// Shared numeric-color model: one base, inclusive lower bounds.
const ROOM_STATUS_COLOR_DEFAULTS = {
  temperature: [
    { above: null, color: "#90CAF9" },
    { above: 18, color: "#A5D6A7" },
    { above: 24, color: "#FFE082" },
    { above: 26, color: "#FFB74D" },
    { above: 28, color: "#EF9A9A" },
  ],
  humidity: [
    { above: null, color: "#90CAF9" },
    { above: 40, color: "#A5D6A7" },
    { above: 70, color: "#FFE082" },
    { above: 85, color: "#FFB74D" },
  ],
};
function roomColorNumber(value) {
  if (value == null || typeof value === "boolean" || String(value).trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
function roomColorIssues(rows) {
  if (!Array.isArray(rows)) return ["Farbbereiche müssen eine Liste sein."];
  const seen = new Set(), errors = [];
  let bases = 0;
  for (const row of rows) {
    if (!row || typeof row !== "object" || Array.isArray(row)) {
      errors.push("Ungültiger Farbbereich."); continue;
    }
    if (row.above === null) { bases++; continue; }
    const n = roomColorNumber(row.above);
    if (n === null) errors.push("Jede Untergrenze muss eine gültige Zahl sein.");
    else if (seen.has(n)) errors.push(`Die Untergrenze ${n} ist mehrfach vorhanden.`);
    seen.add(n);
  }
  if (bases !== 1) errors.push("Genau ein Grundbereich ist erforderlich.");
  return [...new Set(errors)];
}
function roomStatusRanges(item) {
  if (item.ranges === undefined) return structuredClone(ROOM_STATUS_COLOR_DEFAULTS[item.kind] || []);
  return structuredClone(item.ranges);
}
function roomNewRanges(rows) {
  return Array.isArray(rows) && rows.every(r => r && Object.hasOwn(r, "above"));
}
function roomValidColor(value) {
  return typeof value === "string" && (!value.trim() || CSS.supports("color", value.trim()));
}


// Appearance options are per room-card instance. Missing values preserve the
// original design. Null spacing/gap values below mean "use legacy spacing".
