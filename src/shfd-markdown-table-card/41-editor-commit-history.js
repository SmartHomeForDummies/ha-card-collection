 _edit(change,rebuild=false,meta={}){
  let next;try{next=clone(this._config);change(next);}catch(error){return error.message||String(error);}
  return this._commitConfig(next,{...meta,rebuild});
 }
 _commitConfig(candidate,{label='Einstellung ändern',rebuild=false,selection,mergeKey=null}={}){
  let next;try{next=normalize(candidate);}catch(error){return error.message||String(error);}
  const previous=this._config;
  if(configSignature(next)===configSignature(previous))return true;
  const before=clone(previous),beforeSelection={...this._selected},now=Date.now(),last=this._undoStack.at(-1);
  const afterSelection=selection?{...selection}:{...this._selected};
  afterSelection.r=Math.max(0,Math.min(afterSelection.r,next.row_count-1));
  afterSelection.c=Math.max(0,Math.min(afterSelection.c,next.column_count-1));
  if(mergeKey&&last?.mergeKey===mergeKey&&now-last.time<1000&&configSignature(last.after)===configSignature(before)){
   Object.assign(last,{after:clone(next),afterSelection,time:now,label});
  }else{
   this._undoStack.push({before,after:clone(next),beforeSelection,afterSelection,label,mergeKey,time:now});
   if(this._undoStack.length>20)this._undoStack.shift();
  }
  this._redoStack=[];this._pendingPaste=null;this._pendingDelete=null;
  this._cancelFormat('Konfiguration geändert; Ziele neu auswählen.');
  this._config=next;this._selected=afterSelection;this._actionError=false;this._actionMessage=label+'.';
  this._afterCommit(rebuild);return true;
 }
 _afterCommit(rebuild){
  this._technicalMessage='';
  try{this._emitConfig();}catch(error){this._technicalError(error,'Die Änderung wurde übernommen, die Vorschau konnte nicht benachrichtigt werden.');}
  this._updateEditor(rebuild);
 }
 _updateEditor(rebuild){
  try{if(rebuild)this._render();else this._refreshCellLabels(this._config);}
  catch(error){this._technicalError(error,'Die Änderung wurde übernommen, der Editor konnte nicht vollständig aktualisiert werden.');}
  if(this._technicalNote){this._technicalNote.textContent=this._technicalMessage||'';this._technicalNote.hidden=!this._technicalMessage;}
 }
 _technicalError(error,message){
  console.error('SHFD Tabellenkarte:',error);this._technicalMessage=message+' Bitte den Editor erneut öffnen.';
  if(!this._technicalNote){this._technicalNote=node('p','error');this._technicalNote.setAttribute('role','alert');this.shadowRoot.append(this._technicalNote);}
  this._technicalNote.textContent=this._technicalMessage;this._technicalNote.hidden=false;
 }
 _buildHistory(parent){
  const bar=node('div','action-buttons');bar.setAttribute('aria-label','Änderungsverlauf');parent.append(bar);
  this._historyUI={undo:this._button(bar,'Rückgängig',()=>this._undo()),redo:this._button(bar,'Wiederholen',()=>this._redo())};
  this._technicalNote=node('p','error');this._technicalNote.textContent=this._technicalMessage||'';this._technicalNote.hidden=!this._technicalMessage;this._technicalNote.setAttribute('role','alert');parent.append(this._technicalNote);
 }
 _emitConfig(){this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:clone(this._config)},bubbles:true,composed:true}));}_undo(){return this._historyStep(false);}_redo(){return this._historyStep(true);}
 _historyStep(redo){this._cancelFormat('Übertragung wegen einer anderen Aktion beendet.');const from=redo?this._redoStack:this._undoStack,to=redo?this._undoStack:this._redoStack,e=from.at(-1);if(!e)return false;const expected=redo?e.before:e.after;if(configSignature(this._config)!==configSignature(expected)){this._undoStack=[];this._redoStack=[];this._pendingPaste=null;this._pendingDelete=null;this._actionMessage='Der Verlauf passt nicht mehr zur Konfiguration.';this._actionError=true;this._render();return false;}const value=redo?e.after:e.before;try{normalize(value);}catch(error){this._actionMessage=error.message;this._actionError=true;this._render();return false;}from.pop();e.mergeKey=null;to.push(e);this._config=clone(value);this._selected={...(redo?e.afterSelection:e.beforeSelection)};this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=(redo?'Wiederholt: ':'Rückgängig: ')+e.label;this._actionError=false;this._cancelFormat('Verlauf geändert; Ziele neu auswählen.');this._afterCommit(true);return true;}
 _copy(kind){this._cancelFormat('Übertragung wegen einer anderen Aktion beendet.');if(!['cell','row','column'].includes(kind))return false;const v=this._config,{r,c}=this._selected,value=kind==='cell'?clone(v.rows[r].cells[c]):kind==='row'?clone(v.rows[r]):{column:clone(v.columns[c]),cells:v.rows.map(row=>clone(row.cells[c]||emptyCell()))},description=kind==='cell'?v.rows[r].name+' → '+v.columns[c].name:kind==='row'?v.rows[r].name:v.columns[c].name;this._clipboard={kind,value,description};this._pendingPaste=null;this._pendingDelete=null;this._actionMessage=({cell:'Zelle',row:'Zeile',column:'Spalte'}[kind])+' kopiert: '+description;this._actionError=false;this._refreshActions(v);return true;}
 _pasteCandidate(k,clip,v,r,c){if(!clip||clip.kind!==k)throw Error('Keine passende Quelle in der Zwischenablage.');const next=clone(v);if(k==='cell')next.rows[r].cells[c]=clone(clip.value);else if(k==='row'){const s=clone(clip.value),existing=next.rows[r].cells;s.cells=[...s.cells,...clone(existing.slice(s.cells.length))];next.rows[r]=s;}else if(k==='column'){next.columns[c]=clone(clip.value.column);for(let i=0;i<Math.min(next.rows.length,clip.value.cells.length);i++)next.rows[i].cells[c]=clone(clip.value.cells[i]);}return normalize(next);}
 _targetOccupied(k,v,r,c){if(k==='cell')return cellOccupied(v.rows[r].cells[c]);if(k==='row')return v.rows[r].name!=='Zeile '+(r+1)||v.rows[r].cells.some(cellOccupied)||Object.keys(v.rows[r]).some(x=>!['name','cells'].includes(x));return v.columns[c].name!=='Spalte '+(c+1)||v.columns[c].align!==undefined||v.rows.some(row=>cellOccupied(row.cells[c]))||Object.keys(v.columns[c]).some(x=>!['name','align'].includes(x));}
 _paste(k){this._cancelFormat('Übertragung wegen einer anderen Aktion beendet.');this._pendingDelete=null;try{const v=this._config,{r,c}=this._selected,clipboard=clone(this._clipboard),candidate=this._pasteCandidate(k,clipboard,v,r,c);if(configSignature(candidate)===configSignature(v)){this._actionMessage='Quelle und Ziel sind identisch. Nichts geändert.';this._actionError=false;this._pendingPaste=null;this._refreshActions(v);return true;}if(this._targetOccupied(k,v,r,c)){this._pendingPaste={kind:k,r,c,clipboard,signature:configSignature(this._config)};this._actionError=false;this._actionMessage='Belegtes Ziel: Einfügen bestätigen oder abbrechen.';this._refreshActions(v);return true;}return this._runAction(candidate,({cell:'Zelle',row:'Zeile',column:'Spalte'}[k])+' einfügen');}catch(e){this._actionMessage=e.message;this._actionError=true;this._refreshActions();return false;}}
 _confirmPaste(){const p=this._pendingPaste;if(!p)return false;if(p.signature!==configSignature(this._config)||p.r!==this._selected.r||p.c!==this._selected.c){this._pendingPaste=null;this._pendingDelete=null;this._actionMessage='Auswahl oder Konfiguration geändert. Bitte erneut einfügen.';this._actionError=true;this._refreshActions();return false;}try{const next=this._pasteCandidate(p.kind,p.clipboard,clone(this._config),p.r,p.c);this._pendingPaste=null;this._pendingDelete=null;return this._runAction(next,({cell:'Zelle',row:'Zeile',column:'Spalte'}[p.kind])+' einfügen');}catch(e){this._pendingPaste=null;this._actionMessage=e.message;this._actionError=true;this._refreshActions();return false;}}
 _runAction(candidate,label,selection){const result=this._commitConfig(candidate,{label,rebuild:true,selection});if(result!==true){this._actionMessage=result;this._actionError=true;this._refreshActions();return false;}return true;}
