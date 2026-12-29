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
  panel.append(el('p','help',tr('Nullwerte bleiben sichtbar. Sitzungswerte benötigen eine aktive Lüftung; CO₂ benötigt eine verfügbare Messung. Eine leere Auswahl erzeugt keinen aufklappbaren Detailbereich.')));
  for(const group of new Set(DETAIL_DEFS.map(d=>d[2]))) {
   const box=el('fieldset');box.append(el('legend','',group));
   for(const[id,label]of DETAIL_DEFS.filter(d=>d[2]===group))this._check(box,label,selected.includes(id),checked=>{
    const fields=new Set(target.detail_fields??selected);if(checked)fields.add(id);else fields.delete(id);
    target.detail_fields=DETAIL_DEFS.map(d=>d[0]).filter(id=>fields.has(id));
    const summary=panel.querySelector('summary');if(summary)summary.textContent=tr('Angezeigte Detailfelder (')+target.detail_fields.length+')';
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
