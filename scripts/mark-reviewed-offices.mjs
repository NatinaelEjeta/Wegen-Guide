import fs from "node:fs";
import pkg from "@prisma/client";

const { PrismaClient } = pkg;
const db = new PrismaClient();
const FILE = "./src/data/providers.json";

const data = JSON.parse(fs.readFileSync(FILE, "utf8").replace(/^\uFEFF/, ""));
const approved = await db.officeSuggestion.findMany({
  where: { status: "approved" },
  select: { id: true, moderatedAt: true },
});
const byId = new Map(approved.map((s) => [`community-${s.id}`, s]));

let changed = 0;
let untouched = 0;
for (const p of data.providers) {
  if (p.source !== "community-suggestion") continue;
  const s = byId.get(p.id);
  if (!s) { untouched++; continue; }
  p.source = "reviewed-suggestion";
  p.verifiedBy = "Wegen Guide admin review";
  p.verifiedDate = (s.moderatedAt ?? new Date()).toISOString().slice(0, 10);
  changed++;
}

if (changed > 0) {
  fs.copyFileSync(FILE, FILE + ".bak");
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n", "utf8");
}
console.log(`Marked as reviewed: ${changed}, left as unverified: ${untouched}`);
await db.$disconnect();