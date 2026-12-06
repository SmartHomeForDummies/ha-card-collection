const CARD_CSS=`
:host{display:block}*{box-sizing:border-box}ha-card{display:block;padding:0;overflow:hidden;background:var(--ha-card-background,var(--card-background-color));color:var(--primary-text-color);border-radius:var(--ha-card-border-radius,16px)}
.title{margin:0;padding:16px 16px 12px;text-align:center;font-size:var(--title-size,20px);color:var(--title-color,var(--primary-text-color));font-weight:600;line-height:1.35;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.header{padding:12px 16px;text-align:center;font-weight:600;font-size:13px;color:var(--secondary-text-color);overflow-wrap:anywhere}.section{padding:16px}.section+.section,.header+.section,.section+.header{border-top:1px solid var(--divider-color,#ffffff18)}
.room-heading{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:1.15em;font-weight:600;line-height:1.35}.room-heading ha-icon{--mdc-icon-size:24px;flex:none;color:var(--secondary-text-color)}
.cell{display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;padding:9px 5px;border:0;border-radius:10px;background:var(--neutral,rgba(128,128,128,.12));color:var(--primary-text-color);font:inherit;font-size:14px;font-weight:600;line-height:1.3;text-align:center;overflow-wrap:anywhere;white-space:pre-line}button.cell{cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
.grid.indoor-grid,.grid.outdoor-grid{align-items:stretch}.grid.outdoor-grid{row-gap:4px}.grid.outdoor-grid>.out-label{margin-bottom:0}
.out-field{min-width:0}.out-label{display:flex;align-items:center;justify-content:center;min-height:30px;margin-bottom:4px;text-align:center;color:var(--secondary-text-color);font-size:11px;line-height:1.2;overflow-wrap:anywhere}.out-field .cell{width:100%}
.details{margin-top:10px;color:var(--secondary-text-color);font-size:13px;line-height:1.5}summary{cursor:pointer}.details-content{display:grid;gap:8px;padding-top:10px}.detail-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}.detail-label{font-weight:500}.detail-value{text-align:right;white-space:pre-line;overflow-wrap:anywhere;color:var(--primary-text-color)}.detail-row.long{grid-template-columns:1fr;gap:2px}.detail-row.long .detail-value{text-align:left}.warning .detail-value{color:var(--warning-color,#b7791f)}
.room-identity{margin-top:10px;color:var(--secondary-text-color);font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.child{margin-top:14px;padding-top:14px;border-top:1px solid var(--divider-color,#ffffff18)}.child .room-heading{font-size:1em}.empty{padding:16px}.weather-host{min-width:0;--ha-card-box-shadow:none;--ha-card-border-width:0px;--ha-card-border-radius:0px}
@media(max-width:380px){.title{padding:12px 12px 8px}.header{padding:10px 12px;font-size:11px}.section{padding:12px}.grid{gap:5px}.cell{padding:8px 3px;font-size:12px}}
`;
for(const m of Object.values(OUTDOOR_TYPES))localize(m,['name','label']);
localize(ACTIONS,Object.keys(ACTIONS));localize(RISKS,Object.keys(RISKS));
for(const m of INDOOR_COLUMNS)localize(m,['name','label']);
for(const d of DETAIL_DEFS){localize(d,[1,2]);if(d[4]==='Prozentpunkte/h')localize(d,[4]);}
for(const m of Object.values(OUTDOOR_SENSOR_FILTERS))localize(m,['info']);
for(const m of CLIMATE_LABEL_MODES)localize(m,[1]);
for(const m of Object.values(CLIMATE_TILE_LIMITS))localize(m,['label','automatic']);
for(const m of Object.values(CLIMATE_SHADOW_PRESETS))localize(m,['label']);
