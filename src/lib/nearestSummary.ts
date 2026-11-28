import type { Lang } from "@/lib/types";

const EN = {
  near: "Near {town}",
  sameMany: "{n} nearest {service} offices in {town}",
  sameOne: "Nearest {service} office in {town}",
  sameManyG: "{n} nearest offices in {town}",
  sameOneG: "Nearest office in {town}",
  other: "No {service} office in {town}",
  otherG: "No office in {town}",
  otherSub: "The nearest one is in {place}, about {km} km away.",
  approx: "Your location is approximate (about {km} km).",
  changeArea: "Choose your area",
  showAll: "Show all {n} offices",
  showFewer: "Show fewer",
  unknownTown: "your area",
  unknownPlace: "another area",
};
type Texts = typeof EN;

const AM: Texts = {
  near: "{town} አቅራቢያ",
  sameMany: "በ{town} ውስጥ ያሉ {n} ቅርብ የ{service} ቢሮዎች",
  sameOne: "በ{town} ውስጥ ያለው ቅርብ የ{service} ቢሮ",
  sameManyG: "በ{town} ውስጥ ያሉ {n} ቅርብ ቢሮዎች",
  sameOneG: "በ{town} ውስጥ ያለው ቅርብ ቢሮ",
  other: "በ{town} ውስጥ የ{service} ቢሮ የለም",
  otherG: "በ{town} ውስጥ ቢሮ የለም",
  otherSub: "ቅርቡ በ{place} ውስጥ ነው፤ ወደ {km} ኪ.ሜ ይርቃል።",
  approx: "ቦታዎ ግምታዊ ነው (ወደ {km} ኪ.ሜ)።",
  changeArea: "አካባቢዎን ይምረጡ",
  showAll: "ሁሉንም {n} ቢሮዎች አሳይ",
  showFewer: "ጥቂት አሳይ",
  unknownTown: "አካባቢዎ",
  unknownPlace: "ሌላ አካባቢ",
};

const OM: Texts = {
  near: "{town} bira",
  sameMany: "{town} keessa waajjiraalee {service} {n} dhiyoo",
  sameOne: "{town} keessa waajjira {service} dhiyoo",
  sameManyG: "{town} keessa waajjiraalee {n} dhiyoo",
  sameOneG: "{town} keessa waajjira dhiyoo",
  other: "{town} keessa waajjirri {service} hin jiru",
  otherG: "{town} keessa waajjirri hin jiru",
  otherSub: "Isa dhiyoo {place} keessa jira; km {km} fagaata.",
  approx: "Iddoon kee tilmaama (km {km}).",
  changeArea: "Naannoo kee filadhu",
  showAll: "Waajjiraalee {n} hunda agarsiisi",
  showFewer: "Xiqqaatti agarsiisi",
  unknownTown: "naannoo kee",
  unknownPlace: "naannoo biraa",
};

export function summaryText(lang: Lang): Texts {
  if (lang === "am") return AM;
  if (lang === "om") return OM;
  return EN;
}

export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_m, k: string) => vars[k] ?? "");
}