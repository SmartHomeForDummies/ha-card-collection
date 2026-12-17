import {readdirSync,readFileSync,writeFileSync} from "node:fs";
const dir = "src/shfd-freshairiq-room-card-next/";
const sharedDir = "src/shared/";
const out = process.argv[2] || "dist/shfd-freshairiq-room-card-next.js";
const read = (file) => readFileSync(file, "utf8");
const tokensFile = sharedDir + "design-tokens.css";
const tokens = read(tokensFile).trim();
if (!tokens) throw new Error(`Empty design tokens: ${tokensFile}`);
const badge = read(sharedDir + "dev-badge.css").trim();
const buildId = (process.env.BUILD_ID || process.env.GITHUB_SHA || "local").slice(0, 7);
if (!/^[0-9a-z]+$/i.test(buildId)) throw new Error(`Invalid build id: ${buildId}`);
const files = readdirSync(dir).filter(f => f.endsWith(".js")).sort();
const bundle = [
  `/* Design-Tokens aus ${tokensFile} */`,
  `const BUILD_ID = ${JSON.stringify(buildId)};`,
  `const DESIGN_TOKENS_CSS = ${JSON.stringify(tokens)};`,
  `const DEV_BADGE_CSS = ${JSON.stringify(badge)};`,
  read(sharedDir + "build-info.js"),
  read(sharedDir + "editor-inputs.js"),
  ...files.map(f => read(dir + f)),
].join("\n");
writeFileSync(out, bundle);
console.log("built", out, "from", files.length, "files + shared, build", buildId);
