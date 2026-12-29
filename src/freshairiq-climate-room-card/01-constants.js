const VENT_GROUPS = {red:'#ef9a9a',orange:'#ffb74d',blue:'#90caf9',yellow:'#ffe082',green:'#a5d6a7',cyan:'#80deea',grey:'#b0bec5'};
const HEX = {ok:'#4ade80',warn:'#f59e0b',alert:'#ef4444',heat:'#f97316',moving:'#facc15',open:'#38bdf8',light:'#facc15',muted:'#64748b'};
const V=g=>`var(--hrc-v-${g})`;
const VERY_HIGH='color-mix(in srgb, var(--hrc-alert), black 25%)';
const tokenHex=v=>{const s=String(v??'').trim();if(s===VERY_HIGH)return'#b33333';const m=/^var\(--hrc-(v-)?([a-z]+)\)$/.exec(s);return m?(m[1]?VENT_GROUPS:HEX)[m[2]]??null:null;};
const OUTDOOR_TYPES=Object.freeze({
 humidity:{name:'Relative Feuchte',label:'Relative Feuchte',unit:'%',kind:'relative_humidity'},
 absolute_humidity:{name:'Absolute Feuchte',label:'Abs. Feuchte',unit:'g/m³',kind:'absolute_humidity'},
 temperature:{name:'Temperatur',label:'Temperatur',unit:'°C',kind:'temperature'},
 dew_point:{name:'Taupunkt',label:'Taupunkt',unit:'°C',kind:'dew_point'},
 custom:{name:'Eigene Messgröße',label:'Messwert',unit:'',kind:null},
});
const DEFAULT_OUTDOOR_TYPES=['humidity','absolute_humidity','temperature','dew_point'];
const MAX_OUTDOOR_COLUMNS=6;
const ACTIONS={check_sensor:'Sensor prüfen',close:'Schließen',continue_ventilating:'Weiterlüften',ventilate:'Lüften',do_not_ventilate:'Nicht lüften',wait:'Warten',okay:'In Ordnung',ventilate_for_cooling:'Zum Kühlen lüften',monitor_only:'Nur beobachten',ventilate_indirectly:'Indirekt lüften',open_fully:'Vollständig öffnen',unknown:'Unbekannt'};
const ACTION_BACKGROUND_DEFAULTS=Object.freeze({ventilate:V('red'),close:V('orange')});
const ACTION_BACKGROUND_PRIORITY=['ventilate','open_fully','ventilate_indirectly','ventilate_for_cooling','close','continue_ventilating','do_not_ventilate','check_sensor','monitor_only','wait','okay'];
const RISKS={low:'Gering',slightly_elevated:'Leicht erhöht',elevated:'Erhöht',high:'Hoch',very_high:'Sehr hoch',unknown:'Unbekannt'};
const A_COLORS={check_sensor:V('red'),close:V('orange'),continue_ventilating:V('blue'),ventilate:V('blue'),do_not_ventilate:V('red'),wait:V('yellow'),okay:V('green'),ventilate_for_cooling:V('cyan'),monitor_only:V('grey'),ventilate_indirectly:V('blue'),open_fully:V('blue')};
const R_COLORS={low:V('green'),slightly_elevated:V('yellow'),elevated:V('orange'),high:V('red'),very_high:VERY_HIGH};
// Die vier Innenspalten an einer Stelle; „states“ und „colors“ gibt es nur bei Textwerten (Empfehlung, Schimmelrisiko).
const INDOOR_COLUMNS=[
 {entity:'recommendation_entity',kind:'recommendation',name:'Empfehlung',label:'Empfehlung',attribute:'action',states:ACTIONS,colors:A_COLORS},
 {entity:'absolute_humidity_entity',kind:'absolute_humidity',name:'Absolute Feuchte',label:'Abs. Feuchte',attribute:'absolute_humidity',unit:'g/m³'},
 {entity:'temperature_entity',kind:'temperature',name:'Temperatur',label:'Temperatur',attribute:'temperature',unit:'°C'},
 {entity:'mould_entity',kind:'mould',name:'Schimmelrisiko',label:'Schimmelrisiko',attribute:'mould_level',states:RISKS,colors:R_COLORS},
];
const ROOM_MEASURES=[...INDOOR_COLUMNS,{entity:'humidity_entity',attribute:'humidity',unit:'%'}];
const indoorColumn=kind=>INDOOR_COLUMNS.find(m=>m.kind===kind);
const DEFAULT_RULES={temperature:[{above:null,color:V('blue')},{above:18,color:V('green')},{above:24,color:V('yellow')},{above:26,color:V('orange')},{above:28,color:V('red')}],absolute_humidity:[{above:null,color:V('blue')},{above:7,color:V('green')},{above:10,color:V('yellow')},{above:12,color:V('orange')},{above:14,color:V('red')}],relative_humidity:[{above:null,color:V('blue')},{above:40,color:V('green')},{above:70,color:V('yellow')},{above:85,color:V('orange')}],dew_point:[{above:null,color:V('blue')},{above:0,color:V('cyan')},{above:10,color:V('green')},{above:16,color:V('yellow')},{above:20,color:V('orange')}]};
const OUT_DEFAULTS={...DEFAULT_RULES,temperature:[{above:null,color:V('blue')},{above:0,color:V('cyan')},{above:10,color:V('green')},{above:20,color:V('yellow')},{above:28,color:V('orange')}]};
const DETAIL_DEFS=[
 ['reason','Begründung der Empfehlung','Empfehlung & Raumklima','text'],
 ['house_aligned_action','Hausabgestimmte Empfehlung','Empfehlung & Raumklima','action'],
 ['ventilation_blocked','Lüften eingeschränkt','Empfehlung & Raumklima','blocked','',p=>p.pollen_blocked===true||p.outdoor_pm25_blocked===true],
 ['mould_level','Schimmelrisiko','Empfehlung & Raumklima','risk'],
 ['temperature','Temperatur','Empfehlung & Raumklima','number','°C'],
 ['humidity','Relative Luftfeuchtigkeit','Empfehlung & Raumklima','number','%'],
 ['absolute_humidity','Absolute Feuchte','Empfehlung & Raumklima','number','g/m³'],
 ['co2','CO₂-Konzentration','Empfehlung & Raumklima','integer','ppm',p=>p.co2_available===true],
 ['voc','VOC-Konzentration','Empfehlung & Raumklima','voc','',p=>p.voc_available===true],
 ['pm25','Feinstaub (PM2,5)','Empfehlung & Raumklima','number','µg/m³',p=>p.pm25_available===true],
 ['surface_rh','Berechnete Oberflächenfeuchtigkeit','Empfehlung & Raumklima','number','%'],
 ['reference_humidity','Absolute Referenzfeuchtigkeit','Empfehlung & Raumklima','number','g/m³'],
 ['delta_g_m3','Feuchteunterschied zur Referenz','Empfehlung & Raumklima','number','g/m³'],
 ['humidity_trend_pct_h','Feuchtigkeitstrend','Empfehlung & Raumklima','number','Prozentpunkte/h'],
 ['goal_state','Lüftungsziele','Lüftung & Prognose','goals'],
 ['forecast_optimal_close_in_min','Voraussichtliche Lüftungsdauer','Lüftung & Prognose','integer','min',p=>p.active!==true&&(p.ventilation_candidate===true||p.cooling_candidate===true)&&numeric(p.forecast_optimal_close_in_min)>0],
 ['theoretical_potential_ml','Theoretisches Entfeuchtungspotenzial','Lüftung & Prognose','number','ml'],
 ['realistic_potential_ml','Realistisches Entfeuchtungspotenzial','Lüftung & Prognose','number','ml'],
 ['potential_ml','Feuchtepotenzial','Lüftung & Prognose','integer','ml'],
 ['potential_horizon_min','Potenzial-Zeithorizont','Lüftung & Prognose','number','min'],
 ['next_5_min_ml','Nächste 5 Minuten','Lüftung & Prognose','integer','ml'],
 ['moisture_effect_next_5_min_ml','Feuchtewirkung nächste 5 Minuten','Lüftung & Prognose','integer','ml'],
 ['forecast_5_min_moisture_effect_ml','Prognostizierter Feuchteentzug in 5 Minuten','Lüftung & Prognose','number','ml'],
 ['temp_next_5_min_c','Temperatur nächste 5 Minuten','Lüftung & Prognose','number','°C'],
 ['forecast_5_min_temperature_change_c','Prognostizierte Temperaturänderung in 5 Minuten','Lüftung & Prognose','number','°C'],
 ['next_5_min_cost','Geschätzte Kosten nächste 5 Minuten','Lüftung & Prognose','currency','€'],
 ['forecast_horizon_min','Prognosezeitraum','Lüftung & Prognose','number','min'],
 ['forecast_moisture_effect_ml','Prognostizierte Feuchtewirkung','Lüftung & Prognose','integer','ml'],
 ['forecast_temperature_change_c','Prognostizierte Temperaturänderung im Prognosezeitraum','Lüftung & Prognose','number','°C'],
 ['forecast_cost','Prognostizierte Wiederaufheizkosten','Lüftung & Prognose','currency','€'],
 ['forecast_confidence','Prognosesicherheit','Lüftung & Prognose','integer','%'],
 ['opening_state','Öffnungszustand','Fenster & Lüftungsvorgang','opening'],
 ['contact_entities','Zugeordnete Fensterkontakte','Fenster & Lüftungsvorgang','entities'],
 ['active','Lüftung aktiv','Fenster & Lüftungsvorgang','boolean'],
 ['close_recommended','Schließen empfohlen','Fenster & Lüftungsvorgang','boolean'],
 ['session_elapsed_min','Laufzeit des Lüftungsvorgangs','Fenster & Lüftungsvorgang','number','min',p=>p.active===true],
 ['session_recommended_duration_min','Empfohlene Lüftungsdauer','Fenster & Lüftungsvorgang','number','min',p=>p.active===true],
 ['temperature_change_c','Temperaturänderung im Lüftungsvorgang','Fenster & Lüftungsvorgang','number','°C',p=>p.active===true],
 ['result_ml','Feuchtebilanz der Lüftung','Fenster & Lüftungsvorgang','integer','ml'],
 ['post_close_stabilization','Ergebnis der letzten Lüftung','Fenster & Lüftungsvorgang','outcome'],
 ['minutes_since_last_ventilation','Zeit seit der letzten Lüftung','Fenster & Lüftungsvorgang','duration'],
 ['moisture_source_active','Feuchtequelle aktiv','Luftqualität & Feuchtequellen','boolean'],
 ['moisture_source_message','Hinweis zur Feuchtequelle','Luftqualität & Feuchtequellen','text'],
 ['moisture_source_recovery','Erholungsphase nach Feuchtequelle','Luftqualität & Feuchtequellen','boolean'],
 ['last_measurement_at','Letzte Messung','Datenqualität & Lernen','date'],
 ['measurement_frame_quality','Qualität des Messwertsatzes','Datenqualität & Lernen','quality'],
 ['measurement_frame_reason','Hinweis zur Messwertqualität','Datenqualität & Lernen','text'],
 ['learning_status','Lernstatus','Datenqualität & Lernen','learning'],
 ['learning_diagnosis','Lerndiagnose','Datenqualität & Lernen','text'],
 ['last_learning_valid','Letzte Lernmessung gültig','Datenqualität & Lernen','boolean'],
 ['learning_samples','Lernmessungen','Datenqualität & Lernen','integer']
];
const OWN_SENSOR_KEYS={humidity:'humidity_entity',temperature:'temperature_entity',absolute_humidity:'absolute_humidity_entity'};
// Messgrößen, deren Sensor FreshAirIQ ab 1.1.1 in external_sensor_entity_ids nennt (nur Werte ohne eigene Umrechnung).
const EXTERNAL_SENSOR_FIELDS=['temperature','humidity','co2','voc','pm25'];
const GOALS={humidity:{name:'Relative Luftfeuchtigkeit',unit:'%',digits:0},co2:{name:'CO₂-Konzentration',unit:'ppm',digits:0},temperature:{name:'Temperatur',unit:'°C',digits:1}};
const DETAIL_ENTITY_KEYS={moisture_source_active:'moisture_source'};
const DEFAULT_DETAILS=['reason','humidity','delta_g_m3','surface_rh','opening_state','measurement_frame_reason'];
const clone=x=>structuredClone(x),norm=x=>String(x??'').trim().toLowerCase().replace(/[ -]+/g,'_');
const missing=s=>!s||['unknown','unavailable',''].includes(s.state);
const numeric=v=>{if(v==null||typeof v==='boolean'||typeof v==='string'&&v.trim()==='')return null;const n=Number(v);return Number.isFinite(n)?n:null;};
const absent=v=>v==null||typeof v==='string'&&(v.trim()===''||['unknown','unavailable'].includes(norm(v)))||Array.isArray(v)&&!v.length;
const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
