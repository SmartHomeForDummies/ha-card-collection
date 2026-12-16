// Prüft, ob die Farb-Konstanten im Code (Anzeige im Editor) mit den Tokens in src/shared/design-tokens.css übereinstimmen.
// Verglichen werden HEX, RISK_COLORS und VENT_GROUPS mit dem dunklen Standarddesign (Block :host).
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
const block = /:host\s*\{([^}]*)\}/.exec(css);
if (!block) { fail('design-tokens.css', 'Block :host nicht gefunden'); process.exit(1); }
const tokens = Object.fromEntries([...block[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]));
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
  if (!checked) console.log(`${d.name}: keine Farb-Konstanten, übersprungen`);
}
process.exit(errors ? 1 : 0);
