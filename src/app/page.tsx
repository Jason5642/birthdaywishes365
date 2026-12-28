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
  title: "Birthday Wishes: 352 Happy Birthday Wishes to Copy",
  description:
    "Need happy birthday wishes? Copy 352 funny, short, touching and faith-filled birthday messages for friends, family and coworkers in one tap.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Birthday Wishes: 352 Happy Birthday Wishes to Copy",
    description:
      "Need happy birthday wishes? Copy 352 funny, short, touching and faith-filled birthday messages for friends, family and coworkers in one tap.",
    url: "/",
    type: "website",
    images: [
      {
        url: "https://birthdaywishes365.com/images/hero-celebration.jpg",
        width: 1200,
        height: 630,
        alt: "Birthday Wishes: 352 Happy Birthday Wishes to Copy",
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
        data-category-title={category.title}
        className={`flex scroll-mt-20 flex-col rounded-2xl border border-stone-200/90 bg-[#fdfbf7] p-5 shadow-xs sm:p-6 ${style.borderClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-editorial text-xl font-bold text-stone-900">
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
            <li key={idx} className="wr">
              <p className="wt">{wish}</p>
              <WishActionButtons />
            </li>
          ))}
        </ul>
      </section>
    );
  };

  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Full-bleed Fotor-inspired Creative Studio Hero */}
      <section className="w-full border-b border-stone-200 bg-gradient-to-br from-[#fff5eb] via-[#fdf2f8] to-[#f7f2ea]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
                352 Wishes • AI Personalizer • Free Gift Wall &amp; Cards
              </span>
              <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl">
                Birthday Wishes — 352 Happy Birthday Wishes to Copy
              </h1>
              <p className="text-base leading-relaxed text-stone-700">
                Need happy birthday wishes that sound like you? Find, personalize, and copy 352
                messages for friends, sisters, coworkers, and family—export cute cartoon animal PNG
                cards, fly a paper plane wish, or browse{" "}
                <Link
                  href="/birthday-prayer"
                  className="font-medium text-orange-700 underline hover:text-orange-800"
                >
                  birthday prayers and blessings
                </Link>
                .
              </p>
              <p className="text-xs text-stone-500">Last updated: December 21, 2026</p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#wish-generator"
                  className="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-amber-300 shadow-md transition hover:bg-stone-800"
                >
                  ✨ Personalize a Wish
                </a>
                <Link
                  href="/surprise"
                  className="rounded-xl bg-gradient-to-r from-orange-600 to-rose-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:from-orange-500 hover:to-rose-500"
                >
                  🎁 Create a 12-Box Gift Wall →
                </Link>
                <Link
                  href="/plane"
                  className="rounded-xl border border-rose-300 bg-white px-4 py-2.5 text-sm font-bold text-rose-800 shadow-xs transition hover:bg-rose-50"
                >
                  ✈️ Fly a Paper Plane
                </Link>
              </div>
            </div>

            {/* Right Visual Bento Collage (3 rich studio illustrations) */}
            <div className="grid grid-cols-12 gap-3 lg:col-span-6">
              <Link
                href="/surprise"
                className="group col-span-7 overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-md"
              >
                <img
                  src="/images/hero-celebration.jpg"
                  width={1200}
                  height={675}
                  alt="Illustrated birthday cake, glowing candles, and envelope"
                  className="h-56 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-64"
                />
                <div className="bg-white px-3 py-2 text-xs font-bold text-stone-800">
                  🎂 Interactive Cake &amp; 12-Box Gift Wall
                </div>
              </Link>
              <div className="col-span-5 flex flex-col gap-3">
                <Link
                  href="/plane"
                  className="group flex-1 overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-md"
                >
                  <img
                    src="/images/card-gallery.jpg"
                    width={800}
                    height={600}
                    alt="Colorful illustrated birthday greeting cards showcase"
                    className="h-24 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-28"
                  />
                  <div className="px-2.5 py-1.5 text-[11px] font-bold text-rose-800">
                    🎨 Artistic Animal Cards
                  </div>
                </Link>
                <Link
                  href="/birthday-prayer"
                  className="group flex-1 overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-md"
                >
                  <img
                    src="/images/prayer-candles.jpg"
                    width={1200}
                    height={800}
                    alt="Serene birthday prayer candles and olive branches"
                    className="h-24 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-28"
                  />
                  <div className="px-2.5 py-1.5 text-[11px] font-bold text-amber-800">
                    🕯️ 45+ Birthday Prayers
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Compact collapsible Jump-to Directory */}
          <details className="mt-6 rounded-xl border border-stone-200/90 bg-white/90 px-4 py-2.5 text-sm shadow-xs">
            <summary className="cursor-pointer font-semibold text-stone-800">
              Jump to a Category (44 Collections · 352 Wishes)
            </summary>
            <div className="mt-3 grid gap-4 border-t border-stone-200/70 pt-3 md:grid-cols-3">
              <div>
                <p className="text-xs font-semibold tracking-wider text-orange-700 uppercase">
                  By Recipient ({recipientGroups.length})
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {recipientGroups.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#${cat.id}`}
                      className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-stone-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800"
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
                      className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-stone-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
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
                      className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-stone-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                    >
                      {cat.title.replace(/^Birthday Wishes\s+/i, "")}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </details>
        </div>
      </section>

      {/* Main Wide Content Area (max-w-7xl) */}
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-8 sm:py-10">
        {/* Personalized Wish Finder & Generator */}
        <div id="wish-generator" className="scroll-mt-20">
          <WishFinderGenerator />
        </div>

        {/* First 10 + Remaining 34 Categories */}
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {firstTenCategories.map(renderCategoryCard)}
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {remainingCategories.map(renderCategoryCard)}
          </div>
        </div>

        {/* Interactive Gift Wall Showcase + 3 Advent Sections */}
        <div className="space-y-12 pt-4">
          <section className="party-sky overflow-hidden rounded-3xl border border-slate-800 text-slate-100 shadow-xl">
            <StringLights />
            <div className="grid items-center gap-8 px-6 pb-8 pt-2 md:grid-cols-12 md:px-8">
              <div className="space-y-4 md:col-span-7">
                <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                  352 Note Ideas • 12-Box Gift Wall Maker
                </span>
                <h2 className="font-serif-editorial text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Wrap Wishes Into an Interactive 12-Box Gift Wall
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Share one link so friends hide birthday wishes and roasts inside 12 glowing gift
                  boxes, then blow out the candles together to unlock The Birthday Times.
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

        {/* How to Write a Personal Birthday Message Guide */}
        <section className="mx-auto max-w-4xl rounded-2xl border border-stone-200/90 bg-[#fdfbf7] p-6 shadow-xs">
          <p className="text-xs font-bold tracking-widest text-orange-700 uppercase">Writing Guide</p>
          <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-stone-900">
            How to Write a Personal Birthday Message That Sounds Like You
          </h2>
          <div className="mt-4 grid gap-4 text-sm text-stone-700 sm:grid-cols-3">
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <p className="font-bold text-stone-900">1. Match the Relationship</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Keep coworker and boss notes warm and concise; save inside jokes, shared memories, and
                teasing roasts for close friends and siblings, or share{" "}
                <Link
                  href="/birthday-prayer"
                  className="font-semibold text-orange-700 underline hover:text-orange-800"
                >
                  birthday prayers
                </Link>{" "}
                with loved ones of faith.
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <p className="font-bold text-stone-900">2. Add One Specific Detail</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Mentioning a road trip, coffee habit, or milestone age turns any template into a
                message written for them alone.
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4">
              <p className="font-bold text-stone-900">3. Pick the Right Format</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Use 1-sentence wishes for WhatsApp/SMS, a heartfelt{" "}
                <Link
                  href="/birthday-prayer"
                  className="font-semibold text-orange-700 underline hover:text-orange-800"
                >
                  birthday prayer
                </Link>{" "}
                for spiritual milestones, a cartoon animal PNG card for family, or a{" "}
                <Link href="/surprise" className="font-semibold text-rose-700 underline">
                  12-Box Gift Wall
                </Link>{" "}
                for group surprises.
              </p>
            </div>
          </div>
        </section>

        {/* Accordion FAQ Section */}
        <section className="mx-auto max-w-4xl space-y-4">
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
    </div>
  );
}
