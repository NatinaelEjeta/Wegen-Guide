"use client";

// Services whose locations change often (or live in another organisation's system) point
// people to the OFFICIAL locator instead of a list that would go out of date.
// Data: src/data/locators.json  (key = service id)

import React from "react";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Card } from "@/components/ui/card";
import locators from "@/data/locators.json";

interface Locator {
  url: string;
  phone?: string;
  ussd?: string;
  address?: string;
}
const LOCATORS = locators as unknown as Record<string, Locator>;

const TEXT = {
  en: {
    title: "Official registration locations",
    body: "Registration is done at Ethio telecom centres, tax offices, selected banks, post offices and other sites. Temporary and mobile sites change, so check the official map before you go.",
    open: "Open the official map",
    office: "Program office",
    call: "Call",
    hotline: "USSD hotline",
  },
  am: {
    title: "ይፋዊ የምዝገባ ቦታዎች",
    body: "ምዝገባው በኢትዮ ቴሌኮም ማዕከላት፣ በታክስ ቢሮዎች፣ በተመረጡ ባንኮች፣ በፖስታ ቤቶችና በሌሎች ቦታዎች ይካሄዳል። ጊዜያዊና ተንቀሳቃሽ ጣቢያዎች ይለወጣሉ፤ ከመሄድዎ በፊት ይፋዊውን ካርታ ያረጋግጡ።",
    open: "ይፋዊውን ካርታ ክፈት",
    office: "የፕሮግራሙ ቢሮ",
    call: "ደውል",
    hotline: "USSD የስልክ መስመር",
  },
  om: {
    title: "Bakkeewwan galmee idilee",
    body: "Galmeen kun giddugala Ethio telecom, waajjiraalee gibiraa, baankota filataman, poostaa fi bakkeewwan biroo irratti gaggeeffama. Bakkeewwan yeroo fi kan sochoʼan ni jijjiirramu; osoo hin deemin kaartaa idilee mirkaneeffadhu.",
    open: "Kaartaa idilee bani",
    office: "Waajjira sagantaa",
    call: "Bilbili",
    hotline: "Lakkoofsa USSD",
  },
} as const;

export function OfficialLocator({ serviceId }: { serviceId: string }) {
  const { lang } = useI18n();
  const loc = LOCATORS[serviceId];
  if (!loc) return null;
  const s = TEXT[lang as keyof typeof TEXT] ?? TEXT.en;

  return (
    <Card className="gap-2 border-primary/30 bg-primary/5 p-4">
      <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
        <MapPin size={15} aria-hidden />
        {s.title}
      </h3>
      <p className="text-[12.5px] leading-snug text-muted-foreground">{s.body}</p>
      <a
        href={loc.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-bold text-primary-foreground"
      >
        <ExternalLink size={15} aria-hidden />
        {s.open}
      </a>
      {loc.address || loc.phone || loc.ussd ? (
        <div className="mt-1 space-y-1 border-t border-border/60 pt-2 text-[12px]">
          {loc.address ? (
            <p>
              <span className="font-bold">{s.office}:</span> {loc.address}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            {loc.phone ? (
              <a
                href={"tel:" + loc.phone}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 font-bold"
              >
                <Phone size={13} aria-hidden />
                {s.call} {loc.phone}
              </a>
            ) : null}
            {loc.ussd ? (
              <a
                href={"tel:" + loc.ussd}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 font-bold"
              >
                <Phone size={13} aria-hidden />
                {s.hotline} {loc.ussd}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </Card>
  );
}