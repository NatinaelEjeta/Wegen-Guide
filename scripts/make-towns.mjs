import fs from "node:fs";
import XLSX from "xlsx";


const input = process.argv[2];
if (!input || !fs.existsSync(input)) throw new Error("Workbook not found: " + input);
const wb = XLSX.readFile(input);
const sheet = wb.Sheets["eth_admincapitals"];
if (!sheet) throw new Error("Sheet eth_admincapitals not found. Sheets: " + wb.SheetNames.join(", "));

const clean = (s) => String(s ?? "").split(/\s+/).filter(Boolean).join(" ");
const towns = XLSX.utils
  .sheet_to_json(sheet)
  .filter((r) => r.name && Number.isFinite(Number(r.x_coord)) && Number.isFinite(Number(r.y_coord)))
  .map((r) => ({
    name: clean(r.name),
    lat: Math.round(Number(r.y_coord) * 1e4) / 1e4,
    lng: Math.round(Number(r.x_coord) * 1e4) / 1e4,
    level: Number(r.adm_p_lvl),
    region: clean(r.adm1_name),
  }));

const out = {
  source: "OCHA Ethiopia / CSA / BoFED - COD-AB v04 administrative capitals (CC BY-IGO). https://data.humdata.org/dataset/cod-ab-eth",
  note: "level 0 = national capital, 1 = regional capital, 2 = zone capital, 3 = woreda capital. English names only.",
  towns,
};
fs.writeFileSync("./src/data/towns.json", JSON.stringify(out), "utf8");
console.log("Wrote", towns.length, "towns");