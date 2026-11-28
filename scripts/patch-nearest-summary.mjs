import fs from "node:fs";

const files = { geo: "./src/lib/geo.ts", near: "./src/components/offices/NearestOffices.tsx" };
const src = {};
for (const k of Object.keys(files)) src[k] = fs.readFileSync(files[k], "utf8").replace(/\r\n/g, "\n");

if (src.geo.includes("export function nearestTown")) { console.log("already patched"); process.exit(0); }
if (!src.geo.includes("export function nearestArea") || !src.near.includes("areaCenter")) {
  throw new Error("The earlier area/map patch (patch-area-map.mjs) is not applied yet - apply it first.");
}

function rep(key, from, to) {
  const n = src[key].split(from).length - 1;
  if (n !== 1) throw new Error(files[key] + ": anchor found " + n + " times (expected 1): " + from.slice(0, 70));
  src[key] = src[key].replace(from, () => to);
}

/* ---------- geo.ts ---------- */
rep("geo", 'import adminAreasJson from "@/data/admin-areas.json";',
  'import adminAreasJson from "@/data/admin-areas.json";\nimport townsJson from "@/data/towns.json";');

rep("geo", "/** Nearest woreda centre to a point (offline)", `interface TownRow {
  name: string;
  lat: number;
  lng: number;
  level: number;
  region: string;
}
const TOWNS: TownRow[] = (townsJson as unknown as { towns: TownRow[] }).towns;

/** Nearest town/city name to a point (offline, from the official administrative capitals). */
export function nearestTown(
  from: LatLng,
  maxKm = 40
): { name: string; region: string; distanceKm: number } | null {
  let best: TownRow | null = null;
  let bestD = Infinity;
  for (const t of TOWNS) {
    const d = haversineKm(from, { lat: t.lat, lng: t.lng });
    if (d < bestD) {
      bestD = d;
      best = t;
    }
  }
  if (!best || bestD > maxKm) return null;
  const bigCity = best.region === "Addis Ababa" || best.region === "Dire Dawa";
  return { name: bigCity ? best.region : best.name, region: best.region, distanceKm: bestD };
}

/** Nearest woreda centre to a point (offline)`);

/* ---------- NearestOffices.tsx ---------- */
rep("near", '  areaCenter,\n} from "@/lib/geo";',
  '  areaCenter,\n  nearestTown,\n} from "@/lib/geo";\nimport { fill, summaryText } from "@/lib/nearestSummary";');

rep("near", "  const showMapToggle =", `  const [showAll, setShowAll] = useState(false);
  const txt = summaryText(lang);
  const userTown = useMemo(() => (position ? nearestTown(position) : null), [position]);
  const userTownName = userTown?.name ?? "";
  // "your city" = offices within about 15 km: show the 3 closest; otherwise show the single nearest one
  const summary = useMemo(() => {
    if (!position || providers.length === 0) return null;
    const within = providers.filter((p) => !Number.isNaN(p.distanceKm) && p.distanceKm <= 15);
    if (within.length > 0) return { mode: "same" as const, shown: within.slice(0, 3) };
    return { mode: "other" as const, shown: providers.slice(0, 1) };
  }, [position, providers]);
  let headline = "";
  let subline = "";
  if (summary) {
    const vars = { n: String(summary.shown.length), town: userTownName || txt.unknownTown, service: serviceName };
    if (summary.mode === "same") {
      headline = fill(
        summary.shown.length === 1 ? (serviceName ? txt.sameOne : txt.sameOneG) : serviceName ? txt.sameMany : txt.sameManyG,
        vars
      );
    } else {
      headline = fill(serviceName ? txt.other : txt.otherG, vars);
      const first = summary.shown[0];
      const firstTown = nearestTown({ lat: first.latitude, lng: first.longitude });
      subline = fill(txt.otherSub, {
        place: firstTown?.name || first.woreda || txt.unknownPlace,
        km: String(Math.round(first.distanceKm)),
      });
    }
  }

  const showMapToggle =`);

rep("near", '{t("geo.showingNearby")}',
  '{userTownName ? fill(txt.near, { town: userTownName }) : t("geo.showingNearby")}');

rep("near", "{Math.round(accuracy)} m</span>",
  '{accuracy >= 1000 ? Math.round(accuracy / 1000) + " km" : Math.round(accuracy) + " m"}</span>');

rep("near", '{geoStatus === "ready" && position && roughKm > 0 && (',
  '{!summary && geoStatus === "ready" && position && roughKm > 0 && (');

rep("near", "manualOpen || roughKm > 0) && (", "manualOpen) && (");
rep("near", " && !manualOpen && !(roughKm > 0) && (", " && !manualOpen && (");

rep("near", "      {/* --- list --- */}", `      {summary && (
        <div
          className={
            "rounded-2xl border p-4 " +
            (summary.mode === "same"
              ? "border-primary/30 bg-primary/5"
              : "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40")
          }
        >
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
            <MapPin size={13} aria-hidden />
            {fill(txt.near, { town: userTownName || txt.unknownTown })}
          </p>
          <h3 className="mt-1 text-base font-extrabold leading-snug">{headline}</h3>
          {subline ? <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{subline}</p> : null}
          {roughKm > 0 ? (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
              <span className="text-[11.5px] text-amber-800 dark:text-amber-200">
                {fill(txt.approx, { km: String(roughKm) })}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-full text-[11.5px]"
                onClick={() => setManualOpen(true)}
              >
                {txt.changeArea}
              </Button>
            </div>
          ) : null}
        </div>
      )}

      {/* --- list --- */}`);

rep("near", "{providers.map((p) => (", "{(summary && !showAll ? summary.shown : providers).map((p) => (");

rep("near", "        {providers.length === 0 && (", `        {summary && providers.length > summary.shown.length ? (
          <Button variant="outline" className="h-11 rounded-xl font-bold" onClick={() => setShowAll((v) => !v)}>
            {showAll ? txt.showFewer : fill(txt.showAll, { n: String(providers.length) })}
          </Button>
        ) : null}
        {providers.length === 0 && (`);

for (const k of Object.keys(files)) fs.writeFileSync(files[k], src[k], "utf8");
console.log("patched: geo.ts, NearestOffices.tsx");