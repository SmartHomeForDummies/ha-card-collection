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

