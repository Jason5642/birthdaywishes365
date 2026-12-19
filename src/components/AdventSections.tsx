import Link from "next/link";

export function HowItWorksSection() {
  const steps = [
    {
      num: "1",
      title: "Make your gift wall",
      desc: "Type their name, pick Party Red, Emerald, or Midnight Gold, and click Create. Takes ten seconds.",
      mockup: (
        <div className="flex h-28 flex-col justify-between rounded-xl bg-[#0f172a] p-2.5 text-white">
          <div className="grid grid-cols-4 gap-1">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="flex h-7 items-center justify-center rounded-sm border border-rose-300/30 bg-[#6b141a] text-[10px] font-bold"
              >
                {n}
              </div>
            ))}
          </div>
          <div className="rounded-md bg-white px-2 py-1 text-[9px] text-stone-400">
            Birthday person&apos;s name...
          </div>
          <div className="rounded-md bg-rose-600 py-1 text-center text-[9px] font-bold text-white">
            Create my birthday wall link
          </div>
        </div>
      ),
    },
    {
      num: "2",
      title: "Send one link",
      desc: "Drop it in your group chat, share on WhatsApp or iMessage, or copy the short link anywhere.",
      mockup: (
        <div className="flex h-28 flex-col justify-between rounded-xl bg-white p-2.5 border border-stone-200">
          <div className="rounded-md bg-rose-600 py-1 text-center text-[9px] font-bold text-white">
            Share my gift wall
          </div>
          <div className="grid grid-cols-2 gap-1 text-[9px] font-semibold text-stone-700">
            <span className="rounded-sm bg-emerald-50 px-1.5 py-1 text-center text-emerald-800">
              WhatsApp
            </span>
            <span className="rounded-sm bg-sky-50 px-1.5 py-1 text-center text-sky-800">
              iMessage
            </span>
          </div>
          <div className="rounded-md bg-stone-900 py-1 text-center text-[9px] font-semibold text-amber-300">
            Ready to wrap 12 boxes
          </div>
        </div>
      ),
    },
    {
      num: "3",
      title: "Friends fill the boxes",
      desc: "Each friend picks an empty box, chooses Roast, Funny, or Sweet, and hides a note inside.",
      mockup: (
        <div className="flex h-28 flex-col justify-between rounded-xl bg-[#0f172a] p-2.5 text-white">
          <div className="flex justify-center gap-1.5">
            <span className="h-5 w-5 rounded-sm bg-amber-400" />
            <span className="h-5 w-5 rounded-sm bg-sky-400" />
            <span className="h-5 w-5 rounded-sm bg-emerald-400" />
          </div>
          <div className="rounded-md bg-[#fdfbf7] p-1.5 text-stone-800">
            <p className="text-[8px] font-bold text-rose-700">Box 4 for Alex</p>
            <p className="truncate text-[8px] text-stone-600">&ldquo;Still texting on my way...&rdquo;</p>
          </div>
          <div className="rounded-md bg-rose-600 py-1 text-center text-[9px] font-bold text-white">
            Lock &amp; wrap gift box
          </div>
        </div>
      ),
    },
    {
      num: "4",
      title: "Blow candles & unwrap",
      desc: "The birthday star blows out virtual candles to unlock all notes and print The Birthday Times.",
      mockup: (
        <div className="flex h-28 flex-col justify-between rounded-xl bg-[#0f172a] p-2.5 text-center text-white">
          <p className="text-[8px] font-bold tracking-wider text-amber-300 uppercase">
            Candles Blown Out!
          </p>
          <div className="rounded-md bg-[#f4efe6] px-2 py-1.5 text-stone-900">
            <p className="font-serif-editorial text-[9px] font-black">THE BIRTHDAY TIMES</p>
            <p className="text-[8px] text-stone-600">12 Wrapped Wishes Unlocked</p>
          </div>
          <span className="text-[8px] text-slate-300">Download PNG poster →</span>
        </div>
      ),
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-widest text-rose-700 uppercase">How It Works</p>
        <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-stone-900 sm:text-3xl">
          Four quick steps from link to birthday surprise
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Build your 12-box gift wall in seconds, collect funny roasts and wishes from friends, and
          unwrap them together—straight in the browser.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div
            key={step.num}
            className="flex flex-col rounded-2xl border border-stone-200/90 bg-[#fdfbf7] p-4 shadow-xs"
          >
            {step.mockup}
            <div className="mt-4 flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-600 text-[11px] font-bold text-white">
                {step.num}
              </span>
              <h3 className="text-sm font-bold text-stone-900">{step.title}</h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhyPeopleLoveItSection() {
  const features = [
    {
      icon: "📱",
      title: "Free, no app, no sign-up",
      desc: "Runs in any phone or laptop browser. Your gift wall and PNG cards are ready in seconds.",
    },
    {
      icon: "🔗",
      title: "One link for everyone",
      desc: "Drop one link in the group chat. Every friend picks an empty box without creating an account.",
    },
    {
      icon: "🔒",
      title: "Wrapped until reveal",
      desc: "Notes stay tucked inside glowing gift boxes until the birthday person blows out the candles.",
    },
    {
      icon: "📰",
      title: "The Birthday Times",
      desc: "Auto-generates life stats, heartbeats, Martian age, and a retro newspaper front page.",
    },
    {
      icon: "🖼️",
      title: "One-tap PNG card maker",
      desc: "Turn any of the 296 wishes below into a 1080×1080 designer card ready for Instagram or WhatsApp.",
    },
    {
      icon: "🕯️",
      title: "Mic candle-blowing",
      desc: "Blow into your microphone (or hold the button) to extinguish the flames and trigger confetti.",
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-widest text-rose-700 uppercase">Why People Love It</p>
        <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-stone-900 sm:text-3xl">
          Built for group chats, zero sign-ups
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-stone-200/90 bg-[#fdfbf7] p-5 shadow-xs"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-lg">
              {f.icon}
            </span>
            <h3 className="mt-3 text-sm font-bold text-stone-900">{f.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-stone-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhoMakesOneSection() {
  const groups = [
    {
      title: "Best friends & group chats",
      desc: "Inside jokes, funny roasts, and favorite memories gathered from the people you text every day.",
      sceneBg: "bg-gradient-to-br from-[#7f1d1d] to-[#4c0b10]",
      emojis: "🎁 🎂 🥂",
    },
    {
      title: "Long-distance friends",
      desc: "Bridge time zones with glowing boxes and a custom newspaper—feels closer than a plain text.",
      sceneBg: "bg-gradient-to-br from-[#1e294b] to-[#0f172a]",
      emojis: "✈️ 💌 ✨",
    },
    {
      title: "Siblings & family threads",
      desc: "Even relatives who never download apps can tap the link and hide a sweet blessing or photo card.",
      sceneBg: "bg-gradient-to-br from-[#78350f] to-[#451a03]",
      emojis: "🏡 🕯️ 💛",
    },
    {
      title: "Remote teams & coworkers",
      desc: "A lighthearted team tradition for a remote colleague, study group, or work milestone.",
      sceneBg: "bg-gradient-to-br from-[#14532d] to-[#082817]",
      emojis: "💻 ☕ 🎉",
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-widest text-rose-700 uppercase">Who Makes One</p>
        <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-stone-900 sm:text-3xl">
          A birthday tradition for any group
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g) => (
          <div
            key={g.title}
            className="overflow-hidden rounded-2xl border border-stone-200/90 bg-[#fdfbf7] shadow-xs"
          >
            <div className={`flex h-24 items-center justify-center text-2xl tracking-widest ${g.sceneBg}`}>
              <span aria-hidden="true">{g.emojis}</span>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-bold text-stone-900">{g.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">{g.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BottomPartyCta() {
  return (
    <section className="party-sky overflow-hidden rounded-3xl border border-slate-800 p-6 text-slate-100 shadow-xl sm:p-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border-2 border-amber-400/50 bg-gradient-to-br from-[#7f1d1d] to-[#4c0b10] p-2.5 shadow-lg">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-amber-200/40 bg-white/10 text-[10px] font-bold text-amber-200"
            >
              {n % 2 === 1 ? "🎁" : n}
            </div>
          ))}
        </div>

        <div className="text-center sm:text-left">
          <h2 className="font-serif-editorial text-2xl font-bold text-white sm:text-3xl">
            Ready to wrap a birthday surprise?
          </h2>
          <p className="mt-1.5 text-sm text-slate-300">
            Ten seconds to make, one link to share, and 12 glowing gift boxes for someone you love.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <Link
              href="/surprise"
              className="rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:from-rose-500 hover:to-red-500"
            >
              🎁 Make your gift wall
            </Link>
            <span className="text-xs text-slate-400">Free · no app · no sign-up</span>
          </div>
        </div>
      </div>
    </section>
  );
}

