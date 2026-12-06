class SHFDFreshAirIQRoomCardEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._open=new Set();}
 set hass(h){this._hass=h;setLang(h);if(this._config&&this._renderLang!==isDe()){this._render();return;}this._suggestions();this._refreshSummaries();}
 setConfig(c){const m=pruneConfig(clone(c)),sig=x=>JSON.stringify(pruneConfig(clone(x)));if(this._config&&sig(m)===sig(this._config))return;this._config=clone(m);this._lastEmittedSignature=JSON.stringify(c);this._render();}
 _emit(){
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
 _fillList(domain,ids=Object.keys(this._hass?.states||{}).sort()){(this._wanted??=new Set()).add(domain);const list=this.shadowRoot.querySelector(`#climate-${domain}`);if(list)list.replaceChildren(...ids.filter(id=>id.startsWith(domain+'.')).map(id=>{const o=el('option');o.value=id;return o;}));}
 _button(parent,text,fn){const b=el('button','',text);b.type='button';b.onclick=fn;parent.append(b);return b;}
 _check(parent,title,checked,fn){const label=el('label','check'),input=el('input');input.type='checkbox';input.checked=checked;input.onchange=()=>{fn(input.checked);this._emit();};label.append(input,document.createTextNode(title));parent.append(label);}
 _select(parent,title,value,options,fn){const label=el('label','',title),select=el('select');for(const[key,text]of options){const option=el('option','',text);option.value=key;select.append(option);}select.value=value;select.onchange=()=>{fn(select.value);this._emit();};label.append(select);parent.append(label);}
 _panel(parent,key,title,top=false){const panel=el('details',top?'section-panel':'');panel.dataset.key=key;panel.open=this._open.has(key);panel.append(el('summary','',title));parent.append(panel);return panel;}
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
