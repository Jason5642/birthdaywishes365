import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — BirthdayWishes365",
  description:
    "Terms of Service for BirthdayWishes365, covering free birthday wishes, gift walls, and optional one-time theme upgrades.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="px-4 py-8 sm:px-8">
    <article className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-stone-200 bg-[#fdfbf7] p-6 text-stone-800 shadow-xs sm:p-10">
      <h1 className="font-serif-editorial text-3xl font-bold text-stone-900">Terms of Service</h1>
      <p className="text-xs text-stone-500">Last updated: December 19, 2026</p>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">1. Acceptance of Terms</h2>
        <p>
          By accessing or using BirthdayWishes365 (<strong>birthdaywishes365.com</strong>), you agree
          to these Terms of Service. All wishes, prayers, PNG cards, and basic gift walls are provided
          for personal, non-commercial celebrations.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">2. User Content</h2>
        <p>
          You are responsible for the messages and notes you wrap inside your gift walls. Please keep
          content respectful and lawful, and avoid sharing sensitive personal or financial information
          inside shareable links.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          3. Digital Upgrades &amp; Refunds
        </h2>
        <p>
          Optional animated theme upgrades ($2.99 Single Wall or $7.99 All-Year Party Pass) are
          one-time digital purchases with no automatic recurring subscription. If you experience any
          technical issue with an upgrade, email us within 7 days for assistance or a full refund.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">4. Contact</h2>
        <p>
          Questions or support requests can be sent to{" "}
          <a
            href="mailto:support@birthdaywishes365.com"
            className="font-medium text-orange-700 underline"
          >
            support@birthdaywishes365.com
          </a>
          .
        </p>
      </section>
    </article>
    </div>
  );
}

