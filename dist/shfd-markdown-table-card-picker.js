/** SHFD Markdown Table Card: Home Assistant picker integration. */
const moduleUrl = new URL(import.meta.url);
const version = moduleUrl.searchParams.get("hacstag") || moduleUrl.searchParams.get("v");
const cardUrl = new URL("./shfd-markdown-table-card.js", import.meta.url);
if (version) cardUrl.searchParams.set("v", version);
await import(cardUrl.href);

const TAG = "shfd-markdown-table-card";
const Card = customElements.get(TAG);
if (!Card) throw new Error("SHFD Markdown Table Card was not registered.");

/** Static example data: no entity lookup, service call or template request. */
export function buildMarkdownTablePreviewConfig() {
  return {
    type: "custom:" + TAG,
    title: Card.text("sample_title"),
    row_header: Card.text("sample_row_header"),
    row_count: 2,
    column_count: 2,
    layout: { text: "single", spacing: "compact" },
    appearance: { font_size: 12 },
    columns: [
      { name: Card.text("sample_temperature"), align: "right" },
      {
        name: Card.text("sample_status"),
        rules: {
          mode: "states",
          targets: { icon: true, text: false, background: false },
          states: [
            { value: Card.text("sample_closed"), color: "#4caf50", icon: "mdi:window-closed-variant" },
            { value: Card.text("sample_open"), color: "#ff9800", icon: "mdi:window-open-variant" }
          ]
        }
      }
    ],
    rows: [
      { name: Card.text("sample_living_room"), cells: [{ type: "text", text: Card.text("sample_temp_living") }, { type: "text", text: Card.text("sample_closed") }] },
      { name: Card.text("sample_bathroom"), cells: [{ type: "text", text: Card.text("sample_temp_bath") }, { type: "text", text: Card.text("sample_open") }] }
    ]
  };
}

Card.getStubConfig = buildMarkdownTablePreviewConfig;
window.customCards = window.customCards || [];
const matching = window.customCards.filter(card => card.type === TAG || card.type === "custom:" + TAG);
const pickerOptions = {
  type: TAG,
  get name() { return Card.text("card_name"); },
  preview: true,
  get description() { return Card.text("picker_description"); }
};
if (matching.length) {
  Object.defineProperties(matching[0], Object.getOwnPropertyDescriptors(pickerOptions));
  for (const duplicate of matching.slice(1)) {
    const index = window.customCards.indexOf(duplicate);
    if (index >= 0) window.customCards.splice(index, 1);
  }
} else window.customCards.push(pickerOptions);
