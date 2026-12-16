/** Picker integration for SHFD FreshAirIQ Raumkarte (Next). Load via the collection. */
const moduleUrl = new URL(import.meta.url);
const version = moduleUrl.searchParams.get("hacstag") || moduleUrl.searchParams.get("v");
const cardUrl = new URL("./shfd-freshairiq-room-card-next.js", import.meta.url);
if (version) cardUrl.searchParams.set("v", version);
await import(cardUrl.href);

const TYPE = "shfd-freshairiq-room-card-next";
const Card = customElements.get(TYPE);
if (!Card) throw new Error("SHFD FreshAirIQ Raumkarte (Next) was not registered.");

function supportsEntity(hass, entityId) {
  if (typeof entityId !== "string" || !entityId.startsWith("sensor.")) return false;
  const state = hass?.states?.[entityId];
  if (!state || ["unknown", "unavailable", ""].includes(state.state)) return false;
  const payload = state.attributes?.freshairiq_room_payload;
  const options = state.attributes?.options;
  return !!payload && typeof payload === "object" && !Array.isArray(payload)
    && Array.isArray(options) && options.includes("ventilate") && options.includes("wait")
    && (payload.temperature !== undefined || payload.absolute_humidity !== undefined);
}

function initialConfig(entityId, hass) {
  return {
    type: "custom:" + TYPE,
    title: Card.tr("Raumklima", hass),
    title_font_size: 20,
    indoor: { show_header: true, show_details: true },
    rooms: entityId ? [{ recommendation_entity: entityId }] : [],
  };
}

Card.getStubConfig = function (hass) {
  const entityId = Object.keys(hass?.states || {}).sort()
    .find((id) => supportsEntity(hass, id));
  return initialConfig(entityId, hass);
};

window.customCards = window.customCards || [];
const registration = window.customCards.find((card) => card.type === TYPE);
const pickerOptions = {
  type: TYPE,
  get name() { return Card.tr("SHFD FreshAirIQ Raumkarte", undefined) + " (Next)"; },
  preview: true,
  get description() {
    return Card.tr("Raumklimaübersicht für FreshAirIQ mit getrennten Innen- und Außeneinstellungen, Wetterkarte und konfigurierbaren Details und Farben.");
  },
  getEntitySuggestion(hass, entityId) {
    return supportsEntity(hass, entityId)
      ? { config: initialConfig(entityId, hass) }
      : null;
  },
};
if (registration) Object.defineProperties(registration, Object.getOwnPropertyDescriptors(pickerOptions));
else window.customCards.push(pickerOptions);
