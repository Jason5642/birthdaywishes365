import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — BirthdayWishes365",
  description:
    "Privacy Policy for BirthdayWishes365. Learn how we handle your birthday gift walls, local browser storage, and payments.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="px-4 py-8 sm:px-8">
    <article className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-stone-200 bg-[#fdfbf7] p-6 text-stone-800 shadow-xs sm:p-10">
      <h1 className="font-serif-editorial text-3xl font-bold text-stone-900">Privacy Policy</h1>
      <p className="text-xs text-stone-500">Last updated: December 19, 2026</p>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          1. Information We Collect
        </h2>
        <p>
          BirthdayWishes365 (<strong>birthdaywishes365.com</strong>) is designed to work without user
          accounts or email registration. Gift wall messages and recipient names you enter are encoded
          directly into your shareable URL so you can share them without storing personal profiles on our
          servers.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          2. Microphone Access (Candle-Blowing Feature)
        </h2>
        <p>
          If you choose to enable your microphone to blow out virtual birthday candles on the{" "}
          <Link href="/surprise" className="text-orange-700 underline">
            Gift Wall page
          </Link>
          , audio volume is processed locally in your browser in real time. Audio is never recorded,
          stored, or transmitted to any server.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          3. Local Storage
        </h2>
        <p>
          We use your browser&apos;s local storage only to remember your personal high score in the{" "}
          <Link href="/game" className="text-orange-700 underline">
            Birthday Cake Stack
          </Link>{" "}
          mini-game and your unlocked visual theme preferences.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">
          4. Payments
        </h2>
        <p>
          Optional theme upgrades are processed securely by Stripe. We do not collect or store your
          credit card or payment details on our website.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed">
        <h2 className="font-serif-editorial text-lg font-bold text-stone-900">5. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at{" "}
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

