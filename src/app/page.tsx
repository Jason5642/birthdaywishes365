import type { Metadata } from "next";
import Link from "next/link";
import {
  BottomPartyCta,
  HowItWorksSection,
  WhoMakesOneSection,
  WhyPeopleLoveItSection,
} from "@/components/AdventSections";
import { StringLights } from "@/components/StringLights";
import { WishActionButtons } from "@/components/WishActionButtons";
import { WishFinderGenerator } from "@/components/WishFinderGenerator";
import { HOME_FAQS, WISH_CATEGORIES } from "@/data/wishes";

export const metadata: Metadata = {
  title: "Birthday Wishes: 320 Happy Birthday Wishes to Copy",
  description:
    "Need happy birthday wishes? Copy 320 funny, short, touching and faith-filled birthday messages for friends, family and coworkers in one tap.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Birthday Wishes: 320 Happy Birthday Wishes to Copy",
    description:
      "Need happy birthday wishes? Copy 320 funny, short, touching and faith-filled birthday messages for friends, family and coworkers in one tap.",
    url: "/",
    type: "website",
    images: [
      {
        url: "https://birthdaywishes365.com/images/hero-celebration.jpg",
        width: 1200,
        height: 630,
        alt: "Birthday Wishes: 320 Happy Birthday Wishes to Copy",
      },
    ],
  },
};

const GROUP_STYLES = {
  recipient: {
    badge: "Recipient • Card & Text",
    badgeClass: "bg-orange-100 text-orange-800",
    borderClass: "border-l-4 border-l-orange-500",
  },
  tone: {
    badge: "Tone & Style • Social & Card",
    badgeClass: "bg-amber-100 text-amber-800",
    borderClass: "border-l-4 border-l-amber-500",
  },
  scenario: {
    badge: "Moment • Tailored",
    badgeClass: "bg-emerald-100 text-emerald-800",
    borderClass: "border-l-4 border-l-emerald-500",
  },
} as const;

export default function HomePage() {
  const recipientGroups = WISH_CATEGORIES.filter((c) => c.group === "recipient");
  const toneGroups = WISH_CATEGORIES.filter((c) => c.group === "tone");
  const scenarioGroups = WISH_CATEGORIES.filter((c) => c.group === "scenario");

  const firstTenCategories = WISH_CATEGORIES.slice(0, 10);
  const remainingCategories = WISH_CATEGORIES.slice(10);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.linkToPrayer
          ? `${item.answer} birthday prayers at https://birthdaywishes365.com/birthday-prayer.`
          : item.answer,
      },
    })),
  };

  const renderCategoryCard = (category: (typeof WISH_CATEGORIES)[number]) => {
    const style = GROUP_STYLES[category.group];
    return (
      <section
        key={category.id}
        id={category.id}
        className={`scroll-mt-20 rounded-2xl border border-stone-200/90 bg-[#fdfbf7] p-5 shadow-xs sm:p-6 ${style.borderClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-editorial text-xl font-bold text-stone-900 sm:text-2xl">
            {category.title}
          </h2>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.badgeClass}`}>
            {style.badge}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-stone-600">
          {category.intro}{" "}
          {category.linkToPrayer && (
            <Link
              href="/birthday-prayer"
              className="font-medium text-orange-700 underline hover:text-orange-800"
            >
              Explore birthday prayers
            </Link>
          )}
        </p>

        <ul className="mt-4 divide-y divide-stone-200/70">
          {category.wishes.map((wish, idx) => (
            <li
              key={idx}
              className="flex flex-col justify-between gap-3 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:gap-4"
            >
              <p className="text-sm leading-relaxed text-stone-800 sm:text-[15px]">{wish}</p>
              <WishActionButtons text={wish} categoryTitle={category.title} />
            </li>
          ))}
        </ul>
      </section>
    );
  };

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Above-the-fold: Clean, high-contrast visual header + immediate wishes below */}
      <section className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm sm:p-7">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-8">
            <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Birthday Wishes — 320 Happy Birthday Wishes to Copy
            </h1>
            <p className="text-base leading-relaxed text-stone-700">
              Need happy birthday wishes that sound like you? Here are 320 thoughtful messages for friends,
              sisters, coworkers, daughters, and more—organized by recipient, tone, and moment. Tap{" "}
              <strong>Copy</strong> to paste anywhere, click the image icon for an artistic PNG, or
              browse{" "}
              <Link
                href="/birthday-prayer"
                className="font-medium text-orange-700 underline hover:text-orange-800"
              >
                birthday prayers and blessings
              </Link>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/plane"
                className="rounded-xl bg-gradient-to-r from-orange-600 to-rose-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:from-orange-500 hover:to-rose-500"
              >
                ✈️ Fold &amp; Fly a Paper Plane Wish →
              </Link>
              <Link
                href="/surprise"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-bold text-rose-800 transition hover:bg-rose-100"
              >
                🎁 Create a 12-Box Gift Wall (Free) →
              </Link>
            </div>
          </div>

          <div className="hidden md:col-span-4 md:block">
            <Link
              href="/plane"
              className="group block overflow-hidden rounded-xl border border-amber-200 bg-[#faf8f5] shadow-xs transition hover:shadow-md"
            >
              <img
                src="/images/hero-celebration.jpg"
                width={1200}
                height={675}
                alt="Illustrated birthday cake, glowing candles, and envelope"
                className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <p className="bg-amber-50 px-3 py-1.5 text-center text-xs font-bold text-amber-900">
                ✨ Save any wish as a cute animal PNG or fly a Paper Plane →
              </p>
            </Link>
          </div>
        </div>

        {/* Compact collapsible Jump-to Directory */}
        <details className="mt-4 rounded-xl border border-stone-200/90 bg-[#fdfbf7] px-4 py-2.5 text-sm">
          <summary className="cursor-pointer font-semibold text-stone-800">
            Jump to a Category (40 Collections · 320 Wishes)
          </summary>
          <div className="mt-3 space-y-3 border-t border-stone-200/70 pt-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-orange-700 uppercase">
                By Recipient ({recipientGroups.length})
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {recipientGroups.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="rounded-md border border-stone-200 bg-white px-2 py-1 text-xs font-medium text-stone-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800"
                  >
                    {cat.title.replace(/^Birthday Wishes\s+/i, "")}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
                By Tone &amp; Style ({toneGroups.length})
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {toneGroups.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="rounded-md border border-stone-200 bg-white px-2 py-1 text-xs font-medium text-stone-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
                  >
                    {cat.title.replace(/\s*Birthday Wishes\s*/gi, " ").trim()}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                By Moment &amp; Scenario ({scenarioGroups.length})
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {scenarioGroups.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="rounded-md border border-stone-200 bg-white px-2 py-1 text-xs font-medium text-stone-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {cat.title.replace(/^Birthday Wishes\s+/i, "")}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </details>
      </section>

      {/* Instant Wish Finder & Personalizer (GEO + User Utility) */}
      <WishFinderGenerator />

      {/* First 10 Wish Categories (immediately starts with Birthday Wishes for a Friend) */}
      <div className="space-y-6">{firstTenCategories.map(renderCategoryCard)}</div>

      {/* Remaining 30 Wish Categories */}
      <div className="space-y-6">{remainingCategories.map(renderCategoryCard)}</div>

      {/* Moved Interactive Gift Wall Showcase + 3 Advent Sections (after wishes, before FAQ) */}
      <div className="space-y-12 pt-4">
        <section className="party-sky overflow-hidden rounded-3xl border border-slate-800 text-slate-100 shadow-xl">
          <StringLights />
          <div className="grid items-center gap-8 px-6 pb-8 pt-2 md:grid-cols-12 md:px-8">
            <div className="space-y-4 md:col-span-7">
              <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                320 Note Ideas • 12-Box Gift Wall Maker
              </span>
              <h2 className="font-serif-editorial text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Wrap Wishes Into an Interactive 12-Box Gift Wall
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Share one link so friends hide birthday wishes and roasts inside 12 glowing gift boxes,
                then blow out the candles together to unlock The Birthday Times.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/surprise"
                  className="rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:from-rose-500 hover:to-red-500"
                >
                  🎁 Create a 12-Box Gift Wall (Free) →
                </Link>
              </div>
              <p className="text-xs text-slate-400">No account · no email · ready in 10 seconds</p>
            </div>

            <div className="md:col-span-5">
              <Link
                href="/surprise"
                className="group block overflow-hidden rounded-2xl border-2 border-amber-400/45 bg-gradient-to-br from-[#7f1d1d] via-[#6b141a] to-[#4c0b10] p-4 shadow-2xl transition hover:border-amber-300"
              >
                <div className="mb-2.5 flex items-center justify-between text-xs font-bold text-amber-200">
                  <span>Sample Gift Wall</span>
                  <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] text-stone-950">
                    Try Interactive →
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { n: 1, name: "Mia", active: true, color: "from-amber-400 to-orange-500" },
                    { n: 2, name: "Leo", active: true, color: "from-sky-400 to-blue-600" },
                    { n: 3, name: "", active: false, color: "" },
                    { n: 4, name: "Sam", active: true, color: "from-violet-400 to-purple-600" },
                    { n: 5, name: "", active: false, color: "" },
                    { n: 6, name: "Kai", active: true, color: "from-emerald-400 to-teal-600" },
                  ].map((box) =>
                    box.active ? (
                      <div
                        key={box.n}
                        className="flex aspect-square flex-col items-center justify-between rounded-lg border border-amber-200/70 bg-white/10 p-1.5"
                      >
                        <span className="self-end text-[9px]">🔒</span>
                        <div className={`h-6 w-6 rounded-sm bg-gradient-to-br ${box.color}`} />
                        <span className="w-full rounded-xs bg-white text-center text-[9px] font-bold text-stone-900">
                          {box.name}
                        </span>
                      </div>
                    ) : (
                      <div
                        key={box.n}
                        className="flex aspect-square items-center justify-center rounded-lg border border-dashed border-rose-300/40 bg-[#581016]/80 font-serif-editorial text-lg font-bold text-white/80"
                      >
                        {box.n}
                      </div>
                    )
                  )}
                </div>
              </Link>
            </div>
          </div>
        </section>

        <HowItWorksSection />
        <WhyPeopleLoveItSection />
        <WhoMakesOneSection />
      </div>

      {/* Accordion FAQ Section */}
      <section className="mx-auto max-w-3xl space-y-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-rose-700 uppercase">FAQ</p>
          <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-stone-900 sm:text-3xl">
            Birthday Wishes FAQ
          </h2>
        </div>

        <div className="space-y-2.5">
          {HOME_FAQS.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-xl border border-stone-200/90 bg-[#fdfbf7] px-5 py-3.5 shadow-xs"
            >
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-stone-900">
                <span className="text-xs text-stone-500 transition-transform group-open:rotate-90">
                  ▶
                </span>
                <h3 className="inline text-sm font-bold text-stone-900">{faq.question}</h3>
              </summary>
              <p className="mt-2.5 pl-5 text-sm leading-relaxed text-stone-700">
                {faq.answer}
                {faq.linkToPrayer && (
                  <>
                    {" "}
                    <Link
                      href="/birthday-prayer"
                      className="font-medium text-orange-700 underline hover:text-orange-800"
                    >
                      birthday prayers
                    </Link>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <BottomPartyCta />
    </div>
  );
}
