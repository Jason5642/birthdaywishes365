import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & Editorial Standards — BirthdayWishes365",
  description:
    "Learn how BirthdayWishes365 writes, reviews, and categorizes 320+ original birthday wishes, 45+ birthday prayers, and interactive celebration tools.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-stone-200 bg-[#fdfbf7] p-6 text-stone-800 shadow-xs sm:p-10">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-orange-700 uppercase">
          Editorial Standards &amp; Mission
        </p>
        <h1 className="font-serif-editorial text-3xl font-bold text-stone-900">
          About BirthdayWishes365
        </h1>
      </div>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">1. Our Mission</h2>
        <p>
          BirthdayWishes365 (<strong>birthdaywishes365.com</strong>) is built to be the easiest way to
          find the right birthday words and create unforgettable birthday surprises—without sign-ups,
          paywalls on basic wishes, or intrusive pop-up ads.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          2. How We Write &amp; Review Wishes
        </h2>
        <p>
          Every collection across our{" "}
          <Link href="/" className="text-orange-700 underline">
            320+ birthday wishes
          </Link>{" "}
          and{" "}
          <Link href="/birthday-prayer" className="text-orange-700 underline">
            45+ birthday prayers
          </Link>{" "}
          is edited for real-world tone and appropriateness:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-stone-700">
          <li>
            <strong>Relationship &amp; Boundary Aware:</strong> Messages for coworkers and managers stay
            respectful and professional, while best-friend and sibling notes allow warmth and humor.
          </li>
          <li>
            <strong>Sensitive Moments:</strong> Wishes for difficult times or celebrations after loss
            avoid toxic positivity and focus on gentle presence and comfort.
          </li>
          <li>
            <strong>Scripture Attribution:</strong> Bible verses quoted in our faith section include
            book, chapter, and verse citations from widely recognized public-facing English translations
            for personal encouragement.
          </li>
        </ul>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          3. Interactive Celebration Tools
        </h2>
        <p>
          Beyond copyable text, visitors can turn any message into an artistic PNG greeting card, launch
          an interactive{" "}
          <Link href="/plane" className="text-orange-700 underline">
            Paper Plane Wish
          </Link>
          , or invite friends to collaborate on a{" "}
          <Link href="/surprise" className="text-orange-700 underline">
            12-Box Birthday Gift Wall
          </Link>
          .
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">4. Contact</h2>
        <p>
          Feedback, corrections, or partnership inquiries can be sent to{" "}
          <a href="mailto:support@birthdaywishes365.com" className="font-medium text-orange-700 underline">
            support@birthdaywishes365.com
          </a>
          .
        </p>
      </section>
    </article>
  );
}
