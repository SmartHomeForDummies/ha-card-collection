const EDITOR_CSS=`.appearance-controls{min-width:0}.dependent-controls{min-width:0;border:0;padding:0;margin:0}.dependent-controls:disabled{opacity:.5}.field-row{display:flex;gap:8px;align-items:center}.field-row input{flex:1;min-width:0}.field-row button{flex:none}.color-row{grid-template-columns:44px minmax(0,1fr) auto}.field-error{font-size:12px;line-height:1.45;color:var(--error-color,#db4437);margin:6px 0}.field-error[hidden]{display:none}.value-status{margin:5px 0}.editor-validation-error{padding:10px;color:var(--error-color,#db4437)}legend{font-weight:500}.appearance-controls:disabled{opacity:.5}.appearance-shadow-example{display:block;white-space:normal;overflow-wrap:anywhere;font-size:12px;margin:8px 0}:host{display:block}*{box-sizing:border-box}label{display:block;margin:10px 0}.color-row{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:8px;align-items:center}input[type=color]{width:44px;height:38px;padding:0;border:0;background:none}.rule{display:grid;grid-template-columns:minmax(70px,1fr) minmax(100px,2fr) auto;gap:6px;align-items:center}.help{font-size:12px;color:var(--secondary-text-color);line-height:1.5}.error{font-size:12px;color:var(--error-color,#db4437);line-height:1.5}.color-controls{margin:0;padding:0;border:0}.color-controls:disabled{opacity:.45}.color-controls:disabled button{cursor:default}.tint-row{display:grid;grid-template-columns:minmax(0,1fr) 85px 20px;gap:10px;align-items:center}.tint-row input[type=range]{width:100%;accent-color:var(--primary-color)}
/* Aufbau wie die Home-Assistant-Editoren (House Status Card): umrandete Bereiche, Icon links, Pfeil rechts */
details{margin:16px 0;padding:0 16px;border:1px solid var(--outline-color,var(--divider-color));border-radius:var(--ha-border-radius-md,8px)}
.section-panel{margin:0 0 24px}
details[open]{padding-bottom:12px}
summary{display:flex;align-items:center;gap:12px;min-height:48px;margin:0 -16px;padding:6px 16px;cursor:pointer;list-style:none;font-weight:500;color:var(--primary-text-color);border-radius:inherit}
summary::-webkit-details-marker{display:none}
summary:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
.panel-icon{flex:none;color:var(--secondary-text-color)}
.panel-text{flex:1;min-width:0;overflow-wrap:anywhere}
.panel-title,.panel-note{display:block}
.panel-note{font-size:12px;font-weight:400;line-height:1.4;color:var(--secondary-text-color)}
.panel-note:empty{display:none}
.panel-chevron{flex:none;transition:transform .15s}
details[open]>summary>.panel-chevron{transform:rotate(180deg)}
fieldset{min-width:0;margin:16px 0;padding:0;border:0}
legend{padding:0;color:var(--primary-text-color)}
input[type=text],input[type=number],select{width:100%;display:block;min-height:44px;margin-top:4px;padding:9px 12px;background:var(--input-fill-color,var(--secondary-background-color));color:var(--primary-text-color);border:0;border-bottom:1px solid var(--input-idle-line-color,var(--secondary-text-color));border-radius:4px 4px 0 0;font:inherit}
.field-row input,.color-row input{margin-top:0}
button{margin:4px 8px 4px 0;padding:8px 14px;border:1px solid var(--primary-color);border-radius:18px;background:none;color:var(--primary-color);font:inherit;font-size:14px;font-weight:500;cursor:pointer}
button:disabled{border-color:var(--divider-color);color:var(--disabled-text-color,var(--secondary-text-color));cursor:default}
.field-row button,.color-row button{margin:0}
.check{display:flex;flex-direction:row-reverse;justify-content:space-between;gap:16px;align-items:center;min-height:40px;cursor:pointer}
.check input{appearance:none;-webkit-appearance:none;position:relative;flex:none;width:40px;height:22px;margin:0;border-radius:11px;background:var(--switch-unchecked-track-color,var(--disabled-text-color));cursor:pointer;transition:background .15s}
.check input::before{content:'';position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:var(--card-background-color);transition:transform .15s}
.check input:checked{background:var(--primary-color)}
.check input:checked::before{transform:translateX(18px)}
@media (prefers-reduced-motion:reduce){.panel-chevron,.check input,.check input::before{transition:none}}
.field-row,.color-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:4px}
.field-row input,.color-row input[type=text]{flex:1 1 110px;width:auto;min-width:0}
.color-row input[type=color]{flex:none}
.field-row button,.color-row button{flex:none;padding:7px 12px;font-size:13px}
.rule{grid-template-columns:minmax(0,1fr) auto;gap:0 8px;align-items:end;padding:4px 0 8px;border-bottom:1px solid var(--divider-color)}
.rule>:nth-child(2){grid-column:1/-1;grid-row:2;margin-top:0}
.rule>button{margin:0 0 10px;min-width:44px;min-height:44px}
details details details{padding-left:12px;padding-right:12px}
details details details>summary{margin:0 -12px;padding:6px 12px}
`;
