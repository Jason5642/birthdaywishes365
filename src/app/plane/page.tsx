import type { Metadata } from "next";
import { PaperPlaneGame } from "@/components/PaperPlaneGame";

export const metadata: Metadata = {
  title: "Paper Plane Birthday Wish: Fold, Fly & Share Card",
  description:
    "Write a birthday wish, fold it into an animated paper plane, fly it out the window into your friend's hands, and share an artistic greeting card.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/plane",
  },
  openGraph: {
    title: "✈️ Someone Sent You a Flying Birthday Paper Plane!",
    description:
      "Watch your birthday wish fold into a paper plane, fly across the sky, and unfold into an artistic card.",
    url: "/plane",
    type: "website",
    images: [
      {
        url: "https://birthdaywishes365.com/images/hero-celebration.jpg",
        width: 1200,
        height: 630,
        alt: "Paper Plane Birthday Wish",
      },
    ],
  },
};

export default function PlanePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-8">
      <section className="text-center">
        <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Paper Plane Birthday Wish
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
          Write your wish on paper, fold it into a flying paper plane, and send it straight to your
          friend&apos;s social media as an artistic greeting card.
        </p>
      </section>

      <PaperPlaneGame />
    </div>
  );
}

