// Prüft, ob die Farb-Konstanten im Code (Anzeige im Editor) mit den Tokens in src/shared/design-tokens.css übereinstimmen.
// Verglichen werden HEX, RISK_COLORS und VENT_GROUPS mit dem dunklen Standarddesign (Block :host).
// Zusätzlich wird PALETTE je Design gegen den passenden CSS-Block geprüft (dark, light, glass).
// Aufruf: node scripts/check-tokens.mjs
import {readdirSync, readFileSync} from 'node:fs';
let errors = 0;
const fail = (where, msg) => { console.error(`::error::${where}: ${msg}`); errors++; };
const norm = (c) => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c).trim());
  if (!m) return null;
  const h = m[1].toLowerCase();
  return '#' + (h.length === 3 ? [...h].map(x => x + x).join('') : h);
};
const css = readFileSync('src/shared/design-tokens.css', 'utf8');
const blocks = {};
for (const m of css.matchAll(/:host(?:\(\[design="(\w+)"\]\))?\s*\{([^}]*)\}/g)) {
  const name = m[1] || 'dark';
  blocks[name] = Object.fromEntries([...m[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(x => [x[1], x[2].trim()]));
}
const tokensFor = (design) => ({...blocks.dark, ...(blocks[design] || {})});
const tokens = tokensFor('dark');
if (!blocks.dark) { fail('design-tokens.css', 'Block :host nicht gefunden'); process.exit(1); }
const SPECS = [
  {name: 'HEX', token: (k) => `--hrc-${k}`, covers: ['--hrc-ok', '--hrc-warn', '--hrc-alert', '--hrc-heat', '--hrc-moving', '--hrc-open', '--hrc-light', '--hrc-muted']},
  {name: 'RISK_COLORS', token: (k) => ({cold: '--hrc-risk-cold', heat: '--hrc-risk-heat', low: '--hrc-alert'}[k]), covers: ['--hrc-risk-cold', '--hrc-risk-heat'], needs: ['HEX']},
  {name: 'VENT_GROUPS', token: (k) => `--hrc-v-${k}`, covers: Object.keys(tokens).filter(t => t.startsWith('--hrc-v-'))},
];
const statement = (code, name) => new RegExp(`^const ${name} = \\{[\\s\\S]*?\\};$`, 'm').exec(code)?.[0];
for (const d of readdirSync('src', {withFileTypes: true}).filter(e => e.isDirectory() && e.name !== 'shared')) {
  const dir = `src/${d.name}/`;
  const code = readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(f => readFileSync(dir + f, 'utf8')).join('\n');
  let checked = 0;
  for (const spec of SPECS) {
    const own = statement(code, spec.name);
    if (!own) continue;
    checked++;
    const before = errors;
    const pre = (spec.needs || []).map(n => statement(code, n)).filter(Boolean).join('\n');
    let obj;
    try { obj = new Function(`${pre}\n${own}\nreturn ${spec.name};`)(); } catch (e) { fail(d.name, `${spec.name} nicht auswertbar (${e.message})`); continue; }
    for (const [key, value] of Object.entries(obj)) {
      const token = spec.token(key);
      if (!token || !(token in tokens)) { fail(d.name, `${spec.name}.${key}: kein passendes Token`); continue; }
      const want = norm(tokens[token]);
      if (!want) { fail(d.name, `${token}: Wert ${tokens[token]} ist keine Hex-Farbe`); continue; }
      if (norm(value) !== want) fail(d.name, `${spec.name}.${key} = ${value}, aber ${token} = ${tokens[token]}`);
    }
    for (const token of spec.covers) {
      if (!Object.keys(obj).some(k => spec.token(k) === token)) fail(d.name, `${token} fehlt in ${spec.name}`);
    }
    if (errors === before) console.log(`${d.name}: ${spec.name} (${Object.keys(obj).length} Werte) stimmt mit den Tokens überein`);
  }
  const pal = statement(code, 'PALETTE');
  if (pal) {
    const assigns = [...code.matchAll(/^PALETTE\.(light|glass)\s*=\s*[^;]+;/gm)].map(m => m[0]).join('\n');
    let obj;
    try { obj = new Function(`${pal}\n${assigns}\nreturn PALETTE;`)(); } catch (e) { fail(d.name, `PALETTE nicht auswertbar (${e.message})`); continue; }
    for (const design of ['dark', 'light', 'glass']) {
      const actual = obj[design];
      if (!actual) { fail(d.name, `PALETTE.${design} fehlt`); continue; }
      const expected = tokensFor(design);
      for (const [key, value] of Object.entries(actual)) {
        const token = key === 'acc' ? '--acc' : `--hrc-${key}`;
        if (!(token in expected)) continue;
        if (String(value).trim() !== expected[token]) fail(d.name, `PALETTE.${design}.${key} = ${value}, aber ${token} = ${expected[token]}`);
      }
      console.log(`${d.name}: PALETTE.${design} (${Object.keys(actual).length} Werte) geprüft`);
    }
    checked++;
  }
  if (!checked) console.log(`${d.name}: keine Farb-Konstanten, übersprungen`);
}
// Feste Farben in Komponenten: nur Tokens oder dokumentierte Ausnahmen (docs/entwicklung/design-tokens.md, "Bewusste Ausnahmen").
// Geprüft werden migrierte Karten. Übersetzungen (9x) und die Editor-Ersatzwerte in 01-constants.js sind ausgenommen.
const SCAN = {
  'shfd-freshairiq-room-card-next': {
    skip: [/^9\d-/, /^01-constants\.js$/],
    allow: {
      '02-config-helpers.js': ['rgba(128, 128, 128, ${n/100})'],
      '03-climate-options.js': ['#17202a', '#FFFFFF', '#000000'],
      '04-appearance-css.js': ['rgba(0, 0, 0, 0.18)', 'rgba(0, 0, 0, 0.22)', 'rgba(0, 0, 0, 0.30)', 'rgba(0, 0, 0, 0.35)'],
      '05-card-css-localize.js': ['rgba(0,0,0,.15)'],
      '21-card-cells.js': ['#000000', 'rgba(0,0,0,.68)', 'rgba(255,255,255,.75)', 'rgba(0,0,0,.2)', 'rgba(255,255,255,.3)'],
      '23-editor-css.js': ['#db4437'],
      '40-editor-core.js': ['rgba(0,0,0,0)'],
      '43-editor-appearance.js': ['#202124'],
    },
  },
};
for (const [card, rule] of Object.entries(SCAN)) {
  const dir = `src/${card}/`;
  for (const f of readdirSync(dir).filter(f => f.endsWith('.js') && !rule.skip.some(r => r.test(f)))) {
    const allowed = rule.allow[f] || [];
    for (const m of readFileSync(dir + f, 'utf8').matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\([^)]*\)/g)) {
      if (!allowed.includes(m[0])) fail(`${card}/${f}`, `feste Farbe ${m[0]} ohne Token oder dokumentierte Ausnahme`);
    }
  }
}
process.exit(errors ? 1 : 0);
