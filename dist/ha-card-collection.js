/** SHFD Custom Cards: shared dashboard entry point. */
const entryUrl = new URL(import.meta.url);
const version = entryUrl.searchParams.get("hacstag") || entryUrl.searchParams.get("v");

function versionedUrl(filename) {
  const url = new URL(filename, import.meta.url);
  if (version) url.searchParams.set("v", version);
  return url.href;
}

await import(versionedUrl("./raumkarte.js"));

const RoomCard = customElements.get("shfd-room-card");
if (RoomCard) {
  RoomCard.getConfigElement = async function () {
    return document.createElement("shfd-room-card-editor");
  };
}

await import(versionedUrl("./raumkarte-picker.js"));
await import(versionedUrl("./freshairiq-card-picker.js"));
await import(versionedUrl("./shfd-markdown-table-card-picker.js"));
await import(versionedUrl("./room-tile-card-picker.js"));
await import(versionedUrl("./house-status-card-picker.js"));
await import(versionedUrl("./shfd-freshairiq-room-card-next-picker.js"));
