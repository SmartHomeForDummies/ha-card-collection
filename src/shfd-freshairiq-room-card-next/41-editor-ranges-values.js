 _ranges(parent,kind,target){
  const current=target?.current??(()=>rangesFor(this._config,kind)),rows=current(),notice=el('div','error');notice.setAttribute('role','status');if(!Array.isArray(rows)){notice.textContent=tr('Farbbereiche sind keine Liste. Bitte Standardwerte wiederherstellen.');parent.append(notice);return;}
  notice.textContent=rangeIssues(rows).join(' ');parent.append(notice,el('p','help',tr('Der Grundbereich gilt für alle Werte unterhalb der ersten Grenze. Ab einer Grenze (inklusive) gilt deren Farbe; jede Grenze nur einmal. Leere Farbe = neutrale Kachel.')));const save=target?.save??(next=>{this._colorRule(kind).ranges=next;});
  const entries=rows.map((row,index)=>({row,index})).sort((a,b)=>{const x=rangeLimit(a.row),y=rangeLimit(b.row);return(x===null?Infinity:x)-(y===null?Infinity:y)||a.index-b.index;});
  for(const{row:r,index:i}of entries){if(!r||typeof r!=='object')continue;const line=el('div','rule'),label=el('label','',r.above===null?tr('Grundbereich'):tr('Ab Wert')),input=el('input');input.type='number';input.step='any';input.placeholder=tr('Alle');input.value=r.above??'';input.oninput=()=>this._fieldError(input);input.onchange=()=>{if(input.validity.badInput||!input.checkValidity()){this._fieldError(input,input.validationMessage||tr('Bitte eine gültige Untergrenze eingeben.'));return;}const value=input.value===''?null:Number(input.value),next=clone(current());if(next.some((v,j)=>j!==i&&(value===null?v?.above===null:v?.above!==null&&numeric(v?.above)===value))){input.setCustomValidity(value===null?tr('Es darf nur einen Grundbereich geben.'):tr('Diese Untergrenze ist bereits vorhanden.'));this._fieldError(input,input.validationMessage||tr('Bitte eine gültige Untergrenze eingeben.'));return;}if(r.above===null&&value!==null&&!next.some((v,j)=>j!==i&&v?.above===null)){input.setCustomValidity(tr('Der einzige Grundbereich muss erhalten bleiben.'));this._fieldError(input,input.validationMessage||tr('Bitte eine gültige Untergrenze eingeben.'));return;}this._fieldError(input);next[i].above=value;save(next);this._emit();this._render();};label.append(input);line.append(label);this._colorInput(line,tr('Farbe'),r.color??'',v=>{const next=clone(current());next[i].color=v;save(next);});const remove=this._button(line,'×',()=>{const next=clone(current());next.splice(i,1);save(next);this._emit();this._render();});remove.title=tr('Farbbereich entfernen');remove.disabled=r.above===null&&rows.filter(v=>v?.above===null).length===1;parent.append(line);}
  if(!rows.some(r=>r?.above===null))this._button(parent,tr('+ Grundbereich hinzufügen'),()=>{const next=clone(current());next.unshift({above:null,color:''});save(next);this._emit();this._render();});
  this._button(parent,tr('+ Bereich hinzufügen'),()=>{const next=clone(current()),used=new Set(next.filter(r=>r?.above!==null).map(r=>numeric(r?.above)));let value=0;while(used.has(value))value++;next.push({above:value,color:V('green')});save(next);this._emit();this._render();});
 }

 _values(parent) {
  const panel=this._panel(parent,'in-values',tr('Messwerte'));
  panel.append(el('p','help',tr('Jeder Innenwert hat eigene Beschriftung und eigene Farbregeln. Die Sensoren der einzelnen Räume stehen unter „Räume“. Die Außenwerte werden getrennt eingestellt.')));
  for(const column of INDOOR_COLUMNS)this._valuePanel(panel,column);
  this._button(panel,tr('Beschriftungen zurücksetzen'),()=>{delete this._side(false).column_labels;this._emit();this._render();});
 }
 _valuePanel(parent,{kind:key,label,states,unit}) {
  const side=this._side(false),stateBased=!!states;
  const rule=()=>this._colorRule(key),enabled=()=>side.colors?.[key]?.enabled!==false;
  const panel=this._panel(parent,'in-value-'+key,label),summary=panel.querySelector('summary');
  const refresh=()=>{summary.textContent=label+tr(' — Farben ')+(enabled()?tr('an'):tr('aus'));};refresh();
  this._text(panel,tr('Spaltenbeschriftung'),side.column_labels?.[key],value=>{
   if(value)(side.column_labels??={})[key]=value;
   else if(side.column_labels){delete side.column_labels[key];if(!Object.keys(side.column_labels).length)delete side.column_labels;}
  }).placeholder=label;
  const box=el('fieldset');box.append(el('legend','',tr('Farben')));panel.append(box);
  this._check(box,tr('Farben aktivieren'),enabled(),value=>{rule().enabled=value;refresh();this._emit();this._render();});
  if(!enabled())box.append(el('p','help',tr('Farben sind für diesen Wert ausgeschaltet. Gespeicherte Regeln bleiben erhalten.')));
  else{
  const controls=el('fieldset','color-controls');
  if(stateBased){
   for(const[state,text]of Object.entries(states).filter(([state])=>state!=='unknown'))
    this._colorInput(controls,text,stateColor(this._config,key,state),value=>{(rule().states??={})[state]=value;},tr('Leer = neutrale Kachel'),{resetLabel:tr('Zurücksetzen'),reset:()=>{const r=rule();if(r.states){delete r.states[state];if(!Object.keys(r.states).length)delete r.states;}this._emit();this._render();}});
  } else {
   controls.append(el('p','help',tr('Zahlenregeln gelten für ')+unit+tr('. Wertebereiche sind Darstellungshilfen, keine Schimmel- oder Gesundheitsbewertung.')));
   this._ranges(controls,key);
  }
  box.append(controls);
  }
  this._button(box,tr('Farben zurücksetzen'),()=>{resetSide(this._config,key);this._emit();this._render();});
 }
 _outdoorColumns(parent) {
  const out=this._config.outdoor,panel=this._panel(parent,'out-values',tr('Messwerte')),effective=outdoorColumns(out);
  const own=()=>{if(!Array.isArray(out.columns)||!out.columns.length)out.columns=DEFAULT_OUTDOOR_TYPES.map(type=>({type}));return out.columns;};
  panel.append(el('p','help',tr('Jede Spalte hat eine Messgröße, einen Sensor und eine Beschriftung. Die Messgröße legt Standardname, Einheit und Farbgrenzen fest; Sensor und Beschriftung lassen sich frei ersetzen. „Eigene Messgröße“ hat keine festen Vorgaben. Bis zu ')+MAX_OUTDOOR_COLUMNS+tr(' Spalten. Fehlende oder nicht verfügbare Messwerte erscheinen als –. Der Taupunkt wird nicht berechnet. Die Sensorvorschläge werden nach Messgröße gefiltert, freie Eingabe bleibt möglich. Die Innenwerte werden getrennt eingestellt.')));
  effective.forEach((col,index)=>this._outdoorColumn(panel,out,own,col,index,effective.length));
  const add=this._button(panel,tr('+ Spalte hinzufügen'),()=>{const cols=own(),used=new Set(cols.map(c=>c.type)),type=DEFAULT_OUTDOOR_TYPES.find(t=>!used.has(t))||'custom';cols.push({type});this._open.add('outdoor');this._open.add('out-values');this._open.add('out-col-'+(cols.length-1));this._emit();this._render();});
  add.disabled=effective.length>=MAX_OUTDOOR_COLUMNS;
  this._button(panel,tr('Spalten zurücksetzen'),()=>{delete out.columns;this._emit();this._render();});
 }
