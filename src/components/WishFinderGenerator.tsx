"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import { WishCardModal } from "./WishCardModal";

type FinderRecipient =
  | "friend"
  | "best-friend"
  | "mom"
  | "dad"
  | "sister"
  | "partner"
  | "coworker"
  | "boss"
  | "difficult";

type FinderTone = "heartfelt" | "funny" | "short" | "professional" | "blessing";
type FinderPlatform = "WhatsApp / Text" | "Birthday Card" | "Instagram" | "Slack / Work";

const RECIPIENT_LABELS: Record<FinderRecipient, string> = {
  friend: "Friend",
  "best-friend": "Best Friend",
  mom: "Mom",
  dad: "Dad",
  sister: "Sister / Brother",
  partner: "Partner / Spouse",
  coworker: "Coworker",
  boss: "Boss / Manager",
  difficult: "Going Through a Tough Time",
};

const TONE_LABELS: Record<FinderTone, string> = {
  heartfelt: "Heartfelt",
  funny: "Funny / Light Roast",
  short: "Short & Punchy",
  professional: "Professional",
  blessing: "Prayer / Blessing",
};

function buildPersonalizedWishes(
  recipient: FinderRecipient,
  tone: FinderTone,
  platform: FinderPlatform,
  name: string,
  detail: string
): string[] {
  const who = name.trim() || RECIPIENT_LABELS[recipient];
  const note = detail.trim();
  const noteClause = note ? ` Especially grateful for ${note}—` : " ";

  if (recipient === "difficult") {
    return [
      `Thinking of you gently today, ${who}. You do not have to force a big celebration—just wishing you quiet comfort, rest, and lighter days ahead.`,
      `I know this past season has been heavy, ${who}.${noteClause}sending you warmth, patience, and a reminder that you never have to carry things alone.`,
      `No pressure to put on a brave face today, ${who}. Wishing you a peaceful breath, a warm meal, and brighter mornings waiting just around the corner.`,
    ];
  }

  if (recipient === "boss" || tone === "professional") {
    return [
      `Wishing you a wonderful celebration, ${who}, and a year ahead filled with continued success, good health, and well-earned rest away from your inbox.`,
      `Thank you for your steady leadership and support this year, ${who}.${noteClause}hope you enjoy a relaxing evening celebrating with family and friends!`,
      `Cheers to another year of smart wins and smooth projects, ${who}. Wishing you zero urgent pings today and a great year ahead.`,
    ];
  }

  if (tone === "funny") {
    return [
      `Happy celebration, ${who}! Officially old enough to make weird noises when standing up, yet still cool enough to blame it on a busy week.${note ? ` (${note}!)` : ""}`,
      `Congrats on surviving another trip around the sun, ${who}! May your cake be huge, your gifts returnable, and your social battery last through dessert.`,
      `Cheers to ${who}—aging like fine vintage cheese: mostly awesome, slightly dramatic, and always worth celebrating!`,
    ];
  }

  if (tone === "short") {
    return [
      `Cheers to another bright year around the sun, ${who}! Wishing you health, calm mornings, and cake today.`,
      `Big love to ${who} on your special day—may this next chapter be your happiest and calmest yet!`,
      `Thinking of you today, ${who}! Hope ${platform === "WhatsApp / Text" ? "your phone blows up with love" : "today treats you to your favorite things"}.`,
    ];
  }

  if (tone === "blessing") {
    return [
      `May God bless your new year with steady peace, strong health, and unexpected joy, ${who}.${noteClause}may favor and grace meet you in every season ahead.`,
      `Thanking God today for the gift of ${who}'s life. Praying this next chapter brings clear direction, restful sleep, and answered prayers.`,
      `Sending heartfelt blessings to ${who}—may your home stay warm, your spirit stay hopeful, and your days be filled with quiet gratitude.`,
    ];
  }

  // Heartfelt default
  return [
    `So grateful to celebrate you today, ${who}.${noteClause}thank you for making ordinary days feel warmer just by showing up. Wishing you an unforgettable year ahead!`,
    `May this new year reward your kindness tenfold, ${who}—bringing bold adventures, deep rest, and moments that make you genuinely proud.`,
    `Here is to another year of honest conversations and memories we will still laugh about decades from now, ${who}. Celebrate big today!`,
  ];
}

export function WishFinderGenerator() {
  const [recipient, setRecipient] = useState<FinderRecipient>("best-friend");
  const [tone, setTone] = useState<FinderTone>("heartfelt");
  const [platform, setPlatform] = useState<FinderPlatform>("WhatsApp / Text");
  const [name, setName] = useState("");
  const [detail, setDetail] = useState("");
  const [results, setResults] = useState<string[] | null>(null);
  const [cardText, setCardText] = useState<string | null>(null);

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setResults(buildPersonalizedWishes(recipient, tone, platform, name, detail));
  }

  return (
    <section
      aria-label="Birthday Wish Finder and Personalizer"
      className="rounded-2xl border border-amber-200 bg-[#fdfbf7] p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-orange-700 uppercase">
            Instant Wish Finder &amp; Personalizer
          </span>
          <h2 className="font-serif-editorial text-xl font-bold text-stone-900 sm:text-2xl">
            Find &amp; Personalize Your Birthday Wish
          </h2>
        </div>
        <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-800">
          3 Custom Versions in 1 Click
        </span>
      </div>

      <form onSubmit={handleGenerate} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">Who is it for?</label>
          <select
            value={recipient}
            onChange={(e) => setRecipient(e.target.value as FinderRecipient)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800"
          >
            {(Object.keys(RECIPIENT_LABELS) as FinderRecipient[]).map((k) => (
              <option key={k} value={k}>
                {RECIPIENT_LABELS[k]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">Tone</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value as FinderTone)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800"
          >
            {(Object.keys(TONE_LABELS) as FinderTone[]).map((k) => (
              <option key={k} value={k}>
                {TONE_LABELS[k]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">Where to send?</label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value as FinderPlatform)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800"
          >
            <option value="WhatsApp / Text">WhatsApp / Text</option>
            <option value="Birthday Card">Birthday Card</option>
            <option value="Instagram">Instagram</option>
            <option value="Slack / Work">Slack / Work</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">
            Name (Optional)
          </label>
          <input
            type="text"
            maxLength={28}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sarah, Age 35"
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-800"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-stone-900 px-3 py-2 text-xs font-bold text-amber-300 transition hover:bg-stone-800"
          >
            Generate 3 Wishes ✨
          </button>
        </div>

        <div className="sm:col-span-2 lg:col-span-5">
          <input
            type="text"
            maxLength={80}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Optional personal detail (e.g. our road trip, your kindness, turning 60)..."
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-700"
          />
        </div>
      </form>

      {results && (
        <div className="mt-4 space-y-2 border-t border-stone-200/80 pt-4">
          {results.map((wish, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3.5 sm:flex-row sm:items-center"
            >
              <p className="text-sm text-stone-800">{wish}</p>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCardText(wish)}
                  className="cursor-pointer rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-xs font-medium text-orange-800 hover:bg-orange-100"
                >
                  Save PNG
                </button>
                <CopyButton text={wish} />
              </div>
            </div>
          ))}
        </div>
      )}

      {cardText && (
        <WishCardModal
          text={cardText}
          categoryTitle={`Birthday Wishes for ${RECIPIENT_LABELS[recipient]}`}
          onClose={() => setCardText(null)}
        />
      )}
    </section>
  );
}
