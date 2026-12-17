Object.assign(SHFDFreshAirIQRoomCardEditor.prototype,SHFD_EDITOR_INPUTS);
if(!customElements.get('shfd-freshairiq-room-card-next-editor'))customElements.define('shfd-freshairiq-room-card-next-editor',SHFDFreshAirIQRoomCardEditor);
if(!customElements.get('shfd-freshairiq-room-card-next'))customElements.define('shfd-freshairiq-room-card-next',SHFDFreshAirIQRoomCard);
window.customCards=window.customCards||[];if(!window.customCards.some(c=>c.type==='shfd-freshairiq-room-card-next'))window.customCards.push({type:'shfd-freshairiq-room-card-next',get name(){return isDe()?'SHFD FreshAirIQ Raumkarte (Next)':'SHFD FreshAirIQ Room Card (Next)';},preview:false,get description(){return tr('FreshAirIQ Raumübersicht mit getrennten Innen- und Außeneinstellungen, Raumdetails, Wetterkarte und Messwertfarben.');}});
console.info(isDe()?'SHFD FreshAirIQ Raumkarte (Next) '+BUILD.full+' geladen':'SHFD FreshAirIQ Room Card (Next) '+BUILD.full+' loaded');
