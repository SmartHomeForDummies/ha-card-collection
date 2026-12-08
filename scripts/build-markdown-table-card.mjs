import {readdirSync,readFileSync,writeFileSync} from "node:fs";
const dir = "src/shfd-markdown-table-card/";
const out = process.argv[2] || "dist/shfd-markdown-table-card.js";
const files = readdirSync(dir).filter(f => f.endsWith(".js")).sort();
writeFileSync(out, files.map(f => readFileSync(dir + f, "utf8")).join(""));
console.log("built", out, "from", files.length, "files");
