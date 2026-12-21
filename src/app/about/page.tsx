import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & Editorial Guidelines — BirthdayWishes365",
  description:
    "Editorial guidelines, originality standards, scripture attribution, and Gift Wall privacy details for BirthdayWishes365.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="px-4 py-8 sm:px-8">
    <article className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-stone-200 bg-[#fdfbf7] p-6 text-stone-800 shadow-xs sm:p-10">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-orange-700 uppercase">
          Editorial Guidelines &amp; Trust
        </p>
        <h1 className="font-serif-editorial text-3xl font-bold text-stone-900">
          About BirthdayWishes365
        </h1>
      </div>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          1. Our Mission &amp; Positioning
        </h2>
        <p>
          BirthdayWishes365 (<strong>birthdaywishes365.com</strong>) is built to be the easiest way to
          find the right birthday words, personalize a message, and create unforgettable birthday
          surprises—without sign-ups or intrusive ads.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          2. Editorial Guidelines &amp; Content Review
        </h2>
        <p>
          Every collection across our{" "}
          <Link href="/" className="text-orange-700 underline">
            352+ birthday wishes
          </Link>{" "}
          and{" "}
          <Link href="/birthday-prayer" className="text-orange-700 underline">
            45+ birthday prayers
          </Link>{" "}
          is curated and reviewed against clear quality standards:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-stone-700">
          <li>
            <strong>Originality &amp; Tone Differentiation:</strong> Wishes are structured by
            relationship closeness (casual friend, best friend, coworker, manager) and intended format
            (short SMS, heartfelt card, social caption).
          </li>
          <li>
            <strong>Sensitive Moments:</strong> Messages for difficult seasons or birthdays after
            bereavement avoid hollow clichés and focus on gentle empathy.
          </li>
          <li>
            <strong>Scripture Attribution:</strong> Verses in our Birthday Wishes Bible Verses section
            cite exact book, chapter, and verse numbers from standard English Bible translations for
            personal encouragement.
          </li>
        </ul>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          3. Gift Wall Privacy, Visibility &amp; Retention
        </h2>
        <p>
          Our{" "}
          <Link href="/surprise" className="text-orange-700 underline">
            12-Box Birthday Gift Wall
          </Link>{" "}
          and{" "}
          <Link href="/plane" className="text-orange-700 underline">
            Paper Plane Wish
          </Link>{" "}
          work with <strong>zero server-side database storage</strong>. Messages wrapped inside a
          gift wall are encoded directly into the shareable URL—only people you send the link to can
          open or contribute to that wall, and you can start a fresh wall or clear your browser
          storage at any time.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">4. Contact</h2>
        <p>
          Questions, corrections, or editorial feedback can be sent to{" "}
          <a href="mailto:support@birthdaywishes365.com" className="font-medium text-orange-700 underline">
            support@birthdaywishes365.com
          </a>
          .
        </p>
      </section>
    </article>
    </div>
  );
}
