import {readdirSync,readFileSync,writeFileSync} from "node:fs";
const dir = "src/house-status-card/";
const out = process.argv[2] || "dist/house-status-card.js";
const files = readdirSync(dir).filter(f => f.endsWith(".js")).sort();
writeFileSync(out, files.map(f => readFileSync(dir + f, "utf8")).join(""));
console.log("built", out, "from", files.length, "files");
