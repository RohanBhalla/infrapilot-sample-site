// Copies the site into dist/, the folder the deploy step uploads.
import { cpSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
cpSync("src", "dist", { recursive: true });
console.log("build: wrote dist/");
