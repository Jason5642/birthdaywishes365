export type BoardStyle = "cranberry" | "evergreen" | "cocoa";
export type GiftTone = "roast" | "funny" | "sweet";

export interface GiftSlot {
  slot: number; // 1 to 12
  sender: string;
  message: string;
  tone: GiftTone;
}

export interface GiftWallData {
  recipient: string;
  birthdate: string;
  style: BoardStyle;
  gifts: GiftSlot[];
}

export const BOARD_THEMES: Record<
  BoardStyle,
  {
    label: string;
    boardBg: string;
    boardBorder: string;
    emptySlotBg: string;
    emptySlotBorder: string;
  }
> = {
  cranberry: {
    label: "Party Red",
    boardBg: "bg-gradient-to-br from-[#7f1d1d] via-[#6b141a] to-[#4c0b10]",
    boardBorder: "border-amber-400/50",
    emptySlotBg: "bg-[#581016]/80",
    emptySlotBorder: "border-rose-300/35",
  },
  evergreen: {
    label: "Emerald",
    boardBg: "bg-gradient-to-br from-[#14532d] via-[#0f3f24] to-[#082817]",
    boardBorder: "border-emerald-300/45",
    emptySlotBg: "bg-[#0c331d]/80",
    emptySlotBorder: "border-emerald-200/30",
  },
  cocoa: {
    label: "Midnight Gold",
    boardBg: "bg-gradient-to-br from-[#292524] via-[#1c1917] to-[#0c0a09]",
    boardBorder: "border-amber-300/55",
    emptySlotBg: "bg-[#1c1917]/85",
    emptySlotBorder: "border-amber-200/30",
  },
};

export const GIFT_BOX_COLORS = [
  "from-amber-400 to-orange-500",
  "from-sky-400 to-blue-600",
  "from-violet-400 to-purple-600",
  "from-emerald-400 to-teal-600",
  "from-rose-400 to-pink-600",
  "from-yellow-400 to-amber-500",
];

export const SAMPLE_GIFTS: GiftSlot[] = [
  {
    slot: 1,
    sender: "Mia",
    tone: "roast",
    message:
      "Happy birthday! You are officially old enough to make weird noises when standing up from the couch.",
  },
  {
    slot: 2,
    sender: "Leo",
    tone: "funny",
    message:
      "At your age, blowing out all these candles counts as your cardio for the entire week. Enjoy the cake!",
  },
  {
    slot: 4,
    sender: "Sam",
    tone: "sweet",
    message:
      "Through every plot twist and late-night voice note, you have been my anchor. Wishing you the brightest year!",
  },
  {
    slot: 7,
    sender: "Kai",
    tone: "roast",
    message:
      "Congrats on surviving another year while still texting 'on my way' from the shower!",
  },
  {
    slot: 10,
    sender: "Nora",
    tone: "sweet",
    message:
      "May this next trip around the sun bring calm mornings, bold adventures, and zero urgent emails.",
  },
  {
    slot: 12,
    sender: "Max",
    tone: "funny",
    message:
      "I forgot to wrap a physical present, so I hid this glowing digital box here instead. Dinner is on me!",
  },
];

const VALID_STYLES = new Set<BoardStyle>(["cranberry", "evergreen", "cocoa"]);
const VALID_TONES = new Set<GiftTone>(["roast", "funny", "sweet"]);

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

export function encodeGiftWall(data: GiftWallData): string {
  const clean: GiftWallData = {
    recipient: cleanStr(data.recipient, 32) || "Alex",
    birthdate: /^\d{4}-\d{2}-\d{2}$/.test(data.birthdate) ? data.birthdate : "1998-06-15",
    style: VALID_STYLES.has(data.style) ? data.style : "cranberry",
    gifts: data.gifts.slice(0, 12).map((g) => ({
      slot: Math.min(12, Math.max(1, Math.floor(g.slot))),
      sender: cleanStr(g.sender, 20) || "Friend",
      message: cleanStr(g.message, 280),
      tone: VALID_TONES.has(g.tone) ? g.tone : "sweet",
    })),
  };

  const json = JSON.stringify(clean);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeGiftWall(raw: string | null): GiftWallData | null {
  if (!raw || raw.length > 4000) return null;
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

    const recipient = cleanStr(parsed.recipient, 32);
    if (!recipient) return null;
    const birthdate =
      typeof parsed.birthdate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.birthdate)
        ? parsed.birthdate
        : "1998-06-15";
    const style = VALID_STYLES.has(parsed.style as BoardStyle)
      ? (parsed.style as BoardStyle)
      : "cranberry";

    const rawGifts = Array.isArray(parsed.gifts) ? parsed.gifts : [];
    const gifts: GiftSlot[] = [];
    const seenSlots = new Set<number>();

    for (const item of rawGifts) {
      if (!item || typeof item !== "object") continue;
      const g = item as Record<string, unknown>;
      const slotNum = typeof g.slot === "number" ? Math.floor(g.slot) : 0;
      const sender = cleanStr(g.sender, 20);
      const message = cleanStr(g.message, 280);
      const tone = VALID_TONES.has(g.tone as GiftTone) ? (g.tone as GiftTone) : "sweet";
      if (slotNum >= 1 && slotNum <= 12 && !seenSlots.has(slotNum) && sender && message) {
        seenSlots.add(slotNum);
        gifts.push({ slot: slotNum, sender, message, tone });
      }
    }

    return { recipient, birthdate, style, gifts };
  } catch {
    return null;
  }
}

export function generateQuickGiftLine(recipient: string, tone: GiftTone): string {
  const name = recipient.trim() || "you";
  if (tone === "roast") {
    return `Happy birthday, ${name}! Still pretending to be a responsible adult, and honestly doing a hilarious job at it.`;
  }
  if (tone === "funny") {
    return `Cheers to ${name}! May your cake be huge, your gifts be returnable, and your back stay pain-free all year.`;
  }
  return `Wishing ${name} calm mornings, loyal friends, and a year filled with moments that make you genuinely proud.`;
}

