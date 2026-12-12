// „Darstellung zurücksetzen“ betrifft nur die Optik: Design, Akzent, Größen, Schrift, Symbolstil, Ring und Kartenstil.
// Farbzuordnungen (Farbbereiche, Slot-Farben), Entitäten, Positionen, Icons und Slot-Einstellungen bleiben.
const APPEARANCE_RESET_KEYS = [
  'design', 'accent', 'icon_size', 'text_size', 'icon_style', 'font', 'font_custom', 'value_weight', 'ring_width', 'center_scale', 'sub_row', 'temp_buttons',
  'card_radius', 'card_border_width', 'card_border_color', 'card_background', 'card_opacity', 'card_blur', 'card_shadow',
  'card_image', 'card_image_size', 'card_image_position', 'card_image_dim',
];
// Felder mit Einschluss-Labels je Gruppe
const LABEL_INCLUDE_KEYS = new Set([...Object.values(GROUP_DEFS).map((d) => d.labels), 'heat_label', 'window_labels', 'cover_labels', 'motion_labels']);
const EDITOR_STYLE = `
  :host { display: block; }
  .mapsec { margin: 16px 0; }
  .mapsec h3 { margin: 0 0 4px; font-size: 16px; font-weight: 500; color: var(--primary-text-color); }
  .hint { color: var(--secondary-text-color); font-size: 13px; margin: 4px 0 8px; }
  .subh { font-size: 16px; font-weight: 500; color: var(--primary-text-color); margin: 20px 0 8px; }
  .mapbox {
    position: relative; width: min(100%, 320px); aspect-ratio: 1 / 1; margin: 8px auto;
    background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 16px;
    box-sizing: border-box;
  }
  .mapbox svg { position: absolute; inset: 6%; width: 88%; height: 88%; pointer-events: none; }
  .mapbox .ct {
    position: absolute; left: 50%; top: 40%; transform: translateX(-50%);
    color: var(--secondary-text-color); font-size: 12px; pointer-events: none; text-align: center;
  }
  .sl {
    position: absolute; transform: translateX(-50%); width: 13%; aspect-ratio: 1 / 1; padding: 0;
    border-radius: 50%; border: 1px dashed var(--secondary-text-color);
    background: var(--card-background-color, #fff); color: var(--primary-text-color);
    display: flex; align-items: center; justify-content: center; cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .sl.empty { opacity: 0.55; }
  .sl.sel { border: 2px solid var(--primary-color); opacity: 1; box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 25%, transparent); }
  .cdet { border: 1px solid var(--divider-color); border-radius: 12px; margin: 8px 0 16px; background: var(--card-background-color, transparent); }
  .cdet > summary { cursor: pointer; padding: 12px 16px; font-weight: 500; color: var(--primary-text-color); list-style: none; display: flex; align-items: center; gap: 8px; }
  .cdet > summary::-webkit-details-marker { display: none; }
  .cdet > summary::before { content: '▸'; color: var(--secondary-text-color); transition: transform 0.15s; }
  .cdet[open] > summary::before { transform: rotate(90deg); }
  .cbody { padding: 0 16px 8px; }
  ha-expansion-panel { display: block; margin: 8px 0 16px; }
  ha-expansion-panel[hidden], .cdet[hidden] { display: none; }
  .colors { margin: 8px 0 16px; }
  .colors[hidden] { display: none; }
  .colors h4 { margin: 12px 0 4px; font-size: 15px; font-weight: 500; color: var(--primary-text-color); }
  .crow, .rrow { margin: 0 0 12px; }
  .rrow { display: grid; grid-template-columns: minmax(90px, 30%) 1fr; gap: 12px; align-items: start; }
  .clabel { font-size: 14px; color: var(--primary-text-color); margin-bottom: 4px; }
  .cmain, .addrow { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .colors input[type=color] { width: 48px; height: 36px; padding: 0; border: none; border-radius: 6px; background: none; cursor: pointer; }
  .colors input.hex, .colors input.num {
    min-width: 0; width: 110px; flex: 1; padding: 8px 10px; border-radius: 6px; box-sizing: border-box;
    border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit;
  }
  .colors input.num { width: 100%; flex: none; }
  .colors input.bad { border-color: var(--error-color, #db4437); }
  .cbtn {
    padding: 8px 12px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--secondary-background-color);
    color: var(--primary-text-color); font: inherit; cursor: pointer;
  }
  .cbtn:disabled { opacity: 0.45; cursor: default; }
  .cbtn.wide { display: block; margin: 8px 0; }
  .chint { font-size: 12px; color: var(--secondary-text-color); margin-top: 4px; }
  .cerr { color: var(--error-color, #db4437); font-size: 13px; margin: 4px 0 8px; }
  .slotname { font-weight: 500; margin: 8px 0 0; color: var(--primary-text-color); }
`;

