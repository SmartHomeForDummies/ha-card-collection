/** Picker integration for the SHFD House Status Card. Load via the collection. */
const moduleUrl = new URL(import.meta.url);
const version = moduleUrl.searchParams.get("hacstag") || moduleUrl.searchParams.get("v");
const cardUrl = new URL("./house-status-card.js", import.meta.url);
if (version) cardUrl.searchParams.set("v", version);
await import(cardUrl.href);

const TYPE = "shfd-house-status-card";
if (!customElements.get(TYPE)) throw new Error("SHFD House Status Card was not registered.");

const german = () => String(document.querySelector("home-assistant")?.hass?.locale?.language || "")
  .toLowerCase().startsWith("de");

window.customCards = window.customCards || [];
const registration = window.customCards.find((card) => card.type === TYPE);
const pickerOptions = {
  type: TYPE,
  get name() { return german() ? "SHFD Hausstatus" : "SHFD House Status Card"; },
  preview: true,
  get description() {
    return german()
      ? "Hausstatus mit Wetter, Solar und Batterie, Kacheln für Fenster, Licht, Sicherheit, Schlösser und Anwesenheit sowie aufklappbaren Details."
      : "House status with weather, solar and battery, tiles for windows, lights, safety, locks and presence, and expandable details.";
  },
};
if (registration) Object.defineProperties(registration, Object.getOwnPropertyDescriptors(pickerOptions));
else window.customCards.push(pickerOptions);
