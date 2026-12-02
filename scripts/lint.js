// A dependency-free lint: every JS file must parse, and index.html must link its assets.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";

const files = ["src", "scripts", "test"].flatMap((dir) =>
  readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => `${dir}/${f}`));
for (const file of files) execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });

const html = readFileSync("src/index.html", "utf8");
for (const asset of ["style.css", "app.js"]) {
  if (!html.includes(asset)) throw new Error(`index.html doesn't link ${asset}`);
}
console.log(`lint: ${files.length} files OK`);
