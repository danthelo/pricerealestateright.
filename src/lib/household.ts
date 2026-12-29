const ABBR: Record<string, string> = {
  street: "st", str: "st", avenue: "ave", av: "ave", avn: "ave", road: "rd", drive: "dr", drv: "dr", lane: "ln", boulevard: "blvd", blv: "blvd",
  court: "ct", crt: "ct", place: "pl", terrace: "ter", terr: "ter", circle: "cir", parkway: "pkwy", pky: "pkwy", highway: "hwy",
  square: "sq", trail: "trl", way: "way", crescent: "cres", expressway: "expy", turnpike: "tpke", plaza: "plz",
  north: "n", south: "s", east: "e", west: "w", northeast: "ne", northwest: "nw", southeast: "se", southwest: "sw",
  apartment: "apt", suite: "ste", unit: "unit", floor: "fl", number: "", no: "",
  first: "1st", second: "2nd", third: "3rd", fourth: "4th", fifth: "5th", sixth: "6th", seventh: "7th", eighth: "8th", ninth: "9th", tenth: "10th",
};

const UNIT_WORDS = "apt|ste|unit|fl|rm|room|bldg";

/** Lower-case, drop punctuation, join "218-78" → "21878", and shorten words (Street → st, First → 1st). */
const norm = (s: string) =>
  s.toLowerCase()
    .replace(/(\d)\s*-\s*(\d)/g, "$1$2")
    .replace(/#/g, " unit ")
    .replace(/[.,'"()]/g, " ")
    .replace(/\s+/g, " ").trim()
    .split(" ").map((w) => (w in ABBR ? ABBR[w] : w)).filter(Boolean).join(" ");

/**
 * A household = same street address + apartment/unit + ZIP. Used to enforce "max N players per household".
 * "12 Main Street Apt 3" (all on line 1), "12 main st." + "apartment 3", and "12 Main St #3" all give the same key.
 */
export function householdKey(line1: string, line2: string | null | undefined, zip: string) {
  let street = norm(line1 || "");
  let unit = norm(line2 || "");
  // unit typed on the first line, e.g. "12 Main St Apt 3"
  const m = street.match(new RegExp(`\\s(?:${UNIT_WORDS})\\s*(\\S+)$`));
  if (m && !unit) { unit = m[1]; street = street.slice(0, m.index).trim(); }
  unit = unit.replace(new RegExp(`^(?:${UNIT_WORDS})\\s*`), "").replace(/\s+/g, "");
  return [street, unit, (zip || "").trim().slice(0, 5)].join("|");
}
