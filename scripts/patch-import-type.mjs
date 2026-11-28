import fs from "node:fs";
const FILE = "./scripts/import-osm-offices.mjs";
let c = fs.readFileSync(FILE, "utf8").replace(/\r\n/g, "\n");
if (c.includes("const TYPE =")) { console.log("already patched"); process.exit(0); }
function rep(from, to) {
  const n = c.split(from).length - 1;
  if (n !== 1) throw new Error("Anchor found " + n + " times (expected 1): " + from.slice(0, 60));
  c = c.replace(from, () => to);
}
rep('const ONLY_TYPED = flag("--only-typed");',
    'const ONLY_TYPED = flag("--only-typed");\nconst TYPE = (args.find((x) => x.startsWith("--type=")) || "").split("=")[1];');
rep('  if (ONLY_TYPED && type === "other") { skipped.untyped++; continue; }',
    '  if (ONLY_TYPED && type === "other") { skipped.untyped++; continue; }\n  if (TYPE && type !== TYPE) continue;');
fs.writeFileSync(FILE, c, "utf8");
console.log("import script patched");