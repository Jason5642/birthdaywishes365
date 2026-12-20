import type { Metadata } from "next";
import {
  BottomPartyCta,
  HowItWorksSection,
  WhoMakesOneSection,
  WhyPeopleLoveItSection,
} from "@/components/AdventSections";
import { GiftWallApp } from "@/components/GiftWallApp";

export const metadata: Metadata = {
  title: "Birthday Gift Wall: Wrap Wishes & Blow Candles",
  description:
    "Create a free 12-box birthday gift wall in 10 seconds. Friends hide funny roasts and wishes behind glowing doors, then blow out candles to unwrap.",
  alternates: {
    canonical: "/surprise",
  },
  openGraph: {
    title: "Someone Wrapped a Birthday Gift Wall for You 🎁",
    description:
      "Tap to peek inside glowing birthday gift boxes, blow out the candles, and print The Birthday Times!",
    url: "/surprise",
    type: "website",
  },
};

export default function SurprisePage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Birthday Gift Wall & Candle Surprise Maker",
    url: "https://birthdaywishes365.com/surprise",
    applicationCategory: "EntertainmentApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Free 12-box collaborative birthday gift wall with virtual microphone candle-blowing and custom retro Birthday Times newspaper generator.",
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="text-center">
        <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Birthday Gift Wall &amp; Candle Surprise
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
          Share one link so friends hide birthday wishes and roasts inside 12 glowing gift boxes—no account
          or sign-up required.
        </p>
      </section>

      <GiftWallApp />
      <HowItWorksSection />
      <WhyPeopleLoveItSection />
      <WhoMakesOneSection />
      <BottomPartyCta />
    </div>
  );
}
