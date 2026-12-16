import {readdirSync,readFileSync,writeFileSync} from "node:fs";
const dir = "src/room-tile-card/";
const tokensFile = "src/shared/design-tokens.css";
const out = process.argv[2] || "dist/room-tile-card.js";
const tokens = readFileSync(tokensFile, "utf8").trim();
if (!tokens) throw new Error(`Empty design tokens: ${tokensFile}`);
const files = readdirSync(dir).filter(f => f.endsWith(".js")).sort();
const bundle = [
  `/* Design-Tokens aus ${tokensFile} */`,
  `const DESIGN_TOKENS_CSS = ${JSON.stringify(tokens)};`,
  ...files.map(f => readFileSync(dir + f, "utf8")),
].join("\n");
writeFileSync(out, bundle);
console.log("built", out, "from", files.length, "files + design tokens");
