export type SurpriseTone = "roast" | "funny" | "heartfelt";
export type SurpriseRelation = "best-friend" | "partner" | "sibling" | "coworker";

export interface SurprisePayload {
  n: string; // Recipient name (max 36 chars)
  b: string; // Birthdate YYYY-MM-DD
  r: SurpriseRelation;
  t: SurpriseTone;
  h: string; // Headline (max 90 chars)
  m: string; // Main column / roast / message (max 420 chars)
  f: string; // From / sender name (max 30 chars)
}

const VALID_RELATIONS = new Set<SurpriseRelation>([
  "best-friend",
  "partner",
  "sibling",
  "coworker",
]);

const VALID_TONES = new Set<SurpriseTone>(["roast", "funny", "heartfelt"]);

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function encodeSurprisePayload(payload: SurprisePayload): string {
  const clean: SurprisePayload = {
    n: sanitizeText(payload.n, 36) || "Friend",
    b: /^\d{4}-\d{2}-\d{2}$/.test(payload.b) ? payload.b : "1998-06-15",
    r: VALID_RELATIONS.has(payload.r) ? payload.r : "best-friend",
    t: VALID_TONES.has(payload.t) ? payload.t : "roast",
    h: sanitizeText(payload.h, 90),
    m: sanitizeText(payload.m, 420),
    f: sanitizeText(payload.f, 30) || "Your Favorite Person",
  };
  const json = JSON.stringify(clean);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeSurprisePayload(raw: string | null): SurprisePayload | null {
  if (!raw || raw.length > 1600) return null;
  if (!/^[A-Za-z0-9_-]+$/.test(raw)) return null;
  try {
    const padded = raw.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((raw.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const name = sanitizeText(parsed.n, 36);
    const birthdate = typeof parsed.b === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.b) ? parsed.b : "1998-06-15";
    const relation = VALID_RELATIONS.has(parsed.r as SurpriseRelation)
      ? (parsed.r as SurpriseRelation)
      : "best-friend";
    const tone = VALID_TONES.has(parsed.t as SurpriseTone)
      ? (parsed.t as SurpriseTone)
      : "roast";
    const headline = sanitizeText(parsed.h, 90);
    const message = sanitizeText(parsed.m, 420);
    const from = sanitizeText(parsed.f, 30) || "Someone Special";

    if (!name || !headline || !message) return null;
    return { n: name, b: birthdate, r: relation, t: tone, h: headline, m: message, f: from };
  } catch {
    return null;
  }
}

export interface LifeStats {
  age: number;
  daysAlive: number;
  heartbeatsMillions: number;
  orbitMillionKm: number;
  marsAge: string;
  birthYear: number;
  eraFact: string;
}

const DECADE_FACTS: Record<number, string> = {
  1960: "The Beatles took over radio waves, Apollo missions aimed for the moon, and a gallon of gas cost around $0.31.",
  1970: "Disco ruled dance floors, Star Wars changed cinema forever, and floppy disks were cutting-edge tech.",
  1980: "Walkmans clipped to every belt, neon windbreakers were peak fashion, and arcade high scores meant everything.",
  1990: "Dial-up modems sang their song, Tamagotchis needed constant feeding, and VHS tapes had to be rewound.",
  2000: "Flip phones snapped shut with attitude, iPods held 1,000 songs, and everyone customized their top friends list.",
  2010: "Smartphones went everywhere, streaming replaced cable, and iced coffee became a year-round personality trait.",
  2020: "Video calls became the new living room, sourdough starters had names, and short-form video took over the world.",
};

export function computeLifeStats(birthdate: string): LifeStats {
  const parsed = new Date(`${birthdate}T00:00:00Z`);
  const now = new Date();
  const validDate = Number.isNaN(parsed.getTime()) ? new Date("1998-06-15T00:00:00Z") : parsed;

  const diffMs = Math.max(0, now.getTime() - validDate.getTime());
  const daysAlive = Math.max(1, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const age = Math.max(1, Math.floor(daysAlive / 365.25));
  const heartbeatsMillions = Math.round((daysAlive * 24 * 60 * 72) / 1_000_000);
  const orbitMillionKm = Math.round((daysAlive / 365.25) * 940);
  const marsAge = ((daysAlive / 365.25) / 1.88).toFixed(1);
  const birthYear = validDate.getUTCFullYear();
  const decade = Math.floor(birthYear / 10) * 10;
  const eraFact =
    DECADE_FACTS[decade] ??
    "A remarkable year in history—right before you arrived to make things far more interesting.";

  return { age, daysAlive, heartbeatsMillions, orbitMillionKm, marsAge, birthYear, eraFact };
}

export function generateHeadlineAndCopy(
  name: string,
  age: number,
  tone: SurpriseTone,
  relation: SurpriseRelation,
  quirk: string
): { headline: string; message: string } {
  const cleanName = name.trim() || "Legend";
  const cleanQuirk = quirk.trim();
  const quirkLine = cleanQuirk
    ? ` Sources close to the story confirm they are still notorious for "${cleanQuirk}".`
    : "";

  if (tone === "roast") {
    const headlines: Record<SurpriseRelation, string> = {
      "best-friend": `BREAKING: ${cleanName} Turns ${age}, Still Pretending to Have Life Figured Out`,
      partner: `EXCLUSIVE: ${cleanName} Hits ${age}; Partner Demands Lifetime Supply of Snacks`,
      sibling: `FAMILY ALERT: ${cleanName} Survives ${age} Years Despite Zero Common Sense`,
      coworker: `OFFICE MEMO: ${cleanName} Turns ${age}, Requests Fewer Meetings & More Cake`,
    };
    const bodies: Record<SurpriseRelation, string> = {
      "best-friend": `Experts confirm ${cleanName} is officially ${age} today—old enough to make weird noises when standing up, yet still young enough to text "on my way" from the shower.${quirkLine} Celebrate before your knees start predicting the rain!`,
      partner: `Witnesses report ${cleanName} has reached level ${age} looking suspiciously good while still stealing the blankets at night.${quirkLine} Fortunately, your partner plans to spoil you rotten tonight anyway.`,
      sibling: `After ${age} years of questionable decisions and elite-tier sarcasm, ${cleanName} remains undefeated.${quirkLine} Mom and Dad still won't admit who the favorite is, so enjoy the cake while you can.`,
      coworker: `Productivity analysts note ${cleanName} has survived another year of "quick 5-minute calls" that lasted an hour.${quirkLine} Management hereby authorizes maximum cake and zero spreadsheets today.`,
    };
    return { headline: headlines[relation], message: bodies[relation] };
  }

  if (tone === "funny") {
    const headlines: Record<SurpriseRelation, string> = {
      "best-friend": `LOCAL ICON ${cleanName.toUpperCase()} DECLARES NATIONAL DAY OF CAKE AT ${age}`,
      partner: `${cleanName} TURNS ${age}: STILL THE CUTEST HUMAN IN EVERY ROOM`,
      sibling: `SPECIAL REPORT: ${cleanName} ENTERS VINTAGE ERA AT ${age}`,
      coworker: `${cleanName} REACHES ${age}: OFFICIAL OFFICE LEGEND STATUS CONFIRMED`,
    };
    const bodies: Record<SurpriseRelation, string> = {
      "best-friend": `Citizens everywhere are celebrating ${cleanName}'s ${age}th trip around the sun.${quirkLine} Doctors recommend immediate consumption of dessert, zero adulting, and laughing until your cheeks hurt.`,
      partner: `Breaking news from the home front: ${cleanName} just leveled up to ${age} and somehow gets cooler every year.${quirkLine} Expect extra hugs, great food, and zero chores tonight.`,
      sibling: `Scientists say ${cleanName} is aging like fine cheese—mostly awesome, slightly dramatic.${quirkLine} Have the loudest, happiest celebration today!`,
      coworker: `Team morale skyrocketed today as ${cleanName} celebrated turning ${age}.${quirkLine} May your coffee stay strong, your inbox stay quiet, and your weekend arrive early.`,
    };
    return { headline: headlines[relation], message: bodies[relation] };
  }

  // heartfelt
  const headlines: Record<SurpriseRelation, string> = {
    "best-friend": `SPECIAL EDITION: Celebrating ${age} Bright Years of ${cleanName}`,
    partner: `FRONT PAGE TRIBUTE: To ${cleanName}, Who Makes Every Year Sweeter`,
    sibling: `FAMILY CHRONICLE: Honoring ${cleanName}'s ${age}th Year Around the Sun`,
    coworker: `TEAM SPOTLIGHT: Wishing ${cleanName} an Extraordinary Year Ahead`,
  };
  const bodies: Record<SurpriseRelation, string> = {
    "best-friend": `Today marks ${age} years of ${cleanName} bringing warmth, honesty, and laughter into the world.${quirkLine} Thank you for being someone people can always count on—may this new chapter bring you deep peace and every win you deserve.`,
    partner: `Every trip around the sun beside you feels like home, ${cleanName}.${quirkLine} Thank you for your patience, your laugh, and the thousand little ways you brighten everyday life. Here is to an unforgettable year ahead.`,
    sibling: `Growing up alongside you has been one of life's greatest gifts, ${cleanName}.${quirkLine} Wishing you calm mornings, bold adventures, and endless reasons to feel proud this year.`,
    coworker: `Working with someone as thoughtful and steady as ${cleanName} makes every week brighter.${quirkLine} Wishing you good health, rewarding milestones, and a wonderful celebration today.`,
  };
  return { headline: headlines[relation], message: bodies[relation] };
}

