// Prüft die Sprachtabellen der Karten (siehe docs/i18n.md).
// Aufruf: node scripts/check-i18n.mjs
import {readdirSync,readFileSync,existsSync} from "node:fs";
const ph = s => (String(s).match(/\{\w+\}/g) || []).sort().join();
let errors = 0;
const fail = (dir, msg) => { console.error(`::error::${dir}: ${msg}`); errors++; };
for (const d of readdirSync("src", {withFileTypes: true}).filter(e => e.isDirectory())) {
  const dir = "src/" + d.name + "/";
  const file = readdirSync(dir).find(f => /i18n\.js$/.test(f));
  if (!file) continue;
  const text = readFileSync(dir + file, "utf8");
  const start = text.indexOf("const I18N");
  const end = text.indexOf("\n};", start);
  if (start < 0 || end < 0) { fail(d.name, "I18N-Tabelle nicht gefunden"); continue; }
  const I18N = new Function(text.slice(start, end + 3) + ";return I18N;")();
  const base = Object.keys(I18N.en || {});
  if (!I18N.de || !I18N.en) fail(d.name, "de und en sind Pflicht");
  for (const lang of Object.keys(I18N)) {
    for (const key of Object.keys(I18N[lang])) {
      if (!(key in (I18N.en || {}))) fail(d.name, `${lang}.${key} fehlt in en`);
      else if (ph(I18N[lang][key]) !== ph(I18N.en[key])) fail(d.name, `${lang}.${key}: Platzhalter weichen von en ab`);
    }
  }
  for (const key of base) if (I18N.de && !(key in I18N.de)) fail(d.name, `de.${key} fehlt`);
  const code = readdirSync(dir).filter(f => f.endsWith(".js") && f !== file).map(f => readFileSync(dir + f, "utf8")).join("\n");
  if (/\btx\(/.test(code)) {
    const pickers = readdirSync("dist").filter(f => f.includes("picker")).map(f => readFileSync("dist/" + f, "utf8")).join("\n");
    const used = new Set([...code.matchAll(/\btx\('([A-Za-z0-9_]+)'/g), ...pickers.matchAll(/\.text\("([A-Za-z0-9_]+)"/g)].map(m => m[1]));
    for (const key of used) if (!(key in I18N.en)) fail(d.name, `tx('${key}') hat keinen Eintrag`);
    for (const key of base) if (!used.has(key) && !new RegExp(`['"]${key}['"]`).test(code)) fail(d.name, `Schlüssel ${key} wird nicht verwendet`);
  }
  console.log(`${d.name}: ${Object.keys(I18N).join(", ")} (${base.length} Schlüssel)`);
}
process.exit(errors ? 1 : 0);
