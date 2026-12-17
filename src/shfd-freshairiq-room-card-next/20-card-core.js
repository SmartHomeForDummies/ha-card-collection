const DESIGNS=['theme','dark','light','glass'];
class SHFDFreshAirIQRoomCard extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._ink=new Map();this._weatherToken=0;}
 connectedCallback(){if(this._config){this._ink.clear();this._render();}}
 disconnectedCallback(){this._weatherToken++;}
 _markBuild(){this.dataset.build=BUILD.full;if(BUILD.dev)this.style.setProperty('--hrc-dev',JSON.stringify('DEV '+BUILD.id));else this.style.removeProperty('--hrc-dev');}
 _applyDesign(c){const d=DESIGNS.includes(c.design)?c.design:'theme';this.setAttribute('design',d);if(d==='theme')this.style.setProperty('--acc','var(--primary-color)');else this.style.removeProperty('--acc');}
 static tr(s,h){const l=langOf(h);return l?(l==='de'?s:(EN[s]??s)):tr(s);}
 static getConfigElement(){return document.createElement('shfd-freshairiq-room-card-next-editor');}
 static getStubConfig(){return{type:'custom:shfd-freshairiq-room-card-next',rooms:[]};}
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
