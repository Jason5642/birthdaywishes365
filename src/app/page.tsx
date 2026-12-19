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
import { HOME_FAQS, WISH_CATEGORIES } from "@/data/wishes";

export const metadata: Metadata = {
  title: "Birthday Wishes: 290+ Messages to Copy & Share",
  description:
    "Need heartfelt birthday wishes? Copy 290+ funny, short, touching, and faith-filled birthday messages for friends, family, and coworkers in one tap.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Birthday Wishes: 290+ Messages to Copy & Share",
    description:
      "Copy 290+ funny, short, touching, and faith-filled birthday wishes for friends, family, and coworkers in one tap.",
    url: "/",
    type: "website",
  },
};

const GROUP_STYLES = {
  recipient: {
    badge: "Recipient",
    badgeClass: "bg-orange-100 text-orange-800",
    borderClass: "border-l-4 border-l-orange-500",
  },
  tone: {
    badge: "Tone & Style",
    badgeClass: "bg-amber-100 text-amber-800",
    borderClass: "border-l-4 border-l-amber-500",
  },
  scenario: {
    badge: "Moment",
    badgeClass: "bg-emerald-100 text-emerald-800",
    borderClass: "border-l-4 border-l-emerald-500",
  },
} as const;

export default function HomePage() {
  const recipientGroups = WISH_CATEGORIES.filter((c) => c.group === "recipient");
  const toneGroups = WISH_CATEGORIES.filter((c) => c.group === "tone");
  const scenarioGroups = WISH_CATEGORIES.filter((c) => c.group === "scenario");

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

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Advent-inspired Dark Party Showcase Hero */}
      <section className="party-sky overflow-hidden rounded-3xl border border-slate-800 text-slate-100 shadow-xl">
        <StringLights />
        <div className="grid items-center gap-8 px-6 pb-8 pt-2 md:grid-cols-12 md:px-8">
          <div className="space-y-4 md:col-span-7">
            <span className="inline-block rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
              296 Note Ideas • 12-Box Gift Wall Maker
            </span>
            <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Birthday Wishes — 290+ Messages &amp; Quotes to Copy
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Here are 290+ original wishes for birthday texts, group chats, and gift walls—organized by
              recipient, tone, and moment. Tap <strong>Copy</strong> to paste anywhere, click{" "}
              <strong>Card</strong> to export a PNG image, or browse{" "}
              <Link
                href="/birthday-prayer"
                className="font-medium text-amber-300 underline hover:text-amber-200"
              >
                birthday prayers and blessings
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/surprise"
                className="rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:from-rose-500 hover:to-red-500"
              >
                🎁 Create a 12-Box Gift Wall (Free) →
              </Link>
              <a
                href="#directory"
                className="rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
              >
                Browse 37 Categories
              </a>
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

      {/* Advent-style Visual Sections */}
      <HowItWorksSection />
      <WhyPeopleLoveItSection />
      <WhoMakesOneSection />

      {/* Jump-to Directory */}
      <nav
        id="directory"
        aria-label="Jump to category"
        className="rounded-2xl border border-stone-200/90 bg-[#fdfbf7] p-6 shadow-xs"
      >
        <p className="text-xs font-bold tracking-widest text-rose-700 uppercase">Note Ideas Library</p>
        <p className="mt-1 font-serif-editorial text-xl font-bold text-stone-900">
          Jump to a Category (37 Collections)
        </p>

        <div className="mt-4 space-y-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-orange-700 uppercase">
              By Recipient ({recipientGroups.length})
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {recipientGroups.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800"
                >
                  {cat.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
              By Tone &amp; Style ({toneGroups.length})
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {toneGroups.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
                >
                  {cat.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              By Moment &amp; Scenario ({scenarioGroups.length})
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {scenarioGroups.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {cat.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* All 37 H2 Sections */}
      <div className="space-y-6">
        {WISH_CATEGORIES.map((category) => {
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
        })}
      </div>

      {/* Accordion FAQ Section (Advent-style clean expandable list) */}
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

      {/* Bottom Dark Party CTA */}
      <BottomPartyCta />
    </div>
  );
}
