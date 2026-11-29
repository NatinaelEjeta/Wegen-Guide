import fs from "node:fs";

// data
const JSON_FILE = "./src/data/locators.json";
const data = JSON.parse(fs.readFileSync(JSON_FILE, "utf8").replace(/^\uFEFF/, ""));
if (data["fayda-national-id"]) {
  data["fayda-national-id"].searchQuery = "Ethio telecom Fayda registration center";
}
fs.writeFileSync(JSON_FILE, JSON.stringify(data, null, 2) + "\n", "utf8");

// component
const FILE = "./src/components/service/OfficialLocator.tsx";
let c = fs.readFileSync(FILE, "utf8").replace(/\r\n/g, "\n");
if (c.includes("searchQuery")) { console.log("already patched"); process.exit(0); }
function rep(from, to) {
  const n = c.split(from).length - 1;
  if (n !== 1) throw new Error("Anchor found " + n + " times (expected 1): " + from.slice(0, 60));
  c = c.replace(from, () => to);
}
rep("  address?: string;\n}", "  address?: string;\n  searchQuery?: string;\n}");
rep('    hotline: "USSD hotline",\n  },',
    '    hotline: "USSD hotline",\n    search: "Search Ethio telecom centres near me",\n    searchNote: "Opens Google Maps (it uses your device location, not this app). Only selected centres offer Fayda, so confirm before you go.",\n  },');
rep('    hotline: "USSD የስልክ መስመር",\n  },',
    '    hotline: "USSD የስልክ መስመር",\n    search: "በአቅራቢያዬ ያሉ የኢትዮ ቴሌኮም ማዕከላትን ፈልግ",\n    searchNote: "Google Mapsን ይከፍታል (ቦታዎን የሚጠቀመው መሣሪያዎ እንጂ ይህ መተግበሪያ አይደለም)። ፋይዳ የሚሰጡት የተመረጡ ማዕከላት ብቻ ናቸው፤ ከመሄድዎ በፊት ያረጋግጡ።",\n  },');
rep('    hotline: "Lakkoofsa USSD",\n  },',
    '    hotline: "Lakkoofsa USSD",\n    search: "Giddugala Ethio telecom naannoo koo barbaadi",\n    searchNote: "Google Maps ni banama (iddoo kee meeshaan kee fayyadama malee appii kun miti). Giddugalleen filataman qofa Fayda ni kennu; osoo hin deemin mirkaneeffadhu.",\n  },');
rep("        {s.open}\n      </a>",
`        {s.open}
      </a>
      {loc.searchQuery ? (
        <div className="space-y-1">
          <a
            href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(loc.searchQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-[13px] font-bold"
          >
            <MapPin size={15} aria-hidden />
            {s.search}
          </a>
          <p className="text-[11px] leading-snug text-muted-foreground">{s.searchNote}</p>
        </div>
      ) : null}`);
fs.writeFileSync(FILE, c, "utf8");
console.log("OfficialLocator patched");