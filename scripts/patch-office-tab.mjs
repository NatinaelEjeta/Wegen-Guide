import fs from "node:fs";
const FILE = "./src/components/service/OfficeTab.tsx";
let c = fs.readFileSync(FILE, "utf8").replace(/\r\n/g, "\n");
if (c.includes("OfficialLocator")) { console.log("already patched"); process.exit(0); }
function rep(from, to) {
  const n = c.split(from).length - 1;
  if (n !== 1) throw new Error("Anchor found " + n + " times (expected 1): " + from.slice(0, 60));
  c = c.replace(from, () => to);
}
rep('import { NearestOffices } from "@/components/offices/NearestOffices";',
    'import { NearestOffices } from "@/components/offices/NearestOffices";\nimport { OfficialLocator } from "@/components/service/OfficialLocator";');
rep("      <NearestOffices", "      <OfficialLocator serviceId={serviceId} />\n      <NearestOffices");
fs.writeFileSync(FILE, c, "utf8");
console.log("OfficeTab patched");