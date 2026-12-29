/* Design-Tokens aus src/shared/design-tokens.css */
const BUILD_ID = "e8987fe";
const DESIGN_TOKENS_CSS = "/* SHFD Design-Tokens – gemeinsame Quelle\n   Der Build bettet diese Datei als DESIGN_TOKENS_CSS in jede Karte ein.\n   Enthalten sind nur Tokens, die Karten verwenden.\n   Die Namen sind eine Schnittstelle: Nutzer können sie per card-mod überschreiben.\n   Umbenennen oder Entfernen nur mit Ankündigung (siehe docs/entwicklung/karten-howto.md).\n   Das Design wählt das Host-Attribut design=\"theme|light|glass\". Ohne Attribut gilt dark. */\n\n:host {\n  --acc: #2dd4bf;\n  --hrc-bg-base: #0f172a;\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: #0f172a;\n  --hrc-surface: #1e293b;\n  --hrc-surface2: #334155;\n  --hrc-track: #1e293b;\n  --hrc-line: #1e293b;\n  --hrc-text: #f8fafc;\n  --hrc-text2: #94a3b8;\n  --hrc-text3: #cbd5e1;\n  --hrc-muted: #64748b;\n  --hrc-ok: #4ade80;\n  --hrc-warn: #f59e0b;\n  --hrc-alert: #ef4444;\n  --hrc-heat: #f97316;\n  --hrc-moving: #facc15;\n  --hrc-open: #38bdf8;\n  --hrc-light: #facc15;\n  --hrc-risk-cold: #4dd0e1;\n  --hrc-risk-heat: #ff7043;\n  --hrc-v-red: #ef9a9a;\n  --hrc-v-orange: #ffb74d;\n  --hrc-v-blue: #90caf9;\n  --hrc-v-yellow: #ffe082;\n  --hrc-v-green: #a5d6a7;\n  --hrc-v-cyan: #80deea;\n  --hrc-v-grey: #b0bec5;\n  --hrc-radius: 24px;\n  --hrc-border-w: 1px;\n  --hrc-border-c: color-mix(in srgb, var(--acc) 18%, transparent);\n  --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);\n  --hrc-shadow: 0 0 24px color-mix(in srgb, var(--acc) 8%, transparent);\n  --hrc-font: var(--paper-font-body1_-_font-family, Roboto, sans-serif);\n}\n\n:host([design=\"theme\"]) {\n  --hrc-bg-base: var(--ha-card-background, var(--card-background-color, #fff));\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: var(--card-background-color, #fff);\n  --hrc-surface: color-mix(in srgb, var(--primary-text-color, #888) 14%, transparent);\n  --hrc-surface2: var(--switch-unchecked-track-color, color-mix(in srgb, var(--primary-text-color, #888) 30%, transparent));\n  --hrc-track: color-mix(in srgb, var(--primary-text-color, #888) 22%, transparent);\n  --hrc-line: var(--divider-color, rgba(128, 128, 128, 0.3));\n  --hrc-text: var(--primary-text-color, #212121);\n  --hrc-text2: var(--secondary-text-color, #727272);\n  --hrc-text3: var(--primary-text-color, #212121);\n  --hrc-muted: color-mix(in srgb, var(--secondary-text-color, #727272) 80%, transparent);\n  --hrc-ok: var(--success-color, #43a047);\n  --hrc-warn: var(--warning-color, #ffa600);\n  --hrc-alert: var(--error-color, #db4437);\n  --hrc-heat: var(--state-climate-heat-color, #ff8c3a);\n  --hrc-moving: var(--warning-color, #ffa600);\n  --hrc-open: var(--info-color, #039be5);\n  --hrc-light: var(--state-light-active-color, #ffc107);\n  --hrc-risk-cold: var(--state-climate-cool-color, #039be5);\n  --hrc-risk-heat: var(--state-climate-heat-color, #ff8c3a);\n  --hrc-v-red: var(--error-color, #db4437);\n  --hrc-v-orange: color-mix(in srgb, var(--warning-color, #ffa600) 60%, var(--error-color, #db4437));\n  --hrc-v-blue: var(--info-color, #039be5);\n  --hrc-v-yellow: var(--warning-color, #ffa600);\n  --hrc-v-green: var(--success-color, #43a047);\n  --hrc-v-cyan: var(--state-climate-cool-color, #00bcd4);\n  --hrc-v-grey: var(--secondary-text-color, #727272);\n  --hrc-radius: var(--ha-card-border-radius, 12px);\n  --hrc-border-w: var(--ha-card-border-width, 1px);\n  --hrc-border-c: var(--ha-card-border-color, var(--divider-color, rgba(128, 128, 128, 0.3)));\n  --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);\n  --hrc-shadow: var(--ha-card-box-shadow, none);\n  --hrc-font: var(--primary-font-family, var(--paper-font-body1_-_font-family, Roboto, sans-serif));\n}\n\n:host([design=\"light\"]) {\n  --hrc-bg-base: #ffffff;\n  --hrc-bg: var(--hrc-bg-base);\n  --hrc-dlg-bg: #ffffff;\n  --hrc-surface: #f1f5f9;\n  --hrc-surface2: #cbd5e1;\n  --hrc-track: #e2e8f0;\n  --hrc-line: #e2e8f0;\n  --hrc-text: #0f172a;\n  --hrc-text2: #64748b;\n  --hrc-text3: #334155;\n  --hrc-muted: #94a3b8;\n  --hrc-ok: #16a34a;\n  --hrc-warn: #d97706;\n  --hrc-alert: #dc2626;\n  --hrc-heat: #ea580c;\n  --hrc-moving: #ca8a04;\n  --hrc-open: #0284c7;\n  --hrc-light: #ca8a04;\n  --hrc-risk-cold: #0891b2;\n  --hrc-risk-heat: #ea580c;\n  --hrc-border-c: color-mix(in srgb, var(--acc) 22%, transparent);\n  --hrc-shadow: 0 1px 8px rgba(15, 23, 42, 0.08);\n}\n\n:host([design=\"glass\"]) {\n  --hrc-bg-base: #0f172a;\n  --hrc-bg: color-mix(in srgb, var(--hrc-bg-base) 70%, transparent);\n  --hrc-dlg-bg: rgba(15, 23, 42, 0.92);\n  --hrc-surface: rgba(255, 255, 255, 0.10);\n  --hrc-surface2: rgba(255, 255, 255, 0.22);\n  --hrc-track: rgba(255, 255, 255, 0.14);\n  --hrc-line: rgba(255, 255, 255, 0.14);\n  --hrc-text2: #cbd5e1;\n  --hrc-border-c: rgba(255, 255, 255, 0.18);\n  --hrc-blur: blur(12px);\n}";
const DEV_BADGE_CSS = "/* Entwicklungs-Badge: oben mittig auf der Karte. Sichtbar nur, wenn die Karte --hrc-dev setzt (Version mit -dev).\n   Bewusste Ausnahme von \"keine festen Farben\": Der Marker soll in jedem Design und Theme gleich auffallen und lesbar sein.\n   Er steckt nie in einem Release-Build (die Version endet dann nicht auf -dev).\n   .card: Room Tile Card (Container-Einheiten), ha-card: House Status Card (feste Schriftgröße, ganz oben am Rand, damit die Kopfzeile frei bleibt). */\n.card::after,\nha-card::after {\n  content: var(--hrc-dev, none);\n  position: absolute;\n  top: 1%;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 1;\n  max-width: 50%;\n  box-sizing: border-box;\n  padding: 0.15em 0.7em;\n  overflow: hidden;\n  border-radius: 999px;\n  background: #ffb300;\n  color: #000;\n  box-shadow: 0 0 0 1px #000;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  line-height: 1.3;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  pointer-events: none;\n}\n.card::after {\n  font-size: calc(10 * 100cqw / 400);\n}\nha-card::after {\n  top: 0;\n  font-size: 10px;\n}";
// Build-Kennung: BUILD_ID setzt der Build. Endet die Version auf -dev, hängt buildInfo die Kennung als +<commit> an.
// Nur solche Entwicklungsstände zeigen das Badge. Release-Versionen ohne -dev bleiben unverändert.
const buildInfo = (version) => {
  const v = String(version);
  const dev = /-dev(?:[.+]|$)/.test(v);
  return { dev, id: BUILD_ID, full: dev ? `${v}+${BUILD_ID}` : v };
};

// Gemeinsame Eingabefelder für Karten-Editoren (Mixin).
// Zweck: Zahlen-, Text- und Farbfelder mit Prüfung, Fehlerhinweis und Zurücksetzen, einheitlich für alle Editoren ohne ha-form.
// Export: SHFD_EDITOR_INPUTS mit _button, _fieldError, _numberControl, _text, _colorInput.
//   Einbinden nach der Editor-Klasse: Object.assign(MeinEditor.prototype, SHFD_EDITOR_INPUTS);
// Benötigt global: tr(text) für Texte, el(tag, cls, text), validColor(value), tokenHex(value).
// Benötigt am Editor: this._emit() meldet eine Änderung; this._hass (optional).
// Optionale Hooks am Editor für Farbfelder: _tokenColor(value) liefert die tatsächlich geltende Farbe als Hex (oder null), sonst gilt tokenHex(value).
// Optionale Hooks am Editor für Entitätsfelder (Parameter domain von _text):
//   _bindEntityInput(input, domain) hängt Vorschlagsliste und Fokus-Verhalten an das Feld.
//   _entityNote(entityId, domain) liefert einen Hinweistext zur Entität oder einen leeren Text.
// Texte: Die Karte stellt die englischen Übersetzungen der hier verwendeten tr()-Texte bereit.
const SHFD_EDITOR_INPUTS = {
 _button(parent,text,fn){const b=el('button','',text);b.type='button';b.onclick=fn;parent.append(b);return b;},
 _fieldError(input,message='') {
  if(!input._climateError){
   const note=el('p','field-error');note.id='climate-error-'+(this._feedbackCounter=(this._feedbackCounter||0)+1);note.setAttribute('role','status');
   input._climateError=note;
   const host=input.closest?.('label')||input.parentNode;
   host?.append(note);input.setAttribute('aria-describedby',note.id);
  }
  input._climateError.textContent=message?message+tr(' Die Vorschau behält den letzten gültigen Wert.'):'';
  input._climateError.hidden=!message;input.setCustomValidity(message);input.setAttribute('aria-invalid',message?'true':'false');
  return !message;
 },
 _numberControl(parent,title,value,options,commit) {
  const label=el('label','',title),row=el('div','field-row'),input=el('input'),status=el('p','help value-status');
  input.type='number';input.min=String(options.min??0);input.max=String(options.max??100);input.step=String(options.step??'any');
  input.value=value??'';input.placeholder=options.automatic||tr('Leer = automatisch');input.setAttribute('aria-label',options.aria||title);
  const sync=accepted=>{status.textContent=accepted===undefined?(options.automatic||tr('Automatisch')):tr('Eigener Wert: ')+accepted+(options.unit??' px')+(options.shared?tr(' — auf allen Bildschirmgrößen'):'');reset.disabled=accepted===undefined&&input.value===''&&!input.validity.badInput;};
  const apply=()=>{
   reset.disabled=false;
   if(input.validity.badInput)return this._fieldError(input,tr('Bitte eine vollständige Zahl eingeben.'));
   const raw=input.value.trim(),next=raw===''?undefined:Number(raw);
   if(next!==undefined&&(!Number.isFinite(next)||next<Number(input.min)||next>Number(input.max)))return this._fieldError(input,tr('Bitte einen Wert zwischen ')+input.min+tr(' und ')+input.max+tr(' eingeben.'));
   if(next!==undefined&&options.step===1&&!Number.isInteger(next))return this._fieldError(input,tr('Bitte eine ganze Zahl eingeben.'));
   this._fieldError(input);
   try{if(commit(next,input)===false)return false;}catch(error){return this._fieldError(input,error.message);}
   sync(next);return true;
  };
  const reset=this._button(row,tr('Zurücksetzen'),()=>{
   this._fieldError(input);
   try{if(commit(undefined,input)===false)return;}catch(error){this._fieldError(input,error.message);return;}
   input.value='';sync(undefined);
  });reset.setAttribute('aria-label',title+tr(': Automatisch verwenden'));
  row.append(input);row.children[0]===reset&&row.append(reset);
  label.append(row,status);parent.append(label);this._fieldError(input);sync(value);
  input.oninput=apply;input.onchange=apply;
  return input;
 },
 _text(parent,title,value,fn,domain,clear=false) {
  const label=el('label','',title),row=el('div','field-row'),input=el('input');input.type='text';input.value=value??'';input.autocomplete='off';
  if(domain)this._bindEntityInput?.(input,domain);
  const hint=el('p','help');hint.hidden=true;
  const validate=()=>{
   const text=input.value.trim();
   if(domain&&text&&!/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(text))return this._fieldError(input,tr('Bitte eine vollständige Entitäts-ID wie sensor.wohnzimmer_temperatur eingeben.'));
   this._fieldError(input);
   if(domain&&text&&this._hass?.states){hint.textContent=this._entityNote?.(text,domain)||'';hint.hidden=!hint.textContent;}
   else hint.hidden=true;
   return true;
  };
  input.oninput=()=>{reset.disabled=input.value==='';validate();};
  input.onchange=()=>{if(!validate())return;fn(input.value.trim());this._emit();reset.disabled=input.value==='';};
  const reset=this._button(row,domain||clear?tr('Leeren'):tr('Zurücksetzen'),()=>{input.value='';validate();fn('');this._emit();reset.disabled=true;});
  reset.disabled=input.value==='';reset.setAttribute('aria-label',title+tr(': eigene Eingabe entfernen'));
  row.append(input);row.append(reset);label.append(row,hint);parent.append(label);this._fieldError(input);
  return input;
 },
 _colorInput(parent,title,value,fn,placeholder=tr('Leer = neutral'),options={}) {
  const label=el('label','',title),row=el('div','color-row'),picker=el('input'),text=el('input'),shown=this._tokenColor?.(value)??tokenHex(value)??value??'';
  picker.type='color';picker.value=/^#[0-9a-f]{6}$/i.test(shown)?shown:'#808080';picker.setAttribute('aria-label',title+tr(': Farbe auswählen'));
  text.type='text';text.value=shown;text.placeholder=placeholder;
  const status=el('p','help value-status');
  const sync=()=>{status.textContent=text.value?tr('Farbwert: ')+(text.value===shown&&shown!==value?value:text.value):placeholder;reset.disabled=!options.reset&&text.value==='';};
  const apply=()=>{
   const value=text.value.trim();
   if(value&&!validColor(value)){reset.disabled=false;return this._fieldError(text,tr('Bitte eine gültige CSS-Farbe eingeben, zum Beispiel #90CAF9 oder var(--primary-color).'));}
   this._fieldError(text);
   try{if(fn(value,text)===false)return false;}catch(error){return this._fieldError(text,error.message);}
   if(/^#[0-9a-f]{6}$/i.test(value))picker.value=value;
   this._emit();sync();return true;
  };
  const reset=this._button(row,options.resetLabel||(/Theme|automatisch/i.test(placeholder)?tr('Zurücksetzen'):tr('Leeren')),()=>{
   this._fieldError(text);
   if(options.reset){options.reset(text);return;}
   text.value='';apply();
  });reset.setAttribute('aria-label',title+': '+(options.resetLabel||tr('eigenen Farbwert entfernen')));
  row.append(picker,text,reset);label.append(row,status);parent.append(label);this._fieldError(text);sync();
  picker.oninput=()=>{text.value=picker.value;apply();};picker.onchange=picker.oninput;
  text.oninput=apply;text.onchange=apply;
  return text;
 },
};

// SHFD FreshAirIQ Raumkarte | ha-card-collection | 0.11.0-dev
// Innen und Außen mit getrennten Messwert-, Farb- und Kacheleinstellungen.
const VERSION='0.11.0-dev';
const BUILD=buildInfo(VERSION);
// Sprache: Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch. Die deutschen Texte stehen im Code, EN (unten) enthält die englischen Entsprechungen.
let LANG=null;
const langOf=h=>{const l=h?.locale?.language??h?.language;return typeof l==='string'&&l?(l.toLowerCase().startsWith('de')?'de':'en'):null;};
const isDe=()=>(LANG??langOf(document.querySelector('home-assistant')?.hass))==='de';
const tr=s=>typeof s==='string'&&!isDe()?(EN[s]??s):s;
const LOCALIZED=[];
function localize(target,keys){for(const k of keys)if(typeof target[k]==='string')LOCALIZED.push([target,k,target[k]]);}
function applyLanguage(){for(const[o,k,de]of LOCALIZED)o[k]=tr(de);}
function setLang(h){const l=langOf(h);if(!l||l===LANG)return false;LANG=l;applyLanguage();return true;}

const VENT_GROUPS = {red:'#ef9a9a',orange:'#ffb74d',blue:'#90caf9',yellow:'#ffe082',green:'#a5d6a7',cyan:'#80deea',grey:'#b0bec5'};
const HEX = {ok:'#4ade80',warn:'#f59e0b',alert:'#ef4444',heat:'#f97316',moving:'#facc15',open:'#38bdf8',light:'#facc15',muted:'#64748b'};
const V=g=>`var(--hrc-v-${g})`;
const VERY_HIGH='color-mix(in srgb, var(--hrc-alert), black 25%)';
const tokenHex=v=>{const s=String(v??'').trim();if(s===VERY_HIGH)return'#b33333';const m=/^var\(--hrc-(v-)?([a-z]+)\)$/.exec(s);return m?(m[1]?VENT_GROUPS:HEX)[m[2]]??null:null;};
const OUTDOOR_TYPES=Object.freeze({
 humidity:{name:'Relative Feuchte',label:'Relative Feuchte',unit:'%',kind:'relative_humidity'},
 absolute_humidity:{name:'Absolute Feuchte',label:'Abs. Feuchte',unit:'g/m³',kind:'absolute_humidity'},
 temperature:{name:'Temperatur',label:'Temperatur',unit:'°C',kind:'temperature'},
 dew_point:{name:'Taupunkt',label:'Taupunkt',unit:'°C',kind:'dew_point'},
 custom:{name:'Eigene Messgröße',label:'Messwert',unit:'',kind:null},
});
const DEFAULT_OUTDOOR_TYPES=['humidity','absolute_humidity','temperature','dew_point'];
const MAX_OUTDOOR_COLUMNS=6;
const ACTIONS={check_sensor:'Sensor prüfen',close:'Schließen',continue_ventilating:'Weiterlüften',ventilate:'Lüften',do_not_ventilate:'Nicht lüften',wait:'Warten',okay:'In Ordnung',ventilate_for_cooling:'Zum Kühlen lüften',monitor_only:'Nur beobachten',ventilate_indirectly:'Indirekt lüften',open_fully:'Vollständig öffnen',unknown:'Unbekannt'};
const ACTION_BACKGROUND_DEFAULTS=Object.freeze({ventilate:V('red'),close:V('orange')});
const ACTION_BACKGROUND_PRIORITY=['ventilate','open_fully','ventilate_indirectly','ventilate_for_cooling','close','continue_ventilating','do_not_ventilate','check_sensor','monitor_only','wait','okay'];
const RISKS={low:'Gering',slightly_elevated:'Leicht erhöht',elevated:'Erhöht',high:'Hoch',very_high:'Sehr hoch',unknown:'Unbekannt'};
const A_COLORS={check_sensor:V('red'),close:V('orange'),continue_ventilating:V('blue'),ventilate:V('blue'),do_not_ventilate:V('red'),wait:V('yellow'),okay:V('green'),ventilate_for_cooling:V('cyan'),monitor_only:V('grey'),ventilate_indirectly:V('blue'),open_fully:V('blue')};
const R_COLORS={low:V('green'),slightly_elevated:V('yellow'),elevated:V('orange'),high:V('red'),very_high:VERY_HIGH};
// Die vier Innenspalten an einer Stelle; „states“ und „colors“ gibt es nur bei Textwerten (Empfehlung, Schimmelrisiko).
const INDOOR_COLUMNS=[
 {entity:'recommendation_entity',kind:'recommendation',name:'Empfehlung',label:'Empfehlung',attribute:'action',states:ACTIONS,colors:A_COLORS},
 {entity:'absolute_humidity_entity',kind:'absolute_humidity',name:'Absolute Feuchte',label:'Abs. Feuchte',attribute:'absolute_humidity',unit:'g/m³'},
 {entity:'temperature_entity',kind:'temperature',name:'Temperatur',label:'Temperatur',attribute:'temperature',unit:'°C'},
 {entity:'mould_entity',kind:'mould',name:'Schimmelrisiko',label:'Schimmelrisiko',attribute:'mould_level',states:RISKS,colors:R_COLORS},
];
const ROOM_MEASURES=[...INDOOR_COLUMNS,{entity:'humidity_entity',attribute:'humidity',unit:'%'}];
const indoorColumn=kind=>INDOOR_COLUMNS.find(m=>m.kind===kind);
const DEFAULT_RULES={temperature:[{above:null,color:V('blue')},{above:18,color:V('green')},{above:24,color:V('yellow')},{above:26,color:V('orange')},{above:28,color:V('red')}],absolute_humidity:[{above:null,color:V('blue')},{above:7,color:V('green')},{above:10,color:V('yellow')},{above:12,color:V('orange')},{above:14,color:V('red')}],relative_humidity:[{above:null,color:V('blue')},{above:40,color:V('green')},{above:70,color:V('yellow')},{above:85,color:V('orange')}],dew_point:[{above:null,color:V('blue')},{above:0,color:V('cyan')},{above:10,color:V('green')},{above:16,color:V('yellow')},{above:20,color:V('orange')}]};
const OUT_DEFAULTS={...DEFAULT_RULES,temperature:[{above:null,color:V('blue')},{above:0,color:V('cyan')},{above:10,color:V('green')},{above:20,color:V('yellow')},{above:28,color:V('orange')}]};
const DETAIL_DEFS=[
 ['reason','Begründung der Empfehlung','Empfehlung & Raumklima','text'],
 ['house_aligned_action','Hausabgestimmte Empfehlung','Empfehlung & Raumklima','action'],
 ['ventilation_blocked','Lüften eingeschränkt','Empfehlung & Raumklima','blocked','',p=>p.pollen_blocked===true||p.outdoor_pm25_blocked===true],
 ['mould_level','Schimmelrisiko','Empfehlung & Raumklima','risk'],
 ['temperature','Temperatur','Empfehlung & Raumklima','number','°C'],
 ['humidity','Relative Luftfeuchtigkeit','Empfehlung & Raumklima','number','%'],
 ['absolute_humidity','Absolute Feuchte','Empfehlung & Raumklima','number','g/m³'],
 ['co2','CO₂-Konzentration','Empfehlung & Raumklima','integer','ppm',p=>p.co2_available===true],
 ['voc','VOC-Konzentration','Empfehlung & Raumklima','voc','',p=>p.voc_available===true],
 ['pm25','Feinstaub (PM2,5)','Empfehlung & Raumklima','number','µg/m³',p=>p.pm25_available===true],
 ['surface_rh','Berechnete Oberflächenfeuchtigkeit','Empfehlung & Raumklima','number','%'],
 ['reference_humidity','Absolute Referenzfeuchtigkeit','Empfehlung & Raumklima','number','g/m³'],
 ['delta_g_m3','Feuchteunterschied zur Referenz','Empfehlung & Raumklima','number','g/m³'],
 ['humidity_trend_pct_h','Feuchtigkeitstrend','Empfehlung & Raumklima','number','Prozentpunkte/h'],
 ['goal_state','Lüftungsziele','Lüftung & Prognose','goals'],
 ['forecast_optimal_close_in_min','Voraussichtliche Lüftungsdauer','Lüftung & Prognose','integer','min',p=>p.active!==true&&(p.ventilation_candidate===true||p.cooling_candidate===true)&&numeric(p.forecast_optimal_close_in_min)>0],
 ['theoretical_potential_ml','Theoretisches Entfeuchtungspotenzial','Lüftung & Prognose','number','ml'],
 ['realistic_potential_ml','Realistisches Entfeuchtungspotenzial','Lüftung & Prognose','number','ml'],
 ['potential_ml','Feuchtepotenzial','Lüftung & Prognose','integer','ml'],
 ['potential_horizon_min','Potenzial-Zeithorizont','Lüftung & Prognose','number','min'],
 ['next_5_min_ml','Nächste 5 Minuten','Lüftung & Prognose','integer','ml'],
 ['moisture_effect_next_5_min_ml','Feuchtewirkung nächste 5 Minuten','Lüftung & Prognose','integer','ml'],
 ['forecast_5_min_moisture_effect_ml','Prognostizierter Feuchteentzug in 5 Minuten','Lüftung & Prognose','number','ml'],
 ['temp_next_5_min_c','Temperatur nächste 5 Minuten','Lüftung & Prognose','number','°C'],
 ['forecast_5_min_temperature_change_c','Prognostizierte Temperaturänderung in 5 Minuten','Lüftung & Prognose','number','°C'],
 ['next_5_min_cost','Geschätzte Kosten nächste 5 Minuten','Lüftung & Prognose','currency','€'],
 ['forecast_horizon_min','Prognosezeitraum','Lüftung & Prognose','number','min'],
 ['forecast_moisture_effect_ml','Prognostizierte Feuchtewirkung','Lüftung & Prognose','integer','ml'],
 ['forecast_temperature_change_c','Prognostizierte Temperaturänderung im Prognosezeitraum','Lüftung & Prognose','number','°C'],
 ['forecast_cost','Prognostizierte Wiederaufheizkosten','Lüftung & Prognose','currency','€'],
 ['forecast_confidence','Prognosesicherheit','Lüftung & Prognose','integer','%'],
 ['opening_state','Öffnungszustand','Fenster & Lüftungsvorgang','opening'],
 ['contact_entities','Zugeordnete Fensterkontakte','Fenster & Lüftungsvorgang','entities'],
 ['active','Lüftung aktiv','Fenster & Lüftungsvorgang','boolean'],
 ['close_recommended','Schließen empfohlen','Fenster & Lüftungsvorgang','boolean'],
 ['session_elapsed_min','Laufzeit des Lüftungsvorgangs','Fenster & Lüftungsvorgang','number','min',p=>p.active===true],
 ['session_recommended_duration_min','Empfohlene Lüftungsdauer','Fenster & Lüftungsvorgang','number','min',p=>p.active===true],
 ['temperature_change_c','Temperaturänderung im Lüftungsvorgang','Fenster & Lüftungsvorgang','number','°C',p=>p.active===true],
 ['result_ml','Feuchtebilanz der Lüftung','Fenster & Lüftungsvorgang','integer','ml'],
 ['post_close_stabilization','Ergebnis der letzten Lüftung','Fenster & Lüftungsvorgang','outcome'],
 ['minutes_since_last_ventilation','Zeit seit der letzten Lüftung','Fenster & Lüftungsvorgang','duration'],
 ['moisture_source_active','Feuchtequelle aktiv','Luftqualität & Feuchtequellen','boolean'],
 ['moisture_source_message','Hinweis zur Feuchtequelle','Luftqualität & Feuchtequellen','text'],
 ['moisture_source_recovery','Erholungsphase nach Feuchtequelle','Luftqualität & Feuchtequellen','boolean'],
 ['last_measurement_at','Letzte Messung','Datenqualität & Lernen','date'],
 ['measurement_frame_quality','Qualität des Messwertsatzes','Datenqualität & Lernen','quality'],
 ['measurement_frame_reason','Hinweis zur Messwertqualität','Datenqualität & Lernen','text'],
 ['learning_status','Lernstatus','Datenqualität & Lernen','learning'],
 ['learning_diagnosis','Lerndiagnose','Datenqualität & Lernen','text'],
 ['last_learning_valid','Letzte Lernmessung gültig','Datenqualität & Lernen','boolean'],
 ['learning_samples','Lernmessungen','Datenqualität & Lernen','integer']
];
const OWN_SENSOR_KEYS={humidity:'humidity_entity',temperature:'temperature_entity',absolute_humidity:'absolute_humidity_entity'};
// Messgrößen, deren Sensor FreshAirIQ ab 1.1.1 in external_sensor_entity_ids nennt (nur Werte ohne eigene Umrechnung).
const EXTERNAL_SENSOR_FIELDS=['temperature','humidity','co2','voc','pm25'];
const GOALS={humidity:{name:'Relative Luftfeuchtigkeit',unit:'%',digits:0},co2:{name:'CO₂-Konzentration',unit:'ppm',digits:0},temperature:{name:'Temperatur',unit:'°C',digits:1}};
const DETAIL_ENTITY_KEYS={moisture_source_active:'moisture_source'};
const DEFAULT_DETAILS=['reason','humidity','delta_g_m3','surface_rh','opening_state','measurement_frame_reason'];
const clone=x=>structuredClone(x),norm=x=>String(x??'').trim().toLowerCase().replace(/[ -]+/g,'_');
const missing=s=>!s||['unknown','unavailable',''].includes(s.state);
const numeric=v=>{if(v==null||typeof v==='boolean'||typeof v==='string'&&v.trim()==='')return null;const n=Number(v);return Number.isFinite(n)?n:null;};
const absent=v=>v==null||typeof v==='string'&&(v.trim()===''||['unknown','unavailable'].includes(norm(v)))||Array.isArray(v)&&!v.length;
const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);

function sideConfig(config,outdoor=false){const s=config?.[outdoor?'outdoor':'indoor'];return isObj(s)?s:{};}
function colorRule(config,kind){const c=sideConfig(config).colors?.[kind];return isObj(c)?c:{};}
const PRUNE_DEFAULTS=Object.freeze({
 title_font_size:20,
 'indoor.show_header':true,'indoor.show_room_heading':true,'indoor.show_details':true,'indoor.hide_missing_details':true,'indoor.details_label_mode':'auto','indoor.tile.tint_strength':12,
 'outdoor.show_header':true,'outdoor.show_room_heading':true,'outdoor.show_weather':true,'outdoor.show_forecast':true,'outdoor.forecast_type':'daily','outdoor.tile.tint_strength':12,
 'appearance.dividers.enabled':true,'appearance.shadow.mode':'default','appearance.action_background.scope':'card'
});
function pruneDefaults(c){
 for(const[path,def]of Object.entries(PRUNE_DEFAULTS)){
  const keys=path.split('.'),last=keys.pop(),parent=keys.reduce((v,k)=>isObj(v)?v[k]:undefined,c);
  if(isObj(parent)&&Object.hasOwn(parent,last)&&parent[last]===def)delete parent[last];
 }
 const fields=c.indoor?.detail_fields;
 if(Array.isArray(fields)&&fields.length===DEFAULT_DETAILS.length&&fields.every((f,i)=>f===DEFAULT_DETAILS[i]))delete c.indoor.detail_fields;
 if(Array.isArray(c.outdoor?.columns))for(const col of c.outdoor.columns)if(isObj(col)&&col.decimals===1)delete col.decimals;
}
function pruneConfig(c){
 const walk=(o,keep)=>{for(const k of Object.keys(o)){const v=o[k];if(isObj(v)){walk(v);if(!Object.keys(v).length&&!keep?.includes(k))delete o[k];}}};
 if(!isObj(c))return c;
 pruneDefaults(c);
 walk(c,['outdoor']);
 const cols=c.outdoor?.columns;
 if(Array.isArray(cols)){
  for(const col of cols)if(isObj(col))walk(col);
  if(cols.length===DEFAULT_OUTDOOR_TYPES.length&&cols.every((col,i)=>isObj(col)&&col.type===DEFAULT_OUTDOOR_TYPES[i]&&Object.keys(col).length===1))delete c.outdoor.columns;
 }
 return c;
}
function outdoorColumns(outdoor){const list=isObj(outdoor)&&Array.isArray(outdoor.columns)?outdoor.columns.filter(isObj):[];return list.length?list:DEFAULT_OUTDOOR_TYPES.map(type=>({type}));}
function outdoorDefaultRanges(type){const t=OUTDOOR_TYPES[type]||OUTDOOR_TYPES.custom;return t.kind?OUT_DEFAULTS[t.kind]:[{above:null,color:''}];}
function suggestOutdoorType(state){const a=state?.attributes||{},u=a.unit_of_measurement,d=a.device_class;if(d==='humidity')return'humidity';if(u==='g/m³')return'absolute_humidity';if(d==='temperature'||u==='°C'||u==='°F')return'temperature';return null;}
const OUTDOOR_SENSOR_FILTERS=Object.freeze({
 humidity:{info:'Geräteklasse „Luftfeuchtigkeit“',match:s=>s.attributes?.device_class==='humidity'},
 absolute_humidity:{info:'Einheit g/m³',match:s=>['g/m³','g/m3'].includes(s.attributes?.unit_of_measurement)||s.attributes?.device_class==='absolute_humidity'},
 temperature:{info:'Geräteklasse „Temperatur“',match:s=>s.attributes?.device_class==='temperature'},
 dew_point:{info:'Geräteklasse „Temperatur“',match:s=>s.attributes?.device_class==='temperature'},
});
function matchRange(rules,value){if(!Array.isArray(rules))return null;const match=rules.map((r,i)=>({row:r,limit:rangeLimit(r),index:i})).filter(r=>r.limit!==null&&Number(value)>=r.limit).sort((a,b)=>b.limit-a.limit||a.index-b.index)[0];return validColor(match?.row?.color)?match.row.color:null;}
function watchedIds(config){const ids=[],add=v=>{if(typeof v==='string'&&v)ids.push(v);};const collect=r=>{for(const m of ROOM_MEASURES)add(r[m.entity]);for(const c of r.children||[])collect(c);};if(isObj(config.outdoor)){add(config.outdoor.weather_entity);for(const col of outdoorColumns(config.outdoor))add(col.entity);}for(const r of config.rooms||[])if(isObj(r))collect(r);return ids;}
let INK_CTX=null;
function inkContext(){if(INK_CTX===null){const canvas=document.createElement('canvas');canvas.width=canvas.height=1;INK_CTX=canvas.getContext('2d',{willReadFrequently:true})||false;}return INK_CTX;}
function el(tag,cls='',text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function validColor(v){return typeof v==='string'&&CSS.supports('color',v);}
function tintStrength(value){const n=numeric(value);return n===null?12:Math.min(100,Math.max(0,Math.round(n)));}
function neutralBackground(value,color){const n=tintStrength(value);if(n===0)return'transparent';const base=typeof color==='string'&&color.trim()&&validColor(color.trim())?color.trim():'var(--acc)';return CSS.supports('background','color-mix(in srgb, red 12%, transparent)')?`color-mix(in srgb, ${base} ${n}%, transparent)`:`rgba(128, 128, 128, ${n/100})`;}
function stateColor(config,kind,value){const c=colorRule(config,kind),states=isObj(c.states)?c.states:{},defaults=indoorColumn(kind)?.colors||{};return Object.hasOwn(states,value)?states[value]:defaults[value]||'';}
function rangesFor(config,kind){return colorRule(config,kind).ranges??DEFAULT_RULES[kind];}
function rangeLimit(row){return row?.above===null?-Infinity:numeric(row?.above);}
function rangeIssues(rows){
 if(!Array.isArray(rows))return[tr('Farbbereiche müssen eine Liste sein.')];
 const issues=[],seen=new Set();let bases=0;
 for(const row of rows){if(!row||typeof row!=='object'){issues.push(tr('Ungültiger Farbbereich.'));continue;}if(row.above===null){bases++;continue;}const n=numeric(row.above);if(n===null){issues.push(tr('Jede Untergrenze muss eine gültige Zahl sein.'));continue;}if(seen.has(n))issues.push(tr('Die Untergrenze ')+n+tr(' ist mehrfach vorhanden.'));seen.add(n);}
 if(bases===0)issues.push(tr('Ein Grundbereich fehlt. Bitte einen Grundbereich hinzufügen.'));if(bases>1)issues.push(tr('Es darf nur einen Grundbereich geben.'));if(!rows.length)issues.push(tr('Keine Farbbereiche definiert.'));return [...new Set(issues)];
}
function resetSide(config,kind){const rule=sideConfig(config).colors?.[kind];if(isObj(rule)){delete rule.states;delete rule.ranges;}}


const CLIMATE_LABEL_MODES = [
 ['auto','Automatisch'],['room_name','Immer Raumname'],
 ['details','Immer „Details“'],['auto_hide_empty','Automatisch, ohne Details keine Namenszeile'],
];
const CLIMATE_TILE_LIMITS = Object.freeze({
 font_size:{min:8,max:48,label:'Schriftgröße (px)',automatic:'Leer = automatisch: 14 px, bei schmaler Ansicht 12 px'},
 padding_vertical:{min:0,max:40,label:'Innenabstand oben und unten (px)',automatic:'Leer = automatisch: je 9 px, bei schmaler Ansicht je 8 px'},
 tint_strength:{min:0,max:100,label:'Hintergrundtönung (%)',automatic:'Leer = automatisch: 12 %'},
});
function climateColumnLabel(config,key,fallback) {
 const def=INDOOR_COLUMNS.find(m=>m.entity===key);
 const custom=def?sideConfig(config).column_labels?.[def.kind]:undefined;
 return typeof custom==='string'&&custom.trim()?custom.trim():fallback??def?.label??key;
}
function climateRoomDetails(config,room={}) {
 const g=sideConfig(config);
 return {show:room.show_details??g.show_details??true,hideMissing:room.hide_missing_details??g.hide_missing_details??true,fields:room.detail_fields??g.detail_fields??DEFAULT_DETAILS};
}
function climateRoomPresentation(config,room={}) {
 const g=sideConfig(config);
 return {heading:room.show_room_heading??g.show_room_heading??true,labelMode:room.details_label_mode??g.details_label_mode??'auto'};
}
function validateClimateRoomOptions(config) {
 const fail=(p,m)=>{throw Error(p+': '+m);};
 for(const k of['show_header','show_room_heading','show_details','details_label_mode','hide_missing_details','detail_fields','column_labels','color_rules','colors','thresholds','neutral_tint_strength'])if(config[k]!==undefined)fail(k,tr('veraltete Option (bis v0.6.0). Bitte entfernen und unter indoor oder outdoor neu einstellen.'));
 const boolean=(v,p)=>{if(v!==undefined&&typeof v!=='boolean')fail(p,tr('muss true oder false sein.'));};
 const fields=(v,p)=>{if(v!==undefined&&(!Array.isArray(v)||v.some(x=>typeof x!=='string')))fail(p,tr('muss eine Liste von Detailfeld-Schlüsseln sein.'));};
 const mode=(v,p)=>{if(v!==undefined&&!CLIMATE_LABEL_MODES.some(([id])=>id===v))fail(p,tr('muss auto, room_name, details oder auto_hide_empty sein.'));};
 const labels=(v,p)=>{if(v===undefined)return;if(!isObj(v))fail(p,tr('muss ein Objekt sein.'));for(const[k,t]of Object.entries(v)){if(!indoorColumn(k))fail(p+'.'+k,tr('unbekannte Spalte.'));if(typeof t!=='string')fail(p+'.'+k,tr('muss ein Text sein.'));}};
 const colors=(v,keys,p)=>{
  if(v===undefined)return;if(!isObj(v))fail(p,tr('muss ein Objekt sein.'));
  for(const[k,rule]of Object.entries(v)){
   if(!keys.includes(k))fail(p+'.'+k,tr('unbekannter Messwert.'));
   if(!isObj(rule))fail(p+'.'+k,tr('muss ein Objekt sein.'));
   boolean(rule.enabled,p+'.'+k+'.enabled');
   if(rule.ranges!==undefined&&!Array.isArray(rule.ranges))fail(p+'.'+k+'.ranges',tr('muss eine Liste sein.'));
   if(rule.states!==undefined&&!isObj(rule.states))fail(p+'.'+k+'.states',tr('muss ein Objekt sein.'));
  }
 };
 const side=(s,p,keys)=>{
  if(s===undefined)return;if(!isObj(s))fail(p,tr('muss ein Objekt sein.'));
  boolean(s.show_header,p+'.show_header');boolean(s.show_room_heading,p+'.show_room_heading');
  labels(s.column_labels,p+'.column_labels');colors(s.colors,keys,p+'.colors');
 };
 side(config.indoor,'indoor',INDOOR_COLUMNS.map(m=>m.kind));
 if(isObj(config.indoor)){const g=config.indoor;boolean(g.show_details,'indoor.show_details');boolean(g.hide_missing_details,'indoor.hide_missing_details');fields(g.detail_fields,'indoor.detail_fields');mode(g.details_label_mode,'indoor.details_label_mode');}
 if(config.outdoor!==undefined){
  if(!isObj(config.outdoor))fail('outdoor',tr('muss ein Objekt sein.'));
  const o=config.outdoor;for(const k of['humidity_entity','absolute_humidity_entity','temperature_entity','dew_point_entity','column_labels','colors'])if(o[k]!==undefined)fail('outdoor.'+k,tr('veraltete Option (bis v0.6.0). Bitte entfernen und unter outdoor.columns neu einstellen.'));boolean(o.show_header,'outdoor.show_header');boolean(o.show_room_heading,'outdoor.show_room_heading');
  if(o.columns!==undefined){
   if(!Array.isArray(o.columns)||o.columns.length<1||o.columns.length>MAX_OUTDOOR_COLUMNS)fail('outdoor.columns',tr('muss eine Liste mit 1 bis ')+MAX_OUTDOOR_COLUMNS+tr(' Spalten sein.'));
   o.columns.forEach((col,i)=>{
    const p='outdoor.columns['+i+']';
    if(!isObj(col))fail(p,tr('muss ein Objekt sein.'));
    if(!Object.hasOwn(OUTDOOR_TYPES,col.type))fail(p+'.type',tr('muss humidity, absolute_humidity, temperature, dew_point oder custom sein.'));
    for(const k of['entity','label','unit'])if(col[k]!==undefined&&typeof col[k]!=='string')fail(p+'.'+k,tr('muss ein Text sein.'));
    if(col.decimals!==undefined&&(!Number.isInteger(col.decimals)||col.decimals<0||col.decimals>4))fail(p+'.decimals',tr('muss eine ganze Zahl von 0 bis 4 sein.'));
    if(col.colors!==undefined){if(!isObj(col.colors))fail(p+'.colors',tr('muss ein Objekt sein.'));boolean(col.colors.enabled,p+'.colors.enabled');if(col.colors.ranges!==undefined&&!Array.isArray(col.colors.ranges))fail(p+'.colors.ranges',tr('muss eine Liste sein.'));}
   });
  }
 }
 const visit=(r,p)=>{if(!isObj(r))fail(p,tr('muss ein Raumobjekt sein.'));for(const key of ['show_room_heading','show_details','hide_missing_details'])boolean(r[key],p+'.'+key);fields(r.detail_fields,p+'.detail_fields');mode(r.details_label_mode,p+'.details_label_mode');if(r.children!==undefined){if(!Array.isArray(r.children))fail(p+'.children',tr('muss eine Liste sein.'));r.children.forEach((c,i)=>visit(c,p+'.children['+i+']'));}};
 (config.rooms||[]).forEach((r,i)=>visit(r,'rooms['+i+']'));
}
function climateSideCss(config) {
 const rules=[];
 for(const name of ['indoor','outdoor']) {
  const side=sideConfig(config,name==='outdoor'),tile=side.tile;
  if(side.item_gap!==undefined) {
   const gap=side.item_gap;
   if(typeof gap!=='number'||!Number.isFinite(gap)||gap<0||gap>100)throw Error(name+tr('.item_gap: muss eine Zahl zwischen 0 und 100 sein.'));
   rules.push(name==='indoor'?'.grid.indoor-grid{gap:'+gap+'px}':'.grid.outdoor-grid{column-gap:'+gap+'px}');
  }
  if(tile===undefined)continue;
  const path=name+'.tile';
  if(!isObj(tile))throw Error(path+tr(': muss ein Objekt sein.'));
  const declarations=[];
  for(const[field,value]of Object.entries(tile)) {
   if(field==='tint_color'){if(value!==undefined&&(typeof value!=='string'||!value.trim()||!validColor(value.trim())))throw Error(path+tr('.tint_color: ungültige Farbe.'));continue;}
   if(!Object.hasOwn(CLIMATE_TILE_LIMITS,field))throw Error(path+'.'+field+tr(': unbekannte Option.'));
   if(value===undefined)continue;
   const limit=CLIMATE_TILE_LIMITS[field];
   if(typeof value!=='number'||!Number.isFinite(value)||value<limit.min||value>limit.max)throw Error(path+'.'+field+tr(': muss eine Zahl zwischen ')+limit.min+tr(' und ')+limit.max+tr(' sein.'));
   if(field==='font_size')declarations.push('font-size:'+value+'px');
   if(field==='padding_vertical')declarations.push('padding-top:'+value+'px','padding-bottom:'+value+'px');
  }
  if(declarations.length)rules.push('.grid.'+name+'-grid .cell{'+declarations.join(';')+'}');
 }
 return rules.join('\n');
}

function detailsAllowed(config,room,outdoor){return outdoor?!!room.weather_entity&&room.show_weather!==false:climateRoomDetails(config,room).show;}
function ink(color,host){const span=el('span');span.style.color=color;span.style.display='none';host.shadowRoot.append(span);const resolved=getComputedStyle(span).color;span.remove();const ctx=inkContext();if(!ctx)return'#17202a';ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,1,1);ctx.fillStyle=resolved;ctx.fillRect(0,0,1,1);const rgb=[...ctx.getImageData(0,0,1,1).data].slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]>.179?'#000000':'#FFFFFF';}


// Per-instance appearance. No overrides means the original responsive CSS and
// theme border/shadow remain untouched. Colors and layout never change data.
const CLIMATE_SHADOW_PRESETS = Object.freeze({
  subtle: { label: 'Dezent', value: '0 1px 3px rgba(0, 0, 0, 0.18)' },
  soft: { label: 'Weich', value: '0 4px 12px rgba(0, 0, 0, 0.22)' },
  strong: { label: 'Deutlich', value: '0 8px 24px rgba(0, 0, 0, 0.30)' },
  floating: { label: 'Schwebend', value: '0 12px 32px rgba(0, 0, 0, 0.35)' },
});
function climateAppearanceCss(value) {
  const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const error = (path, message) => { throw Error(path + ': ' + message); };
  const shape = (v, path, keys) => {
    if (v === undefined) return {};
    if (!object(v)) error(path, tr('muss ein Objekt sein.'));
    for (const k of Object.keys(v)) if (!keys.includes(k)) error(path + '.' + k, tr('unbekannte Option.'));
    return v;
  };
  const a = shape(value, 'appearance', ['padding', 'section_spacing', 'dividers', 'background', 'border', 'shadow', 'action_background', 'ventilation_indicator']);
  const d = shape(a.dividers, 'appearance.dividers', ['enabled', 'width', 'color']);
  const bg = shape(a.background, 'appearance.background', ['mode', 'color']);
  const b = shape(a.border, 'appearance.border', ['enabled', 'width', 'color', 'radius']);
  const s = shape(a.shadow, 'appearance.shadow', ['mode', 'value']);
  const dimension = (n, path, max = 100) => {
    if (n !== undefined && (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > max)) error(path, tr('muss eine Zahl zwischen 0 und ') + max + tr(' sein.'));
    return n;
  };
  const boolean = (n, path) => { if (n !== undefined && typeof n !== 'boolean') error(path, tr('muss true oder false sein.')); };
  const css = (v, property, path) => {
    if (v === undefined) return;
    if (typeof v !== 'string' || !v.trim() || v.length > 512 || /[;{}<>\\]/.test(v)
        || /\/\*|\*\/|url\s*\(|expression\s*\(|@/i.test(v) || !CSS.supports(property, v.trim())) error(path, tr('ungültiger CSS-Wert.'));
    return v.trim();
  };
  const mode = (v, options, path) => { if (v !== undefined && !options.includes(v)) error(path, tr('ungültige Auswahl.')); };
  boolean(a.ventilation_indicator, 'appearance.ventilation_indicator');
  const ab = shape(a.action_background, 'appearance.action_background', ['enabled', 'scope', 'colors']);
  boolean(ab.enabled, 'appearance.action_background.enabled');
  mode(ab.scope, ['card', 'room'], 'appearance.action_background.scope');
  const abColors = shape(ab.colors, 'appearance.action_background.colors', Object.keys(ACTIONS).filter(k => k !== 'unknown'));
  for (const [k, v] of Object.entries(abColors)) if (typeof v !== 'string' || (v !== '' && !validColor(v))) error('appearance.action_background.colors.' + k, tr('ungültiger Farbwert.'));
  const padding = dimension(a.padding, 'appearance.padding');
  const spacing = dimension(a.section_spacing, 'appearance.section_spacing');
  dimension(d.width, 'appearance.dividers.width', 10); boolean(d.enabled, 'appearance.dividers.enabled');
  dimension(b.width, 'appearance.border.width', 10); dimension(b.radius, 'appearance.border.radius'); boolean(b.enabled, 'appearance.border.enabled');
  css(d.color, 'color', 'appearance.dividers.color'); css(b.color, 'color', 'appearance.border.color');
  const bgColor = css(bg.color, 'color', 'appearance.background.color');
  const customShadow = css(s.value, 'box-shadow', 'appearance.shadow.value');
  mode(bg.mode, ['theme', 'transparent', 'custom'], 'appearance.background.mode');
  mode(s.mode, ['default', 'none', ...Object.keys(CLIMATE_SHADOW_PRESETS), 'custom'], 'appearance.shadow.mode');
  if (bg.mode === 'custom' && bgColor === undefined) error('appearance.background.color', tr('erforderlich für einen eigenen Hintergrund.'));
  if (s.mode === 'custom' && customShadow === undefined) error('appearance.shadow.value', tr('erforderlich für einen eigenen Schatten.'));
  const rules = [], card = [];
  if (padding !== undefined) {
    rules.push(`.section{padding:${padding}px}.title,.header{padding-left:${padding}px;padding-right:${padding}px}`);
  }
  if (spacing !== undefined) {
    rules.push(`.section+.section,.header+.section,.section+.header{margin-top:${spacing}px}.child{margin-top:${14 + spacing}px}`);
  }
  if (Object.keys(d).length) {
    rules.push(`.section+.section,.header+.section,.section+.header,.child{border-top:${d.enabled === false || d.width === 0 ? 'none' : `${d.width ?? 1}px solid ${d.color || 'var(--hrc-line)'}`}}`);
  }
  if (bg.mode) card.push(`background:${bg.mode === 'custom' ? bgColor : bg.mode === 'transparent' ? 'transparent' : 'var(--hrc-bg)'}`);
  if (b.radius !== undefined) card.push(`border-radius:${b.radius}px`);
  if (b.enabled !== undefined || b.width !== undefined || b.color !== undefined) {
    card.push(`border:${b.enabled === false || b.width === 0 ? 'none' : `${b.width ?? 1}px solid ${b.color || 'var(--hrc-border-c)'}`}`);
  }
  // "default" keeps the existing ha-card theme shadow, not the Room Card's
  // different default shadow. Presets and custom values are identical in both.
  if (s.mode === 'none') card.push('box-shadow:none');
  else if (s.mode === 'custom') card.push(`box-shadow:${customShadow}`);
  else if (CLIMATE_SHADOW_PRESETS[s.mode]) card.push(`box-shadow:${CLIMATE_SHADOW_PRESETS[s.mode].value}`);
  if (card.length) rules.push(`ha-card{${card.join(';')}}`);
  return rules.join('\n');
}


const CARD_CSS=`
${DESIGN_TOKENS_CSS}
:host{display:block}*{box-sizing:border-box}ha-card{display:block;position:relative;padding:0;overflow:hidden;background:var(--hrc-bg);color:var(--hrc-text);border-radius:var(--hrc-radius);border:var(--hrc-border);box-shadow:var(--hrc-shadow);font-family:var(--hrc-font);-webkit-backdrop-filter:var(--hrc-blur,none);backdrop-filter:var(--hrc-blur,none)}
.title{margin:0;padding:16px 16px 12px;text-align:center;font-size:var(--title-size,20px);color:var(--title-color,var(--hrc-text));font-weight:600;line-height:1.35;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.header{padding:12px 16px;text-align:center;font-weight:600;font-size:13px;color:var(--hrc-text2);overflow-wrap:anywhere}.section{padding:16px}.section+.section,.header+.section,.section+.header{border-top:1px solid var(--hrc-line)}
.room-heading{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:1.15em;font-weight:600;line-height:1.35}.room-heading ha-icon{--mdc-icon-size:24px;flex:none;color:var(--hrc-text2)}
.cell{display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;padding:9px 5px;border:0;border-radius:10px;background:var(--neutral,var(--hrc-surface));color:var(--hrc-text);font:inherit;font-size:14px;font-weight:600;line-height:1.3;text-align:center;overflow-wrap:anywhere;white-space:pre-line}button.cell{cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible,summary:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.grid.indoor-grid,.grid.outdoor-grid{align-items:stretch}.grid.outdoor-grid{row-gap:4px}.grid.outdoor-grid>.out-label{margin-bottom:0}
.out-field{min-width:0}.out-label{display:flex;align-items:center;justify-content:center;min-height:30px;margin-bottom:4px;text-align:center;color:var(--hrc-text2);font-size:11px;line-height:1.2;overflow-wrap:anywhere}.out-field .cell{width:100%}
.details{margin-top:10px;color:var(--hrc-text2);font-size:13px;line-height:1.5}summary{cursor:pointer}.details-content{display:grid;gap:8px;padding-top:10px}.detail-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}.detail-label{font-weight:500}.detail-heading{margin-top:8px;padding-top:10px;border-top:1px solid var(--hrc-line);font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--hrc-text2)}.detail-heading:first-child{margin-top:0;padding-top:0;border-top:0}.cell.running{position:relative;overflow:hidden;animation:shfd-pulse 2.4s ease-in-out infinite}.cell-progress{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(0,0,0,.15)}.cell-progress>span{display:block;height:100%;background:currentColor;opacity:.55}.room-run{margin-left:auto;font-size:12px;font-weight:500;color:var(--hrc-text2)}@keyframes shfd-pulse{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 3px currentColor}}@media(prefers-reduced-motion:reduce){.cell.running{animation:none;box-shadow:0 0 0 2px currentColor}}.status-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:8px;vertical-align:middle;background:var(--hrc-muted)}.status-dot.closed{background:var(--hrc-ok)}.goal-state{display:block;color:var(--hrc-text2);font-size:.92em}.status-dot.open,.status-dot.tilted{background:var(--hrc-warn)}.detail-sub{padding-left:12px}.detail-group{color:var(--hrc-text2);font-weight:500}.detail-link{cursor:pointer;text-decoration:underline dotted;text-underline-offset:3px}.detail-link:hover,.detail-link:focus-visible{text-decoration-style:solid;outline:none}.detail-value{text-align:right;white-space:pre-line;overflow-wrap:anywhere;color:var(--hrc-text)}.detail-row.long{grid-template-columns:1fr;gap:2px}.detail-row.long .detail-value{text-align:left}.warning .detail-value{color:var(--hrc-warn)}
.room-identity{margin-top:10px;color:var(--hrc-text2);font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.child{margin-top:14px;padding-top:14px;border-top:1px solid var(--hrc-line)}.child .room-heading{font-size:1em}.empty{padding:16px}.weather-host{min-width:0;--ha-card-background:transparent;--ha-card-box-shadow:none;--ha-card-border-width:0px;--ha-card-border-radius:0px}:host(:not([design="theme"])) .weather-host{--primary-text-color:var(--hrc-text);--secondary-text-color:var(--hrc-text2)}
@media(max-width:380px){.title{padding:12px 12px 8px}.header{padding:10px 12px;font-size:11px}.section{padding:12px}.grid{gap:5px}.cell{padding:8px 3px;font-size:12px}}
${DEV_BADGE_CSS}
`;
for(const m of Object.values(OUTDOOR_TYPES))localize(m,['name','label']);
localize(ACTIONS,Object.keys(ACTIONS));localize(RISKS,Object.keys(RISKS));
for(const m of INDOOR_COLUMNS)localize(m,['name','label']);
for(const d of DETAIL_DEFS){localize(d,[1,2]);if(d[4]==='Prozentpunkte/h')localize(d,[4]);}
for(const g of Object.values(GOALS))localize(g,['name']);
for(const m of Object.values(OUTDOOR_SENSOR_FILTERS))localize(m,['info']);
for(const m of CLIMATE_LABEL_MODES)localize(m,[1]);
for(const m of Object.values(CLIMATE_TILE_LIMITS))localize(m,['label','automatic']);
for(const m of Object.values(CLIMATE_SHADOW_PRESETS))localize(m,['label']);

const DESIGNS=['theme','dark','light','glass'];
class SHFDFreshAirIQRoomCard extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._ink=new Map();this._weatherToken=0;}
 connectedCallback(){if(this._config){this._ink.clear();this._render();}}
 disconnectedCallback(){this._weatherToken++;}
 _markBuild(){this.dataset.build=BUILD.full;if(BUILD.dev)this.style.setProperty('--hrc-dev',JSON.stringify('DEV '+BUILD.id));else this.style.removeProperty('--hrc-dev');}
 _applyDesign(c){const d=DESIGNS.includes(c.design)?c.design:'theme';this.setAttribute('design',d);if(d==='theme')this.style.setProperty('--acc','var(--primary-color)');else this.style.removeProperty('--acc');}
 static tr(s,h){const l=langOf(h);return l?(l==='de'?s:(EN[s]??s)):tr(s);}
 static getConfigElement(){return document.createElement('shfd-freshairiq-room-card-editor');}
 static getStubConfig(){return{type:'custom:shfd-freshairiq-room-card',rooms:[]};}
 setConfig(c){
  if(!isObj(c))throw Error(tr('Ungültige Konfiguration.'));
  const m=pruneConfig(clone(c));
  if(m.rooms!==undefined&&!Array.isArray(m.rooms))throw Error(tr('rooms muss eine Liste sein.'));
  validateClimateRoomOptions(m);
  const css=[climateAppearanceCss(m.appearance),climateSideCss(m)].filter(Boolean).join('\n');
  this._config=m;this._appearanceCss=css;this._staticIds=watchedIds(m);this._ink.clear();this._markBuild();this._applyDesign(m);if(!this.shadowRoot.firstChild)this.shadowRoot.append(el('style','',CARD_CSS));this._render();
 }
 set hass(h){
  const old=this._hass;setLang(h);this._hass=h;if(this._weatherCard)this._weatherCard.hass=h;if(!this._config)return;
  if(!old||old.locale!==h.locale||old.themes!==h.themes||this._renderLang!==isDe()){this._ink.clear();this._render();return;}
  if(this._watched(h).some(id=>old.states[id]!==h.states[id]))this._render();
 }
 _watched(h){
  const ids=[...(this._staticIds||[])];
  const visit=r=>{const p=h.states[r.recommendation_entity]?.attributes?.freshairiq_room_payload;if(Array.isArray(p?.contact_entities))ids.push(...p.contact_entities);for(const c of r.children||[])visit(c);};
  for(const r of this._config.rooms||[])if(isObj(r))visit(r);
  return ids;
 }
 getCardSize(){const count=a=>a.reduce((n,r)=>n+1+count(r.children||[]),0);return 1+2*(count(this._config?.rooms||[])+(this._config?.outdoor?1:0));}
 _state(id){return this._hass?.states[id];}
 _payload(room){const p=this._state(room.recommendation_entity)?.attributes?.freshairiq_room_payload;return p&&typeof p==='object'&&!Array.isArray(p)?p:{};}
 _locale(){return this._hass?.locale?.language||(isDe()?'de':'en');}
 _formatValue(raw,unit='',digits=1){const value=numeric(raw);if(value===null)return'–';let f;try{f=new Intl.NumberFormat(this._locale(),{minimumFractionDigits:digits,maximumFractionDigits:digits});}catch{f=new Intl.NumberFormat(isDe()?'de':'en',{minimumFractionDigits:digits,maximumFractionDigits:digits});}return`${f.format(value)}${unit?' '+unit:''}`;}
 _roomValue(room,key){const d=ROOM_MEASURES.find(m=>m.entity===key);if(!d)return{value:null,unit:'',entityId:null,available:false};const{attribute,unit=''}=d,isNumber=!d.states,id=room[key],unavailable=entityId=>({value:null,unit,entityId:entityId||null,available:false});if(id){const s=this._state(id);if(!missing(s)){const value=isNumber?numeric(s.state):s.state;return{value,unit:s.attributes.unit_of_measurement||unit,entityId:id,available:value!==null};}if(key==='recommendation_entity'&&s&&s.state!=='unavailable'){const value=this._payload(room).action;if(!absent(value))return{value,unit:'',entityId:id,available:true};}return unavailable(id);}const source=this._state(room.recommendation_entity);if(!source||source.state==='unavailable'||!attribute)return unavailable(room.recommendation_entity);const raw=this._payload(room)[attribute],value=isNumber?numeric(raw):raw;const linked=key==='recommendation_entity'?null:this._detailEntity(attribute,room,this._payload(room));return{value,unit,entityId:linked||room.recommendation_entity||null,available:isNumber?value!==null:!absent(value)};}

 _color(kind,value){
  const category=colorRule(this._config,kind);
  if(category.enabled===false)return null;
  if(indoorColumn(kind)?.states){const color=stateColor(this._config,kind,value);return validColor(color)?color:null;}
  return matchRange(rangesFor(this._config,kind),value);
 }
 _actionColors(){const cfg=this._config.appearance?.action_background;if(!isObj(cfg)||cfg.enabled!==true)return null;return{...ACTION_BACKGROUND_DEFAULTS,...(isObj(cfg.colors)?cfg.colors:{})};}
 _actionScopeRoom(){return this._config.appearance?.action_background?.scope==='room';}
 _actionKey(room){const data=this._roomValue(room,'recommendation_entity');if(!data.available)return null;let action=norm(data.value);if(action==='ok')action='okay';return action;}
 _roomActionColor(room){const colors=this._actionColors();if(!colors||!isObj(room))return null;const action=this._actionKey(room),color=action?colors[action]:null;return typeof color==='string'&&color&&validColor(color)?color:null;}
 _actionBackground(){const colors=this._actionColors();if(!colors)return null;let best=null,rank=Infinity;const visit=room=>{if(!isObj(room))return;const action=this._actionKey(room),color=action?colors[action]:null;if(typeof color==='string'&&color&&validColor(color)){const index=ACTION_BACKGROUND_PRIORITY.indexOf(action),r=index<0?99:index;if(r<rank){rank=r;best=color;}}if(Array.isArray(room.children))room.children.forEach(visit);};(this._config.rooms||[]).forEach(visit);return best;}
 _paintCard(card,color){if(!this._ink.has(color))this._ink.set(color,ink(color,this));const text=this._ink.get(color),dark=text==='#000000',sec=dark?'rgba(0,0,0,.68)':'rgba(255,255,255,.75)',line=dark?'rgba(0,0,0,.2)':'rgba(255,255,255,.3)',set=(k,v)=>card.style.setProperty(k,v);card.style.background=color;card.style.color=text;set('--hrc-text',text);set('--hrc-text2',sec);set('--hrc-line',line);set('--hrc-muted',sec);set('--primary-text-color',text);set('--secondary-text-color',sec);set('--divider-color',line);}
 _paint(cell,color){if(!color)return;cell.style.background=color;if(!this._ink.has(color))this._ink.set(color,ink(color,this));cell.style.color=this._ink.get(color);}
 _runningInfo(p){if(this._config.appearance?.ventilation_indicator===false||p.active!==true)return null;if('time_state'in p)return this._plannedInfo(p);const rec=numeric(p.session_recommended_duration_min),done=numeric(p.session_elapsed_min);if(rec!==null&&rec>0&&done!==null){const left=Math.round(rec-done);return{text:left>0?`${tr('Restzeit ')}${left} min`:tr('Dauer erreicht'),pct:Math.max(0,Math.min(100,done/rec*100))};}if(done!==null)return{text:`${tr('seit ')}${Math.round(done)} min`,pct:null};return{text:'',pct:null};}
 // Ab FreshAirIQ 0.26.7.1 kommt die Restzeit fertig aus dem Payload und wird nicht mehr aus der ursprünglich empfohlenen Dauer berechnet.
 _plannedInfo(p){
  const done=numeric(p.session_elapsed_min),left=numeric(p.time_remaining_min),since=done===null?'':`${tr('seit ')}${Math.round(done)} min`;
  if(p.time_state==='close')return{text:tr('jetzt schließen'),pct:100};
  if(left!==null&&left>0&&['countdown','minimum'].includes(p.time_state)){
   const min=Math.max(1,Math.round(left));
   return{text:(p.time_state==='minimum'?tr('mindestens noch '):tr('Restzeit '))+min+' min',pct:done===null?null:Math.max(0,Math.min(100,done/(done+left)*100))};
  }
  return{text:since,pct:null};
 }
 _runningLabel(run){return run.text?`${tr('Lüftung läuft')} · ${run.text}`:tr('Lüftung läuft');}
 _cell(room,key){
  const m=INDOOR_COLUMNS.find(c=>c.entity===key),data=this._roomValue(room,key);let text='–',color=null;
  if(data.available){
   if(m.states){let v=norm(data.value);if(v==='ok')v='okay';text=m.states[v]||String(data.value);color=this._color(m.kind,v);}
   else{text=this._formatValue(data.value,data.unit);if(text!=='–')color=this._color(m.kind,data.value);}
  }
  const label=climateColumnLabel(this._config,key,m.name),cell=el(data.entityId?'button':'div','cell',text);
  cell.setAttribute('aria-label',`${label}: ${text}`);
  const isRec=key==='recommendation_entity',pl=isRec?this._payload(room):{},reason=isRec&&typeof pl.reason==='string'?pl.reason.trim():'',run=isRec?this._runningInfo(pl):null;
  const runLabel=run?this._runningLabel(run):'';if(run){cell.classList.add('running');if(run.pct!==null){const bar=el('span','cell-progress'),fill=el('span');fill.style.width=run.pct.toFixed(0)+'%';bar.append(fill);cell.append(bar);}cell.setAttribute('aria-label',`${label}: ${text}, ${runLabel}`);}
  if(isRec&&(reason||run)&&!data.entityId)cell.title=[`${label}: ${text}`,runLabel,reason].filter(Boolean).join('\n');
  if(data.entityId){cell.type='button';cell.title=isRec&&(reason||run)?[`${label}: ${text}`,runLabel,reason,this._state(data.entityId)?.attributes?.friendly_name||data.entityId].filter(Boolean).join('\n'):`${label}: ${text}\n${this._state(data.entityId)?.attributes?.friendly_name||data.entityId}`;cell.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:data.entityId},bubbles:true,composed:true}));}
  this._paint(cell,color);return cell;
 }
 _outLabel(col){const t=OUTDOOR_TYPES[col.type]||OUTDOOR_TYPES.custom;return typeof col.label==='string'&&col.label.trim()?col.label.trim():t.label;}
 _outColor(col,value){const rule=isObj(col.colors)?col.colors:{};return rule.enabled===true?matchRange(rule.ranges??outdoorDefaultRanges(col.type),value):null;}
 _outCell(col){
  const t=OUTDOOR_TYPES[col.type]||OUTDOOR_TYPES.custom,id=typeof col.entity==='string'&&col.entity.trim()?col.entity.trim():null;
  let value=null,unit=t.unit;
  if(id){const s=this._state(id);if(!missing(s)){value=numeric(s.state);unit=(typeof col.unit==='string'&&col.unit.trim())||s.attributes?.unit_of_measurement||t.unit;}}
  const digits=Number.isInteger(col.decimals)?col.decimals:1,text=value===null?'–':this._formatValue(value,unit,digits);
  const label=this._outLabel(col),cell=el(id?'button':'div','cell',text);
  cell.setAttribute('aria-label',`${label}: ${text}`);
  if(id){cell.type='button';cell.title=`${label}: ${text}\n${this._state(id)?.attributes?.friendly_name||id}`;cell.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));}
  if(text!=='–')this._paint(cell,this._outColor(col,value));
  return cell;
 }
 _detailText(def,room,p,usable){const[id,,,type,unit,predicate]=def;if(predicate&&(!usable||!predicate(p)))return{skip:true};if(type==='blocked')return{text:[p.pollen_blocked===true&&tr('Pollen'),p.outdoor_pm25_blocked===true&&tr('Feinstaub außen')].filter(Boolean).join(', ')};let value=usable?p[id]:null;const own=OWN_SENSOR_KEYS[id];if(own&&room[own]){const d=this._roomValue(room,own);value=d.available?d.value:null;}if(absent(value))return{text:null};if(type==='voc'){const id=this._detailEntity('voc',room,p);return{text:numeric(value)===null?null:this._formatValue(value,id?this._state(id).attributes?.unit_of_measurement||'':'',0)};}if(type==='currency')return{text:numeric(value)===null?null:this._formatValue(value,unit||'',3)};if(type==='number'||type==='integer')return{text:numeric(value)===null?null:this._formatValue(value,unit||'',type==='integer'?0:1)};if(type==='boolean')return{text:value===true?tr('Ja'):value===false?tr('Nein'):null};if(type==='entities')return{text:Array.isArray(value)?value.map(id=>this._state(id)?.attributes?.friendly_name||id).join('\n'):null};if(type==='date'){const d=new Date(value);if(!Number.isFinite(d.getTime()))return{text:null};try{return{text:new Intl.DateTimeFormat(this._locale(),{dateStyle:'short',timeStyle:'short'}).format(d)};}catch{return{text:d.toLocaleString(this.locale)};}}if(type==='duration'){const n=numeric(value);if(n===null||n<0)return{text:null};const m=Math.round(n),d=Math.floor(m/1440),h=Math.floor(m%1440/60),r=m%60;return{text:d?`${d} d ${h} h`:h?`${h} h ${r} min`:`${r} min`};}const maps={opening:{closed:tr('Geschlossen'),open:tr('Geöffnet'),tilted:tr('Gekippt'),cross:tr('Querlüftung')},quality:{stale:tr('Veraltet / zeitlich versetzt'),excellent:tr('Sehr gut'),acceptable:tr('Gut'),uncertain:tr('Unsicher'),held:tr('Gehaltene Messwerte'),insufficient:tr('Unzureichend'),ok:tr('In Ordnung')},learning:{base_estimate:tr('Basisschätzung'),learning:tr('Lernt noch'),usable:tr('Brauchbar'),stable:tr('Stabil'),very_stable:tr('Sehr stabil')},risk:RISKS,action:ACTIONS};return{text:maps[type]?.[norm(value)]||String(value)};}

 _roomName(room,payload=this._payload(room)) {
  const text=v=>typeof v==='string'?v.trim():'';
  return text(room.name)||text(payload.name)||tr('Raum');
 }
 _roomDetailsLabel(room) {
  const p=climateRoomPresentation(this._config,room);
  return p.labelMode==='room_name'||(['auto','auto_hide_empty'].includes(p.labelMode)&&!p.heading)?this._roomName(room):tr('Details');
 }
 _contactKind(id){const st=this._state(id);if(!st||st.state==='unavailable')return'unavailable';const v=norm(st.state);if(v==='unknown')return'unknown';if(['on','open','opened','geoeffnet','geöffnet','cross'].includes(v))return'open';if(['tilted','gekippt'].includes(v))return'tilted';if(['off','closed','geschlossen'].includes(v))return'closed';return'unknown';}
 _contactState(id){return{open:tr('Offen'),tilted:tr('Gekippt'),closed:tr('Geschlossen'),unknown:tr('Unbekannt'),unavailable:tr('Nicht verfügbar')}[this._contactKind(id)];}
 _makeLink(node,id,label){node.classList.add('detail-link');node.setAttribute('role','button');node.tabIndex=0;node.title=`${label}\n${this._state(id)?.attributes?.friendly_name||id}`;const open=e=>{e.stopPropagation();this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));};node.addEventListener('click',open);node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(e);}});}
 _deviceEntity(room,key){const reg=this._hass?.entities,rec=room.recommendation_entity,dev=reg&&rec?reg[rec]?.device_id:null;if(!dev)return null;if(this._devReg!==reg){this._devReg=reg;this._devMap=new Map();}let keys=this._devMap.get(dev);if(!keys){keys=new Map();for(const[id,e]of Object.entries(reg))if(e.device_id===dev&&e.translation_key&&!keys.has(e.translation_key))keys.set(e.translation_key,id);this._devMap.set(dev,keys);}const id=keys.get(key);return id&&id!==rec&&this._state(id)?id:null;}
 _detailEntity(field,room,p){const ok=id=>typeof id==='string'&&id&&this._state(id)?id:null;const direct=ok(p[field+'_entity_id']);if(direct)return direct;const ownKey=OWN_SENSOR_KEYS[field];if(ownKey){const own=ok(room[ownKey]);if(own)return own;}if(EXTERNAL_SENSOR_FIELDS.includes(field)){const list=p.external_sensor_entity_ids?.[field],one=Array.isArray(list)&&list.length===1?ok(list[0]):null;if(one)return one;}if(field==='opening_state'){const c=(Array.isArray(p.contact_entities)?p.contact_entities:[]).filter(ok);if(c.length)return c.find(id=>this._state(id).state==='on')||c[0];}const key=DETAIL_ENTITY_KEYS[field]||field;return this._deviceEntity(room,key);}
 // Lüftungsziele: je aktivem Ziel Istwert, Zielwert und Stand in Worten.
 _goalRows(room,p){
  const goals=Array.isArray(p.goal_state?.goals)?p.goal_state.goals:[],rows=[];
  for(const g of goals){
   const def=isObj(g)?GOALS[g.id]:null;if(!def||g.active!==true||numeric(g.value)===null||numeric(g.target)===null)continue;
   const eta=numeric(g.eta_min),reached=g.reached===true;
   const state=reached?tr('Ziel erreicht'):g.unreachable===true?tr('derzeit nicht erreichbar'):p.active===true&&eta>0?tr('noch etwa ')+Math.max(1,Math.round(eta))+' min':tr('Ziel noch offen');
   rows.push({label:def.name,text:this._formatValue(g.value,def.unit,def.digits)+' · '+tr('Ziel bis ')+this._formatValue(g.target,def.unit,def.digits),state,dot:reached?'closed':'open',target:this._detailEntity(g.id,room,p)});
  }
  return rows;
 }
 // Ergebnis der letzten Lüftung; der verbliebene Anteil nur bei sauberer Nachmessung.
 _outcomeRows(p){
  const o=p.post_close_stabilization;if(!isObj(o)||o.status!=='complete'||numeric(o.close_removed_ml)===null)return[];
  const rows=[{label:tr('Bis zum Schließen entfernt'),text:this._formatValue(o.close_removed_ml,'ml',0)}];
  if(o.valid_for_analysis===true&&numeric(o.retained_removed_ml)!==null)rows.push({label:tr('Kurz danach noch entfernt'),text:this._formatValue(o.retained_removed_ml,'ml',0)});
  return rows;
 }
 _subRow({label,text,state,dot,target}){
  const row=el('div','detail-row detail-sub'),name=el('span','detail-label'),caption=el('span','',label),value=el('span','detail-value',text);
  if(dot){const mark=el('span',`status-dot ${dot}`);mark.setAttribute('aria-hidden','true');name.append(mark);}
  name.append(caption);if(target)this._makeLink(caption,target,label);if(state)value.append(el('span','goal-state',state));
  row.append(name,value);return row;
 }
 _details(room,outdoor,path){if(!detailsAllowed(this._config,room,outdoor))return null;const rows=[];const add=(label,text,long=false,warning=false,target=null)=>{const row=el('div',`detail-row${long?' long':''}${warning?' warning':''}`),val=el('span','detail-value',typeof text==='string'?text:undefined);if(typeof text!=='string')val.append(...text);if(target&&typeof text==='string')this._makeLink(val,target,label);row.append(el('span','detail-label',label),val);rows.push(row);};if(outdoor){const host=el('div','weather-host');host.dataset.weatherHost='true';rows.push(host);}else{const p=this._payload(room),s=this._state(room.recommendation_entity),usable=!!s&&s.state!=='unavailable',options=climateRoomDetails(this._config,room),selected=options.fields;let lastGroup=null;const ensureGroup=def=>{if(def[2]!==lastGroup){lastGroup=def[2];const h=el('div','detail-heading',def[2]);h.dataset.group='true';rows.push(h);}};const addContacts=heading=>{const ids=(Array.isArray(p.contact_entities)?p.contact_entities:[]).filter(id=>typeof id==='string'&&id);if(!ids.length)return;if(heading)rows.push(el('div','detail-row detail-group',heading));for(const id of ids){const row=el('div','detail-row detail-sub'),kind=this._contactKind(id),dot=el('span',`status-dot ${kind}`),name=el('span','detail-label'),label=el('span','',this._state(id)?.attributes?.friendly_name||id);dot.setAttribute('aria-hidden','true');name.append(dot,label);if(this._state(id))this._makeLink(label,id,tr('Zugeordnete Fensterkontakte'));row.append(name,el('span','detail-value',this._contactState(id)));rows.push(row);}};for(const def of DETAIL_DEFS){if(!selected.includes(def[0]))continue;if(def[0]==='contact_entities'){if(!selected.includes('opening_state')&&usable&&Array.isArray(p.contact_entities)&&p.contact_entities.length){ensureGroup(def);addContacts(def[1]);}continue;}if(def[3]==='goals'||def[3]==='outcome'){const list=!usable?[]:def[3]==='goals'?this._goalRows(room,p):this._outcomeRows(p);if(list.length){ensureGroup(def);rows.push(el('div','detail-row detail-group',def[1]),...list.map(r=>this._subRow(r)));}else if(!options.hideMissing){ensureGroup(def);add(def[1],'–');}continue;}const result=this._detailText(def,room,p,usable);if(!(result.skip||result.text===null&&options.hideMissing)){const long=def[3]==='text',warn=def[0]==='measurement_frame_reason'&&p.measurement_frame_quality==='stale',target=result.text!==null&&def[0]!=='opening_state'?this._detailEntity(def[0],room,p):null;ensureGroup(def);add(def[1],result.text??'–',long,warn,target);}if(def[0]==='opening_state'&&selected.includes('contact_entities')&&usable){if(Array.isArray(p.contact_entities)&&p.contact_entities.length)ensureGroup(def);addContacts(null);}}if(rows.filter(r=>r.dataset?.group).length<2)for(let i=rows.length-1;i>=0;i--)if(rows[i].dataset?.group)rows.splice(i,1);}if(!rows.length)return null;const details=el('details','details'),body=el('div','details-content');details.dataset.path=path;details.append(el('summary','',outdoor?tr('Wetterdetails'):this._roomDetailsLabel(room)));body.append(...rows);details.append(body);if(outdoor)details.addEventListener('toggle',()=>{if(details.open)this._mountWeather();});return details;}
 _room(room,outdoor=false,child=false,path='') {
  const payload=outdoor?{}:this._payload(room),section=el('section',child?'child':'section');
  const presentation=outdoor?{heading:room.show_room_heading??true}:climateRoomPresentation(this._config,room);
  const text=v=>typeof v==='string'?v.trim():'';
  const name=outdoor?text(room.name)||tr('Draußen'):this._roomName(room,payload);
  if(presentation.heading){const heading=el('div','room-heading'),icon=el('ha-icon');icon.setAttribute('icon',text(room.icon)||text(payload.icon)||(outdoor?'mdi:weather-partly-cloudy':'mdi:home-thermometer'));heading.append(icon,el('span','',name));if(!outdoor){const run=this._runningInfo(payload);if(run)heading.append(el('span','room-run',this._runningLabel(run)));}section.append(heading);}
  const grid=el('div',outdoor?'grid outdoor-grid':'grid indoor-grid');grid.style.setProperty('--neutral',neutralBackground(sideConfig(this._config,outdoor).tile?.tint_strength,sideConfig(this._config,outdoor).tile?.tint_color));
  if(outdoor){
   const columns=outdoorColumns(room);
   if(columns.length!==DEFAULT_OUTDOOR_TYPES.length)grid.style.setProperty('grid-template-columns','repeat('+columns.length+',minmax(0,1fr))');
   if(room.show_header!==false)for(const col of columns)grid.append(el('div','out-label',this._outLabel(col)));
   for(const col of columns)grid.append(this._outCell(col));
  } else for(const m of INDOOR_COLUMNS)grid.append(this._cell(room,m.entity));
  section.append(grid);
  if(!outdoor&&this._actionScopeRoom()){const roomColor=this._roomActionColor(room);if(roomColor)this._paintCard(section,roomColor);}
  const details=this._details(room,outdoor,path);
  if(details)section.append(details);
  else if(!outdoor&&!presentation.heading&&presentation.labelMode!=='auto_hide_empty')section.append(el('div','room-identity',name));
  (room.children||[]).forEach((row,index)=>section.append(this._room(row,false,true,`${path}/children/${index}`)));
  return section;
 }
 async _mountWeather(){const host=this.shadowRoot.querySelector('[data-weather-host]');if(!host||!host.closest('details')?.open||!this.isConnected)return;const outdoor=this._config.outdoor;if(!outdoor?.weather_entity||outdoor.show_weather===false)return;const config={type:'weather-forecast',entity:outdoor.weather_entity,show_current:true,show_forecast:outdoor.show_forecast!==false,forecast_type:['daily','hourly','twice_daily'].includes(outdoor.forecast_type)?outdoor.forecast_type:'daily'},signature=JSON.stringify(config);if(this._weatherCard&&signature===this._weatherSignature){this._weatherCard.hass=this._hass;if(this._weatherCard.parentNode!==host)host.replaceChildren(this._weatherCard);return;}const token=++this._weatherToken;host.replaceChildren(el('div','',tr('Wetterkarte wird geladen …')));try{if(typeof window.loadCardHelpers!=='function')throw Error(tr('Home-Assistant-Kartenhelfer nicht verfügbar. Bitte Seite vollständig neu laden.'));const helpers=await window.loadCardHelpers();if(token!==this._weatherToken||!this.isConnected)return;if(typeof helpers.createCardElement!=='function')throw Error(tr('Wetterkarte konnte nicht erstellt werden.'));const card=helpers.createCardElement(config);card.hass=this._hass;this._weatherCard=card;this._weatherSignature=signature;const current=this.shadowRoot.querySelector('[data-weather-host]');if(current&&current.closest('details')?.open)current.replaceChildren(card);}catch(error){if(token===this._weatherToken){const current=this.shadowRoot.querySelector('[data-weather-host]');if(current)current.replaceChildren(el('div','warning',tr('Wetterkarte')+': '+error.message));}}}
 _render(){if(!this._config)return;this._renderLang=isDe();this._weatherToken++;const opened=new Set([...this.shadowRoot.querySelectorAll('details[open]')].map(d=>d.dataset.path)),card=el('ha-card');if(this._config.title){const title=el('h2','title',this._config.title),size=Number(this._config.title_font_size);if(Number.isFinite(size)&&size>=10&&size<=72)title.style.setProperty('--title-size',`${size}px`);if(validColor(this._config.title_color))title.style.setProperty('--title-color',this._config.title_color);card.append(title);}if(this._config.outdoor)card.append(this._room(this._config.outdoor,true,false,'outdoor'));if(sideConfig(this._config).show_header!==false&&(this._config.rooms||[]).length){const header=el('div','grid header indoor-grid');for(const m of INDOOR_COLUMNS)header.append(el('div','',climateColumnLabel(this._config,m.entity,m.label)));card.append(header);}(this._config.rooms||[]).forEach((r,i)=>card.append(this._room(r,false,false,`rooms/${i}`)));if(!this._config.outdoor&&!this._config.rooms?.length)card.append(el('div','empty',tr('Bitte im Editor einen Raum hinzufügen.')));const actionBackground=this._actionScopeRoom()?null:this._actionBackground();if(actionBackground)this._paintCard(card,actionBackground);this.shadowRoot.replaceChildren(el('style','',CARD_CSS+(this._appearanceCss?'\n'+this._appearanceCss:'')),card);for(const d of this.shadowRoot.querySelectorAll('details'))d.open=opened.has(d.dataset.path);this._mountWeather();}
}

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

// Icons der Editor-Bereiche; gleiche Themen nutzen dieselben Icons wie die House Status Card (Wetter, Kacheln, Darstellung).
const PANEL_ICONS={
 general:'mdi:format-title',indoor:'mdi:home-outline',outdoor:'mdi:tree-outline',appearance:'mdi:palette-outline',
 rooms:'mdi:floor-plan','in-headings':'mdi:format-text','out-headings':'mdi:format-text','in-values':'mdi:gauge','out-values':'mdi:gauge',
 'in-details':'mdi:format-list-bulleted','in-tiles':'mdi:view-grid-outline','out-tiles':'mdi:view-grid-outline',
 'out-identity':'mdi:tag-outline','outdoor-weather':'mdi:weather-partly-cloudy','title-style':'mdi:format-color-text',
 'appearance-design':'mdi:theme-light-dark','appearance-spacing':'mdi:arrow-expand-horizontal','appearance-surface':'mdi:card-outline',
 'appearance-running':'mdi:fan','appearance-action':'mdi:format-color-fill',
};
class SHFDFreshAirIQRoomCardEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._open=new Set();}
 set hass(h){this._hass=h;setLang(h);if(this._config&&this._renderLang!==isDe()){this._render();return;}this._suggestions();this._refreshSummaries();}
 setConfig(c){const m=pruneConfig(clone(c)),sig=x=>JSON.stringify(pruneConfig(clone(x)));if(this._config&&sig(m)===sig(this._config))return;this._config=clone(m);this._lastEmittedSignature=JSON.stringify(c);this._render();}
 _emit(){
  const design=DESIGNS.includes(this._config?.design)?this._config.design:'theme';
  if(this._tokenDesign!==undefined&&design!==this._tokenDesign){this._tokenDesign=design;queueMicrotask(()=>this._render());}
  this._refreshSummaries();
  try{validateClimateRoomOptions(this._config);climateAppearanceCss(this._config.appearance);climateSideCss(this._config);}catch(error){
   let note=this.shadowRoot.querySelector('.editor-validation-error');
   if(!note){note=el('p','editor-validation-error');note.setAttribute('role','alert');this.shadowRoot.append(note);}
   note.textContent=tr('Nicht angewendet: ')+error.message+tr('. Die Vorschau bleibt beim letzten gültigen Stand.');return false;
  }
  const note=this.shadowRoot.querySelector('.editor-validation-error');if(note)note.remove();
  const out=pruneConfig(clone(this._config)),signature=JSON.stringify(out);if(signature===this._lastEmittedSignature)return true;
  this._lastEmittedSignature=signature;
  this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:out},bubbles:true,composed:true}));return true;
 }
 _suggestions(){const ids=Object.keys(this._hass?.states||{}).sort(),sig=ids.join('|');if(sig===this._ids)return;this._ids=sig;for(const domain of this._wanted||[])this._fillList(domain,ids);for(const fill of this._fillers||[])fill();}
 _isActionSensor(id){const h=this._hass,reg=h?.entities?.[id];return typeof id==='string'&&id.startsWith('sensor.')&&(isObj(h?.states?.[id]?.attributes?.freshairiq_room_payload)||reg?.platform==='freshairiq'&&reg?.translation_key==='action');}
 _usedActionIds(){const used=new Set(),visit=r=>{if(!isObj(r))return;if(typeof r.recommendation_entity==='string'&&r.recommendation_entity)used.add(r.recommendation_entity);(r.children||[]).forEach(visit);};(this._config?.rooms||[]).forEach(visit);return used;}
 _fillActionList(current=''){(this._wanted??=new Set()).add('action');const list=this.shadowRoot.querySelector('#climate-action');if(!list)return;const h=this._hass,used=this._usedActionIds();used.delete(current);const items=Object.keys(h?.states||{}).filter(id=>this._isActionSensor(id)&&!used.has(id)).map(id=>{const st=h.states[id],pl=st.attributes?.freshairiq_room_payload,name=(isObj(pl)&&typeof pl.name==='string'&&pl.name.trim())||String(st.attributes?.friendly_name||id);return{id,name};}).sort((a,b)=>a.name.localeCompare(b.name,this._hass?.locale?.language||'de'));list.replaceChildren(...items.map(({id,name})=>{const o=el('option');o.value=id;o.label=name;return o;}));}
 _fillList(domain,ids=Object.keys(this._hass?.states||{}).sort()){(this._wanted??=new Set()).add(domain);const list=this.shadowRoot.querySelector(`#climate-${domain}`);if(domain==='action')return this._fillActionList();if(list)list.replaceChildren(...ids.filter(id=>id.startsWith(domain+'.')).map(id=>{const o=el('option');o.value=id;return o;}));}
 _tokenColor(value){
  const text=String(value??'').trim();
  if(!/^var\(--hrc-[a-z0-9-]+\)$/.test(text)&&text!==VERY_HIGH)return null;
  try{
   let probe=this._probe;
   if(!probe){probe=this._probe=document.createElement('span');probe.style.cssText='position:absolute;visibility:hidden;width:0;height:0;overflow:hidden';probe.attachShadow({mode:'open'}).append(el('style','',DESIGN_TOKENS_CSS),el('span'));}
   if(!probe.isConnected)this.shadowRoot.append(probe);
   const design=this._tokenDesign=DESIGNS.includes(this._config?.design)?this._config.design:'theme';
   probe.setAttribute('design',design);
   const inner=probe.shadowRoot.lastChild;inner.style.color='';inner.style.color=text;
   const ctx=(this._canvas??=document.createElement('canvas')).getContext('2d',{willReadFrequently:true});
   ctx.clearRect(0,0,1,1);ctx.fillStyle='rgba(0,0,0,0)';ctx.fillStyle=getComputedStyle(inner).color;ctx.fillRect(0,0,1,1);
   const[r,g,b,a]=ctx.getImageData(0,0,1,1).data;
   return a===255?'#'+[r,g,b].map(n=>n.toString(16).padStart(2,'0')).join(''):null;
  }catch{return null;}
 }
 _bindEntityInput(input,domain){input.setAttribute('list','climate-'+(domain===true?'sensor':domain));if(domain==='action')input.addEventListener('focus',()=>this._fillActionList(input.value.trim()));else if(domain===true||domain==='sensor'||domain==='weather')input.addEventListener('focus',()=>this._fillList(domain===true?'sensor':domain),{once:true});}
 _entityNote(id,domain){const state=this._hass.states[id];return !state?tr('Diese Entität wurde aktuell nicht gefunden. Die Zuordnung kann trotzdem gespeichert werden.'):domain==='action'&&!this._isActionSensor(id)?tr('Dieser Sensor ist kein FreshAirIQ-Aktionssensor. Die Zuordnung kann trotzdem gespeichert werden.'):['unknown','unavailable'].includes(state.state)?tr('Entität vorhanden, aktuell ohne verfügbaren Wert. Die Zuordnung bleibt erhalten.'):'';}
 _check(parent,title,checked,fn){const label=el('label','check'),input=el('input');input.type='checkbox';input.checked=checked;input.onchange=()=>{fn(input.checked);this._emit();};label.append(input,document.createTextNode(title));parent.append(label);}
 _select(parent,title,value,options,fn){const label=el('label','',title),select=el('select');for(const[key,text]of options){const option=el('option','',text);option.value=key;select.append(option);}select.value=value;select.onchange=()=>{fn(select.value);this._emit();};label.append(select);parent.append(label);}
 // Aufklappbereich im Stil der Home-Assistant-Editoren: Icon (nur Haupt- und Unterbereiche), Titel, Zusatzzeile, Pfeil.
 _panel(parent,key,title,top=false){
  const panel=el('details',top?'section-panel':''),summary=el('summary'),text=el('span','panel-text'),name=PANEL_ICONS[key];
  const icon=(id,cls)=>{const i=el('ha-icon',cls);i.setAttribute('icon',id);i.setAttribute('aria-hidden','true');return i;};
  panel.dataset.key=key;panel.open=this._open.has(key);
  text.append(el('span','panel-title',title),el('span','panel-note'));
  if(name)summary.append(icon(name,'panel-icon'));
  summary.append(text,icon('mdi:chevron-down','panel-chevron'));panel.append(summary);parent.append(panel);return panel;
 }
 _panelText(panel,title,note=''){const s=panel?.querySelector('summary');if(!s)return;s.querySelector('.panel-title').textContent=title;s.querySelector('.panel-note').textContent=note;}
 _side(outdoor){return outdoor?this._config.outdoor:(this._config.indoor??={});}
 _colorRule(kind){const colors=this._side(false).colors??={};return colors[kind]??={};}
 _setSide(outdoor,path,value,input){
  const apply=side=>{const keys=path.split('.');let node=side;for(const key of keys.slice(0,-1)){if(!isObj(node[key]))node[key]={};node=node[key];}if(value===undefined)delete node[keys.at(-1)];else node[keys.at(-1)]=value;};
  const test=clone(this._config);apply(outdoor?test.outdoor:(test.indoor??={}));
  try{validateClimateRoomOptions(test);climateSideCss(test);}catch(error){if(input)this._fieldError(input,error.message);return false;}
  if(input)this._fieldError(input);apply(this._side(outdoor));return this._emit();
 }
 _sideNumber(parent,outdoor,path,title,automatic,min=0,max=100){
  const current=path.split('.').reduce((v,k)=>v?.[k],this._side(outdoor));
  return this._numberControl(parent,title,current,{min,max,automatic,shared:true},(value,input)=>this._setSide(outdoor,path,value,input));
 }

 _ranges(parent,kind,target){
  const current=target?.current??(()=>rangesFor(this._config,kind)),rows=current(),notice=el('div','error');notice.setAttribute('role','status');if(!Array.isArray(rows)){notice.textContent=tr('Farbbereiche sind keine Liste. Bitte Standardwerte wiederherstellen.');parent.append(notice);return;}
  notice.textContent=rangeIssues(rows).join(' ');parent.append(notice,el('p','help',tr('Der Grundbereich gilt für alle Werte unterhalb der ersten Grenze. Ab einer Grenze (inklusive) gilt deren Farbe; jede Grenze nur einmal. Leere Farbe = neutrale Kachel.')));const save=target?.save??(next=>{this._colorRule(kind).ranges=next;});
  const entries=rows.map((row,index)=>({row,index})).sort((a,b)=>{const x=rangeLimit(a.row),y=rangeLimit(b.row);return(x===null?Infinity:x)-(y===null?Infinity:y)||a.index-b.index;});
  for(const{row:r,index:i}of entries){if(!r||typeof r!=='object')continue;const line=el('div','rule'),label=el('label','',r.above===null?tr('Grundbereich'):tr('Ab Wert')),input=el('input');input.type='number';input.step='any';input.placeholder=tr('Alle');input.value=r.above??'';input.oninput=()=>this._fieldError(input);input.onchange=()=>{if(input.validity.badInput||!input.checkValidity()){this._fieldError(input,input.validationMessage||tr('Bitte eine gültige Untergrenze eingeben.'));return;}const value=input.value===''?null:Number(input.value),next=clone(current());if(next.some((v,j)=>j!==i&&(value===null?v?.above===null:v?.above!==null&&numeric(v?.above)===value))){input.setCustomValidity(value===null?tr('Es darf nur einen Grundbereich geben.'):tr('Diese Untergrenze ist bereits vorhanden.'));this._fieldError(input,input.validationMessage||tr('Bitte eine gültige Untergrenze eingeben.'));return;}if(r.above===null&&value!==null&&!next.some((v,j)=>j!==i&&v?.above===null)){input.setCustomValidity(tr('Der einzige Grundbereich muss erhalten bleiben.'));this._fieldError(input,input.validationMessage||tr('Bitte eine gültige Untergrenze eingeben.'));return;}this._fieldError(input);next[i].above=value;save(next);this._emit();this._render();};label.append(input);line.append(label);this._colorInput(line,tr('Farbe'),r.color??'',v=>{const next=clone(current());next[i].color=v;save(next);});const remove=this._button(line,'×',()=>{const next=clone(current());next.splice(i,1);save(next);this._emit();this._render();});remove.title=tr('Farbbereich entfernen');remove.disabled=r.above===null&&rows.filter(v=>v?.above===null).length===1;parent.append(line);}
  if(!rows.some(r=>r?.above===null))this._button(parent,tr('+ Grundbereich hinzufügen'),()=>{const next=clone(current());next.unshift({above:null,color:''});save(next);this._emit();this._render();});
  this._button(parent,tr('+ Bereich hinzufügen'),()=>{const next=clone(current()),used=new Set(next.filter(r=>r?.above!==null).map(r=>numeric(r?.above)));let value=0;while(used.has(value))value++;next.push({above:value,color:V('green')});save(next);this._emit();this._render();});
 }

 _values(parent) {
  const panel=this._panel(parent,'in-values',tr('Messwerte'));
  panel.append(el('p','help',tr('Jeder Innenwert hat eigene Beschriftung und eigene Farbregeln. Die Sensoren der einzelnen Räume stehen unter „Räume“. Die Außenwerte werden getrennt eingestellt.')));
  for(const column of INDOOR_COLUMNS)this._valuePanel(panel,column);
  this._button(panel,tr('Beschriftungen zurücksetzen'),()=>{delete this._side(false).column_labels;this._emit();this._render();});
 }
 _valuePanel(parent,{kind:key,label,states,unit}) {
  const side=this._side(false),stateBased=!!states;
  const rule=()=>this._colorRule(key),enabled=()=>side.colors?.[key]?.enabled!==false;
  const panel=this._panel(parent,'in-value-'+key,label);
  const refresh=()=>{this._panelText(panel,label,enabled()?tr('Farben an'):tr('Farben aus'));};refresh();
  this._text(panel,tr('Spaltenbeschriftung'),side.column_labels?.[key],value=>{
   if(value)(side.column_labels??={})[key]=value;
   else if(side.column_labels){delete side.column_labels[key];if(!Object.keys(side.column_labels).length)delete side.column_labels;}
  }).placeholder=label;
  const box=el('fieldset');box.append(el('legend','',tr('Farben')));panel.append(box);
  this._check(box,tr('Farben aktivieren'),enabled(),value=>{rule().enabled=value;refresh();this._emit();this._render();});
  if(!enabled())box.append(el('p','help',tr('Farben sind für diesen Wert ausgeschaltet. Gespeicherte Regeln bleiben erhalten.')));
  else{
  const controls=el('fieldset','color-controls');
  if(stateBased){
   for(const[state,text]of Object.entries(states).filter(([state])=>state!=='unknown'))
    this._colorInput(controls,text,stateColor(this._config,key,state),value=>{(rule().states??={})[state]=value;},tr('Leer = neutrale Kachel'),{resetLabel:tr('Zurücksetzen'),reset:()=>{const r=rule();if(r.states){delete r.states[state];if(!Object.keys(r.states).length)delete r.states;}this._emit();this._render();}});
  } else {
   controls.append(el('p','help',tr('Zahlenregeln gelten für ')+unit+tr('. Wertebereiche sind Darstellungshilfen, keine Schimmel- oder Gesundheitsbewertung.')));
   this._ranges(controls,key);
  }
  box.append(controls);
  }
  this._button(box,tr('Farben zurücksetzen'),()=>{resetSide(this._config,key);this._emit();this._render();});
 }
 _outdoorColumns(parent) {
  const out=this._config.outdoor,panel=this._panel(parent,'out-values',tr('Messwerte')),effective=outdoorColumns(out);
  const own=()=>{if(!Array.isArray(out.columns)||!out.columns.length)out.columns=DEFAULT_OUTDOOR_TYPES.map(type=>({type}));return out.columns;};
  panel.append(el('p','help',tr('Jede Spalte hat eine Messgröße, einen Sensor und eine Beschriftung. Die Messgröße legt Standardname, Einheit und Farbgrenzen fest; Sensor und Beschriftung lassen sich frei ersetzen. „Eigene Messgröße“ hat keine festen Vorgaben. Bis zu ')+MAX_OUTDOOR_COLUMNS+tr(' Spalten. Fehlende oder nicht verfügbare Messwerte erscheinen als –. Der Taupunkt wird nicht berechnet. Die Sensorvorschläge werden nach Messgröße gefiltert, freie Eingabe bleibt möglich. Die Innenwerte werden getrennt eingestellt.')));
  effective.forEach((col,index)=>this._outdoorColumn(panel,out,own,col,index,effective.length));
  const add=this._button(panel,tr('+ Spalte hinzufügen'),()=>{const cols=own(),used=new Set(cols.map(c=>c.type)),type=DEFAULT_OUTDOOR_TYPES.find(t=>!used.has(t))||'custom';cols.push({type});this._open.add('outdoor');this._open.add('out-values');this._open.add('out-col-'+(cols.length-1));this._emit();this._render();});
  add.disabled=effective.length>=MAX_OUTDOOR_COLUMNS;
  this._button(panel,tr('Spalten zurücksetzen'),()=>{delete out.columns;this._emit();this._render();});
 }

 _outdoorColumn(parent,out,own,col,index,count) {
  const cur=()=>outdoorColumns(out)[index]||col,mut=()=>own()[index],typeOf=c=>OUTDOOR_TYPES[c.type]?c.type:'custom';
  const enabled=()=>cur().colors?.enabled===true;
  const title=()=>{const c=cur(),t=OUTDOOR_TYPES[typeOf(c)],l=typeof c.label==='string'&&c.label.trim();return (index+1)+'. '+(l||t.label)+(l||typeOf(c)==='custom'?' ('+t.name+')':'');};
  const panel=this._panel(parent,'out-col-'+index,''),refresh=()=>this._panelText(panel,title(),enabled()?tr('Farben an'):tr('Farben aus'));refresh();
  this._select(panel,tr('Messgröße'),typeOf(cur()),Object.entries(OUTDOOR_TYPES).map(([k,v])=>[k,v.name]),value=>{
   const c=mut();if(c.type!==value){c.type=value;delete c.unit;if(c.colors)delete c.colors.ranges;}this._render();
  });
  const hint=el('p','help');hint.hidden=true;
  const suggest=el('button','',tr('Messgröße übernehmen'));suggest.type='button';suggest.hidden=true;
  const updateHint=()=>{
   const c=cur(),t=typeOf(c),s=c.entity&&this._hass?.states?.[c.entity],suggestion=s?suggestOutdoorType(s):null;
   const mismatch=!!suggestion&&t!=='custom'&&suggestion!==t&&!(t==='dew_point'&&suggestion==='temperature');
   hint.hidden=suggest.hidden=!mismatch;hint.textContent=mismatch?tr('Der Sensor sieht nach „')+OUTDOOR_TYPES[suggestion].name+tr('“ aus, die Spalte ist aber „')+OUTDOOR_TYPES[t].name+tr('“. Mit passender Messgröße stimmen Einheit und Farbgrenzen.'):'';
   suggest.onclick=()=>{const m=mut();m.type=suggestion;delete m.unit;if(m.colors)delete m.colors.ranges;this._emit();this._render();};
  };
  const sensorInput=this._text(panel,tr('Sensor'),cur().entity,value=>{const c=mut();if(value)c.entity=value;else delete c.entity;updateHint();},'out-'+index);
  panel.append(hint,suggest);updateHint();
  {
   const filter=OUTDOOR_SENSOR_FILTERS[typeOf(cur())],list=el('datalist'),note=el('p','help'),unf=(this._unfiltered??=new Set());let populated=false;list.id='climate-out-'+index;
   const fill=()=>{
    const states=this._hass?.states||{},all=Object.keys(states).filter(id=>id.startsWith('sensor.')).sort();
    let ids=all,text='';
    if(filter&&!unf.has(index)){
     const hits=all.filter(id=>{try{return filter.match(states[id]);}catch{return false;}});
     if(hits.length){ids=hits;text=tr('Vorschläge gefiltert nach ')+filter.info+': '+hits.length+tr(' von ')+all.length+tr(' Sensoren.');}
     else text=tr('Kein Sensor mit ')+filter.info+tr(' gefunden. Es werden alle Sensoren vorgeschlagen.');
    }else if(filter)text=tr('Filter aus: Alle ')+all.length+tr(' Sensoren werden vorgeschlagen.');
    list.replaceChildren(...(populated?ids:[]).map(id=>{const o=el('option');o.value=id;return o;}));
    note.textContent=text;note.hidden=!text;
   };
   panel.append(list,note);(this._fillers??=[]).push(fill);sensorInput.addEventListener('focus',()=>{populated=true;fill();},{once:true});
   if(filter)this._check(panel,tr('Alle Sensoren vorschlagen (Filter aus)'),unf.has(index),on=>{if(on)unf.add(index);else unf.delete(index);fill();});
   fill();
  }
  this._text(panel,tr('Spaltenbeschriftung'),cur().label,value=>{const c=mut();if(value)c.label=value;else delete c.label;refresh();}).placeholder=OUTDOOR_TYPES[typeOf(cur())].label;
  this._text(panel,tr('Einheit (optional)'),cur().unit,value=>{const c=mut();if(value)c.unit=value;else delete c.unit;}).placeholder=tr('Automatisch: Einheit des Sensors');
  this._numberControl(panel,tr('Nachkommastellen'),cur().decimals,{min:0,max:4,step:1,unit:'',automatic:tr('Automatisch: 1')},value=>{const c=mut();if(value===undefined)delete c.decimals;else c.decimals=value;return this._emit();});
  const box=el('fieldset');box.append(el('legend','',tr('Farben')));panel.append(box);
  this._check(box,tr('Farben aktivieren'),enabled(),value=>{(mut().colors??={}).enabled=value;refresh();this._emit();this._render();});
  if(!enabled())box.append(el('p','help',tr('Farben sind für diese Spalte ausgeschaltet. Gespeicherte Regeln bleiben erhalten.')));
  else{
  const controls=el('fieldset','color-controls');
  const t=OUTDOOR_TYPES[typeOf(cur())];
  controls.append(el('p','help',t.kind?tr('Zahlenregeln gelten für ')+(cur().unit||t.unit)+tr('. Wertebereiche sind Darstellungshilfen, keine Gesundheitsbewertung.'):tr('Eigene Messgröße: Die Grenzen gelten für den Zahlenwert des Sensors. Ohne Bereiche bleibt die Kachel neutral.')));
  this._ranges(controls,null,{current:()=>cur().colors?.ranges??outdoorDefaultRanges(cur().type),save:next=>{(mut().colors??={}).ranges=next;}});
  box.append(controls);
  }
  this._button(box,tr('Farben zurücksetzen'),()=>{const c=mut();if(c.colors)delete c.colors.ranges;this._emit();this._render();});
  const up=this._button(panel,tr('Nach oben'),()=>{const cols=own();if(index<1)return;[cols[index-1],cols[index]]=[cols[index],cols[index-1]];this._emit();this._render();});up.disabled=index===0;
  const down=this._button(panel,tr('Nach unten'),()=>{const cols=own();if(index>=cols.length-1)return;[cols[index+1],cols[index]]=[cols[index],cols[index+1]];this._emit();this._render();});down.disabled=index>=count-1;
  const remove=this._button(panel,tr('Spalte entfernen'),()=>{const cols=own();if(cols.length<2)return;cols.splice(index,1);this._emit();this._render();});remove.disabled=count<2;
 }
 _tiles(parent,outdoor) {
  const side=this._side(outdoor),who=outdoor?tr('Außenwerte'):tr('Innenwerte'),panel=this._panel(parent,outdoor?'out-tiles':'in-tiles',tr('Kacheln'));
  panel.append(el('p','help',tr('Gilt nur für ')+who+tr('. Die Kachelhöhe ergibt sich aus Texthöhe + 2 × Innenabstand; die größte Kachel einer Zeile bestimmt die gemeinsame Höhe. Ohne eigenen Wert gelten die Standardwerte. Eigene Werte gelten auf allen Bildschirmgrößen, die schmale Ansicht bis 380 CSS-Pixel Fensterbreite. Sehr kleine Schriften erschweren das Lesen und Antippen.')));
  for(const field of ['font_size','padding_vertical']) {
   const limit=CLIMATE_TILE_LIMITS[field],input=this._sideNumber(panel,outdoor,'tile.'+field,limit.label,limit.automatic,limit.min,limit.max);
   input.setAttribute('aria-label',who+': '+limit.label);
   if(field==='padding_vertical')panel.append(el('p','help',tr('Der Wert gilt jeweils oben und unten: 6 px entsprechen zusammen 12 px Innenabstand.')));
  }
  this._sideNumber(panel,outdoor,'item_gap',tr('Abstand zwischen Kacheln (px)'),tr('Automatisch: 8 px, bei schmaler Ansicht 5 px'));
  const tint=el('fieldset');tint.append(el('legend','',tr('Hintergrundtönung')));panel.append(tint);
  const slider=el('input');slider.type='range';slider.min='0';slider.max='100';slider.step='1';slider.value=String(tintStrength(side.tile?.tint_strength));slider.setAttribute('aria-label',who+tr(': Hintergrundtönung, Regler'));tint.append(slider);
  const tl=CLIMATE_TILE_LIMITS.tint_strength;
  const input=this._numberControl(tint,tl.label,side.tile?.tint_strength,{min:0,max:100,step:1,unit:' %',automatic:tr('Automatisch: 12 %')},(value,field)=>{const ok=this._setSide(outdoor,'tile.tint_strength',value,field);if(ok)slider.value=String(value??12);return ok;});
  slider.oninput=()=>{input.value=slider.value;input.oninput();};slider.onchange=slider.oninput;
  this._colorInput(tint,tr('Tönungsfarbe'),side.tile?.tint_color,(value,field)=>this._setSide(outdoor,'tile.tint_color',value||undefined,field),tr('Leer = Theme-Akzentfarbe'),{resetLabel:tr('Zurücksetzen'),reset:field=>{if(this._setSide(outdoor,'tile.tint_color',undefined,field))this._render();}});
  tint.append(el('p','help',tr('Gilt nur für Kacheln ohne Messwertfarbe: 0 % transparent, 100 % deckende Tönungsfarbe. Ohne eigene Farbe gilt die Akzentfarbe des Themes. Bei hoher Stärke auf die Lesbarkeit achten; der Text bleibt deckend.')));
  this._button(panel,tr('Kacheln zurücksetzen'),()=>{const s=this._side(outdoor);delete s.tile;delete s.item_gap;this._emit();this._render();}).setAttribute('aria-label',who+tr(': Kacheln zurücksetzen'));
 }

 _appearance(parent) {
  const panel=this._panel(parent,'appearance',tr('Darstellung'),true);
  panel.append(el('p','help',tr('Gemeinsame Einstellungen für Innen und Außen. Kacheln, Abstände zwischen Kacheln und Tönung stehen getrennt unter „Innen“ und „Außen“. Gültige Änderungen aktualisieren die Vorschau direkt. Zahlen und Farben werden bei gültiger Eingabe angewendet; Texte beim Abschließen der Eingabe. Dauerhaft gespeichert wird erst mit „Speichern“ im Home-Assistant-Dialog.')));
  const designPanel=this._panel(panel,'appearance-design',tr('Design'));
  designPanel.append(el('p','help',tr('„Theme“ übernimmt Farben, Schrift und Rahmen deines Home-Assistant-Themes. „Dunkel“, „Hell“ und „Glas“ nutzen feste Farben der Kartensammlung. Standard: Theme.')));
  this._select(designPanel,tr('Farbwelt'),DESIGNS.includes(this._config.design)?this._config.design:'theme',[['theme',tr('Theme (Home Assistant)')],['dark',tr('Dunkel')],['light',tr('Hell')],['glass',tr('Glas')]],value=>{if(value==='theme')delete this._config.design;else this._config.design=value;});
  this._button(designPanel,tr('Design zurücksetzen'),()=>{delete this._config.design;this._emit();this._render();});
  const get=path=>path.split('.').reduce((v,key)=>v?.[key],this._config.appearance);
  const setPath=(object,path,value)=>{
   const keys=path.split('.'),parents=[];let node=object;
   for(const key of keys.slice(0,-1)){if(!node[key]||typeof node[key]!=='object'||Array.isArray(node[key]))node[key]={};parents.push([node,key]);node=node[key];}
   if(value===undefined)delete node[keys.at(-1)];else node[keys.at(-1)]=value;
   for(const[parent,key]of parents.reverse())if(!Object.keys(parent[key]).length)delete parent[key];
  };
  const commit=(change,input)=>{
   const next=clone(this._config.appearance||{});change(next);
   try{climateAppearanceCss(next);}catch(error){if(input)this._fieldError(input,error.message);return false;}
   if(Object.keys(next).length)this._config.appearance=next;else delete this._config.appearance;
   if(input)this._fieldError(input);return this._emit();
  };
  const write=(path,value,input)=>commit(next=>setPath(next,path,value),input);
  const number=(host,path,title,automatic,min=0,max=100)=>this._numberControl(host,title,get(path),{min,max,automatic,shared:true},(value,input)=>write(path,value,input));
  const color=(host,path,title,requiredMode)=>this._colorInput(host,title,get(path),(value,input)=>write(path,value||undefined,input),tr('Leer = Farbe des Designs'),{
   resetLabel:tr('Zurücksetzen'),reset:input=>{
    if(commit(next=>{setPath(next,path,undefined);if(requiredMode)setPath(next,requiredMode.path,requiredMode.value);},input))this._render();
   }
  });
  const select=(host,path,title,fallback,choices,extra)=>this._select(host,title,get(path)??fallback,choices,value=>{
   if(commit(next=>{setPath(next,path,value);if(extra)extra(next,value);}))this._render();
  });
  const spacing=this._panel(panel,'appearance-spacing',tr('Abstände und Trennlinien'));
  number(spacing,'padding',tr('Abstand zum Kartenrand (px)'),tr('Automatisch: 16 px, bei schmaler Ansicht 12 px'));
  number(spacing,'section_spacing',tr('Zusätzlicher Abstand zwischen Bereichen (px)'),tr('Automatisch: 0 px zusätzlich zum vorhandenen Innenabstand'));
  this._button(spacing,tr('Abstände zurücksetzen'),()=>{if(commit(next=>{for(const key of ['padding','section_spacing'])delete next[key];}))this._render();});
  const dividers=el('fieldset');dividers.append(el('legend','',tr('Trennlinien')));spacing.append(dividers);
  this._check(dividers,tr('Trennlinien anzeigen'),get('dividers.enabled')!==false,value=>{if(write('dividers.enabled',value))this._render();});
  if(get('dividers.enabled')===false)dividers.append(el('p','help',tr('Trennlinien sind ausgeblendet. Gespeicherte Werte bleiben erhalten.')));
  else{
   const dc=el('fieldset','dependent-controls');dividers.append(dc);
   number(dc,'dividers.width',tr('Linienstärke (px)'),tr('Automatisch: 1 px; 0 blendet die Linie aus'),0,10);
   color(dc,'dividers.color',tr('Linienfarbe'));
  }
  const surface=this._panel(panel,'appearance-surface',tr('Kartenfläche, Rahmen und Schatten'));
  const bg=el('fieldset');bg.append(el('legend','',tr('Hintergrund')));surface.append(bg);
  this._select(bg,tr('Kartenhintergrund'),get('background.mode')??'theme',[['theme',tr('Hintergrund des Designs')],['transparent',tr('Transparent')],['custom',tr('Eigene Farbe')]],value=>{
   if(commit(next=>{
    if(value==='theme')setPath(next,'background.mode',undefined);
    else{setPath(next,'background.mode',value);if(value==='custom'&&!next.background?.color)setPath(next,'background.color','#202124');}
   }))this._render();
  });
  if(get('background.mode')==='custom'){
   color(bg,'background.color',tr('Hintergrundfarbe'),{path:'background.mode',value:'theme'});
   bg.append(el('p','help',tr('Eigene Farbe benötigt einen gültigen Farbwert. „Zurücksetzen“ verwendet wieder den Hintergrund des Designs. Messwertfarben bleiben unverändert; die Färbung nach Empfehlung (unten) hat Vorrang, solange sie zutrifft.')));
  }else if(get('background.color'))bg.append(el('p','help',tr('Die gespeicherte Hintergrundfarbe bleibt erhalten, wird aber nicht angewendet. Mit „Eigene Farbe“ gilt sie wieder.')));
  const border=el('fieldset');border.append(el('legend','',tr('Rahmen und Ecken')));surface.append(border);
  const customBorder=['enabled','width','color'].some(key=>get('border.'+key)!==undefined);
  const borderMode=customBorder?(get('border.enabled')===false?'off':'on'):'theme';
  this._select(border,tr('Rahmen'),borderMode,[['theme',tr('Rahmen des Designs')],['on',tr('Eigenen Rahmen anzeigen')],['off',tr('Rahmen ausblenden')]],value=>{
   if(commit(next=>{if(value==='theme'){for(const key of ['enabled','width','color'])setPath(next,'border.'+key,undefined);}else setPath(next,'border.enabled',value==='on');}))this._render();
  });
  number(border,'border.radius',tr('Eckenradius (px)'),tr('Automatisch: Eckenradius des Designs (Theme: Theme-Radius oder 12 px, sonst 24 px)'));
  if(borderMode==='on'){
   const bc=el('fieldset','dependent-controls');border.append(bc);
   number(bc,'border.width',tr('Rahmenstärke (px)'),tr('Automatisch: 1 px; 0 blendet den Rahmen aus'),0,10);
   color(bc,'border.color',tr('Rahmenfarbe'));
  }else if(borderMode==='off')border.append(el('p','help',tr('Der Rahmen ist ausgeblendet. Gespeicherte Werte bleiben erhalten.')));
  const shadow=el('fieldset');shadow.append(el('legend','',tr('Schatten')));surface.append(shadow);
  select(shadow,'shadow.mode',tr('Schattenstil'),'default',[
   ['default',tr('Schatten des Designs')],['none',tr('Kein Schatten')],...Object.entries(CLIMATE_SHADOW_PRESETS).map(([key,preset])=>[key,preset.label]),['custom',tr('Eigener CSS-Schatten')]
  ],(next,value)=>{if(value==='custom'&&!next.shadow.value)next.shadow.value=CLIMATE_SHADOW_PRESETS.soft.value;});
  const preset=CLIMATE_SHADOW_PRESETS[get('shadow.mode')];
  if(preset){shadow.append(el('code','appearance-shadow-example',preset.value));this._button(shadow,tr('Als eigenen Schatten bearbeiten'),()=>{if(commit(next=>{setPath(next,'shadow.mode','custom');setPath(next,'shadow.value',preset.value);}))this._render();});}
  if(get('shadow.mode')==='custom'){
   const label=el('label','',tr('CSS box-shadow (erweitert)')),row=el('div','field-row'),input=el('input');input.type='text';input.maxLength=512;input.value=get('shadow.value')??'';
   input.oninput=()=>write('shadow.value',input.value.trim()||undefined,input);input.onchange=input.oninput;
   const reset=this._button(row,tr('Zurücksetzen'),()=>{if(commit(next=>{setPath(next,'shadow.mode','default');setPath(next,'shadow.value',undefined);},input))this._render();});
   row.append(input,reset);label.append(row);shadow.append(label);this._fieldError(input);
   shadow.append(el('p','help',tr('Nur den CSS-Schattenwert eingeben, keine Regel oder Semikolons. Unvollständige Werte werden nicht auf die Vorschau angewendet.')));
  }
  const run=this._panel(panel,'appearance-running',tr('Laufende Lüftung'));
  run.append(el('p','help',tr('Während der Lüftung pulsiert die Empfehlungskachel, ein Balken zeigt den Fortschritt. Die Restzeit steht in der Raumzeile.')));
  this._check(run,tr('Laufende Lüftung anzeigen'),get('ventilation_indicator')!==false,value=>{if(write('ventilation_indicator',value?undefined:false))this._render();});
  const act=this._panel(panel,'appearance-action',tr('Hintergrund nach Empfehlung'));
  act.append(el('p','help',tr('Färbt die Karte oder einen Raum nach der Empfehlung ein. Standard: Lüften rot, Schließen hellorange, alles andere neutral. Die Textfarbe passt sich an. Ausschalten behält die Farben.')));
  this._check(act,tr('Nach Empfehlung einfärben'),get('action_background.enabled')===true,value=>{if(write('action_background.enabled',value?true:undefined))this._render();});
  if(get('action_background.enabled')===true){
   const ac=el('fieldset');act.append(ac);
   this._select(ac,tr('Bereich der Färbung'),get('action_background.scope')==='room'?'room':'card',[['card',tr('Gesamte Karte (wichtigste Empfehlung)')],['room',tr('Nur der jeweilige Raum')]],value=>{if(write('action_background.scope',value==='room'?'room':undefined))this._render();});
   for(const[action,label]of Object.entries(ACTIONS)){
    if(action==='unknown')continue;
    const path='action_background.colors.'+action,fallback=ACTION_BACKGROUND_DEFAULTS[action]??'',stored=get(path);
    this._colorInput(ac,label,stored===undefined?fallback:stored,(value,input)=>write(path,value===fallback?undefined:value,input),tr('Leer = normaler Hintergrund'),{resetLabel:tr('Zurücksetzen'),reset:input=>{if(commit(next=>setPath(next,path,undefined),input))this._render();}});
   }
  }
  panel.append(el('p','help',tr('„Gesamte Darstellung zurücksetzen“ entfernt die gemeinsamen Darstellungseinstellungen dieser Karte. Kacheln, Räume, Sensoren, Beschriftungen und Messwertfarben unter „Innen“ und „Außen“ bleiben erhalten. „Karte zurücksetzen“ entfernt alle Einstellungen dieser Karteninstanz und fragt vorher nach.')));
  this._button(panel,tr('Gesamte Darstellung zurücksetzen'),()=>{delete this._config.appearance;delete this._config.design;this._emit();this._render();});
  this._button(panel,tr('Karte zurücksetzen'),()=>{
   if(!globalThis.confirm(tr('Alle Einstellungen dieser Karte entfernen? Räume, Sensoren und Darstellung werden auf die Standardwerte zurückgesetzt.')))return;
   const type=this._config.type;this._config={type};this._emit();this._render();
  });
 }

 _refreshSummaries() {
  if(!this._config||!this.shadowRoot)return;
  const panels=[...this.shadowRoot.querySelectorAll('details[data-key]')];
  const set=(key,title,note)=>{this._panelText(panels.find(p=>p.dataset.key===key),title,note);};
  const title=typeof this._config.title==='string'?this._config.title.trim():'';
  set('general',tr('Kartentitel'),title||tr('ausgeblendet'));
  const rooms=this._config.rooms||[],count=rooms.length+' '+(rooms.length===1?tr('Raum'):tr('Räume'));
  set('indoor',tr('Innen'),count);set('rooms',tr('Räume'),count);
  const out=this._config.outdoor;set('outdoor',tr('Außen'),out?(out.show_room_heading===false?tr('eingerichtet, Überschrift aus'):tr('eingerichtet')):tr('nicht eingerichtet'));
  set('appearance',tr('Darstellung'),Object.keys(this._config.appearance||{}).length||this._config.design?tr('individuell eingestellt'):tr('Standardwerte'));
  rooms.forEach((r,i)=>{
   const payload=this._hass?.states?.[r.recommendation_entity]?.attributes?.freshairiq_room_payload;
   const name=(typeof r.name==='string'&&r.name.trim())||(typeof payload?.name==='string'&&payload.name.trim())||tr('Raum ')+(i+1);
   const own=['show_room_heading','details_label_mode','show_details','hide_missing_details','detail_fields'].filter(k=>r[k]!==undefined);
   const note=own.length===0?tr('Vorgaben übernommen'):own.length===1&&own[0]==='detail_fields'?tr('Eigene Detailfelder'):tr('Eigene Anzeigeeinstellungen (')+own.length+')';
   set('room-'+i,name,note);
  });
 }

 _general(parent) {
  const panel=this._panel(parent,'general',tr('Kartentitel'),true);
  this._text(panel,tr('Titel'),this._config.title,value=>{this._config.title=value;this._render();},undefined,true);
  panel.append(el('p','help',tr('Leer lassen, um die gesamte Titelzeile einschließlich ihres eigenen Innenabstands auszublenden.')));
  if(typeof this._config.title==='string'&&this._config.title.trim()) {
   const style=this._panel(panel,'title-style',tr('Schrift und Farbe'));
   this._numberControl(style,tr('Schriftgröße (px)'),this._config.title_font_size,{min:10,max:72,step:1,automatic:tr('Automatisch: 20 px')},value=>{if(value===undefined)delete this._config.title_font_size;else this._config.title_font_size=value;this._emit();return true;});
   this._colorInput(style,tr('Titelfarbe'),this._config.title_color,value=>{if(value)this._config.title_color=value;else delete this._config.title_color;},tr('Leer = Theme-Farbe'));
  }
 }
 _detailFields(parent,target,key,selected) {
  const panel=this._panel(parent,key,tr('Angezeigte Detailfelder (')+DETAIL_DEFS.filter(d=>selected.includes(d[0])).length+')');
  panel.append(el('p','help',tr('Nullwerte bleiben sichtbar. Sitzungswerte benötigen eine aktive Lüftung; CO₂, VOC und Feinstaub benötigen eine verfügbare Messung. Eine leere Auswahl erzeugt keinen aufklappbaren Detailbereich.')));
  for(const group of new Set(DETAIL_DEFS.map(d=>d[2]))) {
   const box=el('fieldset');box.append(el('legend','',group));
   for(const[id,label]of DETAIL_DEFS.filter(d=>d[2]===group))this._check(box,label,selected.includes(id),checked=>{
    const fields=new Set(target.detail_fields??selected);if(checked)fields.add(id);else fields.delete(id);
    target.detail_fields=DETAIL_DEFS.map(d=>d[0]).filter(id=>fields.has(id));
    this._panelText(panel,tr('Angezeigte Detailfelder (')+target.detail_fields.length+')');
   });panel.append(box);
  }
  for(const[label,list]of [[tr('Auswahl zurücksetzen'),DEFAULT_DETAILS],[tr('Alle auswählen'),DETAIL_DEFS.map(d=>d[0])],[tr('Auswahl leeren'),[]]])this._button(panel,label,()=>{target.detail_fields=[...list];this._emit();this._render();});
 }
 _detailSettings(parent) {
  const g=this._side(false),box=parent;
  this._check(box,tr('Details anzeigen'),g.show_details!==false,value=>{g.show_details=value;this._emit();this._render();});
  if(g.show_details===false){box.append(el('p','help',tr('Details sind ausgeblendet. Gespeicherte Einstellungen bleiben erhalten. Einzelne Räume können Details weiterhin ausdrücklich aktivieren.')));return;}
  const controls=el('fieldset');
  this._select(controls,tr('Text zum Aufklappen'),g.details_label_mode??'auto',CLIMATE_LABEL_MODES,value=>g.details_label_mode=value);
  controls.append(el('p','help',tr('Automatisch: „Details“ bei sichtbarer Raumüberschrift, sonst Raumname. Die vierte Auswahl entfernt ohne anzeigbare Details zusätzlich die untere Namenszeile; eine eingeschaltete Raumüberschrift bleibt sichtbar.')));
  this._select(controls,tr('Fehlende Detailwerte'),String(g.hide_missing_details!==false),[['true',tr('Ausblenden')],['false',tr('Als Platzhalter anzeigen')]],value=>g.hide_missing_details=value==='true');
  this._detailFields(controls,g,'global-detail-fields',g.detail_fields??DEFAULT_DETAILS);
  box.append(controls);
 }
 _roomLocalSettings(parent,room,index) {
  const panel=this._panel(parent,'room-'+index+'-local',tr('Von den Vorgaben abweichen'));
  const gp=climateRoomPresentation(this._config),gd=climateRoomDetails(this._config);
  const save=(key,value)=>{if(value==='global')delete room[key];else room[key]=value==='true'?true:value==='false'?false:value;this._render();};
  const bool=(host,key,title,current,trueLabel,falseLabel)=>this._select(host,title,room[key]===undefined?'global':String(room[key]),[
   ['global',tr('Vorgabe übernehmen — aktuell: ')+(current?trueLabel:falseLabel)],['true',trueLabel],['false',falseLabel]
  ],value=>save(key,value));
  bool(panel,'show_room_heading',tr('Raumüberschrift'),gp.heading,tr('Anzeigen'),tr('Ausblenden'));
  this._select(panel,tr('Details'),room.show_details===undefined?'global':String(room.show_details),[
   ['global',tr('Vorgabe übernehmen — aktuell: ')+(gd.show?tr('Anzeigen'):tr('Ausblenden'))],['true',tr('Anzeigen')],['false',tr('Ausblenden')]
  ],value=>{save('show_details',value);this._emit();this._render();});
  if(!climateRoomDetails(this._config,room).show){panel.append(el('p','help',tr('Für diesen Raum sind die Details ausgeblendet. Gespeicherte Einstellungen bleiben erhalten.')));return;}
  const controls=el('fieldset');
  const globalMode=CLIMATE_LABEL_MODES.find(([id])=>id===gp.labelMode)?.[1]||gp.labelMode;
  this._select(controls,tr('Text zum Aufklappen'),room.details_label_mode??'global',[
   ['global',tr('Vorgabe übernehmen — aktuell: ')+globalMode],...CLIMATE_LABEL_MODES
  ],value=>save('details_label_mode',value));
  bool(controls,'hide_missing_details',tr('Fehlende Detailwerte'),gd.hideMissing,tr('Ausblenden'),tr('Als Platzhalter anzeigen'));
  const own=Array.isArray(room.detail_fields);
  this._select(controls,tr('Detailfelder'),own?'custom':'global',[
   ['global',tr('Vorgabe übernehmen — aktuell: ')+gd.fields.length+tr(' Felder')],['custom',tr('Eigene Auswahl')]
  ],value=>{if(value==='custom')room.detail_fields=[...gd.fields];else delete room.detail_fields;this._render();});
  if(own){controls.append(el('p','help',tr('Die eigene Auswahl ersetzt die Vorgabe vollständig. Spätere Änderungen der Vorgabe ergänzen diese Liste nicht automatisch.')));this._detailFields(controls,room,'room-'+index+'-fields',room.detail_fields);}
  else controls.append(el('p','help',tr('Die Detailfelder folgen den Vorgaben für alle Innenräume.')));
  panel.append(controls);
  this._button(panel,tr('Abweichungen zurücksetzen'),()=>{
   for(const key of ['show_room_heading','show_details','details_label_mode','hide_missing_details','detail_fields'])delete room[key];
   this._emit();this._render();
  });
  panel.append(el('p','help',tr('Das Zurücksetzen betrifft nur diese Anzeige-Ausnahmen. Raumname, Icon, Sensoren und die Vorgaben für alle Innenräume bleiben unverändert.')));
 }
 _indoor(parent) {
  const panel=this._panel(parent,'indoor',tr('Innen'),true);
  panel.append(el('p','help',tr('Alle Einstellungen in diesem Bereich gelten nur für Innenräume. Außenwerte werden unter „Außen“ unabhängig davon eingestellt.')));
  this._rooms(panel);this._headings(panel,false);this._values(panel);this._details(panel);this._tiles(panel,false);
 }
 _headings(parent,outdoor) {
  const side=this._side(outdoor),panel=this._panel(parent,outdoor?'out-headings':'in-headings',tr('Überschriften'));
  this._check(panel,tr('Überschrift mit Icon anzeigen'),side.show_room_heading!==false,value=>side.show_room_heading=value);
  this._check(panel,tr('Spaltenbeschriftungen anzeigen'),side.show_header!==false,value=>side.show_header=value);
  panel.append(el('p','help',(outdoor?tr('Gilt nur für den Außenbereich. '):tr('Gilt für alle Innenräume, die unter „Räume“ keine eigenen Anzeigeeinstellungen haben. '))+tr('Überschrift und Spaltenbeschriftungen lassen sich unabhängig voneinander ausblenden; Messwerte und Details bleiben erhalten.')));
 }
 _details(parent) {
  const panel=this._panel(parent,'in-details',tr('Details'));
  panel.append(el('p','help',tr('Gilt für alle Innenräume, die unter „Räume“ keine eigenen Anzeigeeinstellungen haben. Zusätzliche Messstellen (YAML-Schlüssel children) übernehmen ebenfalls diese Einstellungen, nicht die ihres übergeordneten Raums.')));
  this._detailSettings(panel);
 }
 _rooms(parent) {
  const panel=this._panel(parent,'rooms',tr('Räume'));
  (this._config.rooms||[]).forEach((room,index)=>{
   const box=this._panel(panel,'room-'+index,tr('Raum ')+(index+1));
   const update=(key,value)=>{if(value)room[key]=value;else delete room[key];};
   this._text(box,tr('FreshAirIQ-Aktionssensor'),room.recommendation_entity,value=>update('recommendation_entity',value),'action');
   box.append(el('p','help',tr('Vorschläge: nur FreshAirIQ-Aktionssensoren. Bereits verwendete sind ausgeblendet.')));
   box.append(el('p','help',tr('Name, Icon und Messwerte werden aus freshairiq_room_payload übernommen, sofern keine eigene Zuordnung gesetzt ist.')));
   const identity=this._panel(box,'room-'+index+'-identity',tr('Name und Icon'));
   this._text(identity,tr('Raumname'),room.name,value=>update('name',value)).placeholder=tr('Leer = automatisch aus Payload');
   this._text(identity,tr('Icon (mdi:...)'),room.icon,value=>update('icon',value)).placeholder=tr('Leer = automatisch');
   const sensors=this._panel(box,'room-'+index+'-sensors',tr('Messwertsensoren ersetzen'));
   for(const{entity,name}of INDOOR_COLUMNS.filter(m=>m.entity!=='recommendation_entity'))this._text(sensors,name,room[entity],value=>update(entity,value),true).placeholder=tr('Leer = Wert aus Payload');
   this._text(sensors,tr('Relative Feuchte für Details'),room.humidity_entity,value=>update('humidity_entity',value),true).placeholder=tr('Leer = Wert aus Payload');
   this._roomLocalSettings(box,room,index);
   if(room.children?.length)box.append(el('p','help',tr('Zusätzliche Messstellen (YAML-Schlüssel children) bleiben erhalten und sind weiterhin nur über YAML bearbeitbar.')));
   const up=this._button(box,tr('Nach oben'),()=>{if(index<1)return;const rooms=this._config.rooms;[rooms[index-1],rooms[index]]=[rooms[index],rooms[index-1]];this._emit();this._render();});up.disabled=index===0;
   const down=this._button(box,tr('Nach unten'),()=>{const rooms=this._config.rooms;if(index>=rooms.length-1)return;[rooms[index+1],rooms[index]]=[rooms[index],rooms[index+1]];this._emit();this._render();});down.disabled=index===(this._config.rooms.length-1);
   this._button(box,tr('Raum entfernen'),()=>{this._config.rooms.splice(index,1);this._emit();this._render();});
  });
  this._button(panel,tr('+ Raum hinzufügen'),()=>{(this._config.rooms??=[]).push({});this._open.add('indoor');this._open.add('rooms');this._open.add('room-'+(this._config.rooms.length-1));this._emit();this._render();});
 }
 _outdoor(parent) {
  const panel=this._panel(parent,'outdoor',tr('Außen'),true),room=this._config.outdoor;
  if(!room){this._button(panel,tr('+ Außenbereich hinzufügen'),()=>{this._config.outdoor={name:tr('Draußen'),icon:'mdi:weather-partly-cloudy'};this._open.add('outdoor');this._emit();this._render();});return;}
  const update=(key,value)=>{if(value)room[key]=value;else delete room[key];};
  panel.append(el('p','help',tr('Alle Einstellungen in diesem Bereich gelten nur für den Außenbereich. Innenräume werden unter „Innen“ unabhängig davon eingestellt.')));
  const identity=this._panel(panel,'out-identity',tr('Name und Icon'));
  this._text(identity,tr('Name'),room.name,value=>update('name',value)).placeholder=tr('Draußen');
  this._text(identity,tr('Icon (mdi:...)'),room.icon,value=>update('icon',value)).placeholder='mdi:weather-partly-cloudy';
  this._headings(panel,true);
  this._outdoorColumns(panel);
  const weather=this._panel(panel,'outdoor-weather',tr('Wetter'));
  this._text(weather,tr('Wetterentität'),room.weather_entity,value=>{update('weather_entity',value);this._render();},'weather');
  this._check(weather,tr('Aufklappbare Wetterkarte anzeigen'),room.show_weather!==false,value=>{room.show_weather=value;this._emit();this._render();});
  if(room.weather_entity&&room.show_weather!==false){
   const options=el('fieldset');
   this._check(options,tr('Vorhersage anzeigen'),room.show_forecast!==false,value=>{room.show_forecast=value;this._emit();this._render();});
   if(room.show_forecast!==false){
    const forecast=el('fieldset');
    this._select(forecast,tr('Vorhersagetyp'),room.forecast_type||'daily',[['daily',tr('Täglich')],['hourly',tr('Stündlich')],['twice_daily',tr('Zweimal täglich')]],value=>room.forecast_type=value);
    options.append(forecast);
   }
   weather.append(options);
  }
  weather.append(el('p','help',tr('Benötigt eine Wetterentität. Vorhersagetypen müssen von der Wetterintegration unterstützt werden. Ausgeblendete Optionen behalten ihre gespeicherten Werte.')));
  this._tiles(panel,true);
  this._button(panel,tr('Außenbereich entfernen'),()=>{delete this._config.outdoor;this._emit();this._render();});
 }
 _render(){if(!this._config)return;this._renderLang=isDe();this._fillers=[];this._wanted=new Set();for(const d of this.shadowRoot.querySelectorAll('details[data-key]')){if(d.open)this._open.add(d.dataset.key);else this._open.delete(d.dataset.key);}const form=el('div');this._general(form);this._indoor(form);this._outdoor(form);this._appearance(form);const lists=['sensor','weather','action'].map(domain=>{const list=el('datalist');list.id=`climate-${domain}`;return list;});this.shadowRoot.replaceChildren(el('style','',EDITOR_CSS),form,...lists);this._ids=null;this._suggestions();this._refreshSummaries();}
}

Object.assign(SHFDFreshAirIQRoomCardEditor.prototype,SHFD_EDITOR_INPUTS);
if(!customElements.get('shfd-freshairiq-room-card-editor'))customElements.define('shfd-freshairiq-room-card-editor',SHFDFreshAirIQRoomCardEditor);
if(!customElements.get('shfd-freshairiq-room-card'))customElements.define('shfd-freshairiq-room-card',SHFDFreshAirIQRoomCard);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type==='shfd-freshairiq-room-card'))window.customCards.push({type:'shfd-freshairiq-room-card',get name(){return tr('SHFD FreshAirIQ Raumkarte');},preview:false,get description(){return tr('FreshAirIQ Raumübersicht mit getrennten Innen- und Außeneinstellungen, Raumdetails, Wetterkarte und Messwertfarben.');}});
console.info(isDe()?'SHFD FreshAirIQ Raumkarte '+BUILD.full+' geladen':'SHFD FreshAirIQ Room Card '+BUILD.full+' loaded');

// Englische Texte (Schlüssel = deutscher Originaltext).
const EN={
 " Die Vorschau behält den letzten gültigen Wert.":" The preview keeps the last valid value.",
 " Felder":" fields",
 " Sensoren werden vorgeschlagen.":" sensors are suggested.",
 " Sensoren.":" sensors.",
 " Spalten sein.":" columns.",
 " Spalten. Fehlende oder nicht verfügbare Messwerte erscheinen als –. Der Taupunkt wird nicht berechnet. Die Sensorvorschläge werden nach Messgröße gefiltert, freie Eingabe bleibt möglich. Die Innenwerte werden getrennt eingestellt.":" columns. Missing or unavailable values appear as –. The dew point is not calculated. Sensor suggestions are filtered by measurement; free input remains possible. The indoor values are set separately.",
 " eingeben.":".",
 " gefunden. Es werden alle Sensoren vorgeschlagen.":" found. All sensors are suggested.",
 " ist mehrfach vorhanden.":" exists more than once.",
 " sein.":".",
 " und ":" and ",
 " von ":" of ",
 " — auf allen Bildschirmgrößen":" — on all screen sizes",
 "+ Außenbereich hinzufügen":"+ Add outdoor area",
 "+ Bereich hinzufügen":"+ Add range",
 "+ Grundbereich hinzufügen":"+ Add base range",
 "+ Raum hinzufügen":"+ Add room",
 "+ Spalte hinzufügen":"+ Add column",
 ". Die Kachelhöhe ergibt sich aus Texthöhe + 2 × Innenabstand; die größte Kachel einer Zeile bestimmt die gemeinsame Höhe. Ohne eigenen Wert gelten die Standardwerte. Eigene Werte gelten auf allen Bildschirmgrößen, die schmale Ansicht bis 380 CSS-Pixel Fensterbreite. Sehr kleine Schriften erschweren das Lesen und Antippen.":". The tile height results from text height + 2 × padding; the largest tile in a row determines the shared height. Without a custom value the defaults apply. Custom values apply to all screen sizes, the narrow view up to 380 CSS pixels window width. Very small fonts are hard to read and tap.",
 ". Die Vorschau bleibt beim letzten gültigen Stand.":". The preview keeps the last valid state.",
 ". Wertebereiche sind Darstellungshilfen, keine Gesundheitsbewertung.":". Value ranges are visual aids, not a health assessment.",
 ". Wertebereiche sind Darstellungshilfen, keine Schimmel- oder Gesundheitsbewertung.":". Value ranges are visual aids, not a mold or health assessment.",
 ".item_gap: muss eine Zahl zwischen 0 und 100 sein.":".item_gap: must be a number between 0 and 100.",
 ".tint_color: ungültige Farbe.":".tint_color: invalid color.",
 ": Automatisch verwenden":": use automatic",
 ": Farbe auswählen":": pick color",
 ": Hintergrundtönung, Regler":": background tint, slider",
 ": Kacheln zurücksetzen":": reset tiles",
 ": eigene Eingabe entfernen":": remove custom input",
 ": muss ein Objekt sein.":": must be an object.",
 ": muss eine Zahl zwischen ":": must be a number between ",
 ": unbekannte Option.":": unknown option.",
 "Ab Wert":"From value",
 "Abs. Feuchte":"Abs. humidity",
 "Absolute Feuchte":"Absolute humidity",
 "Absolute Referenzfeuchtigkeit":"Absolute reference humidity",
 "Abstand zum Kartenrand (px)":"Padding to card edge (px)",
 "Abstand zwischen Kacheln (px)":"Gap between tiles (px)",
 "Abstände und Trennlinien":"Spacing and dividers",
 "Abstände zurücksetzen":"Reset spacing",
 "Abweichungen zurücksetzen":"Reset deviations",
 "Alle":"All",
 "Alle Einstellungen in diesem Bereich gelten nur für Innenräume. Außenwerte werden unter „Außen“ unabhängig davon eingestellt.":"All settings in this section apply to indoor rooms only. Outdoor values are set independently under “Outdoor”.",
 "Alle Einstellungen in diesem Bereich gelten nur für den Außenbereich. Innenräume werden unter „Innen“ unabhängig davon eingestellt.":"All settings in this section apply to the outdoor area only. Indoor rooms are set independently under “Indoor”.",
 "Alle Sensoren vorschlagen (Filter aus)":"Suggest all sensors (filter off)",
 "Alle auswählen":"Select all",
 "Als Platzhalter anzeigen":"Show as placeholder",
 "Als eigenen Schatten bearbeiten":"Edit as custom shadow",
 "Angezeigte Detailfelder (":"Displayed detail fields (",
 "Anzeigen":"Show",
 "Aufklappbare Wetterkarte anzeigen":"Show expandable weather card",
 "Ausblenden":"Hide",
 "Darstellung":"Appearance",
 "Auswahl leeren":"Clear selection",
 "Auswahl zurücksetzen":"Reset selection",
 "Automatisch":"Automatic",
 "Automatisch, ohne Details keine Namenszeile":"Automatic, without details no name line",
 "Automatisch: 0 px zusätzlich zum vorhandenen Innenabstand":"Automatic: 0 px in addition to the existing padding",
 "Automatisch: 1":"Automatic: 1",
 "Automatisch: 1 px; 0 blendet den Rahmen aus":"Automatic: 1 px; 0 hides the border",
 "Automatisch: 1 px; 0 blendet die Linie aus":"Automatic: 1 px; 0 hides the line",
 "Automatisch: 12 %":"Automatic: 12 %",
 "Automatisch: 16 px, bei schmaler Ansicht 12 px":"Automatic: 16 px, 12 px on narrow views",
 "Automatisch: 20 px":"Automatic: 20 px",
 "Automatisch: 8 px, bei schmaler Ansicht 5 px":"Automatic: 8 px, 5 px on narrow views",
 "Automatisch: Einheit des Sensors":"Automatic: unit of the sensor",
 "Automatisch: Eckenradius des Designs (Theme: Theme-Radius oder 12 px, sonst 24 px)":"Automatic: design corner radius (Theme: theme radius or 12 px, otherwise 24 px)",
 "Automatisch: „Details“ bei sichtbarer Raumüberschrift, sonst Raumname. Die vierte Auswahl entfernt ohne anzeigbare Details zusätzlich die untere Namenszeile; eine eingeschaltete Raumüberschrift bleibt sichtbar.":"Automatic: “Details” when the room heading is visible, otherwise the room name. The fourth option additionally removes the lower name line when there are no details to show; an enabled room heading stays visible.",
 "Außen":"Outdoor",
 "Außenbereich entfernen":"Remove outdoor area",
 "Außenwerte":"outdoor values",
 "Basisschätzung":"Baseline estimate",
 "Begründung der Empfehlung":"Reason for the recommendation",
 "Berechnete Oberflächenfeuchtigkeit":"Calculated surface humidity",
 "Beschriftungen zurücksetzen":"Reset labels",
 "Bitte eine ganze Zahl eingeben.":"Please enter a whole number.",
 "Bitte eine gültige CSS-Farbe eingeben, zum Beispiel #90CAF9 oder var(--primary-color).":"Please enter a valid CSS color, for example #90CAF9 or var(--primary-color).",
 "Bitte eine gültige Untergrenze eingeben.":"Please enter a valid lower limit.",
 "Bitte eine vollständige Entitäts-ID wie sensor.wohnzimmer_temperatur eingeben.":"Please enter a complete entity ID such as sensor.living_room_temperature.",
 "Bitte eine vollständige Zahl eingeben.":"Please enter a complete number.",
 "Bitte einen Wert zwischen ":"Please enter a value between ",
 "Bitte im Editor einen Raum hinzufügen.":"Please add a room in the editor.",
 "CO₂-Konzentration":"CO₂ concentration",
 "CSS box-shadow (erweitert)":"CSS box-shadow (advanced)",
 "Das Zurücksetzen betrifft nur diese Anzeige-Ausnahmen. Raumname, Icon, Sensoren und die Vorgaben für alle Innenräume bleiben unverändert.":"Resetting only affects these display exceptions. Room name, icon, sensors and the defaults for all indoor rooms stay unchanged.",
 "Datenqualität & Lernen":"Data quality & learning",
 "Der Grundbereich gilt für alle Werte unterhalb der ersten Grenze. Ab einer Grenze (inklusive) gilt deren Farbe; jede Grenze nur einmal. Leere Farbe = neutrale Kachel.":"The base range applies to all values below the first limit. From a limit upwards (inclusive) its color applies; each limit only once. Empty color = neutral tile.",
 "Der Sensor sieht nach „":"The sensor looks like “",
 "Der Wert gilt jeweils oben und unten: 6 px entsprechen zusammen 12 px Innenabstand.":"The value applies at the top and at the bottom: 6 px add up to 12 px of padding.",
 "Der einzige Grundbereich muss erhalten bleiben.":"The only base range must be kept.",
 "Detailfelder":"Detail fields",
 "Details":"Details",
 "Details anzeigen":"Show details",
 "Deutlich":"Strong",
 "Dezent":"Subtle",
 "Die Detailfelder folgen den Vorgaben für alle Innenräume.":"The detail fields follow the defaults for all indoor rooms.",
 "Die Untergrenze ":"The lower limit ",
 "Die eigene Auswahl ersetzt die Vorgabe vollständig. Spätere Änderungen der Vorgabe ergänzen diese Liste nicht automatisch.":"The custom selection replaces the default completely. Later changes to the default do not extend this list automatically.",
 "Diese Entität wurde aktuell nicht gefunden. Die Zuordnung kann trotzdem gespeichert werden.":"This entity was not found at the moment. The assignment can still be saved.",
 "Diese Untergrenze ist bereits vorhanden.":"This lower limit already exists.",
 "Draußen":"Outdoors",
 "Eckenradius (px)":"Corner radius (px)",
 "Eigene Anzeigeeinstellungen (":"Custom display settings (",
 "Eigene Auswahl":"Custom selection",
 "Eigene Detailfelder":"Custom detail fields",
 "Eigene Farbe":"Custom color",
 "Eigene Messgröße":"Custom measurement",
 "Eigene Messgröße: Die Grenzen gelten für den Zahlenwert des Sensors. Ohne Bereiche bleibt die Kachel neutral.":"Custom measurement: the limits apply to the numeric value of the sensor. Without ranges the tile stays neutral.",
 "Eigenen Rahmen anzeigen":"Show custom border",
 "Eigener CSS-Schatten":"Custom CSS shadow",
 "Eigener Wert: ":"Custom value: ",
 "Ein Grundbereich fehlt. Bitte einen Grundbereich hinzufügen.":"A base range is missing. Please add a base range.",
 "Einheit (optional)":"Unit (optional)",
 "Einheit g/m³":"unit g/m³",
 "Empfehlung":"Recommendation",
 "Empfehlung & Raumklima":"Recommendation & room climate",
 "Empfohlene Lüftungsdauer":"Recommended ventilation duration",
 "Entität vorhanden, aktuell ohne verfügbaren Wert. Die Zuordnung bleibt erhalten.":"Entity exists but currently has no available value. The assignment is kept.",
 "Erholungsphase nach Feuchtequelle":"Recovery phase after moisture source",
 "Erhöht":"Elevated",
 "Es darf nur einen Grundbereich geben.":"Only one base range is allowed.",
 "Farbbereich entfernen":"Remove color range",
 "Farbbereiche müssen eine Liste sein.":"Color ranges must be a list.",
 "Farbbereiche sind keine Liste. Bitte Standardwerte wiederherstellen.":"Color ranges are not a list. Please restore the defaults.",
 "Farbe":"Color",
 "Farben":"Colors",
 "Farben aktivieren":"Enable colors",
 "Farben zurücksetzen":"Reset colors",
 "Farbwert: ":"Color value: ",
 "Fehlende Detailwerte":"Missing detail values",
 "Fenster & Lüftungsvorgang":"Window & ventilation session",
 "Feuchtequelle aktiv":"Moisture source active",
 "Feuchteunterschied zur Referenz":"Humidity difference to reference",
 "Feuchtigkeitstrend":"Humidity trend",
 "Filter aus: Alle ":"Filter off: all ",
 "FreshAirIQ Raumübersicht mit getrennten Innen- und Außeneinstellungen, Raumdetails, Wetterkarte und Messwertfarben.":"FreshAirIQ room overview with separate indoor and outdoor settings, room details, weather card and value colors.",
 "FreshAirIQ-Aktionssensor":"FreshAirIQ action sensor",
 "Färbt die Karte oder einen Raum nach der Empfehlung ein. Standard: Lüften rot, Schließen hellorange, alles andere neutral. Die Textfarbe passt sich an. Ausschalten behält die Farben.":"Colors the card or a room by recommendation. Default: ventilate red, close light orange, everything else neutral. Text color adapts. Switching off keeps the colors.",
 "Gehaltene Messwerte":"Held measurements",
 "Gekippt":"Tilted",
 "Gemeinsame Einstellungen für Innen und Außen. Kacheln, Abstände zwischen Kacheln und Tönung stehen getrennt unter „Innen“ und „Außen“. Gültige Änderungen aktualisieren die Vorschau direkt. Zahlen und Farben werden bei gültiger Eingabe angewendet; Texte beim Abschließen der Eingabe. Dauerhaft gespeichert wird erst mit „Speichern“ im Home-Assistant-Dialog.":"Shared settings for indoor and outdoor. Tiles, gaps between tiles and tint are set separately under “Indoor” and “Outdoor”. Valid changes update the preview immediately. Numbers and colors are applied when the input is valid; texts when you finish typing. Changes are only saved permanently with “Save” in the Home Assistant dialog.",
 "Gering":"Low",
 "Geräteklasse „Luftfeuchtigkeit“":"device class “Humidity”",
 "Geräteklasse „Temperatur“":"device class “Temperature”",
 "Gesamte Darstellung zurücksetzen":"Reset all appearance",
 "Geschlossen":"Closed",
 "Geöffnet":"Open",
 "Gilt für alle Innenräume, die unter „Räume“ keine eigenen Anzeigeeinstellungen haben. ":"Applies to all indoor rooms that have no display settings of their own under “Rooms”. ",
 "Gilt für alle Innenräume, die unter „Räume“ keine eigenen Anzeigeeinstellungen haben. Zusätzliche Messstellen (YAML-Schlüssel children) übernehmen ebenfalls diese Einstellungen, nicht die ihres übergeordneten Raums.":"Applies to all indoor rooms that have no display settings of their own under “Rooms”. Additional measuring points (YAML key children) also use these settings, not those of their parent room.",
 "Gilt nur für ":"Applies only to ",
 "Gilt nur für Kacheln ohne Messwertfarbe: 0 % transparent, 100 % deckende Tönungsfarbe. Ohne eigene Farbe gilt die Akzentfarbe des Themes. Bei hoher Stärke auf die Lesbarkeit achten; der Text bleibt deckend.":"Applies only to tiles without a value color: 0 % transparent, 100 % solid tint color. Without a custom color, the accent color of the theme applies. At high strength, watch readability; the text stays opaque.",
 "Gilt nur für den Außenbereich. ":"Applies only to the outdoor area. ",
 "Grundbereich":"Base range",
 "Hintergrund":"Background",
 "Hintergrundfarbe":"Background color",
 "Hintergrundtönung":"Background tint",
 "Hintergrundtönung (%)":"Background tint (%)",
 "Hinweis zur Feuchtequelle":"Moisture source note",
 "Hinweis zur Messwertqualität":"Measurement quality note",
 "Hoch":"High",
 "Home-Assistant-Kartenhelfer nicht verfügbar. Bitte Seite vollständig neu laden.":"Home Assistant card helpers are not available. Please reload the page completely.",
 "Icon (mdi:...)":"Icon (mdi:...)",
 "Immer Raumname":"Always room name",
 "Immer „Details“":"Always “Details”",
 "In Ordnung":"OK",
 "Indirekt lüften":"Ventilate indirectly",
 "Innen":"Indoor",
 "Innenabstand oben und unten (px)":"Padding top and bottom (px)",
 "Innenwerte":"indoor values",

 "VOC-Konzentration":"VOC concentration",
 "Feinstaub (PM2,5)":"Particulate matter (PM2.5)",
 "Lüften eingeschränkt":"Ventilation restricted",
 "Pollen":"Pollen",
 "Feinstaub außen":"Outdoor particulate matter",
 "Lüftungsziele":"Ventilation goals",
 "Voraussichtliche Lüftungsdauer":"Expected ventilation time",
 "Ergebnis der letzten Lüftung":"Result of the last ventilation",
 "Bis zum Schließen entfernt":"Removed until closing",
 "Kurz danach noch entfernt":"Still removed shortly after",
 "Ziel bis ":"target up to ",
 "Ziel erreicht":"Target reached",
 "Ziel noch offen":"Target not reached yet",
 "derzeit nicht erreichbar":"currently not reachable",
 "noch etwa ":"about ",
 "jetzt schließen":"close now",
 "mindestens noch ":"at least ",
 "Gut":"Good",
 "Unsicher":"Uncertain",
 "Lernt noch":"Still learning",
 "Brauchbar":"Usable",
 "Stabil":"Stable",
 "Sehr stabil":"Very stable",
 "Ja":"Yes",
 "Dieser Sensor ist kein FreshAirIQ-Aktionssensor. Die Zuordnung kann trotzdem gespeichert werden.":"This sensor is not a FreshAirIQ action sensor. The assignment can still be saved.",
 "Vorschläge: nur FreshAirIQ-Aktionssensoren. Bereits verwendete sind ausgeblendet.":"Suggestions: FreshAirIQ action sensors only. Sensors already used are hidden.",
 "Restzeit ":"Remaining ",
 "Dauer erreicht":"Duration reached",
 "seit ":"for ",
 "Lüftung läuft":"Ventilation running",
 "Laufende Lüftung":"Ventilation in progress",
 "Laufende Lüftung anzeigen":"Show ventilation in progress",
 "Während der Lüftung pulsiert die Empfehlungskachel, ein Balken zeigt den Fortschritt. Die Restzeit steht in der Raumzeile.":"During ventilation the recommendation tile pulses and a bar shows progress. The time left appears in the room line.",
 "Offen":"Open",
 "Nicht verfügbar":"Unavailable",
 "Hausabgestimmte Empfehlung":"House-aligned recommendation",
 "Feuchtepotenzial":"Moisture potential",
 "Nächste 5 Minuten":"Next 5 minutes",
 "Feuchtewirkung nächste 5 Minuten":"Moisture effect next 5 minutes",
 "Temperatur nächste 5 Minuten":"Temperature next 5 minutes",
 "Geschätzte Kosten nächste 5 Minuten":"Estimated cost next 5 minutes",
 "Prognostizierte Feuchtewirkung":"Forecast moisture effect",
 "Prognostizierte Wiederaufheizkosten":"Forecast reheating cost",
 "Prognosesicherheit":"Forecast confidence",
 "Feuchtebilanz der Lüftung":"Ventilation moisture balance",
 "Jede Spalte hat eine Messgröße, einen Sensor und eine Beschriftung. Die Messgröße legt Standardname, Einheit und Farbgrenzen fest; Sensor und Beschriftung lassen sich frei ersetzen. „Eigene Messgröße“ hat keine festen Vorgaben. Bis zu ":"Each column has a measurement, a sensor and a label. The measurement defines the default name, unit and color limits; sensor and label can be replaced freely. “Custom measurement” has no fixed defaults. Up to ",
 "Jede Untergrenze muss eine gültige Zahl sein.":"Every lower limit must be a valid number.",
 "Jeder Innenwert hat eigene Beschriftung und eigene Farbregeln. Die Sensoren der einzelnen Räume stehen unter „Räume“. Die Außenwerte werden getrennt eingestellt.":"Each indoor value has its own label and its own color rules. The sensors of the individual rooms are under “Rooms”. The outdoor values are set separately.",
 "Kacheln":"Tiles",
 "Kacheln zurücksetzen":"Reset tiles",
 "Kartenfläche, Rahmen und Schatten":"Card surface, border and shadow",
 "Kartenhintergrund":"Card background",
 "Hintergrund nach Empfehlung":"Background by recommendation",
 "Bereich der Färbung":"Area to color",
 "Gesamte Karte (wichtigste Empfehlung)":"Whole card (most important recommendation)",
 "Nur der jeweilige Raum":"Only the respective room",
 "Nach Empfehlung einfärben":"Color by recommendation",
 "Kartentitel":"Card title",
 "Kein Schatten":"No shadow",
 "Kein Sensor mit ":"No sensor with ",
 "Keine Farbbereiche definiert.":"No color ranges defined.",
 "Laufzeit des Lüftungsvorgangs":"Duration of the ventilation session",
 "Leer = Theme-Akzentfarbe":"Empty = theme accent color",
 "Leer = Theme-Farbe":"Empty = theme color",
 "Leer = Wert aus Payload":"Empty = value from payload",
 "Leer = automatisch":"Empty = automatic",
 "Leer = automatisch aus Payload":"Empty = automatic from payload",
 "Leer = automatisch: 12 %":"Empty = automatic: 12 %",
 "Leer = automatisch: 14 px, bei schmaler Ansicht 12 px":"Empty = automatic: 14 px, 12 px on narrow views",
 "Leer = automatisch: je 9 px, bei schmaler Ansicht je 8 px":"Empty = automatic: 9 px each, 8 px each on narrow views",
 "Leer = neutral":"Empty = neutral",
 "Leer = neutrale Kachel":"Empty = neutral tile",
 "Leer = normaler Hintergrund":"Empty = normal background",
 "Leer lassen, um die gesamte Titelzeile einschließlich ihres eigenen Innenabstands auszublenden.":"Leave empty to hide the entire title line including its own padding.",
 "Leeren":"Clear",
 "Leicht erhöht":"Slightly elevated",
 "Lerndiagnose":"Learning diagnosis",
 "Lernmessungen":"Learning measurements",
 "Lernstatus":"Learning status",
 "Letzte Lernmessung gültig":"Last learning measurement valid",
 "Letzte Messung":"Last measurement",
 "Linienfarbe":"Line color",
 "Linienstärke (px)":"Line width (px)",
 "Luftqualität & Feuchtequellen":"Air quality & moisture sources",
 "Lüften":"Ventilate",
 "Lüftung & Prognose":"Ventilation & forecast",
 "Lüftung aktiv":"Ventilation active",
 "Messgröße":"Measurement",
 "Messgröße übernehmen":"Use measurement",
 "Messwert":"Value",
 "Messwerte":"Measurements",
 "Messwertsensoren ersetzen":"Replace measurement sensors",
 "Nach oben":"Move up",
 "Nach unten":"Move down",
 "Nachkommastellen":"Decimal places",
 "Name":"Name",
 "Name und Icon":"Name and icon",
 "Name, Icon und Messwerte werden aus freshairiq_room_payload übernommen, sofern keine eigene Zuordnung gesetzt ist.":"Name, icon and values are taken from freshairiq_room_payload unless you set your own assignment.",
 "Nein":"No",
 "Nicht angewendet: ":"Not applied: ",
 "Nicht lüften":"Do not ventilate",
 "Nullwerte bleiben sichtbar. Sitzungswerte benötigen eine aktive Lüftung; CO₂, VOC und Feinstaub benötigen eine verfügbare Messung. Eine leere Auswahl erzeugt keinen aufklappbaren Detailbereich.":"Zero values stay visible. Session values need active ventilation; CO₂, VOC and particulate matter need an available measurement. An empty selection creates no expandable detail section.",
 "Nur beobachten":"Monitor only",
 "Nur den CSS-Schattenwert eingeben, keine Regel oder Semikolons. Unvollständige Werte werden nicht auf die Vorschau angewendet.":"Enter only the CSS shadow value, no rule or semicolons. Incomplete values are not applied to the preview.",
 "Potenzial-Zeithorizont":"Potential time horizon",
 "Prognosezeitraum":"Forecast period",
 "Prognostizierte Temperaturänderung im Prognosezeitraum":"Forecast temperature change over the forecast period",
 "Prognostizierte Temperaturänderung in 5 Minuten":"Forecast temperature change in 5 minutes",
 "Prognostizierter Feuchteentzug in 5 Minuten":"Forecast moisture removal in 5 minutes",
 "Prozentpunkte/h":"percentage points/h",
 "Qualität des Messwertsatzes":"Measurement set quality",
 "Querlüftung":"Cross ventilation",
 "Rahmen":"Border",
 "Rahmen ausblenden":"Hide border",
 "Rahmen und Ecken":"Border and corners",
 "Rahmenfarbe":"Border color",
 "Rahmenstärke (px)":"Border width (px)",
 "Raum":"Room",
 "Raum ":"Room ",
 "Raum entfernen":"Remove room",
 "Raumklima":"Room climate",
 "Raumklimaübersicht für FreshAirIQ mit getrennten Innen- und Außeneinstellungen, Wetterkarte und konfigurierbaren Details und Farben.":"Room climate overview for FreshAirIQ with separate indoor and outdoor settings, weather card and configurable details and colors.",
 "Raumname":"Room name",
 "Raumüberschrift":"Room heading",
 "Realistisches Entfeuchtungspotenzial":"Realistic dehumidification potential",
 "Relative Feuchte":"Relative humidity",
 "Relative Feuchte für Details":"Relative humidity for details",
 "Relative Luftfeuchtigkeit":"Relative humidity",
 "Räume":"Rooms",
 "SHFD FreshAirIQ Raumkarte":"SHFD FreshAirIQ Room Card",
 "Schatten":"Shadow",
 "Schattenstil":"Shadow style",
 "Schimmelrisiko":"Mold risk",
 "Schließen":"Close",
 "Schließen empfohlen":"Close recommended",
 "Schrift und Farbe":"Font and color",
 "Schriftgröße (px)":"Font size (px)",
 "Schwebend":"Floating",
 "Sehr gut":"Very good",
 "Sehr hoch":"Very high",
 "Sensor":"Sensor",
 "Sensor prüfen":"Check sensor",
 "Spalte entfernen":"Remove column",
 "Spalten zurücksetzen":"Reset columns",
 "Spaltenbeschriftung":"Column label",
 "Spaltenbeschriftungen anzeigen":"Show column labels",
 "Standardwerte":"defaults",
 "Stündlich":"Hourly",
 "Taupunkt":"Dew point",
 "Temperatur":"Temperature",
 "Temperaturänderung im Lüftungsvorgang":"Temperature change during the ventilation session",
 "Text zum Aufklappen":"Expand text",
 "Theoretisches Entfeuchtungspotenzial":"Theoretical dehumidification potential",
 "Titel":"Title",
 "Titelfarbe":"Title color",
 "Transparent":"Transparent",
 "Trennlinien":"Dividers",
 "Trennlinien anzeigen":"Show dividers",
 "Täglich":"Daily",
 "Tönungsfarbe":"Tint color",
 "Unbekannt":"Unknown",
 "Ungültige Konfiguration.":"Invalid configuration.",
 "Ungültiger Farbbereich.":"Invalid color range.",
 "Unzureichend":"Insufficient",
 "Veraltet / zeitlich versetzt":"Stale / offset in time",
 "Vollständig öffnen":"Open fully",
 "Von den Vorgaben abweichen":"Deviate from defaults",
 "Vorgabe übernehmen — aktuell: ":"Use default — currently: ",
 "Vorgaben übernommen":"defaults applied",
 "Vorhersage anzeigen":"Show forecast",
 "Vorhersagetyp":"Forecast type",
 "Vorschläge gefiltert nach ":"Suggestions filtered by ",
 "Warten":"Wait",
 "Weich":"Soft",
 "Weiterlüften":"Keep ventilating",
 "Wetter":"Weather",
 "Wetterdetails":"Weather details",
 "Wetterentität":"Weather entity",
 "Wetterkarte":"Weather card",
 "Wetterkarte konnte nicht erstellt werden.":"The weather card could not be created.",
 "Wetterkarte wird geladen …":"Loading weather card …",
 "Zahlenregeln gelten für ":"Numeric rules apply to ",
 "Zeit seit der letzten Lüftung":"Time since last ventilation",
 "Zugeordnete Fensterkontakte":"Assigned window contacts",
 "Zum Kühlen lüften":"Ventilate for cooling",
 "Zurücksetzen":"Reset",
 "Zusätzliche Messstellen (YAML-Schlüssel children) bleiben erhalten und sind weiterhin nur über YAML bearbeitbar.":"Additional measuring points (YAML key children) are kept and can still only be edited in YAML.",
 "Zusätzlicher Abstand zwischen Bereichen (px)":"Additional spacing between sections (px)",
 "Zweimal täglich":"Twice daily",
 "ausgeblendet":"hidden",
 "eigenen Farbwert entfernen":"remove custom color value",
 "eingerichtet":"set up",
 "eingerichtet, Überschrift aus":"set up, heading off",
 "erforderlich für einen eigenen Hintergrund.":"required for a custom background.",
 "erforderlich für einen eigenen Schatten.":"required for a custom shadow.",
 "individuell eingestellt":"customized",
 "muss auto, room_name, details oder auto_hide_empty sein.":"must be auto, room_name, details or auto_hide_empty.",
 "muss ein Objekt sein.":"must be an object.",
 "muss ein Raumobjekt sein.":"must be a room object.",
 "muss ein Text sein.":"must be a text.",
 "muss eine Liste mit 1 bis ":"must be a list with 1 to ",
 "muss eine Liste sein.":"must be a list.",
 "muss eine Liste von Detailfeld-Schlüsseln sein.":"must be a list of detail field keys.",
 "muss eine Zahl zwischen 0 und ":"must be a number between 0 and ",
 "muss eine ganze Zahl von 0 bis 4 sein.":"must be an integer from 0 to 4.",
 "muss humidity, absolute_humidity, temperature, dew_point oder custom sein.":"must be humidity, absolute_humidity, temperature, dew_point or custom.",
 "muss true oder false sein.":"must be true or false.",
 "nicht eingerichtet":"not set up",
 "rooms muss eine Liste sein.":"rooms must be a list.",
 "unbekannte Option.":"unknown option.",
 "unbekannte Spalte.":"unknown column.",
 "unbekannter Messwert.":"unknown measurement.",
 "ungültige Auswahl.":"invalid selection.",
 "ungültiger CSS-Wert.":"invalid CSS value.",
 "ungültiger Farbwert.":"invalid color value.",
 "veraltete Option (bis v0.6.0). Bitte entfernen und unter indoor oder outdoor neu einstellen.":"obsolete option (up to v0.6.0). Please remove it and set it again under indoor or outdoor.",
 "veraltete Option (bis v0.6.0). Bitte entfernen und unter outdoor.columns neu einstellen.":"obsolete option (up to v0.6.0). Please remove it and set it again under outdoor.columns.",
 "Öffnungszustand":"Opening state",
 "Überschrift mit Icon anzeigen":"Show heading with icon",
 "Überschrift und Spaltenbeschriftungen lassen sich unabhängig voneinander ausblenden; Messwerte und Details bleiben erhalten.":"Heading and column labels can be hidden independently of each other; values and details are kept.",
 "Überschriften":"Headings",
 "“ aus, die Spalte ist aber „":"”, but the column is “",
 "“. Mit passender Messgröße stimmen Einheit und Farbgrenzen.":"”. With the matching measurement, unit and color limits fit.",
 "„Gesamte Darstellung zurücksetzen“ entfernt die gemeinsamen Darstellungseinstellungen dieser Karte. Kacheln, Räume, Sensoren, Beschriftungen und Messwertfarben unter „Innen“ und „Außen“ bleiben erhalten.":"“Reset all appearance” removes the shared display settings of this card. Tiles, rooms, sensors, labels and value colors under “Indoor” and “Outdoor” are kept.",
};
applyLanguage();

// Englische Texte der Design-Auswahl und der neuen Editor-Hinweise. Ergänzt die Tabelle EN und übersetzt die Texte neu.
Object.assign(EN,{
 "Design":"Design",
 "Farbwelt":"Color scheme",
 "Theme (Home Assistant)":"Theme (Home Assistant)",
 "Dunkel":"Dark",
 "Hell":"Light",
 "Glas":"Glass",
 "Farben an":"Colors on",
 "Farben aus":"Colors off",
 "Design zurücksetzen":"Reset design",
 "„Theme“ übernimmt Farben, Schrift und Rahmen deines Home-Assistant-Themes. „Dunkel“, „Hell“ und „Glas“ nutzen feste Farben der Kartensammlung. Standard: Theme.":"“Theme” takes colors, font and border from your Home Assistant theme. “Dark”, “Light” and “Glass” use fixed colors from the card collection. Default: Theme.",
 "Details sind ausgeblendet. Gespeicherte Einstellungen bleiben erhalten. Einzelne Räume können Details weiterhin ausdrücklich aktivieren.":"Details are hidden. Saved settings are kept. Individual rooms can still enable details explicitly.",
 "Für diesen Raum sind die Details ausgeblendet. Gespeicherte Einstellungen bleiben erhalten.":"Details are hidden for this room. Saved settings are kept.",
 "Trennlinien sind ausgeblendet. Gespeicherte Werte bleiben erhalten.":"Dividers are hidden. Saved values are kept.",
 "Der Rahmen ist ausgeblendet. Gespeicherte Werte bleiben erhalten.":"The border is hidden. Saved values are kept.",
 "Farben sind für diesen Wert ausgeschaltet. Gespeicherte Regeln bleiben erhalten.":"Colors are disabled for this value. Saved rules are kept.",
 "Farben sind für diese Spalte ausgeschaltet. Gespeicherte Regeln bleiben erhalten.":"Colors are disabled for this column. Saved rules are kept.",
 "Die gespeicherte Hintergrundfarbe bleibt erhalten, wird aber nicht angewendet. Mit „Eigene Farbe“ gilt sie wieder.":"The saved background color is kept but not applied. It applies again with “Custom color”.",
 "Hintergrund des Designs":"Design background",
 "Rahmen des Designs":"Design border",
 "Schatten des Designs":"Design shadow",
 "Leer = Farbe des Designs":"Empty = design color",
 "Eigene Farbe benötigt einen gültigen Farbwert. „Zurücksetzen“ verwendet wieder den Hintergrund des Designs. Messwertfarben bleiben unverändert; die Färbung nach Empfehlung (unten) hat Vorrang, solange sie zutrifft.":"A custom color needs a valid color value. “Reset” uses the design background again. Measurement colors stay unchanged; coloring by recommendation (below) takes precedence while it applies.",
 "„Gesamte Darstellung zurücksetzen“ entfernt die gemeinsamen Darstellungseinstellungen dieser Karte. Kacheln, Räume, Sensoren, Beschriftungen und Messwertfarben unter „Innen“ und „Außen“ bleiben erhalten. „Karte zurücksetzen“ entfernt alle Einstellungen dieser Karteninstanz und fragt vorher nach.":"“Reset all appearance” removes the shared display settings of this card. Tiles, rooms, sensors, labels and measurement colors under “Indoor” and “Outdoor” are kept. “Reset card” removes all settings of this card instance and asks first.",
 "Benötigt eine Wetterentität. Vorhersagetypen müssen von der Wetterintegration unterstützt werden. Ausgeblendete Optionen behalten ihre gespeicherten Werte.":"Requires a weather entity. Forecast types must be supported by the weather integration. Hidden options keep their stored values.",
 "Karte zurücksetzen":"Reset card",
 "Alle Einstellungen dieser Karte entfernen? Räume, Sensoren und Darstellung werden auf die Standardwerte zurückgesetzt.":"Remove all settings from this card? Rooms, sensors and appearance will be reset to their defaults.",
});
applyLanguage();
