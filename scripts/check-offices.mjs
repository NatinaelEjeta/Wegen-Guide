import fs from "node:fs";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const db = new PrismaClient();

const prov = JSON.parse(fs.readFileSync("./src/data/providers.json", "utf8").replace(/^\uFEFF/, "")).providers;
console.log("Published offices:", prov.length);
console.log("  linked to passport:", prov.filter((p) => p.serviceIds.includes("passport")).length);
console.log("  in Addis Ababa region:", prov.filter((p) => p.region === "Addis Ababa").length);

const bySt = await db.officeSuggestion.groupBy({ by: ["status"], _count: true });
console.log("Suggestions by status:", bySt.map((r) => r.status + "=" + r._count).join(", ") || "none");
const imm = await db.officeSuggestion.groupBy({ by: ["status"], where: { providerType: "immigration" }, _count: true });
console.log("Immigration suggestions:", imm.map((r) => r.status + "=" + r._count).join(", ") || "none");
await db.$disconnect();