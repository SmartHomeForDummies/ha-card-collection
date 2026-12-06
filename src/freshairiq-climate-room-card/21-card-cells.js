 _color(kind,value){
  const category=colorRule(this._config,kind);
  if(category.enabled===false)return null;
  if(indoorColumn(kind)?.states){const color=stateColor(this._config,kind,value);return validColor(color)?color:null;}
  return matchRange(rangesFor(this._config,kind),value);
 }
 _actionBackground(){const cfg=this._config.appearance?.action_background;if(!isObj(cfg)||cfg.enabled!==true)return null;const colors={...ACTION_BACKGROUND_DEFAULTS,...(isObj(cfg.colors)?cfg.colors:{})};let best=null,rank=Infinity;const visit=room=>{if(!isObj(room))return;const data=this._roomValue(room,'recommendation_entity');if(data.available){let action=norm(data.value);if(action==='ok')action='okay';const color=colors[action];if(typeof color==='string'&&color&&validColor(color)){const index=ACTION_BACKGROUND_PRIORITY.indexOf(action),r=index<0?99:index;if(r<rank){rank=r;best=color;}}}if(Array.isArray(room.children))room.children.forEach(visit);};(this._config.rooms||[]).forEach(visit);return best;}
 _paintCard(card,color){if(!this._ink.has(color))this._ink.set(color,ink(color,this));const text=this._ink.get(color),dark=text==='#000000';card.style.background=color;card.style.color=text;card.style.setProperty('--primary-text-color',text);card.style.setProperty('--secondary-text-color',dark?'rgba(0,0,0,.68)':'rgba(255,255,255,.75)');card.style.setProperty('--divider-color',dark?'rgba(0,0,0,.2)':'rgba(255,255,255,.3)');}
 _paint(cell,color){if(!color)return;cell.style.background=color;if(!this._ink.has(color))this._ink.set(color,ink(color,this));cell.style.color=this._ink.get(color);}
 _cell(room,key){
  const m=INDOOR_COLUMNS.find(c=>c.entity===key),data=this._roomValue(room,key);let text='–',color=null;
  if(data.available){
   if(m.states){let v=norm(data.value);if(v==='ok')v='okay';text=m.states[v]||String(data.value);color=this._color(m.kind,v);}
   else{text=this._formatValue(data.value,data.unit);if(text!=='–')color=this._color(m.kind,data.value);}
  }
  const label=climateColumnLabel(this._config,key,m.name),cell=el(data.entityId?'button':'div','cell',text);
  cell.setAttribute('aria-label',`${label}: ${text}`);
  if(data.entityId){cell.type='button';cell.title=`${label}: ${text}\n${this._state(data.entityId)?.attributes?.friendly_name||data.entityId}`;cell.onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:data.entityId},bubbles:true,composed:true}));}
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
 _detailText(def,room,p,usable){const[id,,,type,unit,predicate]=def;if(predicate&&(!usable||!predicate(p)))return{skip:true};let value=usable?p[id]:null;if(id==='humidity'){const d=this._roomValue(room,'humidity_entity');value=d.available?d.value:null;}if(absent(value))return{text:null};if(type==='number'||type==='integer')return{text:numeric(value)===null?null:this._formatValue(value,unit||'',type==='integer'?0:1)};if(type==='boolean')return{text:value===true?tr('Ja'):value===false?tr('Nein'):null};if(type==='entities')return{text:Array.isArray(value)?value.map(id=>this._state(id)?.attributes?.friendly_name||id).join('\n'):null};if(type==='date'){const d=new Date(value);if(!Number.isFinite(d.getTime()))return{text:null};try{return{text:new Intl.DateTimeFormat(this._locale(),{dateStyle:'short',timeStyle:'short'}).format(d)};}catch{return{text:d.toLocaleString(this.locale)};}}if(type==='duration'){const n=numeric(value);if(n===null||n<0)return{text:null};const m=Math.round(n),d=Math.floor(m/1440),h=Math.floor(m%1440/60),r=m%60;return{text:d?`${d} d ${h} h`:h?`${h} h ${r} min`:`${r} min`};}const maps={opening:{closed:tr('Geschlossen'),open:tr('Geöffnet'),tilted:tr('Gekippt'),cross:tr('Querlüftung')},quality:{stale:tr('Veraltet / zeitlich versetzt'),excellent:tr('Sehr gut'),held:tr('Gehaltene Messwerte'),insufficient:tr('Unzureichend'),ok:tr('In Ordnung')},learning:{base_estimate:tr('Basisschätzung')}};return{text:maps[type]?.[norm(value)]||String(value)};}
