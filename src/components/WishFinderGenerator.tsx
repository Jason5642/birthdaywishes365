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

type FinderTone = "heartfelt" | "funny" | "sweet" | "professional" | "blessing";
type FinderLength = "short" | "medium" | "long";
type FinderPersonality = "warm-kind" | "funny-chaotic" | "calm-thoughtful" | "ambitious";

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
  funny: "Funny + Warm",
  sweet: "Sweet & Light",
  professional: "Professional",
  blessing: "Prayer / Blessing",
};

const PERSONALITY_LABELS: Record<FinderPersonality, string> = {
  "warm-kind": "Warm & Kind",
  "funny-chaotic": "Funny & Outgoing",
  "calm-thoughtful": "Calm & Thoughtful",
  ambitious: "Driven & Creative",
};

function buildPersonalizedWishes(
  recipient: FinderRecipient,
  tone: FinderTone,
  length: FinderLength,
  personality: FinderPersonality,
  name: string,
  age: string,
  memory: string,
  variantSeed: number
): string[] {
  const who = name.trim() || RECIPIENT_LABELS[recipient];
  const ageText = age.trim() ? ` turning ${age.trim()}` : "";
  const mem = memory.trim();
  const memPhrase = mem ? `From ${mem} to all the laughs since then` : "Through every season we have shared";

  const traitLine: Record<FinderPersonality, string> = {
    "warm-kind": "the quiet kindness you show everyone around you",
    "funny-chaotic": "your unmatched sense of humor and spontaneous energy",
    "calm-thoughtful": "how grounded, thoughtful, and steady you always are",
    ambitious: "how fearlessly you chase every goal you set",
  };

  if (recipient === "difficult") {
    if (length === "short") {
      return [
        `Thinking of you gently today, ${who}. Wishing you quiet comfort and lighter mornings ahead.`,
        `Sending you a warm hug today, ${who}—no pressure to celebrate big, just peace and rest.`,
        `Holding space for you today, ${who}. Better, calmer days are waiting just ahead.`,
      ];
    }
    return [
      `I know this past season has not been easy, ${who}. You do not have to force a big smile today—just know you are deeply cared for and never walking alone.`,
      `Thinking of you with so much warmth today, ${who}.${mem ? ` Remembering ${mem} still makes me smile.` : ""} Take things one gentle breath at a time; I am always in your corner.`,
      `Even in a heavy chapter, your life is worth honoring, ${who}. Wishing you a peaceful meal, real rest, and soft healing step by step.`,
    ];
  }

  if (recipient === "boss" || tone === "professional") {
    if (length === "short") {
      return [
        `Happy Birthday, ${who}! Wishing you a relaxing celebration and a successful year ahead.`,
        `Cheers to you today, ${who}—hope your inbox stays quiet and your evening is wonderful!`,
        `Wishing you great health, smooth projects, and a fantastic celebration, ${who}!`,
      ];
    }
    return [
      `Happy Birthday, ${who}! Thank you for ${traitLine[personality]} and for making our workdays noticeably better. Wishing you a relaxing celebration away from spreadsheets!`,
      `Wishing you a wonderful birthday${ageText}, ${who}. Grateful for your steady guidance this year—may the next twelve months bring rewarding milestones and well-earned rest.`,
      `Cheers to another great year, ${who}!${mem ? ` Still appreciate ${mem}.` : ""} Hope you get to log off early and celebrate properly tonight.`,
    ];
  }

  if (tone === "blessing") {
    return [
      `Happy Birthday, ${who}! Thanking God today for ${traitLine[personality]}. May this new year bring restful sleep, clear direction, and lasting peace.`,
      `Praying over your new year${ageText}, ${who}—may favor, good health, and unexpected joy meet you in every month ahead.`,
      `May God bless your home and your heart today, ${who}.${mem ? ` Grateful for ${mem}.` : ""} Wishing you a year wrapped in grace and answered prayers.`,
    ];
  }

  if (tone === "funny") {
    if (length === "short") {
      return [
        `Happy Birthday, ${who}! Officially vintage${ageText}—still cool enough to pull it off!`,
        `Congrats on surviving another orbit, ${who}! May your cake be huge and your back pain-free.`,
        `Cheers to ${who}! Blowing out all those candles today counts as cardio.`,
      ];
    }
    const alt = variantSeed % 2 === 0;
    return alt
      ? [
          `Happy Birthday, ${who}! ${memPhrase}, life has been infinitely funnier with you in it. Here is to questionable playlists, zero adulting tonight, and cake for breakfast!`,
          `Cheers to ${who}${ageText}! Thank you for ${traitLine[personality]}—and for still texting "on my way" when you have not even left the house.`,
          `Another year older, ${who}? Let us not exaggerate—another year funnier and slightly more dramatic is plenty good enough. Celebrate big!`,
        ]
      : [
          `Happy Birthday, ${who}! Only you could turn ${mem || "an ordinary Tuesday"} into a story we still laugh about years later. Enjoy every bite of cake tonight!`,
          `Leveling up${ageText}, ${who}! May your gifts be returnable, your group chat stay chaotic, and your social battery survive through dessert.`,
          `To my favorite person, ${who}: congrats on another year of surviving without an instruction manual. Dinner is on us tonight!`,
        ];
  }

  if (length === "short") {
    return [
      `Happy Birthday, ${who}! So grateful for ${traitLine[personality]}—celebrate big today!`,
      `Cheers to you${ageText}, ${who}! Wishing you calm mornings, loud laughs, and your favorite cake.`,
      `Big love to ${who} today!${mem ? ` Still smiling about ${mem}.` : ""} Have the brightest year ahead!`,
    ];
  }

  if (length === "long") {
    return [
      `Happy Birthday, ${who}! ${memPhrase}, I have watched you bring ${traitLine[personality]} into every room you enter. Thank you for being someone people can truly count on—I hope this next year${ageText} rewards your heart tenfold with bold adventures, deep rest, and moments that make you genuinely proud.`,
      `To ${who} on your birthday${ageText}: life feels lighter, warmer, and infinitely more meaningful with you in it.${mem ? ` I will never forget ${mem}—those memories are pure gold.` : ""} Never dim your light for anyone, and let everyone spoil you completely today.`,
      `Celebrating you today, ${who}! Through every plot twist and busy season, ${traitLine[personality]} has been an anchor for everyone lucky enough to know you. Here is to 365 fresh sunrises, honest conversations, and dreams coming quietly into bloom.`,
    ];
  }

  // Medium Heartfelt (with variantSeed variety)
  const alt = variantSeed % 2 === 0;
  return alt
    ? [
        `Happy Birthday, ${who}! ${memPhrase}, life has been so much brighter with you in it. Grateful for ${traitLine[personality]}—have an unforgettable celebration!`,
        `Celebrating ${who}${ageText} today! Thank you for making ordinary days feel special just by showing up. Wishing you calm mornings and big wins all year.`,
        `Here is to you, ${who}—may this new chapter bring bold opportunities, loyal company, and plenty of reasons to smile.`,
      ]
    : [
        `Happy Birthday, ${who}! Few people carry ${traitLine[personality]} the way you do.${mem ? ` Still cherishing ${mem}.` : ""} Celebrate big today—you earned every smile!`,
        `Sending the warmest wishes to ${who}${ageText}! May the year ahead surprise you with good news, peaceful nights, and unforgettable trips.`,
        `So lucky to celebrate another trip around the sun with you, ${who}. Keep being unapologetically yourself!`,
      ];
}

export function WishFinderGenerator() {
  const [recipient, setRecipient] = useState<FinderRecipient>("best-friend");
  const [tone, setTone] = useState<FinderTone>("heartfelt");
  const [length, setLength] = useState<FinderLength>("medium");
  const [personality, setPersonality] = useState<FinderPersonality>("warm-kind");
  const [name, setName] = useState("");
  const [fromName, setFromName] = useState("");
  const [age, setAge] = useState("");
  const [memory, setMemory] = useState("");
  const [variantSeed, setVariantSeed] = useState(0);
  const [results, setResults] = useState<string[] | null>(() =>
    buildPersonalizedWishes(
      "best-friend",
      "heartfelt",
      "medium",
      "warm-kind",
      "Sarah",
      "",
      "our college road trips",
      0
    )
  );
  const [cardText, setCardText] = useState<string | null>(null);

  const isParentRole = recipient === "mom" || recipient === "dad";
  const resolvedRecipientName = isParentRole
    ? RECIPIENT_LABELS[recipient]
    : name.trim() || RECIPIENT_LABELS[recipient];

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    const nextSeed = variantSeed + 1;
    setVariantSeed(nextSeed);
    setResults(
      buildPersonalizedWishes(
        recipient,
        tone,
        length,
        personality,
        isParentRole ? "" : name,
        age,
        memory,
        nextSeed
      )
    );
  }

  return (
    <section
      aria-label="Birthday Wish Finder and Personalizer"
      className="rounded-2xl border border-amber-200 bg-[#fdfbf7] p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-orange-700 uppercase">
            Instant Wish Finder &amp; Message Generator
          </span>
          <h2 className="font-serif-editorial text-xl font-bold text-stone-900 sm:text-2xl">
            Find &amp; Personalize Your Birthday Wish
          </h2>
        </div>
        <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-800">
          3 Custom Versions • WhatsApp &amp; PNG Ready
        </span>
      </div>

      <form onSubmit={handleGenerate} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
          <label className="block text-[11px] font-bold text-stone-700 uppercase">Personality</label>
          <select
            value={personality}
            onChange={(e) => setPersonality(e.target.value as FinderPersonality)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800"
          >
            {(Object.keys(PERSONALITY_LABELS) as FinderPersonality[]).map((k) => (
              <option key={k} value={k}>
                {PERSONALITY_LABELS[k]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">Length</label>
          <select
            value={length}
            onChange={(e) => setLength(e.target.value as FinderLength)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800"
          >
            <option value="short">Short (Text / Caption)</option>
            <option value="medium">Medium (WhatsApp / Card)</option>
            <option value="long">Long (Heartfelt Letter)</option>
          </select>
        </div>

        {!isParentRole && (
          <div>
            <label className="block text-[11px] font-bold text-stone-700 uppercase">
              Their Name (Optional)
            </label>
            <input
              type="text"
              maxLength={28}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah"
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-800"
            />
          </div>
        )}

        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">
            From (Your Name)
          </label>
          <input
            type="text"
            maxLength={28}
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            placeholder="e.g. Alex"
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-800"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">
            Age (Optional)
          </label>
          <input
            type="text"
            maxLength={6}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="e.g. 30"
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-800"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-700 uppercase">
            Shared Memory (Optional)
          </label>
          <input
            type="text"
            maxLength={70}
            value={memory}
            onChange={(e) => setMemory(e.target.value)}
            placeholder="e.g. our college road trips"
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-800"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-stone-900 px-3 py-2 text-xs font-bold text-amber-300 transition hover:bg-stone-800"
          >
            {results ? "Regenerate 3 Versions ✨" : "Generate 3 Wishes ✨"}
          </button>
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
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(wish)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-500"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setCardText(wish)}
                  className="cursor-pointer rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-xs font-medium text-orange-800 hover:bg-orange-100"
                >
                  Card PNG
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
          defaultTo={resolvedRecipientName}
          defaultFrom={fromName.trim()}
          onClose={() => setCardText(null)}
        />
      )}
    </section>
  );
}
