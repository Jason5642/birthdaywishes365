import type { Metadata } from "next";
import { CakeStackGame } from "@/components/CakeStackGame";

export const metadata: Metadata = {
  title: "Birthday Cake Stack: Free Party Mini-Game",
  description:
    "Play Birthday Cake Stack right in your browser! Drop layers with perfect timing, build a towering birthday cake, and challenge your friends.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/game",
  },
  openGraph: {
    title: "Birthday Cake Stack 🎂 Can You Beat My Score?",
    description:
      "Stack as many birthday cake layers as you can without slicing off the edges!",
    url: "/game",
    type: "website",
  },
};

export default function GamePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-8">
      <section className="text-center">
        <h1 className="font-serif-editorial text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Birthday Cake Stack Mini-Game
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-stone-600 sm:text-base">
          Kill a few minutes while your friends fill up the gift wall—how tall can you stack your birthday
          cake?
        </p>
      </section>

      <CakeStackGame />
    </div>
  );
}

