function sideConfig(config,outdoor=false){const s=config?.[outdoor?'outdoor':'indoor'];return isObj(s)?s:{};}
function colorRule(config,kind){const c=sideConfig(config).colors?.[kind];return isObj(c)?c:{};}
function pruneConfig(c){
 const walk=(o,keep)=>{for(const k of Object.keys(o)){const v=o[k];if(isObj(v)){walk(v);if(!Object.keys(v).length&&!keep?.includes(k))delete o[k];}}};
 if(!isObj(c))return c;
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
function neutralBackground(value,color){const n=tintStrength(value);if(n===0)return'transparent';const base=typeof color==='string'&&color.trim()&&validColor(color.trim())?color.trim():'var(--primary-color, #808080)';return CSS.supports('background','color-mix(in srgb, red 12%, transparent)')?`color-mix(in srgb, ${base} ${n}%, transparent)`:`rgba(128, 128, 128, ${n/100})`;}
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

