import {readdirSync,readFileSync,writeFileSync} from "node:fs";

const dir = "src/shfd-freshairiq-room-card-next/";
const out = process.argv[2] || "dist/shfd-freshairiq-room-card-next.js";
const files = readdirSync(dir).filter(f => f.endsWith(".js")).sort();
const sha = (process.env.GITHUB_SHA || "local").slice(0, 7);
const badge = `ha-card::after{content:"DEV ${sha}";position:absolute;top:8px;right:8px;z-index:2;padding:2px 6px;border-radius:6px;background:rgba(0,0,0,.55);color:#fff;font:600 10px/1.4 sans-serif;letter-spacing:.04em;pointer-events:none}`;
const prelude = `function buildInfo(version){return{id:"${sha}",version,full:version+"+${sha}",dev:version.includes("-dev")}};\nconst DEV_BADGE_CSS=${JSON.stringify(badge)};\n`;
writeFileSync(out, prelude + files.map(f => readFileSync(dir + f, "utf8")).join(""));
console.log("built", out, "from", files.length, "files at", sha);
