import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const db = new PrismaClient();
const rows = await db.officeSuggestion.findMany({
  where: { providerType: "immigration" },
  select: { name: true, status: true, region: true, woreda: true, latitude: true, longitude: true },
});
for (const r of rows) console.log(`[${r.status}] ${r.name} | ${r.woreda ?? "?"}, ${r.region ?? "?"} (${r.latitude}, ${r.longitude})`);
await db.$disconnect();