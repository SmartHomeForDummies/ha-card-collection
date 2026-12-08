 // Formatting clipboard is private to this editor. Only confirmation changes config.
 _formatState(){return this._formatTransfer??={source:null,targets:new Set(),selecting:false,review:null,signature:null,cursor:null,message:'',error:false};}
 _cancelFormat(message='Übertragung abgebrochen.'){
  const state=this._formatState();const active=state.selecting||state.review||state.targets.size;
  state.selecting=false;state.review=null;state.targets.clear();state.signature=null;state.cursor=null;
  if(active){state.message=message;state.error=false;this._refreshFormatView();}return !!active;
 }
 _formatMeta(cfg,r,c){
  const cell=cfg.rows[r].cells[c],entity=cell.type==='entity'?this._hass?.states?.[cell.entity]:null,data=rawRuleValue(cfg,r,c,this._hass,null);
  const domain=cell.entity?.split('.')[0];
  const options=!cell.attribute&&Array.isArray(entity?.attributes?.options)?entity.attributes.options.filter(v=>typeof v==='string'):!cell.attribute&&['binary_sensor','switch','input_boolean'].includes(domain)?['on','off']:[];
  return {unit:!cell.attribute&&typeof entity?.attributes?.unit_of_measurement==='string'?entity.attributes.unit_of_measurement.trim():'',available:!!data.available&&!data.problematic,numeric:!!data.available&&!data.problematic&&finite(data.value)!==null,options,enumLike:!cell.attribute&&(entity?.attributes?.device_class==='enum'||options.length>0)};
 }
 _copyFormat(){
  const cfg=this._config,{r,c}=this._selected,rules=effectiveRules(cfg,r,c),state=this._formatState();
  const list=(rules?.mode??'states')==='ranges'?rules?.ranges:rules?.states;
  if(!rules||rules.enabled===false||!list?.length){state.message='Diese Zelle hat keine aktiven, befüllten Regeln.';state.error=true;this._refreshFormatView();return false;}
  this._cancelFormat();this._pendingPaste=null;this._pendingDelete=null;
  state.source={rules:clone(rules),description:cfg.rows[r].name+' → '+cfg.columns[c].name,key:r+':'+c,signature:configSignature(cfg),meta:this._formatMeta(cfg,r,c)};
  state.message='Regeln kopiert. Jetzt Zielzellen auswählen.';state.error=false;
  this._refreshActions(cfg);this._refreshFormatView(cfg);return true;
 }
 _startFormat(){
  const state=this._formatState();if(!state.source)return false;
  this._pendingPaste=null;this._pendingDelete=null;state.selecting=true;state.review=null;state.signature=configSignature(this._config);state.cursor={...this._selected};
  state.message='Zielmodus: Antippen markiert oder entmarkiert Zellen. Noch keine Änderung.';state.error=false;
  this._open.add('cell-matrix');for(const panel of this.shadowRoot.querySelectorAll('details[data-key]'))if(panel.dataset.key==='cell-matrix')panel.open=true;
  this._refreshActions(this._config);this._refreshFormatView();return true;
 }
 _setFormatTargets(keys){
  const state=this._formatState(),cfg=this._config;if(!state.selecting||!state.source)return false;
  const signature=configSignature(cfg);if(state.signature!==signature){this._cancelFormat('Konfiguration geändert; Ziele neu auswählen.');return false;}
  const next=new Set();for(const key of keys){const [r,c]=String(key).split(':').map(Number);if(!Number.isInteger(r)||!Number.isInteger(c)||r<0||c<0||r>=cfg.row_count||c>=cfg.column_count)continue;
   if(state.source.signature===signature&&state.source.key===r+':'+c)continue;next.add(r+':'+c);
  }
  if(next.size>500){state.message='Höchstens 500 Ziele je Durchgang. Die zu große Auswahl wurde nicht übernommen.';state.error=true;this._refreshFormatView();return false;}
  state.targets=next;state.review=null;state.message=next.size+' Zielzellen markiert. Noch keine Änderung.';state.error=false;this._refreshFormatView();return true;
 }
 _formatCellClick(r,c){
  const state=this._formatState();if(!state.selecting)return this._chooseCell(r,c,'matrix');
  const keys=new Set(state.targets),key=r+':'+c;keys.has(key)?keys.delete(key):keys.add(key);state.cursor={r,c};return this._setFormatTargets(keys);
 }
 _formatArea(area){
  const cfg=this._config,{r,c}=this._selected,keys=new Set(this._formatState().targets);
  for(let y=0;y<cfg.row_count;y++)for(let x=0;x<cfg.column_count;x++)if(area==='all'||area==='row'&&y===r||area==='column'&&x===c)keys.add(y+':'+x);
  return this._setFormatTargets(keys);
 }
 _formatPlan(){
  const state=this._formatState(),cfg=this._config,signature=configSignature(cfg);
  if(!state.source)throw Error('Zuerst Regeln kopieren.');
  if(state.signature!==signature)throw Error('Konfiguration geändert. Ziele bitte neu auswählen.');
  if(!state.targets.size)throw Error('Mindestens eine Zielzelle auswählen.');
  if(state.targets.size>500)throw Error('Höchstens 500 Ziele je Durchgang.');
  const plan={signature,sourceSignature:configSignature(state.source),changed:[],identical:0,own:0,off:0,warnings:[]};
  for(const key of state.targets){
   const [r,c]=key.split(':').map(Number);
   if(!Number.isInteger(r)||!Number.isInteger(c)||r<0||c<0||r>=cfg.row_count||c>=cfg.column_count)throw Error('Eine Zielposition ist nicht mehr sichtbar.');
   const own=cfg.rows[r].cells[c].rules;
   if(own!==undefined&&configSignature(own)===configSignature(state.source.rules)){plan.identical++;continue;}
   plan.changed.push({r,c});if(own!==undefined){plan.own++;if(own.enabled===false)plan.off++;}
   const meta=this._formatMeta(cfg,r,c),reasons=[];
   if((state.source.rules.mode??'states')==='ranges'){
    if(state.source.meta.unit&&meta.unit&&state.source.meta.unit!==meta.unit)reasons.push('Einheit '+state.source.meta.unit+' → '+meta.unit+'; keine Umrechnung');
    if(meta.enumLike)reasons.push('Ziel bietet Zustandsoptionen');else if(meta.available&&!meta.numeric)reasons.push('Rohwert ist keine reine Zahl');else if(!meta.available)reasons.push('Messwerttyp aktuell nicht prüfbar');
   }else if(meta.options.length){const missing=(state.source.rules.states||[]).map(v=>v.value).filter(v=>!['unknown','unavailable'].includes(v)&&!meta.options.includes(v));if(missing.length)reasons.push('Nicht in den verfügbaren Optionen: '+missing.slice(0,4).join(', ')+(missing.length>4?' …':''));}
   if(reasons.length)plan.warnings.push(cfg.rows[r].name+' → '+cfg.columns[c].name+': '+reasons.join('; '));
  }
  return plan;
 }
 _reviewFormat(){
  const state=this._formatState();try{
   const plan=this._formatPlan();state.selecting=false;state.cursor=null;
   state.review=plan.changed.length?plan:null;state.message=plan.changed.length?'Bitte Umfang und Hinweise prüfen.':'Alle Ziele haben bereits dieselben eigenen Regeln. Nichts geändert.';state.error=false;this._refreshFormatView();return true;
  }catch(error){state.review=null;state.message=error.message;state.error=true;this._refreshFormatView();return false;}
 }
 _applyFormat(){
  const state=this._formatState();if(!state.review)return false;
  try{
   const plan=this._formatPlan();if(configSignature(plan)!==configSignature(state.review))throw Error('Konfiguration, Auswahl oder Prüfhinweise geändert. Bitte erneut prüfen.');
   const next=clone(this._config);for(const {r,c}of plan.changed)next.rows[r].cells[c].rules=clone(state.source.rules);
   const result=this._commitConfig(next,{label:'Regeln auf '+plan.changed.length+' Zellen übertragen',rebuild:true});
   if(result!==true)throw Error(result);
   state.message=plan.changed.length+' Zellen formatiert. Inhalte und Anzeigevorgaben bleiben erhalten.';state.error=false;this._refreshFormatView();return true;
  }catch(error){state.review=null;state.message=error.message;state.error=true;this._refreshFormatView();return false;}
 }
 _paintFormatTargets(cfg){
  if(!this._matrixRefs)return;const state=this._formatState(),signature=configSignature(cfg),cursor=state.cursor||this._selected;
  for(const ref of this._matrixRefs.buttons.values()){
   this._updateMatrixButton(ref,cfg);const key=ref.r+':'+ref.c,target=state.targets.has(key);
   ref.button.dataset.formatTarget=target?'true':'false';ref.button.dataset.formatSource=state.source?.signature===signature&&state.source.key===key?'true':'false';
   if(state.selecting){ref.button.setAttribute('aria-pressed',target?'true':'false');ref.td.setAttribute('aria-selected',target?'true':'false');ref.button.tabIndex=ref.r===cursor.r&&ref.c===cursor.c?0:-1;ref.button.setAttribute('aria-label',cfg.rows[ref.r].name+' → '+cfg.columns[ref.c].name+(target?'; als Regelziel markiert':'; als Regelziel markieren'));}
  }
 }
 _refreshFormatView(cfg=this._config){
  if(!cfg)return;const state=this._formatState();this._paintFormatTargets(cfg);const ui=this._formatUI;if(!ui)return;
  const {r,c}=this._selected,rule=effectiveRules(cfg,r,c),entries=(rule?.mode??'states')==='ranges'?rule?.ranges:rule?.states;
  ui.copy.disabled=!rule||rule.enabled===false||!entries?.length;ui.start.disabled=!state.source;
  ui.source.textContent=state.source?'Kopierte Regelquelle: '+state.source.description:'Noch keine Regeln kopiert.';
  ui.mode.textContent=state.selecting?'Zielmodus aktiv: Matrixklick markiert, statt die Zelle zu bearbeiten.':'Normaler Bearbeitungsmodus';
  ui.count.textContent=state.targets.size+' Zielzellen markiert.';ui.message.textContent=state.message;ui.message.className=state.error?'error':'help';ui.message.hidden=!state.message;
  for(const b of ui.areaButtons)b.disabled=!state.selecting;ui.review.disabled=!state.targets.size||!state.source;
  ui.confirm.hidden=!state.review;if(state.review){const p=state.review;ui.summary.textContent=p.changed.length+' Zellen ändern; '+p.identical+' bereits identisch. '+p.own+' eigene Regelsätze werden ersetzt, darunter '+p.off+' ausgeschaltete. Alle geänderten Ziele erhalten unabhängige eigene Regelkopien.';
   ui.warnings.replaceChildren(...p.warnings.slice(0,10).map(text=>node('p','help','⚠ '+text)));if(p.warnings.length>10)ui.warnings.append(node('p','help','Weitere '+(p.warnings.length-10)+' Ziele mit Hinweisen.'));ui.apply.textContent='Regeln auf '+p.changed.length+' Zellen anwenden';}
 }
 _buildFormatTransfer(parent,cfg){
  const p=this._panel(parent,'rule-transfer','Nur Farb- und Icon-Regeln übertragen'),ui={areaButtons:[]};
  ui.source=node('p','help');ui.mode=node('p','help');ui.mode.setAttribute('role','status');ui.count=node('p','help');ui.message=node('p','help');ui.message.setAttribute('role','status');p.append(ui.source,ui.mode,ui.count,ui.message);
  const bar=node('div','action-buttons');p.append(bar);
  ui.copy=this._button(bar,'Wirksame Regeln kopieren',()=>this._copyFormat());ui.start=this._button(bar,'Zielzellen auswählen',()=>this._startFormat());
  for(const [area,label]of [['row','Diese Zeile markieren'],['column','Diese Spalte markieren'],['all','Alle sichtbaren Zellen markieren']])ui.areaButtons.push(this._button(bar,label,()=>this._formatArea(area)));
  ui.areaButtons.push(this._button(bar,'Markierung leeren',()=>this._setFormatTargets([])));ui.review=this._button(bar,'Übertragung prüfen',()=>this._reviewFormat());this._button(bar,'Abbrechen',()=>this._cancelFormat());
  ui.confirm=node('div','format-confirm');ui.confirm.setAttribute('role','group');ui.confirm.setAttribute('aria-label','Regelübertragung bestätigen');ui.summary=node('p');ui.warnings=node('div');ui.confirm.append(ui.summary,ui.warnings);ui.apply=this._button(ui.confirm,'Regeln anwenden',()=>this._applyFormat());this._button(ui.confirm,'Auswahl ändern',()=>this._startFormat());p.append(ui.confirm);
  p.append(node('p','help','Nur Regeln werden kopiert. Inhalte, Templates, Einheiten und Nachkommastellen bleiben erhalten. Zielregeln werden ersetzt, nicht zusammengeführt. Ein Rückgängig-Schritt stellt den vorherigen Zustand wieder her.'));
  p.append(node('p','help','Nur sichtbare Ziele, höchstens 500 je Durchgang. Hinweise ersetzen keine fachliche Prüfung. Keine Einheitenumrechnung oder Zustandsumbenennung. Kopien folgen späteren Quelländerungen nicht.'));
  this._formatUI=ui;this._refreshFormatView(cfg);
 }

