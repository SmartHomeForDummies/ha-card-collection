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
