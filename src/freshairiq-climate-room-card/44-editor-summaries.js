 _refreshSummaries() {
  if(!this._config||!this.shadowRoot)return;
  const panels=[...this.shadowRoot.querySelectorAll('details[data-key]')];
  const set=(key,title,note)=>{const p=panels.find(p=>p.dataset.key===key),summary=p?.querySelector('summary');if(summary)summary.textContent=title+(note?' — '+note:'');};
  const title=typeof this._config.title==='string'?this._config.title.trim():'';
  set('general',tr('Kartentitel'),title||tr('ausgeblendet'));
  const rooms=this._config.rooms||[],count=rooms.length+' '+(rooms.length===1?tr('Raum'):tr('Räume'));
  set('indoor',tr('Innen'),count);set('rooms',tr('Räume'),count);
  const out=this._config.outdoor;set('outdoor',tr('Außen'),out?(out.show_room_heading===false?tr('eingerichtet, Überschrift aus'):tr('eingerichtet')):tr('nicht eingerichtet'));
  set('appearance',tr('Aussehen'),Object.keys(this._config.appearance||{}).length||this._config.design?tr('individuell eingestellt'):tr('Standardwerte'));
  rooms.forEach((r,i)=>{
   const payload=this._hass?.states?.[r.recommendation_entity]?.attributes?.freshairiq_room_payload;
   const name=(typeof r.name==='string'&&r.name.trim())||(typeof payload?.name==='string'&&payload.name.trim())||tr('Raum ')+(i+1);
   const own=['show_room_heading','details_label_mode','show_details','hide_missing_details','detail_fields'].filter(k=>r[k]!==undefined);
   const note=own.length===0?tr('Vorgaben übernommen'):own.length===1&&own[0]==='detail_fields'?tr('Eigene Detailfelder'):tr('Eigene Anzeigeeinstellungen (')+own.length+')';
   set('room-'+i,name,note);
  });
 }
