 _outdoorColumn(parent,out,own,col,index,count) {
  const cur=()=>outdoorColumns(out)[index]||col,mut=()=>own()[index],typeOf=c=>OUTDOOR_TYPES[c.type]?c.type:'custom';
  const enabled=()=>cur().colors?.enabled===true;
  const title=()=>{const c=cur(),t=OUTDOOR_TYPES[typeOf(c)],l=typeof c.label==='string'&&c.label.trim();return (index+1)+'. '+(l||t.label)+(l||typeOf(c)==='custom'?' ('+t.name+')':'')+tr(' — Farben ')+(enabled()?tr('an'):tr('aus'));};
  const panel=this._panel(parent,'out-col-'+index,''),summary=panel.querySelector('summary'),refresh=()=>{summary.textContent=title();};refresh();
  this._select(panel,tr('Messgröße'),typeOf(cur()),Object.entries(OUTDOOR_TYPES).map(([k,v])=>[k,v.name]),value=>{
   const c=mut();if(c.type!==value){c.type=value;delete c.unit;if(c.colors)delete c.colors.ranges;}this._render();
  });
  const hint=el('p','help');hint.hidden=true;
  const suggest=el('button','',tr('Messgröße übernehmen'));suggest.type='button';suggest.hidden=true;
  const updateHint=()=>{
   const c=cur(),t=typeOf(c),s=c.entity&&this._hass?.states?.[c.entity],suggestion=s?suggestOutdoorType(s):null;
   const mismatch=!!suggestion&&t!=='custom'&&suggestion!==t&&!(t==='dew_point'&&suggestion==='temperature');
   hint.hidden=suggest.hidden=!mismatch;hint.textContent=mismatch?tr('Der Sensor sieht nach „')+OUTDOOR_TYPES[suggestion].name+tr('“ aus, die Spalte ist aber „')+OUTDOOR_TYPES[t].name+tr('“. Mit passender Messgröße stimmen Einheit und Farbgrenzen.'):'';
   suggest.onclick=()=>{const m=mut();m.type=suggestion;delete m.unit;if(m.colors)delete m.colors.ranges;this._emit();this._render();};
  };
  const sensorInput=this._text(panel,tr('Sensor'),cur().entity,value=>{const c=mut();if(value)c.entity=value;else delete c.entity;updateHint();},'out-'+index);
  panel.append(hint,suggest);updateHint();
  {
   const filter=OUTDOOR_SENSOR_FILTERS[typeOf(cur())],list=el('datalist'),note=el('p','help'),unf=(this._unfiltered??=new Set());let populated=false;list.id='climate-out-'+index;
   const fill=()=>{
    const states=this._hass?.states||{},all=Object.keys(states).filter(id=>id.startsWith('sensor.')).sort();
    let ids=all,text='';
    if(filter&&!unf.has(index)){
     const hits=all.filter(id=>{try{return filter.match(states[id]);}catch{return false;}});
     if(hits.length){ids=hits;text=tr('Vorschläge gefiltert nach ')+filter.info+': '+hits.length+tr(' von ')+all.length+tr(' Sensoren.');}
     else text=tr('Kein Sensor mit ')+filter.info+tr(' gefunden. Es werden alle Sensoren vorgeschlagen.');
    }else if(filter)text=tr('Filter aus: Alle ')+all.length+tr(' Sensoren werden vorgeschlagen.');
    list.replaceChildren(...(populated?ids:[]).map(id=>{const o=el('option');o.value=id;return o;}));
    note.textContent=text;note.hidden=!text;
   };
   panel.append(list,note);(this._fillers??=[]).push(fill);sensorInput.addEventListener('focus',()=>{populated=true;fill();},{once:true});
   if(filter)this._check(panel,tr('Alle Sensoren vorschlagen (Filter aus)'),unf.has(index),on=>{if(on)unf.add(index);else unf.delete(index);fill();});
   fill();
  }
  this._text(panel,tr('Spaltenbeschriftung'),cur().label,value=>{const c=mut();if(value)c.label=value;else delete c.label;refresh();}).placeholder=OUTDOOR_TYPES[typeOf(cur())].label;
  this._text(panel,tr('Einheit (optional)'),cur().unit,value=>{const c=mut();if(value)c.unit=value;else delete c.unit;}).placeholder=tr('Automatisch: Einheit des Sensors');
  this._numberControl(panel,tr('Nachkommastellen'),cur().decimals,{min:0,max:4,step:1,unit:'',automatic:tr('Automatisch: 1')},value=>{const c=mut();if(value===undefined)delete c.decimals;else c.decimals=value;return this._emit();});
  const box=el('fieldset');box.append(el('legend','',tr('Farben')));panel.append(box);
  this._check(box,tr('Farben aktivieren'),enabled(),value=>{(mut().colors??={}).enabled=value;refresh();this._emit();this._render();});
  if(!enabled())box.append(el('p','help',tr('Farben sind für diese Spalte ausgeschaltet. Gespeicherte Regeln bleiben erhalten.')));
  else{
  const controls=el('fieldset','color-controls');
  const t=OUTDOOR_TYPES[typeOf(cur())];
  controls.append(el('p','help',t.kind?tr('Zahlenregeln gelten für ')+(cur().unit||t.unit)+tr('. Wertebereiche sind Darstellungshilfen, keine Gesundheitsbewertung.'):tr('Eigene Messgröße: Die Grenzen gelten für den Zahlenwert des Sensors. Ohne Bereiche bleibt die Kachel neutral.')));
  this._ranges(controls,null,{current:()=>cur().colors?.ranges??outdoorDefaultRanges(cur().type),save:next=>{(mut().colors??={}).ranges=next;}});
  box.append(controls);
  }
  this._button(box,tr('Farben zurücksetzen'),()=>{const c=mut();if(c.colors)delete c.colors.ranges;this._emit();this._render();});
  const up=this._button(panel,tr('Nach oben'),()=>{const cols=own();if(index<1)return;[cols[index-1],cols[index]]=[cols[index],cols[index-1]];this._emit();this._render();});up.disabled=index===0;
  const down=this._button(panel,tr('Nach unten'),()=>{const cols=own();if(index>=cols.length-1)return;[cols[index+1],cols[index]]=[cols[index],cols[index+1]];this._emit();this._render();});down.disabled=index>=count-1;
  const remove=this._button(panel,tr('Spalte entfernen'),()=>{const cols=own();if(cols.length<2)return;cols.splice(index,1);this._emit();this._render();});remove.disabled=count<2;
 }
 _tiles(parent,outdoor) {
  const side=this._side(outdoor),who=outdoor?tr('Außenwerte'):tr('Innenwerte'),panel=this._panel(parent,outdoor?'out-tiles':'in-tiles',tr('Kacheln'));
  panel.append(el('p','help',tr('Gilt nur für ')+who+tr('. Die Kachelhöhe ergibt sich aus Texthöhe + 2 × Innenabstand; die größte Kachel einer Zeile bestimmt die gemeinsame Höhe. Ohne eigenen Wert gelten die Standardwerte. Eigene Werte gelten auf allen Bildschirmgrößen, die schmale Ansicht bis 380 CSS-Pixel Fensterbreite. Sehr kleine Schriften erschweren das Lesen und Antippen.')));
  for(const field of ['font_size','padding_vertical']) {
   const limit=CLIMATE_TILE_LIMITS[field],input=this._sideNumber(panel,outdoor,'tile.'+field,limit.label,limit.automatic,limit.min,limit.max);
   input.setAttribute('aria-label',who+': '+limit.label);
   if(field==='padding_vertical')panel.append(el('p','help',tr('Der Wert gilt jeweils oben und unten: 6 px entsprechen zusammen 12 px Innenabstand.')));
  }
  this._sideNumber(panel,outdoor,'item_gap',tr('Abstand zwischen Kacheln (px)'),tr('Automatisch: 8 px, bei schmaler Ansicht 5 px'));
  const tint=el('fieldset');tint.append(el('legend','',tr('Hintergrundtönung')));panel.append(tint);
  const slider=el('input');slider.type='range';slider.min='0';slider.max='100';slider.step='1';slider.value=String(tintStrength(side.tile?.tint_strength));slider.setAttribute('aria-label',who+tr(': Hintergrundtönung, Regler'));tint.append(slider);
  const tl=CLIMATE_TILE_LIMITS.tint_strength;
  const input=this._numberControl(tint,tl.label,side.tile?.tint_strength,{min:0,max:100,step:1,unit:' %',automatic:tr('Automatisch: 12 %')},(value,field)=>{const ok=this._setSide(outdoor,'tile.tint_strength',value,field);if(ok)slider.value=String(value??12);return ok;});
  slider.oninput=()=>{input.value=slider.value;input.oninput();};slider.onchange=slider.oninput;
  this._colorInput(tint,tr('Tönungsfarbe'),side.tile?.tint_color,(value,field)=>this._setSide(outdoor,'tile.tint_color',value||undefined,field),tr('Leer = Theme-Akzentfarbe'),{resetLabel:tr('Zurücksetzen'),reset:field=>{if(this._setSide(outdoor,'tile.tint_color',undefined,field))this._render();}});
  tint.append(el('p','help',tr('Gilt nur für Kacheln ohne Messwertfarbe: 0 % transparent, 100 % deckende Tönungsfarbe. Ohne eigene Farbe gilt die Akzentfarbe des Themes. Bei hoher Stärke auf die Lesbarkeit achten; der Text bleibt deckend.')));
  this._button(panel,tr('Kacheln zurücksetzen'),()=>{const s=this._side(outdoor);delete s.tile;delete s.item_gap;this._emit();this._render();}).setAttribute('aria-label',who+tr(': Kacheln zurücksetzen'));
 }
