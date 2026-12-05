/** Picker integration for the SHFD Room Tile Card. Load via the collection. */
const moduleUrl = new URL(import.meta.url);
const version = moduleUrl.searchParams.get("hacstag") || moduleUrl.searchParams.get("v");
const cardUrl = new URL("./room-tile-card.js", import.meta.url);
if (version) cardUrl.searchParams.set("v", version);
await import(cardUrl.href);

const TYPE = "shfd-room-tile-card";
if (!customElements.get(TYPE)) throw new Error("SHFD Room Tile Card was not registered.");

// German when Home Assistant runs in German, English otherwise.
const german = () => String(document.querySelector("home-assistant")?.hass?.locale?.language || "")
  .toLowerCase().startsWith("de");

window.customCards = window.customCards || [];
const registration = window.customCards.find((card) => card.type === TYPE);
const pickerOptions = {
  type: TYPE,
  get name() { return german() ? "SHFD Raumkachel" : "SHFD Room Tile Card"; },
  preview: true,
  get description() {
    return german()
      ? "Raumkachel mit Thermostat oder Garagentor im Zentrum, frei belegbaren Symbolen, Fenstern und Türen, Licht, Beschattung und Zeitplan."
      : "Room tile with a thermostat or garage door in the center, freely assignable icons, windows and doors, lights, shading and schedule.";
  },
  getEntitySuggestion(hass, entityId) {
    const state = hass?.states?.[entityId];
    if (!state || ["unknown", "unavailable"].includes(state.state)) return null;
    const domain = entityId.split(".", 1)[0];
    if (domain === "climate") return { config: { type: "custom:" + TYPE, thermostats: [entityId] } };
    if (domain === "cover" && ["garage", "gate"].includes(state.attributes?.device_class)) {
      return { config: { type: "custom:" + TYPE, mode: "garage", door: entityId } };
    }
    return null;
  },
};
if (registration) Object.defineProperties(registration, Object.getOwnPropertyDescriptors(pickerOptions));
else window.customCards.push(pickerOptions);
