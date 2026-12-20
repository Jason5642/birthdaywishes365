import type { Metadata } from "next";
import Link from "next/link";
import { WishActionButtons } from "@/components/WishActionButtons";
import { PRAYER_CATEGORIES, PRAYER_FAQS } from "@/data/prayers";

export const metadata: Metadata = {
  title: "Birthday Prayer: 45+ Blessings & Prayers to Share",
  description:
    "Find 45+ heartfelt birthday prayers and blessings for a friend, daughter, son, wife, husband, mother, or father. Copy and send any prayer in one tap.",
  alternates: {
    canonical: "/birthday-prayer",
  },
  openGraph: {
    title: "Birthday Prayer: 45+ Blessings & Prayers to Share",
    description:
      "Copy 45+ heartfelt birthday prayers and blessings for friends, family, and loved ones far away.",
    url: "/birthday-prayer",
    type: "website",
    images: [
      {
        url: "https://birthdaywishes365.com/images/prayer-candles.jpg",
        width: 1200,
        height: 630,
        alt: "Birthday Prayer — 45+ Blessings & Prayers to Share",
      },
    ],
  },
};

export default function BirthdayPrayerPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRAYER_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="grid items-center gap-6 p-6 md:grid-cols-12 md:p-8">
          <div className="space-y-4 md:col-span-7">
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
              45 Original Blessings • Instant Card Export
            </span>
            <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Birthday Prayer — 45+ Blessings &amp; Prayers to Share
            </h1>
            <p className="text-base leading-relaxed text-stone-700">
              Sincere birthday prayers offer gratitude for a loved one&apos;s life while asking for peace,
              health, and steady guidance in the year ahead. Copy any blessing below or click{" "}
              <strong>Card</strong> to save it as an image, or visit our{" "}
              <Link href="/" className="font-medium text-orange-700 underline hover:text-orange-800">
                birthday wishes collection
              </Link>{" "}
              for everyday messages.
            </p>
          </div>

          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-[#faf8f5]">
              <img
                src="/images/prayer-candles.jpg"
                width={1200}
                height={800}
                alt="Serene editorial watercolor illustration of glowing golden candles and olive leaves"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <nav
        aria-label="Jump to prayer category"
        className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs"
      >
        <p className="text-sm font-bold text-stone-900">Jump to a Prayer Group</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRAYER_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
            >
              {cat.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="space-y-8">
        {PRAYER_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-20 rounded-xl border border-stone-200 border-l-4 border-l-amber-500 bg-white p-5 shadow-xs sm:p-6"
          >
            <h2 className="font-serif-editorial text-xl font-bold text-stone-900 sm:text-2xl">
              {category.title}
            </h2>
            <p className="mt-1.5 text-sm text-stone-600">{category.intro}</p>

            <ul className="mt-4 divide-y divide-stone-100">
              {category.prayers.map((prayer, idx) => (
                <li
                  key={idx}
                  className="flex flex-col justify-between gap-3 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:gap-4"
                >
                  <p className="text-sm leading-relaxed text-stone-800 sm:text-[15px]">{prayer}</p>
                  <WishActionButtons text={prayer} categoryTitle={category.title} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="font-serif-editorial text-2xl font-bold text-stone-900">
          Birthday Prayer Questions &amp; Answers
        </h2>
        <div className="mt-5 space-y-5">
          {PRAYER_FAQS.map((faq, idx) => (
            <div key={idx} className="border-b border-stone-100 pb-4 last:border-b-0 last:pb-0">
              <h3 className="text-base font-bold text-stone-900">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-700">{faq.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-stone-600">
          Looking for funny, short, or casual messages instead? Head back to{" "}
          <Link href="/" className="font-medium text-orange-700 underline hover:text-orange-800">
            320 Birthday Wishes
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
