import fs from "node:fs";
const FILE = "./scripts/publish-approved-offices.mjs";
let c = fs.readFileSync(FILE, "utf8").replace(/\r\n/g, "\n");
if (c.includes("reviewed-suggestion")) { console.log("already patched"); process.exit(0); }
function rep(from, to) {
  const n = c.split(from).length - 1;
  if (n !== 1) throw new Error("Anchor found " + n + " times (expected 1): " + from.slice(0, 60));
  c = c.replace(from, () => to);
}
rep('    verifiedDate: "",', '    verifiedDate: (s.moderatedAt ? new Date(s.moderatedAt) : new Date()).toISOString().slice(0, 10),');
rep('    verifiedBy: "unverified community suggestion",', '    verifiedBy: "Wegen Guide admin review",');
rep('    source: "community-suggestion",', '    source: "reviewed-suggestion",');
fs.writeFileSync(FILE, c, "utf8");
console.log("publish script patched");