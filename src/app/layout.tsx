import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://birthdaywishes365.com"),
  title: "Birthday Wishes: 290+ Messages to Copy & Share",
  description:
    "Need heartfelt birthday wishes? Copy 290+ funny, short, touching, and faith-filled birthday messages for friends, family, and coworkers in one tap.",
  openGraph: {
    images: ["/images/hero-celebration.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f7f2ea] antialiased">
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
                  Free interactive birthday gift walls &amp; 340+ original wishes to copy. No apps, no sign-up.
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
                <Link href="/game" className="hover:text-amber-300">
                  Cake Stack Game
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
