// SHFD FreshAirIQ Raumkarte (Next) | ha-card-collection | 0.10.0-dev
// Innen und Außen mit getrennten Messwert-, Farb- und Kacheleinstellungen.
const VERSION='0.10.0-dev';
const BUILD=buildInfo(VERSION);
// Sprache: Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch. Die deutschen Texte stehen im Code, EN (unten) enthält die englischen Entsprechungen.
let LANG=null;
const langOf=h=>{const l=h?.locale?.language??h?.language;return typeof l==='string'&&l?(l.toLowerCase().startsWith('de')?'de':'en'):null;};
const isDe=()=>(LANG??langOf(document.querySelector('home-assistant')?.hass))==='de';
const tr=s=>typeof s==='string'&&!isDe()?(EN[s]??s):s;
const LOCALIZED=[];
function localize(target,keys){for(const k of keys)if(typeof target[k]==='string')LOCALIZED.push([target,k,target[k]]);}
function applyLanguage(){for(const[o,k,de]of LOCALIZED)o[k]=tr(de);}
function setLang(h){const l=langOf(h);if(!l||l===LANG)return false;LANG=l;applyLanguage();return true;}
