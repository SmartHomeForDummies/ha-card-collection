// Gemeinsame Eingabefelder für Karten-Editoren (Mixin).
// Zweck: Zahlen-, Text- und Farbfelder mit Prüfung, Fehlerhinweis und Zurücksetzen, einheitlich für alle Editoren ohne ha-form.
// Export: SHFD_EDITOR_INPUTS mit _button, _fieldError, _numberControl, _text, _colorInput.
//   Einbinden nach der Editor-Klasse: Object.assign(MeinEditor.prototype, SHFD_EDITOR_INPUTS);
// Benötigt global: tr(text) für Texte, el(tag, cls, text), validColor(value), tokenHex(value).
// Benötigt am Editor: this._emit() meldet eine Änderung; this._hass (optional).
// Optionale Hooks am Editor für Farbfelder: _tokenColor(value) liefert die tatsächlich geltende Farbe als Hex (oder null), sonst gilt tokenHex(value).
// Optionale Hooks am Editor für Entitätsfelder (Parameter domain von _text):
//   _bindEntityInput(input, domain) hängt Vorschlagsliste und Fokus-Verhalten an das Feld.
//   _entityNote(entityId, domain) liefert einen Hinweistext zur Entität oder einen leeren Text.
// Texte: Die Karte stellt die englischen Übersetzungen der hier verwendeten tr()-Texte bereit.
const SHFD_EDITOR_INPUTS = {
 _button(parent,text,fn){const b=el('button','',text);b.type='button';b.onclick=fn;parent.append(b);return b;},
 _fieldError(input,message='') {
  if(!input._climateError){
   const note=el('p','field-error');note.id='climate-error-'+(this._feedbackCounter=(this._feedbackCounter||0)+1);note.setAttribute('role','status');
   input._climateError=note;
   const host=input.closest?.('label')||input.parentNode;
   host?.append(note);input.setAttribute('aria-describedby',note.id);
  }
  input._climateError.textContent=message?message+tr(' Die Vorschau behält den letzten gültigen Wert.'):'';
  input._climateError.hidden=!message;input.setCustomValidity(message);input.setAttribute('aria-invalid',message?'true':'false');
  return !message;
 },
 _numberControl(parent,title,value,options,commit) {
  const label=el('label','',title),row=el('div','field-row'),input=el('input'),status=el('p','help value-status');
  input.type='number';input.min=String(options.min??0);input.max=String(options.max??100);input.step=String(options.step??'any');
  input.value=value??'';input.placeholder=options.automatic||tr('Leer = automatisch');input.setAttribute('aria-label',options.aria||title);
  const sync=accepted=>{status.textContent=accepted===undefined?(options.automatic||tr('Automatisch')):tr('Eigener Wert: ')+accepted+(options.unit??' px')+(options.shared?tr(' — auf allen Bildschirmgrößen'):'');reset.disabled=accepted===undefined&&input.value===''&&!input.validity.badInput;};
  const apply=()=>{
   reset.disabled=false;
   if(input.validity.badInput)return this._fieldError(input,tr('Bitte eine vollständige Zahl eingeben.'));
   const raw=input.value.trim(),next=raw===''?undefined:Number(raw);
   if(next!==undefined&&(!Number.isFinite(next)||next<Number(input.min)||next>Number(input.max)))return this._fieldError(input,tr('Bitte einen Wert zwischen ')+input.min+tr(' und ')+input.max+tr(' eingeben.'));
   if(next!==undefined&&options.step===1&&!Number.isInteger(next))return this._fieldError(input,tr('Bitte eine ganze Zahl eingeben.'));
   this._fieldError(input);
   try{if(commit(next,input)===false)return false;}catch(error){return this._fieldError(input,error.message);}
   sync(next);return true;
  };
  const reset=this._button(row,tr('Zurücksetzen'),()=>{
   this._fieldError(input);
   try{if(commit(undefined,input)===false)return;}catch(error){this._fieldError(input,error.message);return;}
   input.value='';sync(undefined);
  });reset.setAttribute('aria-label',title+tr(': Automatisch verwenden'));
  row.append(input);row.children[0]===reset&&row.append(reset);
  label.append(row,status);parent.append(label);this._fieldError(input);sync(value);
  input.oninput=apply;input.onchange=apply;
  return input;
 },
 _text(parent,title,value,fn,domain,clear=false) {
  const label=el('label','',title),row=el('div','field-row'),input=el('input');input.type='text';input.value=value??'';input.autocomplete='off';
  if(domain)this._bindEntityInput?.(input,domain);
  const hint=el('p','help');hint.hidden=true;
  const validate=()=>{
   const text=input.value.trim();
   if(domain&&text&&!/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(text))return this._fieldError(input,tr('Bitte eine vollständige Entitäts-ID wie sensor.wohnzimmer_temperatur eingeben.'));
   this._fieldError(input);
   if(domain&&text&&this._hass?.states){hint.textContent=this._entityNote?.(text,domain)||'';hint.hidden=!hint.textContent;}
   else hint.hidden=true;
   return true;
  };
  input.oninput=()=>{reset.disabled=input.value==='';validate();};
  input.onchange=()=>{if(!validate())return;fn(input.value.trim());this._emit();reset.disabled=input.value==='';};
  const reset=this._button(row,domain||clear?tr('Leeren'):tr('Zurücksetzen'),()=>{input.value='';validate();fn('');this._emit();reset.disabled=true;});
  reset.disabled=input.value==='';reset.setAttribute('aria-label',title+tr(': eigene Eingabe entfernen'));
  row.append(input);row.append(reset);label.append(row,hint);parent.append(label);this._fieldError(input);
  return input;
 },
 _colorInput(parent,title,value,fn,placeholder=tr('Leer = neutral'),options={}) {
  const label=el('label','',title),row=el('div','color-row'),picker=el('input'),text=el('input'),shown=this._tokenColor?.(value)??tokenHex(value)??value??'';
  picker.type='color';picker.value=/^#[0-9a-f]{6}$/i.test(shown)?shown:'#808080';picker.setAttribute('aria-label',title+tr(': Farbe auswählen'));
  text.type='text';text.value=shown;text.placeholder=placeholder;
  const status=el('p','help value-status');
  const sync=()=>{status.textContent=text.value?tr('Farbwert: ')+(text.value===shown&&shown!==value?value:text.value):placeholder;reset.disabled=!options.reset&&text.value==='';};
  const apply=()=>{
   const value=text.value.trim();
   if(value&&!validColor(value)){reset.disabled=false;return this._fieldError(text,tr('Bitte eine gültige CSS-Farbe eingeben, zum Beispiel #90CAF9 oder var(--primary-color).'));}
   this._fieldError(text);
   try{if(fn(value,text)===false)return false;}catch(error){return this._fieldError(text,error.message);}
   if(/^#[0-9a-f]{6}$/i.test(value))picker.value=value;
   this._emit();sync();return true;
  };
  const reset=this._button(row,options.resetLabel||(/Theme|automatisch/i.test(placeholder)?tr('Zurücksetzen'):tr('Leeren')),()=>{
   this._fieldError(text);
   if(options.reset){options.reset(text);return;}
   text.value='';apply();
  });reset.setAttribute('aria-label',title+': '+(options.resetLabel||tr('eigenen Farbwert entfernen')));
  row.append(picker,text,reset);label.append(row,status);parent.append(label);this._fieldError(text);sync();
  picker.oninput=()=>{text.value=picker.value;apply();};picker.onchange=picker.oninput;
  text.oninput=apply;text.onchange=apply;
  return text;
 },
};
