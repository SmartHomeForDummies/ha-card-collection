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
