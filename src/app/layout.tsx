import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://birthdaywishes365.com"),
  title: "Birthday Wishes: 320 Happy Birthday Wishes to Copy",
  description:
    "Need happy birthday wishes? Copy 320 funny, short, touching and faith-filled birthday messages for friends, family and coworkers in one tap.",
  verification: {
    other: {
      "msvalidate.01": "392A3442DA9029F00CAA22CE9107A689",
    },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/images/hero-celebration.jpg",
  },
  openGraph: {
    images: [
      {
        url: "https://birthdaywishes365.com/images/hero-celebration.jpg",
        width: 1200,
        height: 630,
        alt: "BirthdayWishes365 — 320 Happy Birthday Wishes to Copy",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BirthdayWishes365",
    url: "https://birthdaywishes365.com",
    description:
      "320+ original happy birthday wishes, 45+ birthday prayers, free artistic PNG card maker, and interactive 12-box birthday gift wall.",
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f7f2ea] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />
        <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0b132b]/95 text-slate-100 backdrop-blur-xs">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="flex items-center gap-2 font-serif-editorial text-lg font-bold tracking-tight text-white"
            >
              <span aria-hidden="true">🎂</span>
              <span>BirthdayWishes365</span>
            </Link>
            <nav
              aria-label="Main navigation"
              className="flex items-center gap-3 text-xs font-semibold sm:gap-5 sm:text-sm"
            >
              <Link href="/" className="text-slate-200 transition hover:text-amber-300">
                Note Ideas
              </Link>
              <Link href="/birthday-prayer" className="text-slate-200 transition hover:text-amber-300">
                Prayers
              </Link>
              <Link href="/plane" className="text-slate-200 transition hover:text-amber-300">
                ✈️ Paper Plane
              </Link>
              <Link href="/game" className="text-slate-200 transition hover:text-amber-300">
                🎂 Cake Game
              </Link>
              <Link
                href="/surprise"
                className="rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-stone-950 shadow-sm transition hover:bg-amber-300"
              >
                🎁 Wrap a Gift Wall
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">{children}</main>

        <footer className="border-t border-slate-800 bg-[#090d1a] py-10 text-xs text-slate-400">
          <div className="mx-auto max-w-5xl space-y-4 px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif-editorial text-sm font-bold text-white">BirthdayWishes365</p>
                <p className="mt-1 text-slate-400">
                  Free interactive birthday gift walls &amp; 320+ original wishes to copy. No apps, no sign-up.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 font-semibold text-slate-200">
                <Link href="/" className="hover:text-amber-300">
                  Birthday Wishes
                </Link>
                <Link href="/birthday-prayer" className="hover:text-amber-300">
                  Birthday Prayers
                </Link>
                <Link href="/surprise" className="hover:text-amber-300">
                  Gift Wall Maker
                </Link>
                <Link href="/plane" className="hover:text-amber-300">
                  Paper Plane Wish
                </Link>
                <Link href="/game" className="hover:text-amber-300">
                  Cake Stack Game
                </Link>
                <Link href="/about" className="hover:text-amber-300">
                  About
                </Link>
                <Link href="/privacy" className="hover:text-amber-300">
                  Privacy
                </Link>
                <Link href="/terms" className="hover:text-amber-300">
                  Terms
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-800/80 pt-4 text-[11px] text-slate-500">
              <span>For friends</span>
              <span>For a best friend</span>
              <span>For a sister</span>
              <span>For mom &amp; dad</span>
              <span>For coworkers</span>
              <span>Long distance</span>
              <span>Group gift walls</span>
            </div>
          </div>
        </footer>

        <Script
          src="https://www.pvuv.ai/f.js"
          data-site="BBopefzu"
          data-api="https://in.pvuv.ai"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
