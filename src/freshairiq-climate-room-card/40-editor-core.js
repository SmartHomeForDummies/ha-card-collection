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
