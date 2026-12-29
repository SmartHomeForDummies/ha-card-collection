Object.assign(SHFDFreshAirIQRoomCardEditor.prototype,SHFD_EDITOR_INPUTS);
if(!customElements.get('shfd-freshairiq-room-card-editor'))customElements.define('shfd-freshairiq-room-card-editor',SHFDFreshAirIQRoomCardEditor);
if(!customElements.get('shfd-freshairiq-room-card'))customElements.define('shfd-freshairiq-room-card',SHFDFreshAirIQRoomCard);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type==='shfd-freshairiq-room-card'))window.customCards.push({type:'shfd-freshairiq-room-card',get name(){return tr('SHFD FreshAirIQ Raumkarte');},preview:false,get description(){return tr('FreshAirIQ Raumübersicht mit getrennten Innen- und Außeneinstellungen, Raumdetails, Wetterkarte und Messwertfarben.');}});
console.info(isDe()?'SHFD FreshAirIQ Raumkarte '+BUILD.full+' geladen':'SHFD FreshAirIQ Room Card '+BUILD.full+' loaded');
