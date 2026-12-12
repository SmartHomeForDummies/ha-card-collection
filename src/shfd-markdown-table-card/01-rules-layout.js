function effectiveRules(cfg,r,c){return cfg.rows[r].cells[c].rules!==undefined?cfg.rows[r].cells[c].rules:cfg.columns[c].rules;}
function rawRuleValue(cfg,r,c,hass,template){const cell=cfg.rows[r].cells[c];if(cell.type==='entity'){const s=hass?.states?.[cell.entity];if(!s)return{available:false};const bad=['unknown','unavailable',''].includes(s.state);if(bad&&cell.attribute)return{available:false};const value=cell.attribute?s.attributes?.[cell.attribute]:s.state;return{available:value!==undefined&&value!==null,problematic:bad,value};}if(cell.type==='template')return template?.ready&&!template.error?{available:true,value:template.value}:{available:false};return{available:true,value:cell.text??''};}
function matchRule(rules,data){if(!rules||rules.enabled===false||!data.available)return null;const mode=rules.mode??'states';let entry;if(mode==='states')entry=(rules.states||[]).find(e=>e.value===String(data.value));else{if(data.problematic)return null;const n=finite(data.value);if(n===null)return null;let limit=-Infinity;for(const e of rules.ranges||[]){const bound=e.above===null?-Infinity:e.above;if(n>=bound&&(!entry||bound>limit)){entry=e;limit=bound;}}}if(!entry)return null;return{entry,targets:{icon:rules.targets?.icon??true,text:rules.targets?.text??false,background:rules.targets?.background??false},opacity:rules.background_opacity??20};}
function normalizeCell(raw,p){if(raw===undefined||raw===null)return emptyCell();if(['string','number','boolean'].includes(typeof raw))return{type:'text',text:String(raw)};if(!object(raw))fail(p,tx('must_be_a_cell_configuration_or_text'));const c=clone(raw);c.type=c.type||(c.template!==undefined?'template':c.entity!==undefined?'entity':'text');if(!['entity','template','text'].includes(c.type))fail(p+'.type',tx('allowed_values_are_entity_template_and_text'));for(const k of ['entity','attribute','template','text','unit'])if(c[k]!==undefined)string(c[k],p+'.'+k);validateOptions(c,p);validateRules(c.rules,p+'.rules');if(c.entity&&!/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(c.entity))fail(p+'.entity',tx('please_enter_a_complete_entity_id'));return c;}

const LAYOUT_TEXTS=['single','multi'],LAYOUT_SPACING={compact:4,normal:8,airy:12};
function validateLayout(v,p='layout',heading=false){
 if(v===undefined)return;if(!object(v))fail(p,tx('must_be_an_object'));
 for(const k of Object.keys(v))if(!(heading?['width','text']:['text','spacing','row_header']).includes(k))fail(p+'.'+k,tx('unknown_layout_option'));
 if(v.text!==undefined&&!LAYOUT_TEXTS.includes(v.text))fail(p+'.text',tx('allowed_values_are_single_and_multi'));
 if(heading){if(v.width!==undefined&&v.width!==null)integer(v.width,40,1000,p+'.width');}
 else{if(v.spacing!==undefined&&!Object.hasOwn(LAYOUT_SPACING,v.spacing))fail(p+'.spacing',tx('allowed_values_are_compact_normal_and_airy'));validateLayout(v.row_header,p+'.row_header',true);}
}
function migrateLayout(cfg){
 validateLayout(cfg.layout);const d=cfg.defaults;
 if(d?.wrap!==undefined){(cfg.layout??={}).text??=d.wrap==='normal'?'multi':'single';delete d.wrap;}
 if(d?.width!==undefined){for(const col of cfg.columns)if(col.width===undefined&&d.width!==null)col.width=d.width;delete d.width;}
 if(d&&!Object.keys(d).length)delete cfg.defaults;
}
function layoutSpacing(cfg){return cfg.layout?.spacing??(cfg.appearance?.cell_padding!==undefined?(cfg.appearance.cell_padding<=4?'compact':cfg.appearance.cell_padding>10?'airy':'normal'):'normal');}
function layoutColumns(cfg){
 const text=cfg.layout?.text??'single',out=[];
 if(cfg.show_row_headers)out.push({index:null,name:cfg.row_header||tx('row_heading'),width:cfg.layout?.row_header?.width??null,text:cfg.layout?.row_header?.text??text});
 for(let c=0;c<cfg.column_count;c++){const col=cfg.columns[c];out.push({index:c,name:col.name||tx('column_2',{n:c+1}),width:col.width??null,text:col.wrap===undefined?text:col.wrap==='normal'?'multi':'single'});}
 return out;
}
function distributeLayout(columns,natural,available){
 const widths=columns.map((c,i)=>c.width??Math.max(64,Math.min(360,Math.ceil(natural[i]||80)))),autos=columns.map((c,i)=>c.width===null?i:-1).filter(i=>i>=0);
 const sum=widths.reduce((a,b)=>a+b,0),extra=Math.max(0,Math.floor(available||0)-sum);
 if(extra&&autos.length){const weight=autos.reduce((n,i)=>n+widths[i],0);let left=extra;autos.forEach((i,j)=>{const add=j===autos.length-1?left:Math.floor(extra*widths[i]/weight);widths[i]+=add;left-=add;});}
 return widths;
}
function tidyLayout(cfg){if(cfg.layout?.row_header&&!Object.keys(cfg.layout.row_header).length)delete cfg.layout.row_header;if(cfg.layout&&!Object.keys(cfg.layout).length)delete cfg.layout;}
function setLayoutColumn(cfg,index,key,value){
 let holder;if(index===null){if(value===undefined&&!cfg.layout?.row_header)return;holder=(cfg.layout??={}).row_header??={};}else holder=cfg.columns[index];
 const property=index===null?key:key==='text'?'wrap':key;
 if(value===undefined)delete holder[property];else holder[property]=key==='text'&&index!==null?(value==='multi'?'normal':'truncate'):value;tidyLayout(cfg);
}
function resetLayout(cfg){delete cfg.layout;if(cfg.defaults){delete cfg.defaults.width;delete cfg.defaults.wrap;}for(const col of cfg.columns){delete col.width;delete col.wrap;}if(cfg.appearance)delete cfg.appearance.cell_padding;}
function styleLayoutCell(cell,layout){
 cell.dataset.layoutText=layout.text;
 if(layout.text==='single'){const full=cell.textContent||'';if(full.trim()){cell.title=cell.title?cell.title+'\n'+full:full;const b=cell.querySelector?.('.entity');if(b)b.title=(b.title?b.title+' — ':'')+full;}}
}
const LAYOUT_STYLE=`
table.layout-table{table-layout:fixed;border-spacing:0}table.layout-table th,table.layout-table td{min-width:0;overflow:hidden;overflow-wrap:normal;word-break:normal;hyphens:manual}
.layout-heading{display:block;min-width:0;max-width:100%}.layout-table .entity{min-width:0;max-width:100%;white-space:inherit;overflow-wrap:normal}.layout-table .cell-content{min-width:0;max-width:100%}.layout-table .cell-text{min-width:0;max-width:100%;overflow-wrap:normal;word-break:normal}
.layout-table [data-layout-text=single],.layout-table [data-layout-text=single] .cell-content{white-space:nowrap;overflow:hidden}.layout-table [data-layout-text=single] .layout-heading,.layout-table [data-layout-text=single] .cell-text{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto}
.layout-table [data-layout-text=multi],.layout-table [data-layout-text=multi] .cell-content{white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal}.layout-table [data-layout-text=multi] .layout-heading,.layout-table [data-layout-text=multi] .cell-text{display:block;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;hyphens:manual;overflow:visible;flex:0 1 auto}
`;

