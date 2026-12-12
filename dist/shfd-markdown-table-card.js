/** SHFD Markdown Table Card | ha-card-collection | 0.12.0 */
(()=>{'use strict';
const VERSION='0.12.0',TAG='shfd-markdown-table-card',EDITOR=TAG+'-editor',MAX_ROWS=100,MAX_COLS=20,MAX_TEMPLATES=100,MAX_RULES=50;
const clone=v=>structuredClone(v),object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const node=(tag,cls='',text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;};
const fail=(p,m)=>{throw Error(p+': '+m);};
const integer=(v,min,max,p)=>{if(typeof v!=='number'||!Number.isInteger(v)||v<min||v>max)fail(p,tx('must_be_a_whole_number_between_and',{min,max}));return v;};
const string=(v,p,d='')=>{if(v===undefined)return d;if(typeof v!=='string')fail(p,tx('must_be_text'));return v;};
const bool=(v,p,d)=>{if(v===undefined)return d;if(typeof v!=='boolean')fail(p,tx('must_be_true_or_false'));return v;};
const finite=v=>{if(v===null||v===undefined||typeof v==='boolean'||typeof v==='string'&&!v.trim())return null;const n=Number(v);return Number.isFinite(n)?n:null;};
const emptyCell=()=>({type:'text',text:''});
const configSignature=v=>JSON.stringify(v,(k,x)=>object(x)?Object.fromEntries(Object.keys(x).sort().map(p=>[p,x[p]])):x);
const cellOccupied=c=>Object.entries(c||{}).some(([k,v])=>k==='type'?v!=='text':v!==undefined&&v!==null&&v!=='');
const BASE_OPTIONS=Object.freeze({precision:undefined,show_unit:true,translate_state:false,align:'left'}),OPTION_KEYS=['precision','show_unit','translate_state','align'];
function validateOptions(v,p){if(v!==undefined&&!object(v))fail(p,tx('must_be_an_object'));if(!v)return;if(v.precision!==undefined)integer(v.precision,0,6,p+'.precision');for(const k of ['show_unit','translate_state'])if(v[k]!==undefined)bool(v[k],p+'.'+k,false);if(v.align!==undefined&&!['left','center','right'].includes(v.align))fail(p+'.align',tx('allowed_values_are_left_center_and_right'));if(v.width!==undefined&&v.width!==null)integer(v.width,40,1000,p+'.width');if(v.wrap!==undefined&&!['normal','nowrap','truncate'].includes(v.wrap))fail(p+'.wrap',tx('allowed_values_are_normal_nowrap_and_truncate'));}
function columnOptions(cfg,c){const v={};for(const k of OPTION_KEYS)v[k]=cfg.columns[c][k]??cfg.defaults?.[k]??BASE_OPTIONS[k];return v;}
function effectiveCell(cfg,r,c){const raw=cfg.rows[r].cells[c],fallback=columnOptions(cfg,c),out={...raw};for(const k of OPTION_KEYS)out[k]=raw[k]??fallback[k];return out;}
function optionOrigin(cfg,r,c,k,inherited){if(!inherited&&cfg.rows[r].cells[c][k]!==undefined)return tx('cell');if(cfg.columns[c][k]!==undefined)return tx('column');return cfg.defaults?.[k]!==undefined?tx('table'):tx('default');}
const BACKGROUND_DEFAULTS=Object.freeze({column:{mode:'theme',opacity:8},row:{mode:'theme',opacity:6},odd:{mode:'transparent',opacity:6},even:{mode:'theme',opacity:4}});
function validColor(v){return typeof v==='string'&&v.length<=256&&!/[;{}<>\\]/.test(v)&&!/url\s*\(|expression\s*\(|\/\*|@/i.test(v)&&CSS.supports('color',v);}
function backgroundSpec(raw,d,p=tx('background')){if(raw!==undefined&&!object(raw))fail(p,tx('must_be_an_object'));const v=raw||{};for(const k of Object.keys(v))if(!['mode','color','opacity'].includes(k))fail(p+'.'+k,tx('unknown_option'));const color=string(v.color,p+'.color','').trim(),mode=v.mode===undefined?(color?'custom':d.mode):v.mode;if(!['theme','transparent','custom'].includes(mode))fail(p+'.mode',tx('allowed_values_are_theme_transparent_and_custom'));const opacity=integer(v.opacity===undefined?d.opacity:v.opacity,0,100,p+'.opacity');if(color&&!validColor(color))fail(p+'.color',tx('please_enter_a_valid_css_color'));if(mode==='custom'&&!color)fail(p+'.color',tx('required_for_a_custom_color'));return{mode,color,opacity};}
function backgroundFill(raw,d,resolve){const s=backgroundSpec(raw,d);if(s.mode==='transparent'||s.opacity===0)return'transparent';const color=s.mode==='custom'?s.color:'var(--primary-color, #808080)';if(s.opacity===100)return color;if(CSS.supports('background-color','color-mix(in srgb, red 50%, transparent)'))return`color-mix(in srgb, ${color} ${s.opacity}%, transparent)`;let resolved='';try{resolved=resolve?.(color)||'';}catch{}const m=resolved.match(/^rgba?\(([^)]+)\)$/i),parts=m?.[1].replace(/\//g,' ').split(/[,\s]+/).filter(Boolean);if(parts&&parts.length>=3&&!parts.some(v=>v.includes('%'))){const n=parts.map(Number);if(n.every(Number.isFinite))return`rgba(${n[0]}, ${n[1]}, ${n[2]}, ${(n[3]??1)*s.opacity/100})`;}return`rgba(128, 128, 128, ${s.opacity/100})`;}
function validIcon(v){return typeof v==='string'&&(v===''||/^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9_-]*$/i.test(v));}
function validateRules(r,p){if(r===undefined)return;if(!object(r))fail(p,tx('must_be_an_object'));if(r.enabled!==undefined)bool(r.enabled,p+'.enabled',true);const mode=r.mode??'states';if(!['states','ranges'].includes(mode))fail(p+'.mode',tx('allowed_values_are_states_and_ranges'));if(r.targets!==undefined&&!object(r.targets))fail(p+'.targets',tx('must_be_an_object'));for(const k of Object.keys(r.targets||{}))if(!['icon','text','background'].includes(k))fail(p+'.targets.'+k,tx('unknown_display_target'));else bool(r.targets[k],p+'.targets.'+k,false);if(r.background_opacity!==undefined)integer(r.background_opacity,0,100,p+'.background_opacity');
 const check=(e,path)=>{if(!object(e))fail(path,tx('must_be_an_object'));if(e.color!==undefined){string(e.color,path+'.color');if(e.color&&!validColor(e.color))fail(path+'.color',tx('invalid_css_color'));}if(e.icon!==undefined&&!validIcon(e.icon))fail(path+'.icon',tx('please_enter_an_icon_name_such_as'));};
 if(r.states!==undefined){if(!Array.isArray(r.states)||r.states.length>MAX_RULES)fail(p+'.states',tx('must_be_a_list_with_at_most',{MAX_RULES}));const seen=new Set();r.states.forEach((e,i)=>{const path=p+'.states['+i+']';check(e,path);if(typeof e.value!=='string'||!e.value.trim())fail(path+'.value',tx('a_non_empty_raw_state_is_required'));if(seen.has(e.value))fail(path+'.value',tx('this_state_already_exists'));seen.add(e.value);});}
 if(mode==='ranges'&&r.ranges===undefined)fail(p+'.ranges',tx('a_base_range_with_above_null_is'));
 if(r.ranges!==undefined){if(!Array.isArray(r.ranges)||r.ranges.length>MAX_RULES)fail(p+'.ranges',tx('must_be_a_list_with_at_most_2',{MAX_RULES}));let bases=0;const seen=new Set();r.ranges.forEach((e,i)=>{const path=p+'.ranges['+i+']';check(e,path);if(e.above===null){bases++;return;}if(typeof e.above!=='number'||!Number.isFinite(e.above))fail(path+'.above',tx('a_finite_number_or_null_for_the'));if(seen.has(e.above))fail(path+'.above',tx('this_lower_limit_already_exists'));seen.add(e.above);});if((mode==='ranges'||r.ranges.length)&&bases!==1)fail(p+'.ranges',tx('exactly_one_base_range_above_null_is'));}
}
function effectiveRules(cfg,r,c){return cfg.rows[r].cells[c].rules!==undefined?cfg.rows[r].cells[c].rules:cfg.columns[c].rules;}
function rawRuleValue(cfg,r,c,hass,template){const cell=cfg.rows[r].cells[c];if(cell.type==='entity'){const s=hass?.states?.[cell.entity];if(!s)return{available:false};const bad=['unknown','unavailable',''].includes(s.state);if(bad&&cell.attribute)return{available:false};const value=cell.attribute?s.attributes?.[cell.attribute]:s.state;return{available:value!==undefined&&value!==null,problematic:bad,value};}if(cell.type==='template')return template?.ready&&!template.error?{available:true,value:template.value}:{available:false};return{available:true,value:cell.text??''};}
function matchRule(rules,data){if(!rules||rules.enabled===false||!data.available)return null;const mode=rules.mode??'states';let entry;if(mode==='states')entry=(rules.states||[]).find(e=>e.value===String(data.value));else{if(data.problematic)return null;const n=finite(data.value);if(n===null)return null;let limit=-Infinity;for(const e of rules.ranges||[]){const bound=e.above===null?-Infinity:e.above;if(n>=bound&&(!entry||bound>limit)){entry=e;limit=bound;}}}if(!entry)return null;return{entry,targets:{icon:rules.targets?.icon??true,text:rules.targets?.text??false,background:rules.targets?.background??false},opacity:rules.background_opacity??20};}
function normalizeCell(raw,p){if(raw===undefined||raw===null)return emptyCell();if(['string','number','boolean'].includes(typeof raw))return{type:'text',text:String(raw)};if(!object(raw))fail(p,tx('must_be_a_cell_configuration_or_text'));const c=clone(raw);c.type=c.type||(c.template!==undefined?'template':c.entity!==undefined?'entity':'text');if(!['entity','template','text'].includes(c.type))fail(p+'.type',tx('allowed_values_are_entity_template_and_text'));for(const k of ['entity','attribute','template','text','unit'])if(c[k]!==undefined)string(c[k],p+'.'+k);validateOptions(c,p);validateRules(c.rules,p+'.rules');if(c.entity&&!/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(c.entity))fail(p+'.entity',tx('please_enter_a_complete_entity_id'));return c;}

const LAYOUT_TEXTS=['single','multi'],LAYOUT_SPACING={compact:4,normal:8,airy:12};
function validateLayout(v,p='layout',heading=false){
 if(v===undefined)return;if(!object(v))fail(p,tx('must_be_an_object'));
 for(const k of Object.keys(v))if(!(heading?['width','text']:['text','spacing','row_header']).includes(k))fail(p+'.'+k,tx('unknown_layout_option'));
 if(v.text!==undefined&&!LAYOUT_TEXTS.includes(v.text))fail(p+'.text',tx('allowed_values_are_single_and_multi'));
 if(heading){if(v.width!==undefined&&v.width!==null)integer(v.width,40,1000,p+'.width');}
 else{if(v.spacing!==undefined&&!Object.hasOwn(LAYOUT_SPACING,v.spacing))fail(p+'.spacing',tx('allowed_values_are_compact_normal_and_airy'));validateLayout(v.row_header,p+'.row_header',true);}
}
function migrateLayout(cfg){
 validateLayout(cfg.layout);const d=cfg.defaults;
 if(d?.wrap!==undefined){(cfg.layout??={}).text??=d.wrap==='normal'?'multi':'single';delete d.wrap;}
 if(d?.width!==undefined){for(const col of cfg.columns)if(col.width===undefined&&d.width!==null)col.width=d.width;delete d.width;}
 if(d&&!Object.keys(d).length)delete cfg.defaults;
}
function layoutSpacing(cfg){return cfg.layout?.spacing??(cfg.appearance?.cell_padding!==undefined?(cfg.appearance.cell_padding<=4?'compact':cfg.appearance.cell_padding>10?'airy':'normal'):'normal');}
function layoutColumns(cfg){
 const text=cfg.layout?.text??'single',out=[];
 if(cfg.show_row_headers)out.push({index:null,name:cfg.row_header||tx('row_heading'),width:cfg.layout?.row_header?.width??null,text:cfg.layout?.row_header?.text??text});
 for(let c=0;c<cfg.column_count;c++){const col=cfg.columns[c];out.push({index:c,name:col.name||tx('column_2',{n:c+1}),width:col.width??null,text:col.wrap===undefined?text:col.wrap==='normal'?'multi':'single'});}
 return out;
}
function distributeLayout(columns,natural,available){
 const widths=columns.map((c,i)=>c.width??Math.max(64,Math.min(360,Math.ceil(natural[i]||80)))),autos=columns.map((c,i)=>c.width===null?i:-1).filter(i=>i>=0);
 const sum=widths.reduce((a,b)=>a+b,0),extra=Math.max(0,Math.floor(available||0)-sum);
 if(extra&&autos.length){const weight=autos.reduce((n,i)=>n+widths[i],0);let left=extra;autos.forEach((i,j)=>{const add=j===autos.length-1?left:Math.floor(extra*widths[i]/weight);widths[i]+=add;left-=add;});}
 return widths;
}
function tidyLayout(cfg){if(cfg.layout?.row_header&&!Object.keys(cfg.layout.row_header).length)delete cfg.layout.row_header;if(cfg.layout&&!Object.keys(cfg.layout).length)delete cfg.layout;}
function setLayoutColumn(cfg,index,key,value){
 let holder;if(index===null){if(value===undefined&&!cfg.layout?.row_header)return;holder=(cfg.layout??={}).row_header??={};}else holder=cfg.columns[index];
 const property=index===null?key:key==='text'?'wrap':key;
 if(value===undefined)delete holder[property];else holder[property]=key==='text'&&index!==null?(value==='multi'?'normal':'truncate'):value;tidyLayout(cfg);
}
function resetLayout(cfg){delete cfg.layout;if(cfg.defaults){delete cfg.defaults.width;delete cfg.defaults.wrap;}for(const col of cfg.columns){delete col.width;delete col.wrap;}if(cfg.appearance)delete cfg.appearance.cell_padding;}
function styleLayoutCell(cell,layout){
 cell.dataset.layoutText=layout.text;
 if(layout.text==='single'){const full=cell.textContent||'';if(full.trim()){cell.title=cell.title?cell.title+'\n'+full:full;const b=cell.querySelector?.('.entity');if(b)b.title=(b.title?b.title+' — ':'')+full;}}
}
const LAYOUT_STYLE=`
table.layout-table{table-layout:fixed;border-spacing:0}table.layout-table th,table.layout-table td{min-width:0;overflow:hidden;overflow-wrap:normal;word-break:normal;hyphens:manual}
.layout-heading{display:block;min-width:0;max-width:100%}.layout-table .entity{min-width:0;max-width:100%;white-space:inherit;overflow-wrap:normal}.layout-table .cell-content{min-width:0;max-width:100%}.layout-table .cell-text{min-width:0;max-width:100%;overflow-wrap:normal;word-break:normal}
.layout-table [data-layout-text=single],.layout-table [data-layout-text=single] .cell-content{white-space:nowrap;overflow:hidden}.layout-table [data-layout-text=single] .layout-heading,.layout-table [data-layout-text=single] .cell-text{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto}
.layout-table [data-layout-text=multi],.layout-table [data-layout-text=multi] .cell-content{white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal}.layout-table [data-layout-text=multi] .layout-heading,.layout-table [data-layout-text=multi] .cell-text{display:block;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;hyphens:manual;overflow:visible;flex:0 1 auto}
`;

function normalize(raw){if(!object(raw))fail(tx('configuration'),tx('must_be_an_object'));if(raw.columns!==undefined&&!Array.isArray(raw.columns))fail('columns',tx('must_be_a_list'));if(raw.rows!==undefined&&!Array.isArray(raw.rows))fail('rows',tx('must_be_a_list'));if((raw.columns?.length||0)>MAX_COLS)fail('columns',tx('at_most_stored_columns',{MAX_COLS}));if((raw.rows?.length||0)>MAX_ROWS)fail('rows',tx('at_most_stored_rows',{MAX_ROWS}));const cfg=clone(raw);cfg.type='custom:'+TAG;cfg.title=string(cfg.title,'title',tx('table'));cfg.row_header=string(cfg.row_header,'row_header',tx('row'));cfg.row_count=integer(cfg.row_count??(cfg.rows?.length||2),1,MAX_ROWS,'row_count');cfg.column_count=integer(cfg.column_count??(cfg.columns?.length||3),1,MAX_COLS,'column_count');cfg.show_row_headers=bool(cfg.show_row_headers,'show_row_headers',true);cfg.show_column_headers=bool(cfg.show_column_headers,'show_column_headers',true);validateOptions(cfg.defaults,'defaults');if(cfg.defaults)for(const k of Object.keys(cfg.defaults))if(![...OPTION_KEYS,'width','wrap'].includes(k))fail('defaults.'+k,tx('unknown_default'));const nc=Math.max(cfg.column_count,cfg.columns?.length||0),nr=Math.max(cfg.row_count,cfg.rows?.length||0);
 cfg.columns=Array.from({length:nc},(_,i)=>{const o=cfg.columns?.[i],c=typeof o==='string'?{name:o}:o===undefined?{}:o;if(!object(c))fail('columns['+i+']',tx('must_be_an_object_or_a_column'));const v=clone(c);v.name=string(v.name,'columns['+i+'].name',tx('column_2',{n:i+1}));validateOptions(v,'columns['+i+']');validateRules(v.rules,'columns['+i+'].rules');return v;});
 cfg.rows=Array.from({length:nr},(_,r)=>{const o=cfg.rows?.[r]??{};if(!object(o))fail('rows['+r+']',tx('must_be_an_object'));const row=clone(o);row.name=string(row.name,'rows['+r+'].name',tx('row_2',{n:r+1}));if(row.cells!==undefined&&!Array.isArray(row.cells))fail('rows['+r+'].cells',tx('must_be_a_list'));if((row.cells?.length||0)>MAX_COLS)fail('rows['+r+'].cells',tx('too_many_cells'));row.cells=Array.from({length:Math.max(nc,row.cells?.length||0)},(_,c)=>normalizeCell(row.cells?.[c],'rows['+r+'].cells['+c+']'));return row;});
 migrateLayout(cfg);if(cfg.appearance!==undefined&&!object(cfg.appearance))fail('appearance',tx('must_be_an_object'));const a=cfg.appearance??{};if(a.font_size!==undefined)integer(a.font_size,8,32,'appearance.font_size');if(a.cell_padding!==undefined)integer(a.cell_padding,0,24,'appearance.cell_padding');if(a.max_height!==undefined)integer(a.max_height,120,1200,'appearance.max_height');backgroundSpec(a.column_header_background,BACKGROUND_DEFAULTS.column,'appearance.column_header_background');backgroundSpec(a.row_header_background,BACKGROUND_DEFAULTS.row,'appearance.row_header_background');if(a.row_backgrounds!==undefined&&!object(a.row_backgrounds))fail('appearance.row_backgrounds',tx('must_be_an_object'));for(const k of Object.keys(a.row_backgrounds||{}))if(!['odd','even'].includes(k))fail('appearance.row_backgrounds.'+k,tx('allowed_values_are_odd_and_even'));for(const k of ['odd','even'])backgroundSpec(a.row_backgrounds?.[k],BACKGROUND_DEFAULTS[k],'appearance.row_backgrounds.'+k);for(const k of ['striped','grid','sticky_headers'])if(a[k]!==undefined)bool(a[k],'appearance.'+k,true);let n=0;for(let r=0;r<cfg.row_count;r++)for(let c=0;c<cfg.column_count;c++)if(cfg.rows[r].cells[c].type==='template'&&cfg.rows[r].cells[c].template?.trim())n++;if(n>MAX_TEMPLATES)fail(tx('templates'),tx('at_most_active_template_cells',{MAX_TEMPLATES}));return cfg;}
function safeLink(href){if(/[\u0000-\u001f\u007f]/.test(href))return null;try{const u=new URL(href,window.location?.href||'http://homeassistant.local/');return['http:','https:','mailto:'].includes(u.protocol)?u.href:null;}catch{return null;}}
function inlineMarkdown(parent,value){const text=String(value??''),tokens=/(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\([^\s)]+\))/g;let index=0,m;while((m=tokens.exec(text))){if(m.index>index)parent.append(document.createTextNode(text.slice(index,m.index)));const t=m[0];let e;if(t.startsWith('`'))e=node('code','',t.slice(1,-1));else if(t.startsWith('**'))e=node('strong','',t.slice(2,-2));else if(t.startsWith('*'))e=node('em','',t.slice(1,-1));else{const l=t.match(/^\[([^\]]+)\]\(([^)]+)\)$/),href=l&&safeLink(l[2]);if(href){e=node('a','',l[1]);e.href=href;e.target='_blank';e.rel='noopener noreferrer';}else e=document.createTextNode(t);}parent.append(e);index=tokens.lastIndex;}if(index<text.length)parent.append(document.createTextNode(text.slice(index)));}
function scalarText(v){if(v===null||v===undefined||v==='')return'–';if(typeof v==='object'){try{return JSON.stringify(v);}catch{return String(v);}}return String(v);}
function entityValue(hass,cell){if(!cell.entity)return{text:'–',hint:tx('no_entity_selected'),entity:null};const s=hass?.states?.[cell.entity];if(!s)return{text:tx('not_found'),hint:cell.entity,entity:null,warning:true};if(['unavailable','unknown'].includes(s.state))return{text:s.state==='unknown'?tx('unknown'):tx('unavailable'),hint:cell.entity,entity:cell.entity,warning:true};const v=cell.attribute?s.attributes?.[cell.attribute]:s.state,n=finite(v);let text=scalarText(v);if(n!==null){try{text=new Intl.NumberFormat(hass?.locale?.language||'de',{minimumFractionDigits:cell.precision??0,maximumFractionDigits:cell.precision??6}).format(n);}catch{text=String(n);}}if(n===null&&!cell.attribute&&cell.translate_state===true&&typeof hass?.formatEntityState==='function'){try{const t=hass.formatEntityState(s);if(typeof t==='string'&&t.trim()){text=t;const u=s.attributes?.unit_of_measurement;if(typeof u==='string'&&u&&text.endsWith(' '+u))text=text.slice(0,-u.length-1);}}catch{}}const u=cell.unit!==undefined?cell.unit:cell.attribute?'':s.attributes?.unit_of_measurement||'';if(cell.show_unit!==false&&u&&v!==null&&v!==undefined&&text!=='–')text+=' '+u;return{text,hint:cell.entity+(cell.attribute?tx('attribute',{attribute:cell.attribute}):''),entity:cell.entity};}
const CARD_STYLE=`
:host{display:block;min-width:0}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;color:var(--primary-text-color);background:var(--ha-card-background,var(--card-background-color));border-radius:var(--ha-card-border-radius,16px)}h2{font-size:20px;line-height:1.4;font-weight:600;margin:0;padding:16px 16px 12px;overflow-wrap:anywhere}.scroll{overflow:auto;max-width:100%;padding:0 12px 12px}.scroll:first-child{padding-top:12px}.scroll:focus-visible{outline:2px solid var(--primary-color);outline-offset:-2px}table{border-collapse:separate;border-spacing:0;width:100%;font-size:var(--table-font,14px);line-height:1.4}th,td{padding:var(--cell-padding,8px);vertical-align:middle;text-align:left;min-width:105px;overflow-wrap:anywhere;white-space:pre-wrap}th{font-weight:600;color:var(--primary-text-color)}thead th{background:var(--column-header-bg,transparent)}tbody th{background:var(--row-header-bg,transparent);min-width:130px}table.grid th,table.grid td{border-bottom:1px solid var(--divider-color);border-right:1px solid var(--divider-color)}table.grid tr>*:last-child{border-right:0}table.grid tbody tr:last-child>*{border-bottom:0}table.striped tbody tr:nth-child(odd) td{background:var(--row-odd-bg,transparent)}table.striped tbody tr:nth-child(even) td{background:var(--row-even-bg,transparent)}table.sticky thead th{position:sticky;top:0;z-index:2}table.sticky tbody th{position:sticky;left:0;z-index:1}table.sticky.row-headers thead th:first-child{left:0;z-index:3}.entity{display:block;width:100%;background:none;color:inherit;border:0;padding:0;font:inherit;line-height:inherit;text-align:inherit;cursor:pointer;white-space:pre-wrap;overflow-wrap:anywhere}.entity:focus-visible{outline:2px solid var(--primary-color);outline-offset:3px;border-radius:3px}.cell-warning{color:var(--warning-color,#d99b28)}.template-note{display:block;font-size:11px;color:var(--error-color,#db4437);margin-top:4px}code{font-family:monospace;background:var(--secondary-background-color);padding:1px 4px;border-radius:3px}a{color:var(--primary-color)}.cell-content{display:flex;align-items:center;gap:7px;white-space:pre-wrap}.cell-text{min-width:0;overflow-wrap:anywhere}.rule-dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:currentColor;flex:none}.rule-icon{--mdc-icon-size:20px;flex:none}
`;
/* Texte: Schlüssel je Sprache. Neue Sprache = neuer Block (z. B. fr:{…}); fehlende Schlüssel fallen auf Englisch, dann Deutsch zurück. Platzhalter: {name}. */
const I18N={
 de:{
  must_be_a_whole_number_between_and:'muss eine ganze Zahl zwischen {min} und {max} sein.',
  must_be_text:'muss ein Text sein.',
  must_be_true_or_false:'muss true oder false sein.',
  transfer_cancelled:'Übertragung abgebrochen.',
  config_changed_reselect_targets:'Konfiguration geändert. Ziele neu auswählen.',
  min_one_data_row:'Mindestens eine sichtbare Datenzeile muss bleiben.',
  min_one_value_column:'Mindestens eine sichtbare Wertspalte muss bleiben.',
  must_be_an_object:'muss ein Objekt sein.',
  allowed_values_are_left_center_and_right:'erlaubt sind left, center und right.',
  allowed_values_are_normal_nowrap_and_truncate:'erlaubt sind normal, nowrap und truncate.',
  cell:'Zelle',
  column:'Spalte',
  table:'Tabelle',
  default:'Standard',
  background:'Hintergrund',
  unknown_option:'unbekannte Option.',
  allowed_values_are_theme_transparent_and_custom:'erlaubt sind theme, transparent und custom.',
  please_enter_a_valid_css_color:'bitte eine gültige CSS-Farbe eingeben.',
  required_for_a_custom_color:'für eine eigene Farbe erforderlich.',
  allowed_values_are_states_and_ranges:'erlaubt sind states und ranges.',
  unknown_display_target:'unbekanntes Darstellungsziel.',
  invalid_css_color:'ungültige CSS-Farbe.',
  please_enter_an_icon_name_such_as:'bitte einen Icon-Namen wie mdi:weather-windy oder einen leeren Wert eingeben.',
  must_be_a_list_with_at_most:'muss eine Liste mit höchstens {MAX_RULES} Regeln sein.',
  a_non_empty_raw_state_is_required:'ein nicht leerer Rohzustand ist erforderlich.',
  this_state_already_exists:'dieser Zustand ist bereits vorhanden.',
  a_base_range_with_above_null_is:'ein Grundbereich mit above: null ist erforderlich.',
  must_be_a_list_with_at_most_2:'muss eine Liste mit höchstens {MAX_RULES} Bereichen sein.',
  a_finite_number_or_null_for_the:'eine endliche Zahl oder null für den Grundbereich ist erforderlich.',
  this_lower_limit_already_exists:'diese Untergrenze ist bereits vorhanden.',
  exactly_one_base_range_above_null_is:'genau ein Grundbereich (above: null) ist erforderlich.',
  must_be_a_cell_configuration_or_text:'muss eine Zellkonfiguration oder ein Text sein.',
  allowed_values_are_entity_template_and_text:'erlaubt sind entity, template und text.',
  please_enter_a_complete_entity_id:'bitte eine vollständige Entitäts-ID eingeben.',
  unknown_layout_option:'unbekannte Layoutoption.',
  allowed_values_are_single_and_multi:'erlaubt sind single und multi.',
  allowed_values_are_compact_normal_and_airy:'erlaubt sind compact, normal und airy.',
  row_heading:'Zeilenüberschrift',
  column_2:'Spalte {n}',
  configuration:'Konfiguration',
  must_be_a_list:'muss eine Liste sein.',
  at_most_stored_columns:'höchstens {MAX_COLS} gespeicherte Spalten.',
  at_most_stored_rows:'höchstens {MAX_ROWS} gespeicherte Zeilen.',
  row:'Zeile',
  unknown_default:'unbekannte Vorgabe.',
  must_be_an_object_or_a_column:'muss ein Objekt oder Spaltentitel sein.',
  row_2:'Zeile {n}',
  too_many_cells:'zu viele Zellen.',
  allowed_values_are_odd_and_even:'erlaubt sind odd und even.',
  templates:'Templates',
  at_most_active_template_cells:'höchstens {MAX_TEMPLATES} aktive Template-Zellen.',
  no_entity_selected:'Keine Entität ausgewählt',
  not_found:'Nicht gefunden',
  unknown:'Unbekannt',
  unavailable:'Nicht verfügbar',
  attribute:' · Attribut: {attribute}',
  column_1:'Spalte 1',
  column_2_2:'Spalte 2',
  column_3:'Spalte 3',
  row_1:'Zeile 1',
  row_2_2:'Zeile 2',
  unexpected_response_from_the_template_connection:'Unerwartete Antwort der Template-Verbindung.',
  template_error:'Templatefehler',
  template_connection_missing:'Template-Verbindung fehlt',
  entity:'Entität',
  template:'Template',
  text:'Text',
  empty:'Leer',
  not_configured_yet:'Noch nicht konfiguriert',
  translation_on:' · Übersetzung eingeschaltet',
  configuration_updated_history_reset:'Konfiguration aktualisiert; Verlauf zurückgesetzt.',
  change:'{title} ändern',
  automatic:'Automatisch',
  please_enter_a_whole_number_between_and:'Bitte eine ganze Zahl zwischen {min} und {max} eingeben.',
  change_setting:'Einstellung ändern',
  the_change_was_applied_but_the_preview:'Die Änderung wurde übernommen, die Vorschau konnte nicht benachrichtigt werden.',
  the_change_was_applied_but_the_editor:'Die Änderung wurde übernommen, der Editor konnte nicht vollständig aktualisiert werden.',
  shfd_table_card:'SHFD Tabellenkarte:',
  please_reopen_the_editor:'{message} Bitte den Editor erneut öffnen.',
  change_history:'Änderungsverlauf',
  undo:'Rückgängig',
  redo:'Wiederholen',
  the_history_no_longer_matches_the_configuration:'Der Verlauf passt nicht mehr zur Konfiguration.',
  redone:'Wiederholt: ',
  undone:'Rückgängig: ',
  copied:'{kind} kopiert: {description}',
  no_matching_source_in_the_clipboard:'Keine passende Quelle in der Zwischenablage.',
  source_and_target_are_identical_nothing_changed:'Quelle und Ziel sind identisch. Nichts geändert.',
  target_is_occupied_confirm_or_cancel_the:'Belegtes Ziel: Einfügen bestätigen oder abbrechen.',
  paste:'{kind} einfügen',
  selection_or_configuration_changed_please_paste_again:'Auswahl oder Konfiguration geändert. Bitte erneut einfügen.',
  at_most_stored_rows_including_hidden_content:'Maximal {MAX_ROWS} gespeicherte Zeilen, einschließlich ausgeblendeter Inhalte.',
  copy:'{name} (Kopie)',
  duplicate_row:'Zeile duplizieren',
  at_most_stored_columns_or_cell_positions:'Maximal {MAX_COLS} gespeicherte Spalten/Zellpositionen.',
  duplicate_column:'Spalte duplizieren',
  move_row:'Zeile verschieben',
  move_column:'Spalte verschieben',
  at_least_one_row_and_one_column:'Mindestens eine Zeile und eine Spalte müssen bleiben.',
  delete_not_executed_yet_please_confirm_or:'Löschen ist noch nicht ausgeführt. Bitte bestätigen oder abbrechen.',
  selection_or_configuration_changed_please_delete_again:'Auswahl oder Konfiguration geändert. Bitte erneut löschen.',
  the_last_row_or_column_cannot_be:'Die letzte Zeile oder Spalte kann nicht gelöscht werden.',
  delete_row:'Zeile löschen: {name}',
  delete_column:'Spalte löschen: {name}',
  internal_clipboard:'Interne Zwischenablage: {kind} — {description}',
  the_internal_clipboard_is_empty:'Interne Zwischenablage ist leer.',
  target:'Ziel: {from} → {to}',
  undo_2:'Rückgängig: {label}',
  no_change:'Keine Änderung',
  redo_2:'Wiederholen: {label}',
  remove_row:'Zeile entfernen',
  remove_column_from_all_stored_rows:'Spalte in allen gespeicherten Zeilen entfernen',
  paste_source_here_target_values_are_overwritten:'Quelle „{description}“ hier einfügen? Zielwerte werden überschrieben, einschließlich zugehöriger ausgeblendeter Werte im kopierten Umfang. Rückgängig ist möglich.',
  really_delete_the_related_hidden_values_stored:'{target} „{name}“ wirklich löschen? Entfernt werden auch die zugehörigen ausgeblendeten Werte ({affected} gespeicherte {unit}). Andere Inhalte rücken zusammen. Rückgängig ist in dieser Sitzung möglich.',
  cells:'Zellen',
  rows:'Zeilen',
  copy_arrange_and_delete:'Kopieren, Anordnen und Löschen',
  copy_2:'{title} kopieren',
  row_up:'Zeile nach oben',
  row_down:'Zeile nach unten',
  delete_row_2:'Zeile löschen',
  column_left:'Spalte nach links',
  column_right:'Spalte nach rechts',
  delete_column_2:'Spalte löschen',
  confirm_paste:'Einfügen bestätigen',
  cancel:'Abbrechen',
  paste_cancelled:'Einfügen abgebrochen.',
  confirm_delete:'Löschen bestätigen',
  cancel_delete:'Löschen abbrechen',
  delete_cancelled:'Löschen abgebrochen.',
  copying_works_only_inside_the_editor_not:'Kopiert wird nur innerhalb des Editors, nicht in die System-Zwischenablage. Zeilen und Spalten werden nach Position kopiert. Rückgängig und Wiederholen: 20 Schritte. Verkleinern blendet nur aus, Löschen entfernt die Daten.',
  no_heading:'Ohne Überschrift',
  this_cell_has_no_active_rules_with:'Diese Zelle hat keine aktiven, befüllten Regeln.',
  rules_copied_now_select_the_target_cells:'Regeln kopiert. Jetzt Zielzellen auswählen.',
  target_mode_tap_cells_to_mark_them:'Zielmodus: Zellen antippen zum Markieren. Noch nichts geändert.',
  at_most_500_targets_per_run_the:'Höchstens 500 Ziele je Durchgang. Die zu große Auswahl wurde nicht übernommen.',
  target_cells_marked_nothing_changed_yet:'{size} Zielzellen markiert. Noch keine Änderung.',
  copy_rules_first:'Zuerst Regeln kopieren.',
  select_at_least_one_target_cell:'Mindestens eine Zielzelle auswählen.',
  at_most_500_targets_per_run:'Höchstens 500 Ziele je Durchgang.',
  a_target_position_is_no_longer_visible:'Eine Zielposition ist nicht mehr sichtbar.',
  unit_no_conversion:'Einheit {from} → {to}; keine Umrechnung',
  target_offers_state_options:'Ziel bietet Zustandsoptionen',
  raw_value_is_not_a_plain_number:'Rohwert ist keine reine Zahl',
  measurement_type_cannot_be_checked_right_now:'Messwerttyp aktuell nicht prüfbar',
  not_in_the_available_options:'Nicht in den verfügbaren Optionen: {options}{more}',
  please_check_scope_and_notes:'Bitte Umfang und Hinweise prüfen.',
  all_targets_already_have_the_same_own:'Alle Ziele haben bereits dieselben eigenen Regeln. Nichts geändert.',
  configuration_selection_or_check_notes_changed_please:'Konfiguration, Auswahl oder Prüfhinweise geändert. Bitte erneut prüfen.',
  rules_transferred_to_cells:'Regeln auf {length} Zellen übertragen',
  cells_formatted_content_and_display_defaults_are:'{length} Zellen formatiert. Inhalte und Anzeigevorgaben bleiben erhalten.',
  marked_as_rule_target:'; als Regelziel markiert',
  mark_as_rule_target:'; als Regelziel markieren',
  copied_rule_source:'Kopierte Regelquelle: {description}',
  no_rules_copied_yet:'Noch keine Regeln kopiert.',
  target_mode_active_tapping_marks_the_cell:'Zielmodus aktiv: Antippen markiert die Zelle, statt sie zu bearbeiten.',
  normal_editing_mode:'Normaler Bearbeitungsmodus',
  target_cells_marked:'{size} Zielzellen markiert.',
  change_cells_already_identical_own_rule_sets:'{length} Zellen ändern; {identical} bereits identisch. {own} eigene Regelsätze werden ersetzt, darunter {off} ausgeschaltete. Alle geänderten Ziele erhalten unabhängige eigene Regelkopien.',
  more_targets_with_notes:'Weitere {n} Ziele mit Hinweisen.',
  apply_rules_to_cells:'Regeln auf {length} Zellen anwenden',
  transfer_rules_to_other_cells:'Regeln auf andere Zellen übertragen',
  copy_effective_rules:'Wirksame Regeln kopieren',
  select_target_cells:'Zielzellen auswählen',
  mark_this_row:'Diese Zeile markieren',
  mark_this_column:'Diese Spalte markieren',
  mark_all_visible_cells:'Alle sichtbaren Zellen markieren',
  clear_selection:'Markierung leeren',
  review_transfer:'Übertragung prüfen',
  confirm_rule_transfer:'Regelübertragung bestätigen',
  apply_rules:'Regeln anwenden',
  change_selection:'Auswahl ändern',
  only_rules_are_copied_existing_rules_of:'Es werden nur Regeln kopiert. Vorhandene Regeln der Ziele werden ersetzt. Rückgängig stellt den alten Stand wieder her.',
  at_most_500_visible_targets_per_run:'Höchstens 500 sichtbare Ziele je Durchgang. Kopien folgen späteren Änderungen der Quelle nicht.',
  this_cell_is_outside_the_visible_table:'Diese Zelle liegt außerhalb der sichtbaren Tabelle.',
  target_selection_ended_because_a_cell_is:'Zielauswahl wegen Zellbearbeitung beendet.',
  pending_action_cancelled_because_the_selection_changed:'Ausstehende Aktion wegen geänderter Auswahl abgebrochen.',
  translation:'\nÜbersetzung: {state} ({origin})',
  on_inline:'ein',
  off_inline:'aus',
  row_column:'Zeile {row_n}, {row}; Spalte {col_n}, {column}; {kind}{empty}{selected}',
  still_empty:' noch leer',
  selected_suffix:'; ausgewählt',
  row_column_2:'Zeile / Spalte',
  e_entity_t_template_text_fixed_text:'E = Entität · T = Template · Text = fester Text · Leer = nicht konfiguriert.',
  cell_selection:'Zellauswahl',
  tab_and_arrow_keys_select_cells_home:'Tab/Pfeiltasten wählen Zellen. Pos1/Ende: Zeile; Strg/⌘ + Pos1/Ende: Matrix. Auswahllisten bleiben verfügbar.',
  left:'Links',
  centered:'Zentriert',
  right:'Rechts',
  automatic_number_formatting:'Automatische Zahlenformatierung',
  decimal_place:'Nachkommastelle',
  decimal_places:'Nachkommastellen',
  on:'Ein',
  off:'Aus',
  use_default:'Standard übernehmen',
  show_unit:'Einheit anzeigen',
  translate_entity_state:'Entitätszustand übersetzen',
  alignment:'Ausrichtung',
  current:'{prefix} — aktuell: {value}',
  own_value:'Eigener Wert: ',
  inherited:'Übernommen: ',
  current_2:'{prefix} — aktuell: {value}{origin}',
  table_layout:'Layout',
  text_display:'Textdarstellung',
  single_line:'Einzeilig',
  multiple_lines:'Mehrzeilig',
  change_text_display:'Textdarstellung ändern',
  row_spacing:'Zeilenabstand',
  compact:'Kompakt',
  normal:'Normal',
  airy:'Luftig',
  change_row_spacing:'Zeilenabstand ändern',
  width_and_text_display_apply_to_the:'Breite und Textdarstellung gelten für die gesamte Spalte einschließlich Überschrift. Automatische Breiten orientieren sich an den sichtbaren Inhalten. Feste Breiten werden nicht zusammengedrückt; bei Platzmangel scrollt die Tabelle horizontal.',
  this_column_is_hidden_its_settings_stay:'Diese Spalte ist ausgeblendet. Ihre Einstellungen bleiben gespeichert.',
  width:'Breite',
  fixed_px:'Fest (px)',
  change_column_width:'Spaltenbreite ändern',
  width_px:'Breite (px)',
  change_column_text_display:'Textdarstellung der Spalte ändern',
  single_line_truncated_with_when_space_is:'Einzeilig: bei Platzmangel Kürzung mit …, vollständiger Text als Tooltip. Mehrzeilig: Umbruch bevorzugt an Wortgrenzen; zu lange Einzelwörter werden bei Bedarf innerhalb des Wortes umgebrochen. Die Zeilenhöhe passt sich automatisch an.',
  scrolling:'Scrollen',
  maximum_table_height_px:'Maximale Tabellenhöhe (px)',
  keep_headings_fixed_while_scrolling:'Überschriften beim Scrollen fixieren',
  reset_layout:'Layout zurücksetzen',
  reset_table_layout:'Tabellenlayout zurücksetzen',
  resetting_affects_widths_text_display_and_row:'Zurücksetzen betrifft Breiten, Textdarstellung und Zeilenabstand, auch gespeicherter ausgeblendeter Spalten. Inhalte, Regeln, Ausrichtung und Scroll-Einstellungen bleiben erhalten. Rückgängig ist möglich.',
  shared_display_defaults:'Anzeigevorgaben der Tabelle',
  cell_column_table_default_number_format_unit:'Zelle → Spalte → Tabelle → Standard. Zahlenformat/Einheit/Übersetzung gelten nur für Entitätszellen; Ausrichtung für alle Werte. Templates und fester Text werden nicht umformatiert.',
  reset_table_defaults:'Tabellenvorgaben zurücksetzen',
  already_stored_cell_or_column_values_including:'Bereits gespeicherte Zell-/Spaltenwerte, auch ältere align: left-Werte, bleiben eigene Ausnahmen. Zum Folgen der Vorgaben gezielt auf Übernehmen zurücksetzen.',
  display_defaults_of_this_column:'Anzeigevorgaben dieser Spalte',
  reset_column_defaults:'Spaltenvorgaben zurücksetzen',
  display_defaults_of_this_column_2:'Anzeigevorgaben dieser Spalte — {info}',
  n_own:'{n} eigene',
  table_defaults_inherited:'Tabellenvorgaben übernommen',
  theme_tint:'Theme-Tönung',
  transparent:'Transparent',
  custom_color:'Eigene Farbe',
  theme_accent_color_as_a_tint_only:'Theme-Akzentfarbe als Tönung. Nur der Hintergrund wird transparent. Auf Kontrast achten.',
  background_color:'Hintergrundfarbe',
  opacity:'{title}: Deckkraft',
  background_opacity:'Deckkraft des Hintergrunds (%)',
  background_opacity_2:'{title}: Deckkraft des Hintergrunds (%)',
  automatic_2:'Automatisch: {opacity} %',
  opacity_hint:'0 % transparent; 100 % volle Ausgangsfarbe. Standard {opacity} %.',
  restore_default:'Standard wiederherstellen',
  the_own_rules_are_not_active:'Die eigenen Regeln sind nicht aktiv.',
  change_rules:'Regeln ändern',
  please_enter_an_icon_name_such_as_2:'Bitte einen Icon-Namen wie mdi:weather-windy eingeben.',
  icon_optional:'Icon (optional)',
  no_icon_status_dot:'Kein Icon (Statuspunkt)',
  icon_suggestions_while_typing_with_a_preview:'Icon-Vorschläge beim Tippen, Vorschau daneben. Der vollständige HA-Icon-Selektor ist hier nicht geladen; andere installierte Icon-Namen können manuell eingegeben werden.',
  color:'Farbe',
  empty_neutral_theme:'Leer = neutral / Theme',
  invalid_css_color_2:'Ungültige CSS-Farbe.',
  neutral:'Neutral',
  rules_of_this_cell:'Regeln dieser Zelle',
  own_rules:'Eigene Regeln',
  change_rule_inheritance:'Regelübernahme ändern',
  the_column_rules_apply_own_cell_rules:'Die Spaltenregeln gelten. Eigene Zellregeln ersetzen diese vollständig.',
  the_column_rules_are_explicitly_switched_off:'Spaltenregeln sind für diese Zelle ausdrücklich ausgeschaltet.',
  enable_rules:'Regeln aktivieren',
  no_own_rules_yet_enabling_creates_an:'Noch keine eigenen Regeln. Aktivieren legt eine bearbeitbare Regelkonfiguration an.',
  rule_type:'Regeltyp',
  states:'Zustände',
  measurement_ranges:'Messwertbereiche',
  apply_rule_color_to:'Regelfarbe anwenden auf',
  icon_status_dot:'Icon / Statuspunkt',
  cell_background:'Zellhintergrund',
  rule_background_opacity:'Deckkraft des Regelhintergrunds (%)',
  automatic_20:'Automatisch: 20 %',
  rules_compare_the_raw_value_before_translation:'Regeln vergleichen den Rohwert vor Übersetzung/Rundung. Leere Farbe bedeutet keine Regelfarbe; normale Theme-/Zeilenfüllungen bleiben bestehen. Ein Regelhintergrund hat bei positiver Deckkraft Vorrang vor der A-/B-Füllung. Für Hintergründe auf Textkontrast achten.',
  select_a_state_or_enter_your_own:'Zustand auswählen oder eigenen Zustandswert eingeben.',
  suggestions_may_be_incomplete_your_own_state:'Vorschläge sind möglicherweise unvollständig; eigene Zustandswerte sind möglich.',
  exactly_one_base_range_the_highest_matching:'Genau ein Grundbereich. Die höchste passende Untergrenze gilt einschließlich. Templates müssen reine Zahlen liefern.',
  state_rule:'Zustandsregel {n}',
  base_range:'Grundbereich',
  from_value:'Ab Wert {above}',
  state:'Zustand',
  all_values_below_the_first_limit:'Alle Werte unterhalb der ersten Grenze',
  from_value_inclusive:'Ab Wert (einschließlich)',
  please_enter_a_finite_number:'Bitte eine endliche Zahl eingeben.',
  remove_state_rule:'Zustandsregel entfernen',
  remove_range:'Bereich entfernen',
  add_state_rule:'+ Zustandsregel hinzufügen',
  add_range:'+ Bereich hinzufügen',
  remove_column_rules:'Spaltenregeln entfernen',
  editor_intro:'Version {version}. Gültige Änderungen aktualisieren die Vorschau; dauerhaft über Home Assistant speichern. Vor Tests das Dashboard sichern.',
  title:'Titel',
  an_empty_title_hides_the_title_row:'Ein leerer Titel blendet die Titelzeile aus.',
  data_rows:'Datenzeilen',
  value_columns:'Wertspalten',
  the_row_heading_is_an_additional_column:'Die Zeilenüberschrift ist eine zusätzliche Spalte. Verkleinern blendet gespeicherte Inhalte nur aus; Vergrößern stellt sie wieder her. Ausgeblendete Templates werden nicht abonniert.',
  show_row_headings:'Zeilenüberschriften anzeigen',
  show_column_headings:'Spaltenüberschriften anzeigen',
  heading_of_the_row_column:'Überschrift der Zeilen-Spalte',
  value_column:'Wertspalte {n}',
  label:'Beschriftung',
  content:'Inhalt',
  value_source:'Wertquelle',
  template_jinja:'Template (Jinja)',
  text_simple_markdown:'Text / einfaches Markdown',
  switching_the_source_keeps_inactive_entity_text:'Ein Quellenwechsel behält inaktive Entitäts-, Text- und Template-Eingaben. Nur die ausgewählte Quelle ist aktiv.',
  attribute_optional:'Attribut (optional)',
  custom_unit_optional:'Eigene Einheit (optional)',
  without_an_attribute_the_state_is_used:'Ohne Attribut gilt der Zustand. Attribute erhalten keine Zustandseinheit automatisch. Zahlen und Attributtexte werden nicht übersetzt. Antippen öffnet die Detailansicht.',
  jinja_template:'Jinja-Template',
  example_states_sensor_bath_humidity_evaluated_on:'Beispiel: {{ states(\'sensor.bad_feuchte\') }}. Serverseitige Auswertung. row.name, column.name, row_index, column_index (ab 1) und user sind verfügbar. Für Messwertregeln einen reinen Zahlenwert liefern. Fehler stehen an der Vorschauzelle.',
  text_markdown:'Text / Markdown',
  simple_markdown_bold_italic_code_links_no:'Einfaches Markdown: **fett**, *kursiv*, `Code`, Links. Kein Roh-HTML und keine Bilder. Regeln vergleichen den unformatierten Quelltext.',
  display_of_this_cell:'Anzeigevorgaben dieser Zelle',
  remove_own_display_defaults:'Eigene Anzeigevorgaben entfernen',
  source_attribute_custom_unit_text_text_template:'Quelle, Attribut, eigener Einheitentext, Text, Template und Regeln bleiben erhalten. Nur die vier Anzeige-Ausnahmen werden entfernt.',
  defaults_for_column:'Spalte: {name}',
  clear_this_cell_completely:'Diese Zelle vollständig leeren',
  appearance:'Darstellung',
  font_size_px:'Schriftgröße (px)',
  show_table_lines:'Tabellenlinien anzeigen',
  heading_backgrounds:'Hintergründe der Überschriften',
  alternating_row_backgrounds:'Abwechselnde Zeilenhintergründe',
  enable_alternating_row_backgrounds:'Abwechselnde Zeilenhintergründe aktivieren',
  background_a_rows_1_3_5:'Hintergrund A – Zeilen 1, 3, 5 …',
  background_b_rows_2_4_6:'Hintergrund B – Zeilen 2, 4, 6 …',
  default_14_px_font_row_spacing_and:'Standard: 14 px Schrift. Breite und Zeilenabstand stehen unter Layout. Breite Tabellen scrollen horizontal. Transparente fixierte Überschriften können darunterliegende Werte durchscheinen lassen; gegebenenfalls Deckkraft erhöhen oder Fixierung ausschalten.',
  card_name:'SHFD Markdown-Tabelle',
  card_description:'Tabelle mit Entitäten, Templates, Matrix, Vorgaben, Farben und Icons.',
  picker_description:'Tabellen mit Entitäten, Templates, Farben und Icons. Vorschau mit statischen Beispieldaten.',
  sample_title:'Beispieltabelle',
  sample_row_header:'Raum',
  sample_temperature:'Temperatur',
  sample_status:'Status',
  sample_closed:'Zu',
  sample_open:'Offen',
  sample_living_room:'Wohnen',
  sample_bathroom:'Bad',
  sample_temp_living:'21,0 °C',
  sample_temp_bath:'22,4 °C',
  font_and_lines:'Schrift und Linien',
  width_and_text_display:'Breite und Textdarstellung',
  width_of_value_columns_is_set_per_column:'Breite und Textdarstellung der Wertspalten stehen unter Zellen, im Bereich der jeweiligen Spalte.',
  names_of_columns:'Namen der Spalten',
  names_of_rows:'Namen der Zeilen',
  column_heading_background:'Hintergrund der Spaltenüberschrift',
  row_heading_background:'Hintergrund der Zeilenüberschrift',
  colors_and_icons:'Farben und Icons',
  rules_apply_to:'Regeln gelten für'
 },
 en:{
  must_be_a_whole_number_between_and:'must be a whole number between {min} and {max}.',
  must_be_text:'must be text.',
  must_be_true_or_false:'must be true or false.',
  transfer_cancelled:'Transfer cancelled.',
  config_changed_reselect_targets:'Configuration changed. Select the targets again.',
  min_one_data_row:'At least one visible data row must remain.',
  min_one_value_column:'At least one visible value column must remain.',
  must_be_an_object:'must be an object.',
  allowed_values_are_left_center_and_right:'allowed values are left, center and right.',
  allowed_values_are_normal_nowrap_and_truncate:'allowed values are normal, nowrap and truncate.',
  cell:'Cell',
  column:'Column',
  table:'Table',
  default:'Default',
  background:'Background',
  unknown_option:'unknown option.',
  allowed_values_are_theme_transparent_and_custom:'allowed values are theme, transparent and custom.',
  please_enter_a_valid_css_color:'please enter a valid CSS color.',
  required_for_a_custom_color:'required for a custom color.',
  allowed_values_are_states_and_ranges:'allowed values are states and ranges.',
  unknown_display_target:'unknown display target.',
  invalid_css_color:'invalid CSS color.',
  please_enter_an_icon_name_such_as:'please enter an icon name such as mdi:weather-windy, or leave it empty.',
  must_be_a_list_with_at_most:'must be a list with at most {MAX_RULES} rules.',
  a_non_empty_raw_state_is_required:'a non-empty raw state is required.',
  this_state_already_exists:'this state already exists.',
  a_base_range_with_above_null_is:'a base range with above: null is required.',
  must_be_a_list_with_at_most_2:'must be a list with at most {MAX_RULES} ranges.',
  a_finite_number_or_null_for_the:'a finite number, or null for the base range, is required.',
  this_lower_limit_already_exists:'this lower limit already exists.',
  exactly_one_base_range_above_null_is:'exactly one base range (above: null) is required.',
  must_be_a_cell_configuration_or_text:'must be a cell configuration or text.',
  allowed_values_are_entity_template_and_text:'allowed values are entity, template and text.',
  please_enter_a_complete_entity_id:'please enter a complete entity ID.',
  unknown_layout_option:'unknown layout option.',
  allowed_values_are_single_and_multi:'allowed values are single and multi.',
  allowed_values_are_compact_normal_and_airy:'allowed values are compact, normal and airy.',
  row_heading:'Row heading',
  column_2:'Column {n}',
  configuration:'Configuration',
  must_be_a_list:'must be a list.',
  at_most_stored_columns:'at most {MAX_COLS} stored columns.',
  at_most_stored_rows:'at most {MAX_ROWS} stored rows.',
  row:'Row',
  unknown_default:'unknown default.',
  must_be_an_object_or_a_column:'must be an object or a column title.',
  row_2:'Row {n}',
  too_many_cells:'too many cells.',
  allowed_values_are_odd_and_even:'allowed values are odd and even.',
  templates:'Templates',
  at_most_active_template_cells:'at most {MAX_TEMPLATES} active template cells.',
  no_entity_selected:'No entity selected',
  not_found:'Not found',
  unknown:'Unknown',
  unavailable:'Unavailable',
  attribute:' · Attribute: {attribute}',
  column_1:'Column 1',
  column_2_2:'Column 2',
  column_3:'Column 3',
  row_1:'Row 1',
  row_2_2:'Row 2',
  unexpected_response_from_the_template_connection:'Unexpected response from the template connection.',
  template_error:'Template error',
  template_connection_missing:'Template connection missing',
  entity:'Entity',
  template:'Template',
  text:'Text',
  empty:'Empty',
  not_configured_yet:'Not configured yet',
  translation_on:' · translation on',
  configuration_updated_history_reset:'Configuration updated; history reset.',
  change:'Change {title}',
  automatic:'Automatic',
  please_enter_a_whole_number_between_and:'Please enter a whole number between {min} and {max}.',
  change_setting:'Change setting',
  the_change_was_applied_but_the_preview:'The change was applied, but the preview could not be notified.',
  the_change_was_applied_but_the_editor:'The change was applied, but the editor could not be fully updated.',
  shfd_table_card:'SHFD table card:',
  please_reopen_the_editor:'{message} Please reopen the editor.',
  change_history:'Change history',
  undo:'Undo',
  redo:'Redo',
  the_history_no_longer_matches_the_configuration:'The history no longer matches the configuration.',
  redone:'Redone: ',
  undone:'Undone: ',
  copied:'{kind} copied: {description}',
  no_matching_source_in_the_clipboard:'No matching source in the clipboard.',
  source_and_target_are_identical_nothing_changed:'Source and target are identical. Nothing changed.',
  target_is_occupied_confirm_or_cancel_the:'Target is occupied: confirm or cancel the paste.',
  paste:'Paste {kind}',
  selection_or_configuration_changed_please_paste_again:'Selection or configuration changed. Please paste again.',
  at_most_stored_rows_including_hidden_content:'At most {MAX_ROWS} stored rows, including hidden content.',
  copy:'{name} (copy)',
  duplicate_row:'Duplicate row',
  at_most_stored_columns_or_cell_positions:'At most {MAX_COLS} stored columns or cell positions.',
  duplicate_column:'Duplicate column',
  move_row:'Move row',
  move_column:'Move column',
  at_least_one_row_and_one_column:'At least one row and one column must remain.',
  delete_not_executed_yet_please_confirm_or:'Delete not executed yet. Please confirm or cancel.',
  selection_or_configuration_changed_please_delete_again:'Selection or configuration changed. Please delete again.',
  the_last_row_or_column_cannot_be:'The last row or column cannot be deleted.',
  delete_row:'Delete row: {name}',
  delete_column:'Delete column: {name}',
  internal_clipboard:'Internal clipboard: {kind} — {description}',
  the_internal_clipboard_is_empty:'The internal clipboard is empty.',
  target:'Target: {from} → {to}',
  undo_2:'Undo: {label}',
  no_change:'No change',
  redo_2:'Redo: {label}',
  remove_row:'Remove row',
  remove_column_from_all_stored_rows:'Remove column from all stored rows',
  paste_source_here_target_values_are_overwritten:'Paste source “{description}” here? Target values are overwritten, including hidden values within the copied range. Undo is possible.',
  really_delete_the_related_hidden_values_stored:'Really delete {target} “{name}”? The related hidden values ({affected} stored {unit}) are removed as well. Other content moves together. Undo is possible in this session.',
  cells:'Cells',
  rows:'Rows',
  copy_arrange_and_delete:'Copy, arrange and delete',
  copy_2:'Copy {title}',
  row_up:'Row up',
  row_down:'Row down',
  delete_row_2:'Delete row',
  column_left:'Column left',
  column_right:'Column right',
  delete_column_2:'Delete column',
  confirm_paste:'Confirm paste',
  cancel:'Cancel',
  paste_cancelled:'Paste cancelled.',
  confirm_delete:'Confirm delete',
  cancel_delete:'Cancel delete',
  delete_cancelled:'Delete cancelled.',
  copying_works_only_inside_the_editor_not:'Copying works only inside the editor, not through the system clipboard. Rows and columns are copied by position. Undo and redo: 20 steps. Shrinking only hides data, deleting removes it.',
  no_heading:'No heading',
  this_cell_has_no_active_rules_with:'This cell has no active rules with content.',
  rules_copied_now_select_the_target_cells:'Rules copied. Now select the target cells.',
  target_mode_tap_cells_to_mark_them:'Target mode: tap cells to mark them. Nothing changed yet.',
  at_most_500_targets_per_run_the:'At most 500 targets per run. The oversized selection was not applied.',
  target_cells_marked_nothing_changed_yet:'{size} target cells marked. Nothing changed yet.',
  copy_rules_first:'Copy rules first.',
  select_at_least_one_target_cell:'Select at least one target cell.',
  at_most_500_targets_per_run:'At most 500 targets per run.',
  a_target_position_is_no_longer_visible:'A target position is no longer visible.',
  unit_no_conversion:'Unit {from} → {to}; no conversion',
  target_offers_state_options:'Target offers state options',
  raw_value_is_not_a_plain_number:'Raw value is not a plain number',
  measurement_type_cannot_be_checked_right_now:'Measurement type cannot be checked right now',
  not_in_the_available_options:'Not in the available options: {options}{more}',
  please_check_scope_and_notes:'Please check scope and notes.',
  all_targets_already_have_the_same_own:'All targets already have the same own rules. Nothing changed.',
  configuration_selection_or_check_notes_changed_please:'Configuration, selection or check notes changed. Please check again.',
  rules_transferred_to_cells:'Rules transferred to {length} cells',
  cells_formatted_content_and_display_defaults_are:'{length} cells formatted. Content and display defaults are kept.',
  marked_as_rule_target:'; marked as rule target',
  mark_as_rule_target:'; mark as rule target',
  copied_rule_source:'Copied rule source: {description}',
  no_rules_copied_yet:'No rules copied yet.',
  target_mode_active_tapping_marks_the_cell:'Target mode active: tapping marks the cell instead of editing it.',
  normal_editing_mode:'Normal editing mode',
  target_cells_marked:'{size} target cells marked.',
  change_cells_already_identical_own_rule_sets:'Change {length} cells; {identical} already identical. {own} own rule sets are replaced, including {off} switched off. All changed targets get independent copies of the rules.',
  more_targets_with_notes:'{n} more targets with notes.',
  apply_rules_to_cells:'Apply rules to {length} cells',
  transfer_rules_to_other_cells:'Transfer rules to other cells',
  copy_effective_rules:'Copy effective rules',
  select_target_cells:'Select target cells',
  mark_this_row:'Mark this row',
  mark_this_column:'Mark this column',
  mark_all_visible_cells:'Mark all visible cells',
  clear_selection:'Clear selection',
  review_transfer:'Review transfer',
  confirm_rule_transfer:'Confirm rule transfer',
  apply_rules:'Apply rules',
  change_selection:'Change selection',
  only_rules_are_copied_existing_rules_of:'Only rules are copied. Existing rules of the targets are replaced. Undo restores the previous state.',
  at_most_500_visible_targets_per_run:'At most 500 visible targets per run. Copies do not follow later changes to the source.',
  this_cell_is_outside_the_visible_table:'This cell is outside the visible table.',
  target_selection_ended_because_a_cell_is:'Target selection ended because a cell is being edited.',
  pending_action_cancelled_because_the_selection_changed:'Pending action cancelled because the selection changed.',
  translation:'\nTranslation: {state} ({origin})',
  on_inline:'on',
  off_inline:'off',
  row_column:'Row {row_n}, {row}; column {col_n}, {column}; {kind}{empty}{selected}',
  still_empty:' still empty',
  selected_suffix:'; selected',
  row_column_2:'Row / column',
  e_entity_t_template_text_fixed_text:'E = entity · T = template · Text = fixed text · Empty = not configured.',
  cell_selection:'Cell selection',
  tab_and_arrow_keys_select_cells_home:'Tab and arrow keys select cells. Home/End: row; Ctrl/⌘ + Home/End: matrix. Selection lists remain available.',
  left:'Left',
  centered:'Centered',
  right:'Right',
  automatic_number_formatting:'Automatic number formatting',
  decimal_place:'Decimal place',
  decimal_places:'Decimal places',
  on:'On',
  off:'Off',
  use_default:'Use default',
  show_unit:'Show unit',
  translate_entity_state:'Translate entity state',
  alignment:'Alignment',
  current:'{prefix} — current: {value}',
  own_value:'Own value: ',
  inherited:'Inherited: ',
  current_2:'{prefix} — current: {value}{origin}',
  table_layout:'Layout',
  text_display:'Text display',
  single_line:'Single line',
  multiple_lines:'Multiple lines',
  change_text_display:'Change text display',
  row_spacing:'Row spacing',
  compact:'Compact',
  normal:'Normal',
  airy:'Airy',
  change_row_spacing:'Change row spacing',
  width_and_text_display_apply_to_the:'Width and text display apply to the whole column, including the heading. Automatic widths follow the visible content. Fixed widths are not squeezed; if space is short, the table scrolls horizontally.',
  this_column_is_hidden_its_settings_stay:'This column is hidden. Its settings stay saved.',
  width:'Width',
  fixed_px:'Fixed (px)',
  change_column_width:'Change column width',
  width_px:'Width (px)',
  change_column_text_display:'Change column text display',
  single_line_truncated_with_when_space_is:'Single line: truncated with … when space is short, full text as tooltip. Multiple lines: wraps preferably at word boundaries; overly long words are broken inside the word if needed. Row height adjusts automatically.',
  scrolling:'Scrolling',
  maximum_table_height_px:'Maximum table height (px)',
  keep_headings_fixed_while_scrolling:'Keep headings fixed while scrolling',
  reset_layout:'Reset layout',
  reset_table_layout:'Reset table layout',
  resetting_affects_widths_text_display_and_row:'Resetting affects widths, text display and row spacing, including stored hidden columns. Content, rules, alignment and scroll settings are kept. Undo is possible.',
  shared_display_defaults:'Display defaults of the table',
  cell_column_table_default_number_format_unit:'Cell → column → table → default. Number format, unit and translation apply to entity cells only; alignment applies to all values. Templates and fixed text are not reformatted.',
  reset_table_defaults:'Reset table defaults',
  already_stored_cell_or_column_values_including:'Already stored cell or column values, including older align: left values, remain own exceptions. To follow the defaults, reset them to Use default.',
  display_defaults_of_this_column:'Display defaults of this column',
  reset_column_defaults:'Reset column defaults',
  display_defaults_of_this_column_2:'Display defaults of this column — {info}',
  n_own:'{n} own',
  table_defaults_inherited:'Table defaults inherited',
  theme_tint:'Theme tint',
  transparent:'Transparent',
  custom_color:'Custom color',
  theme_accent_color_as_a_tint_only:'Theme accent color as a tint. Only the background becomes transparent. Watch the contrast.',
  background_color:'Background color',
  opacity:'{title}: opacity',
  background_opacity:'Background opacity (%)',
  background_opacity_2:'{title}: background opacity (%)',
  automatic_2:'Automatic: {opacity} %',
  opacity_hint:'0 % transparent; 100 % full base color. Default {opacity} %.',
  restore_default:'Restore default',
  the_own_rules_are_not_active:'The own rules are not active.',
  change_rules:'Change rules',
  please_enter_an_icon_name_such_as_2:'Please enter an icon name such as mdi:weather-windy.',
  icon_optional:'Icon (optional)',
  no_icon_status_dot:'No icon (status dot)',
  icon_suggestions_while_typing_with_a_preview:'Icon suggestions while typing, with a preview next to them. The full HA icon picker is not loaded here; other installed icon names can be entered manually.',
  color:'Color',
  empty_neutral_theme:'Empty = neutral / theme',
  invalid_css_color_2:'Invalid CSS color.',
  neutral:'Neutral',
  rules_of_this_cell:'Rules of this cell',
  own_rules:'Own rules',
  change_rule_inheritance:'Change rule inheritance',
  the_column_rules_apply_own_cell_rules:'The column rules apply. Own cell rules replace them completely.',
  the_column_rules_are_explicitly_switched_off:'The column rules are explicitly switched off for this cell.',
  enable_rules:'Enable rules',
  no_own_rules_yet_enabling_creates_an:'No own rules yet. Enabling creates an editable rule configuration.',
  rule_type:'Rule type',
  states:'States',
  measurement_ranges:'Measurement ranges',
  apply_rule_color_to:'Apply rule color to',
  icon_status_dot:'Icon / status dot',
  cell_background:'Cell background',
  rule_background_opacity:'Rule background opacity (%)',
  automatic_20:'Automatic: 20 %',
  rules_compare_the_raw_value_before_translation:'Rules compare the raw value before translation and rounding. An empty color means no rule color; normal theme and row fills remain. A rule background with positive opacity takes precedence over the A/B fill. Watch the text contrast on backgrounds.',
  select_a_state_or_enter_your_own:'Select a state or enter your own state value.',
  suggestions_may_be_incomplete_your_own_state:'Suggestions may be incomplete; your own state values are possible.',
  exactly_one_base_range_the_highest_matching:'Exactly one base range. The highest matching lower limit applies, inclusive. Templates must return plain numbers.',
  state_rule:'State rule {n}',
  base_range:'Base range',
  from_value:'From value {above}',
  state:'State',
  all_values_below_the_first_limit:'All values below the first limit',
  from_value_inclusive:'From value (inclusive)',
  please_enter_a_finite_number:'Please enter a finite number.',
  remove_state_rule:'Remove state rule',
  remove_range:'Remove range',
  add_state_rule:'+ Add state rule',
  add_range:'+ Add range',
  remove_column_rules:'Remove column rules',
  editor_intro:'Version {version}. Valid changes update the preview; save permanently through Home Assistant. Back up the dashboard before testing.',
  title:'Title',
  an_empty_title_hides_the_title_row:'An empty title hides the title row.',
  data_rows:'Data rows',
  value_columns:'Value columns',
  the_row_heading_is_an_additional_column:'The row heading is an additional column. Shrinking only hides stored content; enlarging restores it. Hidden templates are not subscribed.',
  show_row_headings:'Show row headings',
  show_column_headings:'Show column headings',
  heading_of_the_row_column:'Heading of the row column',
  value_column:'Value column {n}',
  label:'Label',
  content:'Content',
  value_source:'Value source',
  template_jinja:'Template (Jinja)',
  text_simple_markdown:'Text / simple Markdown',
  switching_the_source_keeps_inactive_entity_text:'Switching the source keeps inactive entity, text and template inputs. Only the selected source is active.',
  attribute_optional:'Attribute (optional)',
  custom_unit_optional:'Custom unit (optional)',
  without_an_attribute_the_state_is_used:'Without an attribute, the state is used. Attributes do not get a state unit automatically. Numbers and attribute texts are not translated. Tapping opens the details view.',
  jinja_template:'Jinja template',
  example_states_sensor_bath_humidity_evaluated_on:'Example: {{ states(\'sensor.bath_humidity\') }}. Evaluated on the server. row.name, column.name, row_index, column_index (from 1) and user are available. For measurement rules, return a plain number. Errors appear in the preview cell.',
  text_markdown:'Text / Markdown',
  simple_markdown_bold_italic_code_links_no:'Simple Markdown: **bold**, *italic*, `code`, links. No raw HTML and no images. Rules compare the unformatted source text.',
  display_of_this_cell:'Display defaults of this cell',
  remove_own_display_defaults:'Remove own display defaults',
  source_attribute_custom_unit_text_text_template:'Source, attribute, custom unit text, text, template and rules are kept. Only the four display exceptions are removed.',
  defaults_for_column:'Column: {name}',
  clear_this_cell_completely:'Clear this cell completely',
  appearance:'Appearance',
  font_size_px:'Font size (px)',
  show_table_lines:'Show table lines',
  heading_backgrounds:'Heading backgrounds',
  alternating_row_backgrounds:'Alternating row backgrounds',
  enable_alternating_row_backgrounds:'Enable alternating row backgrounds',
  background_a_rows_1_3_5:'Background A – rows 1, 3, 5 …',
  background_b_rows_2_4_6:'Background B – rows 2, 4, 6 …',
  default_14_px_font_row_spacing_and:'Default: 14 px font. Width and row spacing are under Layout. Wide tables scroll horizontally. Transparent fixed headings can let values underneath show through; raise the opacity or turn off fixing if needed.',
  card_name:'SHFD Markdown Table',
  card_description:'Table with entities, templates, matrix, defaults, colors and icons.',
  picker_description:'Tables with entities, templates, colors and icons. Preview with static sample data.',
  sample_title:'Sample table',
  sample_row_header:'Room',
  sample_temperature:'Temperature',
  sample_status:'Status',
  sample_closed:'Closed',
  sample_open:'Open',
  sample_living_room:'Living room',
  sample_bathroom:'Bathroom',
  sample_temp_living:'21.0 °C',
  sample_temp_bath:'22.4 °C',
  font_and_lines:'Font and lines',
  width_and_text_display:'Width and text display',
  width_of_value_columns_is_set_per_column:'Width and text display of value columns are set under Cells, in the column section.',
  names_of_columns:'Names of columns',
  names_of_rows:'Names of rows',
  column_heading_background:'Column heading background',
  row_heading_background:'Row heading background',
  colors_and_icons:'Colors and icons',
  rules_apply_to:'Rules apply to'
 }
};
let LANG=null;
const langOf=h=>{const l=h?.locale?.language??h?.language;return typeof l==='string'&&l?l.toLowerCase():null;};
const langChain=()=>{const l=LANG??langOf(document.querySelector('home-assistant')?.hass)??'en';return[l,l.split('-')[0],'en','de'];};
const setLang=h=>{const l=langOf(h);if(!l||l===LANG)return false;LANG=l;return true;};
const tx=(key,p)=>{let s;for(const l of langChain()){s=I18N[l]?.[key];if(s!==undefined)break;}s??=key;return p?s.replace(/\{(\w+)\}/g,(m,k)=>Object.hasOwn(p,k)?String(p[k]):m):s;};
class SHFDMarkdownTableCard extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._subs=new Map();this._connected=false;this._renderQueued=false;}
 static text(key,p){return tx(key,p);}
 static getConfigElement(){return document.createElement(EDITOR);}
 static getStubConfig(){return{type:'custom:'+TAG,title:tx('table'),row_header:tx('row'),row_count:2,column_count:3,columns:[{name:tx('column_1')},{name:tx('column_2_2')},{name:tx('column_3')}],rows:[{name:tx('row_1'),cells:[emptyCell(),emptyCell(),emptyCell()]},{name:tx('row_2_2'),cells:[emptyCell(),emptyCell(),emptyCell()]}]};}
 setConfig(c){this._raw=c;this._config=normalize(c);this._ids=this._entityIds();this._syncTemplates();this._render();}
 set hass(v){const old=this._hass,changed=this._connection!==v?.connection;this._hass=v;const langChanged=setLang(v);if(langChanged&&this._raw){this._config=normalize(this._raw);this._ids=this._entityIds();}if(changed){this._stopAll();this._connection=v?.connection;}this._syncTemplates();if(!this._config)return;const ids=this._ids;if(!old||changed||langChanged||old.locale!==v?.locale||old.themes!==v?.themes||old.localize!==v?.localize||old.formatEntityState!==v?.formatEntityState||ids.some(id=>old.states?.[id]!==v?.states?.[id]))this._queueRender();}
 get hass(){return this._hass;}connectedCallback(){this._connected=true;this._syncTemplates();this._queueRender();if(typeof ResizeObserver==='function'&&!this._layoutObserver){this._layoutObserver=new ResizeObserver(entries=>{const w=Math.round(entries[0]?.contentRect.width||0);if(w>0&&w!==this._observedLayoutWidth){this._observedLayoutWidth=w;this._queueRender();}});this._layoutObserver.observe(this);}}disconnectedCallback(){this._connected=false;this._stopAll();this._layoutObserver?.disconnect();this._layoutObserver=null;this._observedLayoutWidth=null;}
 _entityIds(){const c=this._config,ids=new Set();for(const row of c.rows.slice(0,c.row_count))for(const cell of row.cells.slice(0,c.column_count))if(cell.type==='entity'&&cell.entity)ids.add(cell.entity);return[...ids];}
 getCardSize(){return Math.max(1,Math.ceil(((this._config?.row_count||1)*36+(this._config?.title?50:0))/50));}
 _unsubscribe(fn){if(typeof fn!=='function')return;try{Promise.resolve(fn()).catch(()=>{});}catch{}}_stop(e){e.active=false;if(e.unsubscribe){this._unsubscribe(e.unsubscribe);e.unsubscribe=null;}}_stopAll(){for(const e of this._subs.values())this._stop(e);this._subs.clear();}
 _descriptors(){const out=[];if(!this._config)return out;for(let r=0;r<this._config.row_count;r++)for(let c=0;c<this._config.column_count;c++){const cell=this._config.rows[r].cells[c];if(cell.type!=='template'||!cell.template?.trim())continue;const variables={row:{name:this._config.rows[r].name,index:r+1},column:{name:this._config.columns[c].name,index:c+1},row_index:r+1,column_index:c+1,user:this._hass?.user?.name||''};out.push({key:r+':'+c,template:cell.template,variables,signature:JSON.stringify([cell.template,variables])});}return out;}
 _syncTemplates(){if(!this._connected||!this._config)return;const list=this._descriptors(),wanted=new Map(list.map(d=>[d.key,d]));for(const[k,e]of this._subs)if(!wanted.has(k)||wanted.get(k).signature!==e.signature){this._stop(e);this._subs.delete(k);}if(typeof this._connection?.subscribeMessage!=='function')return;for(const d of list)if(!this._subs.has(d.key)){const e={signature:d.signature,active:true,ready:false,value:'',error:'',unsubscribe:null};this._subs.set(d.key,e);this._startTemplate(d,e,this._connection);}}
 async _startTemplate(d,e,connection){try{const unsub=await connection.subscribeMessage(m=>{if(!e.active||!this._connected||connection!==this._connection)return;if(m?.error)e.error=m.error.message||String(m.error);else if(m&&Object.prototype.hasOwnProperty.call(m,'result')){e.value=scalarText(m.result);e.ready=true;e.error='';}else e.error=tx('unexpected_response_from_the_template_connection');this._queueRender();},{type:'render_template',template:d.template,variables:d.variables});if(!e.active||!this._connected||connection!==this._connection)this._unsubscribe(unsub);else e.unsubscribe=unsub;}catch(error){if(e.active&&this._connected&&connection===this._connection){e.error=error?.message||String(error);this._queueRender();}}}
 _queueRender(){if(this._renderQueued)return;this._renderQueued=true;Promise.resolve().then(()=>{this._renderQueued=false;if(this._connected)this._render();});}
 _cell(r,c){const cell=effectiveCell(this._config,r,c),td=node('td');td.style.textAlign=cell.align;const entry=this._subs.get(r+':'+c),rules=effectiveRules(this._config,r,c),match=matchRule(rules,rawRuleValue(this._config,r,c,this._hass,entry));let host=td;
 if(cell.type==='entity'){const v=entityValue(this._hass,cell);host=node(v.entity?'button':'span',v.entity?'entity':'');host.title=v.hint||'';if(v.warning)td.className='cell-warning';if(v.entity){host.type='button';host.setAttribute('aria-label',this._config.rows[r].name+', '+this._config.columns[c].name+': '+v.text);host.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:v.entity},bubbles:true,composed:true}));}host.append(node('span','cell-text',v.text));td.append(host);}else{host=node('div');td.append(host);const text=node('span','cell-text');host.append(text);if(cell.type==='template'){if(!cell.template?.trim())text.textContent='–';else if(entry?.ready)inlineMarkdown(text,entry.value);else text.textContent=entry?.error?tx('template_error'):typeof this._connection?.subscribeMessage==='function'?'…':tx('template_connection_missing');if(entry?.error){td.title=entry.error;td.append(node('small','template-note','⚠ '+entry.error));}}else inlineMarkdown(text,cell.text||'–');}
 if(match){const {color='',icon=''}=match.entry;if(match.targets.text&&color)td.style.color=color;if(match.targets.background&&color&&match.opacity>0)td.style.background=backgroundFill({mode:'custom',color,opacity:match.opacity},BACKGROUND_DEFAULTS.even,v=>this._resolveBackgroundColor(v));if(match.targets.icon){const wrap=node('span','cell-content');wrap.style.justifyContent=cell.align==='right'?'flex-end':cell.align==='center'?'center':'flex-start';const marker=node(icon?'ha-icon':'span',icon?'rule-icon':'rule-dot');if(icon)marker.setAttribute('icon',icon);marker.setAttribute('aria-hidden','true');if(color)marker.style.color=color;wrap.append(marker);while(host.firstChild)wrap.append(host.firstChild);host.append(wrap);}}
 return td;}
 _resolveBackgroundColor(color){const p=node('span');p.style.color=color;p.style.display='none';this.shadowRoot.append(p);try{return typeof getComputedStyle==='function'?getComputedStyle(p).color:'';}finally{p.remove();}}

 _render(){
  if(!this._config)return;
  const cfg=this._config,old=this.shadowRoot.querySelector('.scroll'),left=old?.scrollLeft||0,top=old?.scrollTop||0,card=node('ha-card'),a=cfg.appearance||{},columns=layoutColumns(cfg),cellsByColumn=columns.map(()=>[]);
  if(cfg.title.trim())card.append(node('h2','',cfg.title));
  const scroll=node('div','scroll');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label',cfg.title||tx('table'));if(a.max_height!==undefined)scroll.style.maxHeight=a.max_height+'px';
  const table=node('table');table.className=['layout-table',cfg.show_row_headers?'row-headers':'',a.striped!==false?'striped':'',a.grid!==false?'grid':'',a.sticky_headers!==false?'sticky':''].filter(Boolean).join(' ');
  table.style.setProperty('--table-font',(a.font_size??14)+'px');table.style.setProperty('--cell-padding',LAYOUT_SPACING[layoutSpacing(cfg)]+'px 8px');
  for(const[v,raw,d]of [['--column-header-bg',a.column_header_background,BACKGROUND_DEFAULTS.column],['--row-header-bg',a.row_header_background,BACKGROUND_DEFAULTS.row],['--row-odd-bg',a.row_backgrounds?.odd,BACKGROUND_DEFAULTS.odd],['--row-even-bg',a.row_backgrounds?.even,BACKGROUND_DEFAULTS.even]])table.style.setProperty(v,backgroundFill(raw,d,x=>this._resolveBackgroundColor(x)));
  const heading=(name,scope)=>{const th=node('th');th.scope=scope;th.append(node('span','layout-heading',name));return th;};
  if(cfg.show_column_headers){const head=node('thead'),tr=node('tr');columns.forEach((col,i)=>{const th=heading(col.name,'col');if(col.index!==null)th.style.textAlign=columnOptions(cfg,col.index).align;styleLayoutCell(th,col);cellsByColumn[i].push(th);tr.append(th);});head.append(tr);table.append(head);}
  const body=node('tbody');for(let r=0;r<cfg.row_count;r++){const tr=node('tr');columns.forEach((col,i)=>{const cell=col.index===null?heading(cfg.rows[r].name,'row'):this._cell(r,col.index);styleLayoutCell(cell,col);cellsByColumn[i].push(cell);tr.append(cell);});body.append(tr);}table.append(body);scroll.append(table);card.append(scroll);
  this.shadowRoot.replaceChildren(node('style','',CARD_STYLE+LAYOUT_STYLE),card);
  let family='sans-serif',available=scroll.clientWidth||this.clientWidth||0,context=null;const size=a.font_size??14;
  try{if(typeof getComputedStyle==='function'){family=getComputedStyle(this).fontFamily||family;const cs=getComputedStyle(scroll);available=Math.max(0,(scroll.clientWidth||available)-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0));}context=document.createElement('canvas').getContext?.('2d');}catch{}
  const natural=cellsByColumn.map(list=>{let width=64;for(const cell of list){const text=(cell.textContent||'').slice(0,4096),weight=cell.tagName==='TH'?'600':'400';if(context)context.font=weight+' '+size+'px '+family;const lines=text.split('\n').slice(0,100);let measured=0;for(const line of lines){const value=line.replace(/\s+/g,' ').slice(0,512);measured=Math.max(measured,context?context.measureText(value).width:value.length*size*0.6);}const marker=cell.querySelector('.rule-icon')?27:cell.querySelector('.rule-dot')?16:0;width=Math.max(width,measured+marker+20);}return width;});
  const widths=distributeLayout(columns,natural,available),group=node('colgroup');widths.forEach(w=>{const col=node('col');col.style.width=w+'px';group.append(col);});table.insertBefore(group,table.firstChild);table.style.width=widths.reduce((n,w)=>n+w,0)+'px';
  scroll.scrollLeft=left;scroll.scrollTop=top;
 }

}
function matrixSource(cell){const type=cell?.type||'text',configured=type==='entity'?!!cell.entity?.trim():type==='template'?!!cell.template?.trim():!!cell.text?.trim(),kind=type==='entity'?tx('entity'):type==='template'?tx('template'):tx('text'),badge=configured?(type==='entity'?'E':type==='template'?'T':tx('text')):tx('empty');let detail=configured?(type==='entity'?cell.entity:type==='template'?cell.template:cell.text):tx('not_configured_yet');detail=String(detail).replace(/\s+/g,' ').slice(0,160);if(type==='entity'&&cell.attribute)detail+=tx('attribute',{attribute:cell.attribute});if(type==='entity'&&cell.translate_state===true&&!cell.attribute)detail+=tx('translation_on');return{badge,kind,detail,configured};}

const EDITOR_STYLE=`
.matrix-cell[data-format-target=true]{box-shadow:inset 0 0 0 2px var(--primary-color)}.matrix-cell[data-format-source=true]{border-style:dashed;border-color:var(--warning-color,#d99b28)}.format-confirm{border:1px solid var(--warning-color,#d99b28);border-radius:8px;padding:12px;margin-top:12px}.format-confirm[hidden]{display:none}.format-confirm button{margin-right:8px}
:host{display:block;color:var(--primary-text-color)}*{box-sizing:border-box}details{border-bottom:1px solid var(--divider-color);padding:4px 0 12px;margin:8px 0}summary{cursor:pointer;font-weight:600;padding:10px 0;overflow-wrap:anywhere}label{display:block;font-size:14px;margin:12px 0}input,select,textarea{display:block;width:100%;padding:10px;margin-top:6px;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:7px;font:inherit}textarea{min-height:110px;resize:vertical;font-family:monospace;line-height:1.45}.help,.inheritance-note{color:var(--secondary-text-color);font-size:12px;line-height:1.5}.error{color:var(--error-color,#db4437);font-size:12px;line-height:1.5}.error[hidden]{display:none}.pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}.check{display:flex;align-items:center;gap:10px}.check input{width:18px;height:18px;flex:none;margin:0}fieldset{min-width:0;border:1px solid var(--divider-color);border-radius:8px;margin:12px 0;padding:12px}button{font:inherit;color:var(--primary-text-color);background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:6px;padding:8px 12px;cursor:pointer;margin-top:8px}.context{padding:10px;border-left:3px solid var(--primary-color);background:var(--secondary-background-color);line-height:1.5}.color-controls{display:grid;grid-template-columns:48px minmax(0,1fr);gap:8px;align-items:center}.color-controls input[type=color]{height:42px;padding:3px}.opacity-controls:disabled,.stripe-controls:disabled,.rule-controls:disabled{opacity:.5}input[type=range]{padding:0;accent-color:var(--primary-color)}
.matrix-scroll{overflow:auto;max-width:100%;max-height:340px;border:1px solid var(--divider-color);border-radius:8px;margin:10px 0;overscroll-behavior:contain}.editor-matrix{width:100%;border-collapse:separate;border-spacing:0;font-size:12px;line-height:1.4}.editor-matrix th,.editor-matrix td{padding:6px;border-right:1px solid var(--divider-color);border-bottom:1px solid var(--divider-color);text-align:center}.editor-matrix th{background:var(--secondary-background-color);font-weight:600;min-width:100px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.editor-matrix thead th{position:sticky;top:0;z-index:2}.editor-matrix tbody th{position:sticky;left:0;text-align:left;z-index:1;min-width:125px}.editor-matrix thead th:first-child{left:0;z-index:3}.editor-matrix tr>*:last-child{border-right:0}.editor-matrix tbody tr:last-child>*{border-bottom:0}.editor-matrix .matrix-cell{display:block;width:100%;min-width:64px;min-height:36px;margin:0;padding:7px 10px;border-radius:6px;font-size:12px;background:var(--card-background-color,var(--secondary-background-color))}.matrix-cell[data-source=empty]{color:var(--secondary-text-color)}.matrix-cell[aria-pressed=true]{border-color:var(--primary-color);outline:2px solid var(--primary-color);font-weight:700}.matrix-cell:focus-visible{outline:3px solid var(--primary-color);outline-offset:2px}.action-buttons{display:flex;flex-wrap:wrap;gap:8px}.action-buttons button:disabled{opacity:.45;cursor:default}.paste-confirm,.delete-confirm{padding:12px;border:1px solid var(--warning-color,#c89030);border-radius:8px;background:var(--secondary-background-color)}.delete-confirm{border-color:var(--error-color,#db4437)}.paste-confirm[hidden],.delete-confirm[hidden]{display:none}.paste-confirm button,.delete-confirm button{margin-right:8px}.destructive-action{color:var(--error-color,#db4437);border-color:var(--error-color,#db4437)}.icon-control{display:flex;align-items:center;gap:10px}.icon-control ha-icon{--mdc-icon-size:28px;flex:none}.icon-control input,.icon-control ha-selector,.icon-control ha-icon-picker{flex:1;min-width:0}.icon-control .rule-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--primary-text-color);flex:none}.rule-row{border:1px solid var(--divider-color);border-radius:8px;padding:10px;margin:10px 0}.rule-row .rule-heading{font-size:14px;font-weight:600}
`;
class SHFDMarkdownTableEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._open=new Set(['structure','cell','cell-matrix','cell-source']);this._selected={r:0,c:0};this._undoStack=[];this._redoStack=[];this._clipboard=null;this._pendingPaste=null;this._pendingDelete=null;this._inheritanceViews=[];this._ruleRefreshers=[];this._iconPickers=[];}
 setConfig(c){
  this._raw=c;const next=normalize(c);
  if(this._config&&configSignature(this._config)===configSignature(next))return;
  if(this._config){this._undoStack=[];this._redoStack=[];this._pendingPaste=null;this._pendingDelete=null;this._cancelFormat(tx('config_changed_reselect_targets'));this._actionMessage=tx('configuration_updated_history_reset');}
  this._config=next;this._technicalMessage='';this._updateEditor(true);
 }
 connectedCallback(){this._technicalMessage='';if(this._config)this._updateEditor(true);}disconnectedCallback(){this._undoStack=[];this._redoStack=[];this._clipboard=null;this._pendingPaste=null;this._pendingDelete=null;this._actionMessage='';this._actionError=false;this._formatTransfer=null;this._formatUI=null;}
 set hass(h){this._hass=h;if(setLang(h)&&this._config){if(this._raw)this._config=normalize(this._raw);this._render();}const list=this.shadowRoot.querySelector('#shfd-table-entities');if(list){const ids=Object.keys(h?.states||{}).sort(),sig=ids.join('\n');if(sig!==this._entitySignature||list!==this._entityList){list.replaceChildren(...ids.map(id=>{const o=node('option');o.value=id;return o;}));this._entitySignature=sig;this._entityList=list;}}for(const p of this._iconPickers||[])p.hass=h;for(const refresh of this._ruleRefreshers||[])refresh();}
 _panel(parent,key,title){const p=node('details');p.dataset.key=key;p.open=this._open.has(key);p.append(node('summary','',title));parent.append(p);return p;}
 _button(parent,label,fn){const b=node('button','',label);b.type='button';b.onclick=fn;parent.append(b);return b;}
 _error(input,note,message=''){input.setCustomValidity?.(message);input.setAttribute('aria-invalid',message?'true':'false');note.textContent=message;note.hidden=!message;}
 _text(parent,title,value,change,{multiline=false,live=false,entity=false}={}){const label=node('label','',title),input=node(multiline?'textarea':'input'),error=node('p','error');if(!multiline)input.type='text';input.value=value??'';error.hidden=true;error.setAttribute('role','status');label.append(input,error);parent.append(label);if(entity)input.setAttribute('list','shfd-table-entities');const mergeKey=live?'text-'+(this._historyControlId=(this._historyControlId||0)+1):null;const apply=()=>{const result=this._edit(next=>change(next,input.value),false,{label:tx('change',{title}),mergeKey});this._error(input,error,result===true?'':result);};input.onchange=apply;if(live)input.oninput=apply;return input;}
 _number(parent,title,value,min,max,change,{optional=false,rebuild=false,automatic=tx('automatic'),resetLabel=tx('automatic')}={}){const label=node('label','',title),input=node('input'),error=node('p','error');input.type='number';input.min=String(min);input.max=String(max);input.step='1';input.value=value??'';input.placeholder=optional?automatic:'';error.hidden=true;label.append(input,error);parent.append(label);input.onchange=()=>{const raw=input.value.trim(),n=raw===''&&optional?undefined:raw===''?NaN:Number(raw);if(input.validity.badInput||n!==undefined&&(!Number.isInteger(n)||n<min||n>max)){this._error(input,error,tx('please_enter_a_whole_number_between_and',{min,max}));return;}const result=this._edit(next=>change(next,n),rebuild,{label:tx('change',{title})});this._error(input,error,result===true?'':result);};if(optional)this._button(label,resetLabel,()=>{input.value='';input.onchange();});return input;}
 _select(parent,title,value,choices,change){const label=node('label','',title),input=node('select'),error=node('p','error');for(const[id,text]of choices){const o=node('option','',text);o.value=String(id);input.append(o);}input.value=String(value);error.hidden=true;label.append(input,error);parent.append(label);input.onchange=()=>{const result=change(input.value);this._error(input,error,result===true?'':result||'');};return input;}
 _check(parent,title,value,change,rebuild=false){const l=node('label','check'),i=node('input');i.type='checkbox';i.checked=value;i.onchange=()=>this._edit(next=>change(next,i.checked),rebuild,{label:tx('change',{title})});l.append(i,document.createTextNode(title));parent.append(l);return i;}
 _edit(change,rebuild=false,meta={}){
  let next;try{next=clone(this._config);change(next);}catch(error){return error.message||String(error);}
  return this._commitConfig(next,{...meta,rebuild});
 }
 _commitConfig(candidate,{label=tx('change_setting'),rebuild=false,selection,mergeKey=null}={}){
  let next;try{next=normalize(candidate);}catch(error){return error.message||String(error);}
  const previous=this._config;
  if(configSignature(next)===configSignature(previous))return true;
  const before=clone(previous),beforeSelection={...this._selected},now=Date.now(),last=this._undoStack.at(-1);
  const afterSelection=selection?{...selection}:{...this._selected};
  afterSelection.r=Math.max(0,Math.min(afterSelection.r,next.row_count-1));
  afterSelection.c=Math.max(0,Math.min(afterSelection.c,next.column_count-1));
  if(mergeKey&&last?.mergeKey===mergeKey&&now-last.time<1000&&configSignature(last.after)===configSignature(before)){
   Object.assign(last,{after:clone(next),afterSelection,time:now,label});
  }else{
   this._undoStack.push({before,after:clone(next),beforeSelection,afterSelection,label,mergeKey,time:now});
   if(this._undoStack.length>20)this._undoStack.shift();
  }
  this._redoStack=[];this._pendingPaste=null;this._pendingDelete=null;
  this._cancelFormat(tx('config_changed_reselect_targets'));
  this._config=next;this._selected=afterSelection;this._actionError=false;this._actionMessage=label+'.';
  this._afterCommit(rebuild);return true;
 }
 _afterCommit(rebuild){
  this._technicalMessage='';
  try{this._emitConfig();}catch(error){this._technicalError(error,tx('the_change_was_applied_but_the_preview'));}
  this._updateEditor(rebuild);
 }
 _updateEditor(rebuild){
  try{if(rebuild)this._render();else this._refreshCellLabels(this._config);}
  catch(error){this._technicalError(error,tx('the_change_was_applied_but_the_editor'));}
  if(this._technicalNote){this._technicalNote.textContent=this._technicalMessage||'';this._technicalNote.hidden=!this._technicalMessage;}
 }
 _technicalError(error,message){
  console.error(tx('shfd_table_card'),error);this._technicalMessage=tx('please_reopen_the_editor',{message});
  if(!this._technicalNote){this._technicalNote=node('p','error');this._technicalNote.setAttribute('role','alert');this.shadowRoot.append(this._technicalNote);}
  this._technicalNote.textContent=this._technicalMessage;this._technicalNote.hidden=false;
 }
 _buildHistory(parent){
  const bar=node('div','action-buttons');bar.setAttribute('aria-label',tx('change_history'));parent.append(bar);
  this._historyUI={undo:this._button(bar,tx('undo'),()=>this._undo()),redo:this._button(bar,tx('redo'),()=>this._redo())};
  this._technicalNote=node('p','error');this._technicalNote.textContent=this._technicalMessage||'';this._technicalNote.hidden=!this._technicalMessage;this._technicalNote.setAttribute('role','alert');parent.append(this._technicalNote);
 }
 _emitConfig(){this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:clone(this._config)},bubbles:true,composed:true}));}_undo(){return this._historyStep(false);}_redo(){return this._historyStep(true);}
 _historyStep(redo){this._cancelFormat(tx('transfer_cancelled'));const from=redo?this._redoStack:this._undoStack,to=redo?this._undoStack:this._redoStack,e=from.at(-1);if(!e)return false;const expected=redo?e.before:e.after;if(configSignature(this._config)!==configSignature(expected)){this._undoStack=[];this._redoStack=[];this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=tx('the_history_no_longer_matches_the_configuration');this._actionError=true;this._render();return false;}const value=redo?e.after:e.before;try{normalize(value);}catch(error){this._actionMessage=error.message;this._actionError=true;this._render();return false;}from.pop();e.mergeKey=null;to.push(e);this._config=clone(value);this._selected={...(redo?e.afterSelection:e.beforeSelection)};this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=(redo?tx('redone'):tx('undone'))+e.label;this._actionError=false;this._cancelFormat(tx('config_changed_reselect_targets'));this._afterCommit(true);return true;}
 _copy(kind){this._cancelFormat(tx('transfer_cancelled'));if(!['cell','row','column'].includes(kind))return false;const v=this._config,{r,c}=this._selected,value=kind==='cell'?clone(v.rows[r].cells[c]):kind==='row'?clone(v.rows[r]):{column:clone(v.columns[c]),cells:v.rows.map(row=>clone(row.cells[c]||emptyCell()))},description=kind==='cell'?v.rows[r].name+' → '+v.columns[c].name:kind==='row'?v.rows[r].name:v.columns[c].name;this._clipboard={kind,value,description};this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=tx('copied',{kind:{cell:tx('cell'),row:tx('row'),column:tx('column')}[kind],description});this._actionError=false;this._refreshActions(v);return true;}
 _pasteCandidate(k,clip,v,r,c){if(!clip||clip.kind!==k)throw Error(tx('no_matching_source_in_the_clipboard'));const next=clone(v);if(k==='cell')next.rows[r].cells[c]=clone(clip.value);else if(k==='row'){const s=clone(clip.value),existing=next.rows[r].cells;s.cells=[...s.cells,...clone(existing.slice(s.cells.length))];next.rows[r]=s;}else if(k==='column'){next.columns[c]=clone(clip.value.column);for(let i=0;i<Math.min(next.rows.length,clip.value.cells.length);i++)next.rows[i].cells[c]=clone(clip.value.cells[i]);}return normalize(next);}
 _targetOccupied(k,v,r,c){if(k==='cell')return cellOccupied(v.rows[r].cells[c]);if(k==='row')return v.rows[r].name!==tx('row_2',{n:r+1})||v.rows[r].cells.some(cellOccupied)||Object.keys(v.rows[r]).some(x=>!['name','cells'].includes(x));return v.columns[c].name!==tx('column_2',{n:c+1})||v.columns[c].align!==undefined||v.rows.some(row=>cellOccupied(row.cells[c]))||Object.keys(v.columns[c]).some(x=>!['name','align'].includes(x));}
 _paste(k){this._cancelFormat(tx('transfer_cancelled'));this._pendingDelete=null;try{const v=this._config,{r,c}=this._selected,clipboard=clone(this._clipboard),candidate=this._pasteCandidate(k,clipboard,v,r,c);if(configSignature(candidate)===configSignature(v)){this._actionMessage=tx('source_and_target_are_identical_nothing_changed');this._actionError=false;this._pendingPaste=null;this._refreshActions(v);return true;}if(this._targetOccupied(k,v,r,c)){this._pendingPaste={kind:k,r,c,clipboard,signature:configSignature(this._config)};this._actionError=false;this._actionMessage=tx('target_is_occupied_confirm_or_cancel_the');this._refreshActions(v);return true;}return this._runAction(candidate,tx('paste',{kind:{cell:tx('cell'),row:tx('row'),column:tx('column')}[k]}));}catch(e){this._actionMessage=e.message;this._actionError=true;this._refreshActions();return false;}}
 _confirmPaste(){const p=this._pendingPaste;if(!p)return false;if(p.signature!==configSignature(this._config)||p.r!==this._selected.r||p.c!==this._selected.c){this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=tx('selection_or_configuration_changed_please_paste_again');this._actionError=true;this._refreshActions();return false;}try{const next=this._pasteCandidate(p.kind,p.clipboard,clone(this._config),p.r,p.c);this._pendingPaste=null;this._pendingDelete=null;return this._runAction(next,tx('paste',{kind:{cell:tx('cell'),row:tx('row'),column:tx('column')}[p.kind]}));}catch(e){this._pendingPaste=null;this._actionMessage=e.message;this._actionError=true;this._refreshActions();return false;}}
 _runAction(candidate,label,selection){const result=this._commitConfig(candidate,{label,rebuild:true,selection});if(result!==true){this._actionMessage=result;this._actionError=true;this._refreshActions();return false;}return true;}
 _duplicate(kind){this._cancelFormat(tx('transfer_cancelled'));if(this._pendingPaste||this._pendingDelete){this._pendingPaste=null;this._pendingDelete=null;this._refreshActions();}const v=this._config,next=clone(v),{r,c}=this._selected;if(kind==='row'){if(v.rows.length>=MAX_ROWS){this._actionMessage=tx('at_most_stored_rows_including_hidden_content',{MAX_ROWS});this._actionError=true;this._refreshActions();return false;}const row=clone(next.rows[r]);row.name=tx('copy',{name:row.name||tx('row_2',{n:r+1})});next.rows.splice(r+1,0,row);next.row_count++;return this._runAction(next,tx('duplicate_row'),{r:r+1,c});}if(kind==='column'){if(v.columns.length>=MAX_COLS||v.rows.some(row=>row.cells.length>=MAX_COLS)){this._actionMessage=tx('at_most_stored_columns_or_cell_positions',{MAX_COLS});this._actionError=true;this._refreshActions();return false;}const col=clone(next.columns[c]);col.name=tx('copy',{name:col.name||tx('column_2',{n:c+1})});next.columns.splice(c+1,0,col);next.column_count++;for(const row of next.rows)row.cells.splice(c+1,0,clone(row.cells[c]||emptyCell()));return this._runAction(next,tx('duplicate_column'),{r,c:c+1});}return false;}
 _move(kind,d){this._cancelFormat(tx('transfer_cancelled'));if(this._pendingPaste||this._pendingDelete){this._pendingPaste=null;this._pendingDelete=null;this._refreshActions();}if(![-1,1].includes(d))return false;const next=clone(this._config),{r,c}=this._selected;if(kind==='row'){const t=r+d;if(t<0||t>=next.row_count)return false;[next.rows[r],next.rows[t]]=[next.rows[t],next.rows[r]];return this._runAction(next,tx('move_row'),{r:t,c});}if(kind==='column'){const t=c+d;if(t<0||t>=next.column_count)return false;[next.columns[c],next.columns[t]]=[next.columns[t],next.columns[c]];for(const row of next.rows)[row.cells[c],row.cells[t]]=[row.cells[t],row.cells[c]];return this._runAction(next,tx('move_column'),{r,c:t});}return false;}
 _requestDelete(k){this._cancelFormat(tx('transfer_cancelled'));if(!['row','column'].includes(k))return false;const v=this._config,{r,c}=this._selected;this._pendingPaste=null;this._pendingDelete=null;if(k==='row'&&v.row_count<=1||k==='column'&&v.column_count<=1){this._actionMessage=tx('at_least_one_row_and_one_column');this._actionError=true;this._refreshActions();return false;}this._pendingDelete={kind:k,r,c,signature:configSignature(this._config),name:k==='row'?v.rows[r].name:v.columns[c].name,affected:k==='row'?v.rows[r].cells.length:v.rows.length};this._actionMessage=tx('delete_not_executed_yet_please_confirm_or');this._actionError=false;this._refreshActions(v);return true;}
 _confirmDelete(){const p=this._pendingDelete;if(!p)return false;if(p.signature!==configSignature(this._config)||p.r!==this._selected.r||p.c!==this._selected.c){this._pendingDelete=null;this._actionMessage=tx('selection_or_configuration_changed_please_delete_again');this._actionError=true;this._refreshActions();return false;}const next=clone(this._config),{kind,r,c}=p;if(kind==='row'&&next.row_count<=1||kind==='column'&&next.column_count<=1){this._pendingDelete=null;this._actionMessage=tx('the_last_row_or_column_cannot_be');this._actionError=true;this._refreshActions();return false;}this._pendingDelete=null;this._pendingPaste=null;if(kind==='row'){next.rows.splice(r,1);next.row_count--;return this._runAction(next,tx('delete_row',{name:p.name}),{r:Math.min(r,next.row_count-1),c});}next.columns.splice(c,1);next.column_count--;for(const row of next.rows)row.cells.splice(c,1);return this._runAction(next,tx('delete_column',{name:p.name}),{r,c:Math.min(c,next.column_count-1)});}
 _refreshActions(v){const ui=this._actionRefs;if(!ui)return;v=v||this._config;const{r,c}=this._selected;ui.clipboard.textContent=this._clipboard?tx('internal_clipboard',{kind:{cell:tx('cell'),row:tx('row'),column:tx('column')}[this._clipboard.kind],description:this._clipboard.description}):tx('the_internal_clipboard_is_empty');ui.target.textContent=tx('target',{from:v.rows[r].name,to:v.columns[c].name});ui.message.textContent=this._actionMessage||'';ui.message.hidden=!this._actionMessage;ui.message.className=this._actionError?'error':'help';ui.undo.disabled=!this._undoStack.length;ui.redo.disabled=!this._redoStack.length;ui.undo.title=this._undoStack.length?tx('undo_2',{label:this._undoStack.at(-1).label}):tx('no_change');ui.redo.title=this._redoStack.length?tx('redo_2',{label:this._redoStack.at(-1).label}):tx('no_change');for(const k of ['cell','row','column'])ui.paste[k].disabled=this._clipboard?.kind!==k;ui.duplicateRow.disabled=v.rows.length>=MAX_ROWS;ui.duplicateColumn.disabled=v.columns.length>=MAX_COLS||v.rows.some(row=>row.cells.length>=MAX_COLS);ui.up.disabled=r===0;ui.down.disabled=r===v.row_count-1;ui.left.disabled=c===0;ui.right.disabled=c===v.column_count-1;ui.deleteRow.disabled=v.row_count<=1;ui.deleteColumn.disabled=v.column_count<=1;ui.deleteRow.title=ui.deleteRow.disabled?tx('min_one_data_row'):tx('remove_row');ui.deleteColumn.title=ui.deleteColumn.disabled?tx('min_one_value_column'):tx('remove_column_from_all_stored_rows');ui.confirm.hidden=!this._pendingPaste;if(this._pendingPaste){const p=this._pendingPaste;ui.confirmText.textContent=tx('paste_source_here_target_values_are_overwritten',{description:p.clipboard.description});}ui.deleteConfirm.hidden=!this._pendingDelete;if(this._pendingDelete){const p=this._pendingDelete;ui.deleteText.textContent=tx('really_delete_the_related_hidden_values_stored',{target:p.kind==='row'?tx('row_2',{n:p.r+1}):tx('column_2',{n:p.c+1}),name:p.name,affected:p.affected,unit:p.kind==='row'?tx('cells'):tx('rows')});}}
 _buildActions(parent,view){const p=this._panel(parent,'cell-actions',tx('copy_arrange_and_delete')),ui={paste:{}};ui.target=node('p','context');ui.clipboard=node('p','help');ui.message=node('p','help');ui.message.setAttribute('role','status');p.append(ui.target,ui.clipboard,ui.message);ui.undo=this._historyUI.undo;ui.redo=this._historyUI.redo;for(const[k,title]of [['cell',tx('cell')],['row',tx('row')],['column',tx('column')]]){const box=node('fieldset'),b=node('div','action-buttons');box.append(node('legend','',title),b);p.append(box);this._button(b,tx('copy_2',{title}),()=>this._copy(k));ui.paste[k]=this._button(b,tx('paste',{kind:title}),()=>this._paste(k));if(k==='row'){ui.duplicateRow=this._button(b,tx('duplicate_row'),()=>this._duplicate('row'));ui.up=this._button(b,tx('row_up'),()=>this._move('row',-1));ui.down=this._button(b,tx('row_down'),()=>this._move('row',1));ui.deleteRow=this._button(b,tx('delete_row_2'),()=>this._requestDelete('row'));ui.deleteRow.className='destructive-action';}if(k==='column'){ui.duplicateColumn=this._button(b,tx('duplicate_column'),()=>this._duplicate('column'));ui.left=this._button(b,tx('column_left'),()=>this._move('column',-1));ui.right=this._button(b,tx('column_right'),()=>this._move('column',1));ui.deleteColumn=this._button(b,tx('delete_column_2'),()=>this._requestDelete('column'));ui.deleteColumn.className='destructive-action';}}
 ui.confirm=node('div','paste-confirm');ui.confirm.hidden=true;ui.confirm.setAttribute('role','group');ui.confirmText=node('p');ui.confirm.append(ui.confirmText);this._button(ui.confirm,tx('confirm_paste'),()=>this._confirmPaste());this._button(ui.confirm,tx('cancel'),()=>{this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=tx('paste_cancelled');this._refreshActions();});p.append(ui.confirm);ui.deleteConfirm=node('div','delete-confirm');ui.deleteConfirm.hidden=true;ui.deleteConfirm.setAttribute('role','group');ui.deleteText=node('p');ui.deleteConfirm.append(ui.deleteText);this._button(ui.deleteConfirm,tx('confirm_delete'),()=>this._confirmDelete()).className='destructive-action';this._button(ui.deleteConfirm,tx('cancel_delete'),()=>{this._pendingDelete=null;this._actionMessage=tx('delete_cancelled');this._refreshActions();});p.append(ui.deleteConfirm,node('p','help',tx('copying_works_only_inside_the_editor_not')));this._actionRefs=ui;this._refreshActions(view);}

 _refreshCellLabels(v){for(const[s,items]of [[this._rowSelect,v.rows.slice(0,v.row_count)],[this._columnSelect,v.columns.slice(0,v.column_count)]])if(s)for(let i=0;i<s.children.length;i++)if(items[i])s.children[i].textContent=(i+1)+': '+(items[i].name||tx('no_heading'));if(this._cellContext)this._cellContext.textContent=v.rows[this._selected.r].name+' → '+v.columns[this._selected.c].name;this._refreshMatrix(v);this._refreshFormatView(v);this._refreshActions(v);this._refreshInheritance(v);for(const refresh of this._ruleRefreshers||[])refresh();}

 // Formatting clipboard is private to this editor. Only confirmation changes config.
 _formatState(){return this._formatTransfer??={source:null,targets:new Set(),selecting:false,review:null,signature:null,cursor:null,message:'',error:false};}
 _cancelFormat(message=tx('transfer_cancelled')){
  const state=this._formatState();const active=state.selecting||state.review||state.targets.size;
  state.selecting=false;state.review=null;state.targets.clear();state.signature=null;state.cursor=null;
  if(active){state.message=message;state.error=false;this._refreshFormatView();}return !!active;
 }
 _formatMeta(cfg,r,c){
  const cell=cfg.rows[r].cells[c],entity=cell.type==='entity'?this._hass?.states?.[cell.entity]:null,data=rawRuleValue(cfg,r,c,this._hass,null);
  const domain=cell.entity?.split('.')[0];
  const options=!cell.attribute&&Array.isArray(entity?.attributes?.options)?entity.attributes.options.filter(v=>typeof v==='string'):!cell.attribute&&['binary_sensor','switch','input_boolean'].includes(domain)?['on','off']:[];
  return {unit:!cell.attribute&&typeof entity?.attributes?.unit_of_measurement==='string'?entity.attributes.unit_of_measurement.trim():'',available:!!data.available&&!data.problematic,numeric:!!data.available&&!data.problematic&&finite(data.value)!==null,options,enumLike:!cell.attribute&&(entity?.attributes?.device_class==='enum'||options.length>0)};
 }
 _copyFormat(){
  const cfg=this._config,{r,c}=this._selected,rules=effectiveRules(cfg,r,c),state=this._formatState();
  const list=(rules?.mode??'states')==='ranges'?rules?.ranges:rules?.states;
  if(!rules||rules.enabled===false||!list?.length){state.message=tx('this_cell_has_no_active_rules_with');state.error=true;this._refreshFormatView();return false;}
  this._cancelFormat();this._pendingPaste=null;this._pendingDelete=null;
  state.source={rules:clone(rules),description:cfg.rows[r].name+' → '+cfg.columns[c].name,key:r+':'+c,signature:configSignature(cfg),meta:this._formatMeta(cfg,r,c)};
  state.message=tx('rules_copied_now_select_the_target_cells');state.error=false;
  this._refreshActions(cfg);this._refreshFormatView(cfg);return true;
 }
 _startFormat(){
  const state=this._formatState();if(!state.source)return false;
  this._pendingPaste=null;this._pendingDelete=null;state.selecting=true;state.review=null;state.signature=configSignature(this._config);state.cursor={...this._selected};
  state.message=tx('target_mode_tap_cells_to_mark_them');state.error=false;
  this._open.add('cell-matrix');for(const panel of this.shadowRoot.querySelectorAll('details[data-key]'))if(panel.dataset.key==='cell-matrix')panel.open=true;
  this._refreshActions(this._config);this._refreshFormatView();return true;
 }
 _setFormatTargets(keys){
  const state=this._formatState(),cfg=this._config;if(!state.selecting||!state.source)return false;
  const signature=configSignature(cfg);if(state.signature!==signature){this._cancelFormat(tx('config_changed_reselect_targets'));return false;}
  const next=new Set();for(const key of keys){const [r,c]=String(key).split(':').map(Number);if(!Number.isInteger(r)||!Number.isInteger(c)||r<0||c<0||r>=cfg.row_count||c>=cfg.column_count)continue;
   if(state.source.signature===signature&&state.source.key===r+':'+c)continue;next.add(r+':'+c);
  }
  if(next.size>500){state.message=tx('at_most_500_targets_per_run_the');state.error=true;this._refreshFormatView();return false;}
  state.targets=next;state.review=null;state.message=tx('target_cells_marked_nothing_changed_yet',{size:next.size});state.error=false;this._refreshFormatView();return true;
 }
 _formatCellClick(r,c){
  const state=this._formatState();if(!state.selecting)return this._chooseCell(r,c,'matrix');
  const keys=new Set(state.targets),key=r+':'+c;keys.has(key)?keys.delete(key):keys.add(key);state.cursor={r,c};return this._setFormatTargets(keys);
 }
 _formatArea(area){
  const cfg=this._config,{r,c}=this._selected,keys=new Set(this._formatState().targets);
  for(let y=0;y<cfg.row_count;y++)for(let x=0;x<cfg.column_count;x++)if(area==='all'||area==='row'&&y===r||area==='column'&&x===c)keys.add(y+':'+x);
  return this._setFormatTargets(keys);
 }
 _formatPlan(){
  const state=this._formatState(),cfg=this._config,signature=configSignature(cfg);
  if(!state.source)throw Error(tx('copy_rules_first'));
  if(state.signature!==signature)throw Error(tx('config_changed_reselect_targets'));
  if(!state.targets.size)throw Error(tx('select_at_least_one_target_cell'));
  if(state.targets.size>500)throw Error(tx('at_most_500_targets_per_run'));
  const plan={signature,sourceSignature:configSignature(state.source),changed:[],identical:0,own:0,off:0,warnings:[]};
  for(const key of state.targets){
   const [r,c]=key.split(':').map(Number);
   if(!Number.isInteger(r)||!Number.isInteger(c)||r<0||c<0||r>=cfg.row_count||c>=cfg.column_count)throw Error(tx('a_target_position_is_no_longer_visible'));
   const own=cfg.rows[r].cells[c].rules;
   if(own!==undefined&&configSignature(own)===configSignature(state.source.rules)){plan.identical++;continue;}
   plan.changed.push({r,c});if(own!==undefined){plan.own++;if(own.enabled===false)plan.off++;}
   const meta=this._formatMeta(cfg,r,c),reasons=[];
   if((state.source.rules.mode??'states')==='ranges'){
    if(state.source.meta.unit&&meta.unit&&state.source.meta.unit!==meta.unit)reasons.push(tx('unit_no_conversion',{from:state.source.meta.unit,to:meta.unit}));
    if(meta.enumLike)reasons.push(tx('target_offers_state_options'));else if(meta.available&&!meta.numeric)reasons.push(tx('raw_value_is_not_a_plain_number'));else if(!meta.available)reasons.push(tx('measurement_type_cannot_be_checked_right_now'));
   }else if(meta.options.length){const missing=(state.source.rules.states||[]).map(v=>v.value).filter(v=>!['unknown','unavailable'].includes(v)&&!meta.options.includes(v));if(missing.length)reasons.push(tx('not_in_the_available_options',{options:missing.slice(0,4).join(', '),more:missing.length>4?' …':''}));}
   if(reasons.length)plan.warnings.push(cfg.rows[r].name+' → '+cfg.columns[c].name+': '+reasons.join('; '));
  }
  return plan;
 }
 _reviewFormat(){
  const state=this._formatState();try{
   const plan=this._formatPlan();state.selecting=false;state.cursor=null;
   state.review=plan.changed.length?plan:null;state.message=plan.changed.length?tx('please_check_scope_and_notes'):tx('all_targets_already_have_the_same_own');state.error=false;this._refreshFormatView();return true;
  }catch(error){state.review=null;state.message=error.message;state.error=true;this._refreshFormatView();return false;}
 }
 _applyFormat(){
  const state=this._formatState();if(!state.review)return false;
  try{
   const plan=this._formatPlan();if(configSignature(plan)!==configSignature(state.review))throw Error(tx('configuration_selection_or_check_notes_changed_please'));
   const next=clone(this._config);for(const {r,c}of plan.changed)next.rows[r].cells[c].rules=clone(state.source.rules);
   const result=this._commitConfig(next,{label:tx('rules_transferred_to_cells',{length:plan.changed.length}),rebuild:true});
   if(result!==true)throw Error(result);
   state.message=tx('cells_formatted_content_and_display_defaults_are',{length:plan.changed.length});state.error=false;this._refreshFormatView();return true;
  }catch(error){state.review=null;state.message=error.message;state.error=true;this._refreshFormatView();return false;}
 }
 _paintFormatTargets(cfg){
  if(!this._matrixRefs)return;const state=this._formatState(),signature=configSignature(cfg),cursor=state.cursor||this._selected;
  for(const ref of this._matrixRefs.buttons.values()){
   this._updateMatrixButton(ref,cfg);const key=ref.r+':'+ref.c,target=state.targets.has(key);
   ref.button.dataset.formatTarget=target?'true':'false';ref.button.dataset.formatSource=state.source?.signature===signature&&state.source.key===key?'true':'false';
   if(state.selecting){ref.button.setAttribute('aria-pressed',target?'true':'false');ref.td.setAttribute('aria-selected',target?'true':'false');ref.button.tabIndex=ref.r===cursor.r&&ref.c===cursor.c?0:-1;ref.button.setAttribute('aria-label',cfg.rows[ref.r].name+' → '+cfg.columns[ref.c].name+(target?tx('marked_as_rule_target'):tx('mark_as_rule_target')));}
  }
 }
 _refreshFormatView(cfg=this._config){
  if(!cfg)return;const state=this._formatState();this._paintFormatTargets(cfg);const ui=this._formatUI;if(!ui)return;
  const {r,c}=this._selected,rule=effectiveRules(cfg,r,c),entries=(rule?.mode??'states')==='ranges'?rule?.ranges:rule?.states;
  ui.copy.disabled=!rule||rule.enabled===false||!entries?.length;ui.start.disabled=!state.source;
  ui.source.textContent=state.source?tx('copied_rule_source',{description:state.source.description}):tx('no_rules_copied_yet');
  ui.mode.textContent=state.selecting?tx('target_mode_active_tapping_marks_the_cell'):tx('normal_editing_mode');
  ui.count.textContent=tx('target_cells_marked',{size:state.targets.size});ui.message.textContent=state.message;ui.message.className=state.error?'error':'help';ui.message.hidden=!state.message;
  for(const b of ui.areaButtons)b.disabled=!state.selecting;ui.review.disabled=!state.targets.size||!state.source;
  ui.confirm.hidden=!state.review;if(state.review){const p=state.review;ui.summary.textContent=tx('change_cells_already_identical_own_rule_sets',{length:p.changed.length,identical:p.identical,own:p.own,off:p.off});
   ui.warnings.replaceChildren(...p.warnings.slice(0,10).map(text=>node('p','help','⚠ '+text)));if(p.warnings.length>10)ui.warnings.append(node('p','help',tx('more_targets_with_notes',{n:p.warnings.length-10})));ui.apply.textContent=tx('apply_rules_to_cells',{length:p.changed.length});}
 }
 _buildFormatTransfer(parent,cfg){
  const p=this._panel(parent,'rule-transfer',tx('transfer_rules_to_other_cells')),ui={areaButtons:[]};
  ui.source=node('p','help');ui.mode=node('p','help');ui.mode.setAttribute('role','status');ui.count=node('p','help');ui.message=node('p','help');ui.message.setAttribute('role','status');p.append(ui.source,ui.mode,ui.count,ui.message);
  const bar=node('div','action-buttons');p.append(bar);
  ui.copy=this._button(bar,tx('copy_effective_rules'),()=>this._copyFormat());ui.start=this._button(bar,tx('select_target_cells'),()=>this._startFormat());
  for(const [area,label]of [['row',tx('mark_this_row')],['column',tx('mark_this_column')],['all',tx('mark_all_visible_cells')]])ui.areaButtons.push(this._button(bar,label,()=>this._formatArea(area)));
  ui.areaButtons.push(this._button(bar,tx('clear_selection'),()=>this._setFormatTargets([])));ui.review=this._button(bar,tx('review_transfer'),()=>this._reviewFormat());this._button(bar,tx('cancel'),()=>this._cancelFormat());
  ui.confirm=node('div','format-confirm');ui.confirm.setAttribute('role','group');ui.confirm.setAttribute('aria-label',tx('confirm_rule_transfer'));ui.summary=node('p');ui.warnings=node('div');ui.confirm.append(ui.summary,ui.warnings);ui.apply=this._button(ui.confirm,tx('apply_rules'),()=>this._applyFormat());this._button(ui.confirm,tx('change_selection'),()=>this._startFormat());p.append(ui.confirm);
  p.append(node('p','help',tx('only_rules_are_copied_existing_rules_of')));
  p.append(node('p','help',tx('at_most_500_visible_targets_per_run')));
  this._formatUI=ui;this._refreshFormatView(cfg);
 }

 _chooseCell(r,c,origin='matrix'){const v=this._matrixView||this._config;if(!Number.isInteger(r)||!Number.isInteger(c)||r<0||c<0||r>=v.row_count||c>=v.column_count)return tx('this_cell_is_outside_the_visible_table');const format=this._formatState();if(format.selecting&&origin==='matrix-key'){format.cursor={r,c};this._refreshFormatView(v);const button=this._matrixRefs?.buttons.get(r+':'+c)?.button;try{button?.focus?.({preventScroll:true});}catch{button?.focus?.();}this._revealMatrixCell(button);return true;}if(format.selecting||format.review)this._cancelFormat(tx('target_selection_ended_because_a_cell_is'));const changed=r!==this._selected.r||c!==this._selected.c;this._selected={r,c};if(changed&&(this._pendingPaste||this._pendingDelete)){this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=tx('pending_action_cancelled_because_the_selection_changed');this._actionError=false;}if(changed)this._render();const target=origin==='row-select'?this._rowSelect:origin==='column-select'?this._columnSelect:this._matrixRefs?.buttons.get(r+':'+c)?.button;try{target?.focus?.({preventScroll:true});}catch{target?.focus?.();}if(origin==='matrix-key')this._revealMatrixCell(target);return true;}
 _revealMatrixCell(b){const s=this._matrixScroll;if(!b?.getBoundingClientRect||!s?.getBoundingClientRect||!s.clientWidth||!s.clientHeight)return;const bounds=s.getBoundingClientRect(),rect=b.getBoundingClientRect(),w=this._matrixRefs?.rows[0]?.getBoundingClientRect?.().width||0,h=this._matrixRefs?.columns[0]?.getBoundingClientRect?.().height||0;if(rect.left<bounds.left+w+4)s.scrollLeft-=bounds.left+w+4-rect.left;else if(rect.right>bounds.right-4)s.scrollLeft+=rect.right-bounds.right+4;if(rect.top<bounds.top+h+4)s.scrollTop-=bounds.top+h+4-rect.top;else if(rect.bottom>bounds.bottom-4)s.scrollTop+=rect.bottom-bounds.bottom+4;}
 _matrixKey(e,row,col){if(e.altKey)return;const v=this._matrixView;if(!v)return;let r=row,c=col;if(e.key==='ArrowUp')r=Math.max(0,r-1);else if(e.key==='ArrowDown')r=Math.min(v.row_count-1,r+1);else if(e.key==='ArrowLeft')c=Math.max(0,c-1);else if(e.key==='ArrowRight')c=Math.min(v.column_count-1,c+1);else if(e.key==='Home'){c=0;if(e.ctrlKey||e.metaKey)r=0;}else if(e.key==='End'){c=v.column_count-1;if(e.ctrlKey||e.metaKey)r=v.row_count-1;}else return;e.preventDefault();this._chooseCell(r,c,'matrix-key');}
 _updateMatrixButton(ref,v){const{r,c,button,td}=ref,raw=v.rows[r].cells[c],cell=effectiveCell(v,r,c),s=matrixSource(cell),active=r===this._selected.r&&c===this._selected.c,row=v.rows[r].name||tx('row_2',{n:r+1}),column=v.columns[c].name||tx('column_2',{n:c+1});button.textContent=s.badge;button.title=row+' → '+column+'\n'+s.kind+': '+s.detail;if(raw.type==='entity')button.title+=tx('translation',{state:cell.translate_state?tx('on_inline'):tx('off_inline'),origin:optionOrigin(v,r,c,'translate_state')});button.setAttribute('aria-label',tx('row_column',{row_n:r+1,row,col_n:c+1,column,kind:s.kind,empty:s.configured?'':tx('still_empty'),selected:active?tx('selected_suffix'):''}));button.setAttribute('aria-pressed',active?'true':'false');button.tabIndex=active?0:-1;button.dataset.source=s.configured?raw.type:'empty';td.setAttribute('aria-selected',active?'true':'false');}
 _refreshMatrix(v){this._matrixView=v;const refs=this._matrixRefs;if(!refs)return;const sig=JSON.stringify([v.row_header,v.rows.slice(0,v.row_count).map(r=>r.name),v.columns.slice(0,v.column_count).map(c=>[c.name,c.translate_state]),v.defaults?.translate_state]);if(sig!==this._matrixLabelSignature){refs.corner.textContent=v.row_header||tx('row_column_2');refs.rows.forEach((th,r)=>{th.textContent=v.rows[r].name||tx('row_2',{n:r+1});th.title=(r+1)+': '+(v.rows[r].name||tx('no_heading'));});refs.columns.forEach((th,c)=>{th.textContent=v.columns[c].name||tx('column_2',{n:c+1});th.title=(c+1)+': '+(v.columns[c].name||tx('no_heading'));});for(const ref of refs.buttons.values())this._updateMatrixButton(ref,v);this._matrixLabelSignature=sig;}else{const ref=refs.buttons.get(this._selected.r+':'+this._selected.c);if(ref)this._updateMatrixButton(ref,v);}}
 _buildMatrix(parent,v){const p=node('div','matrix-section');parent.append(p);const help=node('p','help',tx('e_entity_t_template_text_fixed_text'));help.id='shfd-table-matrix-help';p.append(help);const scroll=node('div','matrix-scroll'),table=node('table','editor-matrix');table.setAttribute('role','grid');table.setAttribute('aria-label',tx('cell_selection'));table.setAttribute('aria-describedby',help.id);table.setAttribute('aria-readonly','true');table.setAttribute('aria-rowcount',String(v.row_count+1));table.setAttribute('aria-colcount',String(v.column_count+1));const refs={rows:[],columns:[],buttons:new Map(),corner:null},head=node('thead'),hr=node('tr');hr.setAttribute('role','row');const corner=node('th');corner.scope='col';corner.setAttribute('role','columnheader');hr.append(corner);refs.corner=corner;for(let c=0;c<v.column_count;c++){const th=node('th');th.scope='col';th.setAttribute('role','columnheader');hr.append(th);refs.columns.push(th);}head.append(hr);table.append(head);const body=node('tbody');for(let r=0;r<v.row_count;r++){const tr=node('tr');tr.setAttribute('role','row');const th=node('th');th.scope='row';th.setAttribute('role','rowheader');tr.append(th);refs.rows.push(th);for(let c=0;c<v.column_count;c++){const td=node('td'),b=node('button','matrix-cell');td.setAttribute('role','gridcell');b.type='button';b.dataset.row=String(r);b.dataset.column=String(c);b.onclick=()=>this._formatCellClick(r,c);b.onkeydown=e=>this._matrixKey(e,r,c);td.append(b);tr.append(td);refs.buttons.set(r+':'+c,{r,c,button:b,td});}body.append(tr);}table.append(body);scroll.append(table);p.append(scroll,node('p','help',tx('tab_and_arrow_keys_select_cells_home')));this._matrixRefs=refs;this._matrixScroll=scroll;this._matrixLabelSignature=null;this._refreshMatrix(v);}
 _scopeObject(v,s){return s.kind==='table'?v.defaults||{}:s.kind==='column'?v.columns[s.c]:v.rows[s.r].cells[s.c];}
 _scopeFallback(v,s,k){return s.kind==='table'?BASE_OPTIONS[k]:s.kind==='column'?(v.defaults?.[k]??BASE_OPTIONS[k]):columnOptions(v,s.c)[k];}
 _scopeOrigin(v,s,k){if(s.kind==='cell')return optionOrigin(v,s.r,s.c,k);if(this._scopeObject(v,s)[k]!==undefined)return s.kind==='table'?tx('table'):tx('column');return s.kind==='column'&&v.defaults?.[k]!==undefined?tx('table'):tx('default');}
 _setScope(next,s,k,value){let t;if(s.kind==='table'){if(!next.defaults&&value===undefined)return;t=next.defaults??={};}else t=s.kind==='column'?next.columns[s.c]:next.rows[s.r].cells[s.c];if(value===undefined)delete t[k];else t[k]=value;if(s.kind==='table'&&!Object.keys(next.defaults).length)delete next.defaults;}
 _optionText(k,v){if(k==='align')return{left:tx('left'),center:tx('centered'),right:tx('right')}[v];if(k==='precision')return v===undefined?tx('automatic_number_formatting'):v+' '+(v===1?tx('decimal_place'):tx('decimal_places'));return v?tx('on'):tx('off');}
 _refreshInheritance(v){v=v||this._config;for(const f of this._inheritanceViews||[])f(v);}
 _optionControls(parent,s,keys=OPTION_KEYS){const v=this._config,own=this._scopeObject(v,s),prefix=s.kind==='table'?tx('automatic'):tx('use_default'),labels={precision:tx('decimal_places'),show_unit:tx('show_unit'),translate_state:tx('translate_entity_state'),align:tx('alignment')};for(const k of keys){const note=node('p','inheritance-note'),fallback=this._scopeFallback(v,s,k);let control;if(k==='precision')control=this._number(parent,labels[k],own[k],0,6,(next,value)=>this._setScope(next,s,k,value),{optional:true,automatic:prefix+': '+this._optionText(k,fallback),resetLabel:s.kind==='table'?tx('automatic'):tx('use_default')});else{const choices=k==='align'?[['left',tx('left')],['center',tx('centered')],['right',tx('right')]]:[['true',tx('on')],['false',tx('off')]];control=this._select(parent,labels[k],own[k]===undefined?'inherit':String(own[k]),[['inherit',tx('current',{prefix,value:this._optionText(k,fallback)})],...choices],value=>this._edit(next=>this._setScope(next,s,k,value==='inherit'?undefined:k==='align'?value:value==='true')));}control.dataset.optionScope=s.kind;control.dataset.optionKey=k;if(s.c!==undefined)control.dataset.optionColumn=String(s.c);if(s.r!==undefined)control.dataset.optionRow=String(s.r);parent.append(note);this._inheritanceViews.push(current=>{const raw=this._scopeObject(current,s)[k],inherited=this._scopeFallback(current,s,k),effective=raw??inherited,origin=this._scopeOrigin(current,s,k);note.textContent=(raw!==undefined?tx('own_value'):tx('inherited'))+this._optionText(k,effective)+' ('+origin+').';if(k==='precision')control.placeholder=prefix+': '+this._optionText(k,inherited);else{control.children[0].textContent=tx('current_2',{prefix,value:this._optionText(k,inherited),origin:s.kind==='cell'?' ('+optionOrigin(current,s.r,s.c,k,true)+')':''});control.value=raw===undefined?'inherit':String(raw);}});}}

 _layoutControls(box,item){
  this._select(box,tx('width'),item.width===undefined||item.width===null?'auto':'fixed',[['auto',tx('automatic')],['fixed',tx('fixed_px')]],value=>this._edit(next=>setLayoutColumn(next,item.index,'width',value==='auto'?undefined:item.width??150),true,{label:tx('change_column_width')}));
  if(item.width!==undefined&&item.width!==null)this._number(box,tx('width_px'),item.width,40,1000,(next,value)=>setLayoutColumn(next,item.index,'width',value),{rebuild:true});
  this._select(box,tx('text_display'),item.text??'inherit',[['inherit',tx('use_default')],['single',tx('single_line')],['multi',tx('multiple_lines')]],value=>this._edit(next=>setLayoutColumn(next,item.index,'text',value==='inherit'?undefined:value),true,{label:tx('change_column_text_display')}));
 }
 _columnLayout(parent,c){
  const col=this._config.columns[c],box=node('fieldset');box.dataset.layoutColumn=String(c);box.append(node('legend','',tx('width_and_text_display')));parent.append(box);
  this._layoutControls(box,{index:c,width:col.width,text:col.wrap===undefined?undefined:col.wrap==='normal'?'multi':'single'});
  parent.append(node('p','help',tx('width_and_text_display_apply_to_the')),node('p','help',tx('single_line_truncated_with_when_space_is')));
 }
 _layoutPanel(parent){
  const v=this._config,p=this._panel(parent,'table-layout',tx('table_layout'));
  this._select(p,tx('text_display'),v.layout?.text??'single',[['single',tx('single_line')],['multi',tx('multiple_lines')]],value=>this._edit(next=>{(next.layout??={}).text=value;},true,{label:tx('change_text_display')}));
  this._select(p,tx('row_spacing'),layoutSpacing(v),[['compact',tx('compact')],['normal',tx('normal')],['airy',tx('airy')]],value=>this._edit(next=>{(next.layout??={}).spacing=value;if(next.appearance)delete next.appearance.cell_padding;},true,{label:tx('change_row_spacing')}));
  const box=node('fieldset');box.dataset.layoutColumn='row-header';const legend=node('legend','',v.row_header||tx('row_heading'));box.append(legend);p.append(box);this._inheritanceViews.push(current=>{legend.textContent=current.row_header||tx('row_heading');});
  const hiddenNote=node('p','help',tx('this_column_is_hidden_its_settings_stay'));box.append(hiddenNote);this._inheritanceViews.push(current=>hiddenNote.hidden=current.show_row_headers);
  this._layoutControls(box,{index:null,width:v.layout?.row_header?.width,text:v.layout?.row_header?.text});
  p.append(node('p','help',tx('width_of_value_columns_is_set_per_column')));
  this._button(p,tx('reset_layout'),()=>this._edit(resetLayout,true,{label:tx('reset_table_layout')}));
  p.append(node('p','help',tx('resetting_affects_widths_text_display_and_row')));
  const scroll=this._panel(parent,'scroll-settings',tx('scrolling'));
  this._number(scroll,tx('maximum_table_height_px'),v.appearance?.max_height,120,1200,(next,value)=>{next.appearance??={};if(value===undefined)delete next.appearance.max_height;else next.appearance.max_height=value;},{optional:true});
  this._check(scroll,tx('keep_headings_fixed_while_scrolling'),v.appearance?.sticky_headers!==false,(next,value)=>(next.appearance??={}).sticky_headers=value);
 }

 _tableDefaults(parent){const p=this._panel(parent,'table-defaults',tx('shared_display_defaults'));p.append(node('p','help',tx('cell_column_table_default_number_format_unit')));this._optionControls(p,{kind:'table'});this._button(p,tx('reset_table_defaults'),()=>this._edit(next=>delete next.defaults,true));p.append(node('p','help',tx('already_stored_cell_or_column_values_including')));}
 _columnDefaults(parent,c){const p=this._panel(parent,'column-settings-'+c,tx('display_defaults_of_this_column'));this._optionControls(p,{kind:'column',c});this._button(p,tx('reset_column_defaults'),()=>this._edit(next=>{for(const k of OPTION_KEYS)delete next.columns[c][k];},true));this._inheritanceViews.push(v=>{const n=OPTION_KEYS.filter(k=>v.columns[c][k]!==undefined).length;p.querySelector('summary').textContent=tx('display_defaults_of_this_column_2',{info:n?tx('n_own',{n}):tx('table_defaults_inherited')});});}
 _backgroundControl(parent,key,title,path,defaults){const p=this._panel(parent,key,title),read=cfg=>path.split('.').reduce((v,k)=>v?.[k],cfg),put=(cfg,value)=>{const keys=path.split('.');let t=cfg;for(const k of keys.slice(0,-1))t=t[k]??={};if(value===undefined)delete t[keys.at(-1)];else t[keys.at(-1)]=value;},raw=read(this._config),spec=backgroundSpec(raw,defaults,path);this._select(p,tx('background'),spec.mode,[['theme',tx('theme_tint')],['transparent',tx('transparent')],['custom',tx('custom_color')]],value=>this._edit(next=>{const b=clone(read(next)||{});b.mode=value;if(value==='custom'&&!b.color?.trim())b.color='#808080';put(next,b);},true));p.append(node('p','help',tx('theme_accent_color_as_a_tint_only')));if(spec.mode==='custom'){const l=node('label','',tx('background_color')),row=node('div','color-controls'),picker=node('input'),i=node('input'),err=node('p','error');picker.type='color';picker.value=/^#[0-9a-f]{6}$/i.test(spec.color)?spec.color:'#808080';i.type='text';i.value=spec.color;err.hidden=true;const apply=()=>{const result=this._edit(next=>{const b=clone(read(next)||{});b.color=i.value.trim();put(next,b);});this._error(i,err,result===true?'':result);};i.oninput=apply;i.onchange=apply;picker.oninput=()=>{i.value=picker.value;apply();};picker.onchange=picker.oninput;row.append(picker,i);l.append(row,err);p.append(l);}const controls=node('fieldset','opacity-controls');controls.disabled=spec.mode==='transparent';p.append(controls);const slider=node('input');slider.type='range';slider.min='0';slider.max='100';slider.step='1';slider.value=String(spec.opacity);slider.setAttribute('aria-label',tx('opacity',{title}));controls.append(slider);const i=this._number(controls,tx('background_opacity'),raw?.opacity,0,100,(next,value)=>{const b=clone(read(next)||{});if(value===undefined)delete b.opacity;else b.opacity=value;put(next,b);slider.value=String(value??defaults.opacity);},{optional:true});i.setAttribute('aria-label',tx('background_opacity_2',{title}));i.placeholder=tx('automatic_2',{opacity:defaults.opacity});slider.oninput=()=>{i.value=slider.value;i.onchange();};slider.onchange=slider.oninput;controls.append(node('p','help',tx('opacity_hint',{opacity:defaults.opacity})));this._button(p,tx('restore_default'),()=>this._edit(next=>put(next,undefined),true));return p;}

 _ruleSources(scope){const v=this._matrixView||this._config,cells=scope.kind==='cell'?[v.rows[scope.r].cells[scope.c]]:v.rows.slice(0,v.row_count).map(row=>row.cells[scope.c]);const values=[],entities=[],known=new Set();let complete=true;const add=x=>{if(typeof x==='string'&&!known.has(x)){known.add(x);values.push(x);}};for(const cell of cells){if(cell.type!=='entity'||cell.attribute||!cell.entity){complete=false;continue;}const state=this._hass?.states?.[cell.entity];entities.push(cell.entity);const options=state?.attributes?.options;if(Array.isArray(options)&&options.length&&options.every(x=>typeof x==='string'))options.forEach(add);else{const domain=cell.entity.split('.')[0];if(['binary_sensor','switch','input_boolean'].includes(domain)){add('on');add('off');}else complete=false;}if(state)add(state.state);}if(!entities.length)complete=false;return{values,entities:[...new Set(entities)],complete};}
 _stateLabel(value,entity){const s=this._hass?.states?.[entity];if(s&&typeof this._hass?.formatEntityState==='function'){try{const translated=this._hass.formatEntityState({...s,state:value});if(typeof translated==='string'&&translated&&translated!==value)return translated+' — '+value;}catch{}}return value;}
 _seedRules(scope){const info=this._ruleSources(scope),s=this._hass?.states?.[info.entities[0]],enumLike=Array.isArray(s?.attributes?.options)||s?.attributes?.device_class==='enum',numeric=!enumLike&&finite(s?.state)!==null;return numeric?{enabled:true,mode:'ranges',ranges:[{above:null,color:'',icon:''}]}:{enabled:true,mode:'states',states:[]};}
 _rulesChange(scope,change,rebuild=false){return this._edit(next=>{const holder=this._scopeObject(next,scope);if(!holder.rules||holder.rules.enabled===false)throw Error(tx('the_own_rules_are_not_active'));change(holder.rules,next);},rebuild,{label:tx('change_rules')});}
 _iconField(parent,title,value,commit,disabled=false){const label=node('label','',title),row=node('div','icon-control'),preview=node('span'),error=node('p','error');error.hidden=true;error.setAttribute('role','status');const show=v=>{preview.replaceChildren();if(v){const icon=node('ha-icon');icon.setAttribute('icon',v);preview.append(icon);}else preview.append(node('span','rule-dot'));};show(value||'');row.append(preview);let input,native;
 if(customElements.get('ha-selector')){native=node('ha-selector');native.selector={icon:{}};}else if(customElements.get('ha-icon-picker'))native=node('ha-icon-picker');
 const apply=v=>{if(disabled)return;v=v??'';if(!validIcon(v)){this._error(input,error,tx('please_enter_an_icon_name_such_as_2'));return;}const result=commit(v);this._error(input,error,result===true?'':result||'');if(result===true)show(v);};
 if(native){input=native;native.hass=this._hass;native.value=value||'';native.label=tx('icon_optional');native.disabled=disabled;native.addEventListener('value-changed',event=>{event.stopPropagation?.();apply(event.detail?.value??native.value??'');});this._iconPickers.push(native);row.append(native);}else{input=node('input');input.type='text';input.value=value||'';input.placeholder='mdi:weather-windy';input.disabled=disabled;input.setAttribute('list','shfd-table-icon-suggestions');input.onchange=()=>apply(input.value.trim());input.oninput=()=>{if(validIcon(input.value.trim()))show(input.value.trim());};row.append(input);}
 label.append(row,error);parent.append(label);const clear=this._button(label,tx('no_icon_status_dot'),()=>{if(disabled)return;input.value='';apply('');});clear.disabled=disabled;if(!native)parent.append(node('p','help',tx('icon_suggestions_while_typing_with_a_preview')));return input;}
 _ruleColor(parent,value,commit){const label=node('label','',tx('color')),row=node('div','color-controls'),picker=node('input'),input=node('input'),error=node('p','error');picker.type='color';picker.value=/^#[0-9a-f]{6}$/i.test(value)?value:'#808080';input.type='text';input.value=value||'';input.placeholder=tx('empty_neutral_theme');error.hidden=true;const apply=()=>{const v=input.value.trim();if(v&&!validColor(v)){this._error(input,error,tx('invalid_css_color_2'));return;}const result=commit(v);this._error(input,error,result===true?'':result||'');if(result===true&&/^#[0-9a-f]{6}$/i.test(v))picker.value=v;};input.oninput=apply;input.onchange=apply;picker.oninput=()=>{input.value=picker.value;apply();};picker.onchange=picker.oninput;row.append(picker,input);label.append(row,error);parent.append(label);this._button(label,tx('neutral'),()=>{input.value='';apply();});return input;}
 _rulesPanel(parent,scope){const view=this._config,raw=this._scopeObject(view,scope).rules,key=scope.kind==='column'?'column-rules-'+scope.c:'cell-rules',p=node('div');p.dataset.key=key;parent.append(p);
 if(scope.kind==='cell'){const policy=raw===undefined?'inherit':raw.enabled===false?'off':'own';this._select(p,tx('rules_of_this_cell'),policy,[['inherit',tx('use_default')],['own',tx('own_rules')],['off',tx('off')]],value=>this._edit(next=>{const holder=next.rows[scope.r].cells[scope.c];if(value==='inherit')delete holder.rules;else if(value==='off')holder.rules={...(holder.rules||{}),enabled:false};else{const configured=r=>r&&(r.mode!==undefined||Array.isArray(r.states)||Array.isArray(r.ranges));holder.rules=clone(configured(holder.rules)?holder.rules:configured(next.columns[scope.c].rules)?next.columns[scope.c].rules:this._seedRules(scope));holder.rules.enabled=true;holder.rules.mode??=Array.isArray(holder.rules.ranges)?'ranges':'states';}},true,{label:tx('change_rule_inheritance')}));if(policy==='inherit'){p.append(node('p','help',tx('the_column_rules_apply_own_cell_rules')));return;}if(policy==='off'&&!raw?.mode){p.append(node('p','help',tx('the_column_rules_are_explicitly_switched_off')));return;}}
 else this._check(p,tx('enable_rules'),!!raw&&raw.enabled!==false,(next,value)=>{const holder=next.columns[scope.c];if(value){holder.rules=holder.rules||this._seedRules(scope);holder.rules.enabled=true;}else if(holder.rules)holder.rules.enabled=false;},true);
 if(!raw){p.append(node('p','help',tx('no_own_rules_yet_enabling_creates_an')));return;}
 const enabled=raw.enabled!==false,controls=node('fieldset','rule-controls');controls.disabled=!enabled;p.append(controls);this._select(controls,tx('rule_type'),raw.mode??'states',[['states',tx('states')],['ranges',tx('measurement_ranges')]],value=>this._rulesChange(scope,r=>{r.mode=value;if(value==='ranges'&&!r.ranges)r.ranges=[{above:null,color:'',icon:''}];if(value==='states'&&!r.states)r.states=[];},true));
 const targets=node('fieldset');targets.append(node('legend','',tx('apply_rule_color_to')));controls.append(targets);for(const[k,title,def]of [['icon',tx('icon_status_dot'),true],['text',tx('text'),false],['background',tx('cell_background'),false]])this._check(targets,title,raw.targets?.[k]??def,(next,value)=>{const r=this._scopeObject(next,scope).rules;(r.targets??={})[k]=value;},k==='background');
 if(raw.targets?.background)this._number(controls,tx('rule_background_opacity'),raw.background_opacity,0,100,(next,value)=>{const r=this._scopeObject(next,scope).rules;if(value===undefined)delete r.background_opacity;else r.background_opacity=value;},{optional:true,automatic:tx('automatic_20')});
 controls.append(node('p','help',tx('rules_compare_the_raw_value_before_translation')));
 const mode=raw.mode??'states',list=mode==='states'?raw.states||[]:raw.ranges||[],sourceNote=node('p','help');controls.append(sourceNote);let latestInfo=this._ruleSources(scope);const selectors=[];
 const refresh=()=>{
 latestInfo=this._ruleSources(scope);
 sourceNote.textContent=mode==='states'?(latestInfo.complete?tx('select_a_state_or_enter_your_own'):tx('suggestions_may_be_incomplete_your_own_state')):tx('exactly_one_base_range_the_highest_matching');
 for(const field of selectors){
  const values=[...new Set([...latestInfo.values,...(this._scopeObject(this._matrixView||view,scope).rules?.states||[]).map(r=>r.value)])];
  const signature=JSON.stringify([values,this._hass?.locale?.language]);
  if(field.signature!==signature||field.localize!==this._hass?.localize){
   field.list.replaceChildren(...values.map(value=>{const option=node('option');option.value=value;option.label=this._stateLabel(value,latestInfo.entities[0]);return option;}));
   field.signature=signature;field.localize=this._hass?.localize;
  }
 }
};this._ruleRefreshers.push(refresh);
 const entries=list.map((entry,index)=>({entry,index}));if(mode==='ranges')entries.sort((a,b)=>(a.entry.above===null?-Infinity:a.entry.above)-(b.entry.above===null?-Infinity:b.entry.above));
 for(const {entry,index}of entries){const box=node('div','rule-row');controls.append(box);box.append(node('div','rule-heading',mode==='states'?tx('state_rule',{n:index+1}):entry.above===null?tx('base_range'):tx('from_value',{above:entry.above})));
 if(mode==='states'){
 const input=this._text(box,tx('state'),entry.value,(next,value)=>this._scopeObject(next,scope).rules.states[index].value=value);
 const suggestions=node('datalist');suggestions.id='shfd-state-'+scope.kind+'-'+(scope.r??'column')+'-'+scope.c+'-'+index;
 input.setAttribute('list',suggestions.id);box.append(suggestions);selectors.push({list:suggestions,index});
 }
 else if(entry.above===null){const label=node('label','',tx('base_range')),i=node('input');i.type='text';i.value=tx('all_values_below_the_first_limit');i.readOnly=true;label.append(i);box.append(label);}
 else{const label=node('label','',tx('from_value_inclusive')),i=node('input'),err=node('p','error');i.type='number';i.step='any';i.value=String(entry.above);err.hidden=true;label.append(i,err);box.append(label);i.oninput=()=>this._error(i,err);i.onchange=()=>{if(i.validity.badInput||!i.value.trim()||!Number.isFinite(Number(i.value))){this._error(i,err,tx('please_enter_a_finite_number'));return;}const result=this._rulesChange(scope,r=>r.ranges[index].above=Number(i.value),true);this._error(i,err,result===true?'':result);};}
 this._ruleColor(box,entry.color,value=>this._rulesChange(scope,r=>r[mode==='states'?'states':'ranges'][index].color=value));this._iconField(box,tx('icon_optional'),entry.icon,value=>this._rulesChange(scope,r=>r[mode==='states'?'states':'ranges'][index].icon=value),!enabled);
 const remove=this._button(box,mode==='states'?tx('remove_state_rule'):tx('remove_range'),()=>this._rulesChange(scope,r=>r[mode==='states'?'states':'ranges'].splice(index,1),true));remove.disabled=mode==='ranges'&&entry.above===null;}
 const add=this._button(controls,mode==='states'?tx('add_state_rule'):tx('add_range'),()=>this._rulesChange(scope,r=>{if(mode==='states'){r.states??=[];const used=new Set(r.states.map(e=>e.value));let value=this._ruleSources(scope).values.find(v=>!used.has(v)),i=1;while(value===undefined){const candidate='zustand_'+i++;if(!used.has(candidate))value=candidate;}r.states.push({value,color:'',icon:''});}else{r.ranges??=[{above:null,color:'',icon:''}];const used=new Set(r.ranges.filter(e=>e.above!==null).map(e=>e.above));let n=0;while(used.has(n))n++;r.ranges.push({above:n,color:'',icon:''});}},true));add.disabled=list.length>=MAX_RULES;
 if(scope.kind==='column')this._button(p,tx('remove_column_rules'),()=>this._edit(next=>delete this._scopeObject(next,scope).rules,true,{label:tx('remove_column_rules')}));refresh();
 }

 _render(){const left=this._matrixScroll?.scrollLeft||0,top=this._matrixScroll?.scrollTop||0;if(!this._config)return;for(const p of this.shadowRoot.querySelectorAll('details[data-key]')){if(p.open)this._open.add(p.dataset.key);else this._open.delete(p.dataset.key);}let v;try{v=this._config;}catch(e){this.shadowRoot.replaceChildren(node('p','error',e.message));return;}this._selected.r=Math.min(this._selected.r,v.row_count-1);this._selected.c=Math.min(this._selected.c,v.column_count-1);this._matrixView=v;this._inheritanceViews=[];this._ruleRefreshers=[];this._iconPickers=[];
 const root=node('div');root.append(node('p','help',tx('editor_intro',{version:VERSION})));this._buildHistory(root);
 const structure=this._panel(root,'structure',tx('table'));this._text(structure,tx('title'),v.title,(next,x)=>next.title=x);structure.append(node('p','help',tx('an_empty_title_hides_the_title_row')));const dimensions=node('div','pair');structure.append(dimensions);this._number(dimensions,tx('data_rows'),v.row_count,1,MAX_ROWS,(next,x)=>next.row_count=x,{rebuild:true});this._number(dimensions,tx('value_columns'),v.column_count,1,MAX_COLS,(next,x)=>next.column_count=x,{rebuild:true});structure.append(node('p','help',tx('the_row_heading_is_an_additional_column')));this._check(structure,tx('show_row_headings'),v.show_row_headers,(next,x)=>next.show_row_headers=x);this._check(structure,tx('show_column_headings'),v.show_column_headers,(next,x)=>next.show_column_headers=x);
 this._text(structure,tx('heading_of_the_row_column'),v.row_header,(next,x)=>next.row_header=x);const cols=this._panel(structure,'column-names',tx('names_of_columns'));v.columns.slice(0,v.column_count).forEach((col,c)=>{const box=node('fieldset');box.append(node('legend','',tx('value_column',{n:c+1})));cols.append(box);this._text(box,tx('label'),col.name,(next,x)=>next.columns[c].name=x);});const rows=this._panel(structure,'row-names',tx('names_of_rows'));v.rows.slice(0,v.row_count).forEach((row,r)=>this._text(rows,tx('row_2',{n:r+1}),row.name,(next,x)=>next.rows[r].name=x));
 const cp=this._panel(root,'cell',tx('cells'));this._buildMatrix(cp,v);const selection=node('div','pair');cp.append(selection);this._rowSelect=this._select(selection,tx('row'),this._selected.r,v.rows.slice(0,v.row_count).map((row,r)=>[r,(r+1)+': '+(row.name||tx('no_heading'))]),x=>this._chooseCell(Number(x),this._selected.c,'row-select'));this._columnSelect=this._select(selection,tx('column'),this._selected.c,v.columns.slice(0,v.column_count).map((col,c)=>[c,(c+1)+': '+(col.name||tx('no_heading'))]),x=>this._chooseCell(this._selected.r,Number(x),'column-select'));
 const{r,c}=this._selected,cell=v.rows[r].cells[c];this._cellContext=node('p','context',v.rows[r].name+' → '+v.columns[c].name);cp.append(this._cellContext);this._buildActions(cp,v);const actionPanel=cp.querySelector('details[data-key=cell-actions]');this._button(actionPanel,tx('clear_this_cell_completely'),()=>this._edit(next=>next.rows[r].cells[c]=emptyCell(),true));const source=this._panel(cp,'cell-source',tx('content'));this._select(source,tx('value_source'),cell.type,[['entity',tx('entity')],['template',tx('template_jinja')],['text',tx('text_simple_markdown')]],x=>this._edit(next=>next.rows[r].cells[c].type=x,true));source.append(node('p','help',tx('switching_the_source_keeps_inactive_entity_text')));
 if(cell.type==='entity'){this._text(source,tx('entity'),cell.entity,(next,x)=>next.rows[r].cells[c].entity=x.trim(),{entity:true});this._text(source,tx('attribute_optional'),cell.attribute,(next,x)=>{if(x.trim())next.rows[r].cells[c].attribute=x.trim();else delete next.rows[r].cells[c].attribute;});this._text(source,tx('custom_unit_optional'),cell.unit,(next,x)=>{if(x)next.rows[r].cells[c].unit=x;else delete next.rows[r].cells[c].unit;});source.append(node('p','help',tx('without_an_attribute_the_state_is_used')));}else if(cell.type==='template'){this._text(source,tx('jinja_template'),cell.template,(next,x)=>next.rows[r].cells[c].template=x,{multiline:true});source.append(node('p','help',tx('example_states_sensor_bath_humidity_evaluated_on')));}else{this._text(source,tx('text_markdown'),cell.text,(next,x)=>next.rows[r].cells[c].text=x,{multiline:true,live:true});source.append(node('p','help',tx('simple_markdown_bold_italic_code_links_no')));}
 const own=this._panel(cp,'cell-display-options',tx('display_of_this_cell'));this._optionControls(own,{kind:'cell',r,c},cell.type==='entity'?OPTION_KEYS:['align']);this._button(own,tx('remove_own_display_defaults'),()=>this._edit(next=>{for(const k of OPTION_KEYS)delete next.rows[r].cells[c][k];},true));own.append(node('p','help',tx('source_attribute_custom_unit_text_text_template')));const rulesPanel=this._panel(cp,'rules',tx('colors_and_icons')),cellRules=node('div'),columnRules=node('div');this._rulesScope??='cell';const showScope=value=>{this._rulesScope=value;cellRules.hidden=value!=='cell';columnRules.hidden=value!=='column';};this._select(rulesPanel,tx('rules_apply_to'),this._rulesScope,[['cell',tx('cell')],['column',tx('column')]],showScope);rulesPanel.append(cellRules,columnRules);showScope(this._rulesScope);this._rulesPanel(cellRules,{kind:'cell',r,c});this._rulesPanel(columnRules,{kind:'column',c});this._buildFormatTransfer(cp,v);const columnPanel=this._panel(cp,'selected-column',tx('defaults_for_column',{name:v.columns[c].name}));this._inheritanceViews.push(current=>columnPanel.querySelector('summary').textContent=tx('defaults_for_column',{name:current.columns[c].name}));this._columnLayout(columnPanel,c);this._columnDefaults(columnPanel,c);
 const app=this._panel(root,'appearance',tx('appearance'));this._layoutPanel(app);this._tableDefaults(app);const look=this._panel(app,'font-and-lines',tx('font_and_lines'));for(const[key,title,min,max]of [['font_size',tx('font_size_px'),8,32]])this._number(look,title,v.appearance?.[key],min,max,(next,x)=>{next.appearance??={};if(x===undefined)delete next.appearance[key];else next.appearance[key]=x;},{optional:true});for(const[k,title]of [['grid',tx('show_table_lines')]])this._check(look,title,v.appearance?.[k]!==false,(next,x)=>(next.appearance??={})[k]=x);
 const hb=this._panel(app,'header-backgrounds',tx('heading_backgrounds'));this._backgroundControl(hb,'column-header-background',tx('column_heading_background'),'appearance.column_header_background',BACKGROUND_DEFAULTS.column);this._backgroundControl(hb,'row-header-background',tx('row_heading_background'),'appearance.row_header_background',BACKGROUND_DEFAULTS.row);const rb=this._panel(app,'row-backgrounds',tx('alternating_row_backgrounds'));this._check(rb,tx('enable_alternating_row_backgrounds'),v.appearance?.striped!==false,(next,x)=>(next.appearance??={}).striped=x,true);const controls=node('fieldset','stripe-controls');controls.disabled=v.appearance?.striped===false;rb.append(controls);this._backgroundControl(controls,'row-odd-background',tx('background_a_rows_1_3_5'),'appearance.row_backgrounds.odd',BACKGROUND_DEFAULTS.odd);this._backgroundControl(controls,'row-even-background',tx('background_b_rows_2_4_6'),'appearance.row_backgrounds.even',BACKGROUND_DEFAULTS.even);app.append(node('p','help',tx('default_14_px_font_row_spacing_and')));
 const list=node('datalist');list.id='shfd-table-entities';const icons=node('datalist');icons.id='shfd-table-icon-suggestions';for(const value of ['mdi:weather-windy','mdi:timer-sand','mdi:check-circle-outline','mdi:alert-circle-outline','mdi:help-circle-outline','mdi:thermometer','mdi:thermometer-low','mdi:thermometer-high','mdi:water-percent','mdi:water','mdi:window-open-variant','mdi:window-closed-variant','mdi:door-open','mdi:door-closed','mdi:lightbulb','mdi:lightbulb-off','mdi:home','mdi:information-outline','mdi:fan','mdi:close-circle-outline']){const o=node('option');o.value=value;icons.append(o);}
 this.shadowRoot.replaceChildren(node('style','',EDITOR_STYLE),root,list,icons);this._matrixScroll.scrollLeft=left;this._matrixScroll.scrollTop=top;this._refreshInheritance(v);this._refreshFormatView(v);if(this._hass)this.hass=this._hass;
 }
}
if(!customElements.get(EDITOR))customElements.define(EDITOR,SHFDMarkdownTableEditor);
if(!customElements.get(TAG))customElements.define(TAG,SHFDMarkdownTableCard);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type===TAG))window.customCards.push({type:TAG,get name(){return tx('card_name');},get description(){return tx('card_description');},preview:false});
console.info('SHFD Markdown Table Card '+VERSION+' loaded');
})();
