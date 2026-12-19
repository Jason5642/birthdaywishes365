"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  computeLifeStats,
  decodeSurprisePayload,
  encodeSurprisePayload,
  generateHeadlineAndCopy,
  type SurprisePayload,
  type SurpriseRelation,
  type SurpriseTone,
} from "@/lib/surprise";

const CONFETTI_COLORS = ["#f97316", "#eab308", "#ec4899", "#10b981", "#3b82f6"];

export function SurpriseApp() {
  const [mode, setMode] = useState<"create" | "view">("create");
  const [recipientData, setRecipientData] = useState<SurprisePayload | null>(null);

  // Creator form state
  const [name, setName] = useState("Alex");
  const [birthdate, setBirthdate] = useState("1997-08-14");
  const [relation, setRelation] = useState<SurpriseRelation>("best-friend");
  const [tone, setTone] = useState<SurpriseTone>("roast");
  const [quirk, setQuirk] = useState("always 20 minutes late with iced coffee");
  const [headline, setHeadline] = useState(
    "BREAKING: Alex Turns 29, Still Pretending to Have Life Figured Out"
  );
  const [message, setMessage] = useState(
    'Experts confirm Alex is officially 29 today—old enough to make weird noises when standing up, yet still young enough to text "on my way" from the shower. Sources close to the story confirm they are still notorious for "always 20 minutes late with iced coffee". Celebrate before your knees start predicting the rain!'
  );
  const [fromName, setFromName] = useState("Sam");
  const [shareUrl, setShareUrl] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);

  // Recipient interactive state
  const [candlesLit, setCandlesLit] = useState(true);
  const [blowProgress, setBlowProgress] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);

  // Parse ?d= parameter on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const decoded = decodeSurprisePayload(params.get("d"));
    if (decoded) {
      setRecipientData(decoded);
      setMode("view");
      setCandlesLit(true);
      setBlowProgress(0);
    }
    return () => {
      stopMic();
      if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);
    };
  }, []);

  function stopMic() {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
  }

  function extinguishCandles() {
    stopMic();
    if (holdTimerRef.current) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setBlowProgress(100);
    setCandlesLit(false);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3200);
  }

  async function startMicDetection() {
    setMicError("");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError("Microphone is unavailable in this browser. Hold the button below to blow!");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);
      let energy = 0;

      const tick = () => {
        analyser.getByteFrequencyData(data);
        // Low-frequency bins capture breath/wind noise best
        let sum = 0;
        for (let i = 0; i < 16; i++) sum += data[i];
        const avg = sum / 16;
        if (avg > 58) {
          energy = Math.min(100, energy + 4.5);
        } else {
          energy = Math.max(0, energy - 1.5);
        }
        setBlowProgress(Math.round(energy));
        if (energy >= 100) {
          extinguishCandles();
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setMicError("Microphone permission was denied. No worries—hold the button below to blow out the candles!");
    }
  }

  function startHoldBlow() {
    if (!candlesLit) return;
    if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);
    holdTimerRef.current = window.setInterval(() => {
      setBlowProgress((prev) => {
        const next = Math.min(100, prev + 8);
        if (next >= 100) {
          extinguishCandles();
        }
        return next;
      });
    }, 50);
  }

  function stopHoldBlow() {
    if (holdTimerRef.current) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }

  function handleAutoGenerate() {
    const stats = computeLifeStats(birthdate);
    const generated = generateHeadlineAndCopy(name, stats.age, tone, relation, quirk);
    setHeadline(generated.headline);
    setMessage(generated.message);
  }

  function buildCurrentPayload(): SurprisePayload {
    return {
      n: name.trim() || "Friend",
      b: birthdate,
      r: relation,
      t: tone,
      h: headline.trim() || "BREAKING: Someone Special Celebrates Today",
      m: message.trim() || "Wishing you an unforgettable year ahead!",
      f: fromName.trim() || "Your Friend",
    };
  }

  function handleCreateLink() {
    const payload = buildCurrentPayload();
    const encoded = encodeSurprisePayload(payload);
    const url = `${window.location.origin}/surprise?d=${encoded}`;
    setShareUrl(url);
    setLinkCopied(false);
  }

  async function handleCopyShareUrl() {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      setLinkCopied(false);
    }
  }

  function handlePreviewRecipient() {
    const payload = buildCurrentPayload();
    setRecipientData(payload);
    setCandlesLit(true);
    setBlowProgress(0);
    setMode("view");
  }

  function handleDownloadPoster(data: SurprisePayload) {
    const stats = computeLifeStats(data.b);
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Vintage paper background
    ctx.fillStyle = "#f4efe6";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer double border
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 6;
    ctx.strokeRect(44, 44, canvas.width - 88, canvas.height - 88);
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

    // Masthead
    ctx.fillStyle = "#1c1917";
    ctx.textAlign = "center";
    ctx.font = "bold 64px Georgia, serif";
    ctx.fillText("THE BIRTHDAY TIMES", canvas.width / 2, 145);

    ctx.font = "bold 22px Georgia, serif";
    ctx.fillStyle = "#57534e";
    ctx.fillText(
      `SPECIAL EDITION  •  BORN ${data.b}  •  CELEBRATING ${data.n.toUpperCase()}`,
      canvas.width / 2,
      195
    );

    // Divider line
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(80, 222);
    ctx.lineTo(canvas.width - 80, 222);
    ctx.stroke();

    // Helper for wrapped text
    const wrapText = (
      text: string,
      x: number,
      y: number,
      maxWidth: number,
      lineHeight: number
    ): number => {
      const words = text.split(" ");
      let line = "";
      let currY = y;
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + " ";
        if (ctx.measureText(testLine).width > maxWidth && i > 0) {
          ctx.fillText(line.trim(), x, currY);
          line = words[i] + " ";
          currY += lineHeight;
        } else {
          line = testLine;
        }
      }
      if (line.trim()) {
        ctx.fillText(line.trim(), x, currY);
        currY += lineHeight;
      }
      return currY;
    };

    // Headline
    ctx.fillStyle = "#1c1917";
    ctx.textAlign = "left";
    ctx.font = "bold 46px Georgia, serif";
    let nextY = wrapText(data.h, 88, 300, canvas.width - 176, 58);

    // Sub-rule
    ctx.strokeStyle = "#a8a29e";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(88, nextY + 8);
    ctx.lineTo(canvas.width - 88, nextY + 8);
    ctx.stroke();

    // Body copy
    ctx.fillStyle = "#292524";
    ctx.font = "28px Georgia, serif";
    nextY = wrapText(data.m, 88, nextY + 62, canvas.width - 176, 42);

    // Stats Box
    const boxY = Math.max(nextY + 35, 770);
    ctx.fillStyle = "#e7e0d3";
    ctx.fillRect(88, boxY, canvas.width - 176, 290);
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 2;
    ctx.strokeRect(88, boxY, canvas.width - 176, 290);

    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText(`BY THE NUMBERS: ${stats.age} YEARS ON EARTH`, 120, boxY + 52);

    ctx.font = "24px Georgia, serif";
    ctx.fillStyle = "#292524";
    ctx.fillText(`• Days Survived: ${stats.daysAlive.toLocaleString()} days`, 120, boxY + 104);
    ctx.fillText(`• Approx. Heartbeats: ~${stats.heartbeatsMillions.toLocaleString()} million`, 120, boxY + 146);
    ctx.fillText(`• Orbit Distance: ${stats.orbitMillionKm.toLocaleString()} million km around the sun`, 120, boxY + 188);
    ctx.fillText(`• Age on Mars: ${stats.marsAge} Martian years`, 120, boxY + 230);

    // Era fact + Footer
    ctx.fillStyle = "#57534e";
    ctx.font = "italic 22px Georgia, serif";
    wrapText(`Back in ${stats.birthYear}: ${stats.eraFact}`, 88, boxY + 345, canvas.width - 176, 32);

    ctx.textAlign = "center";
    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 22px Georgia, serif";
    ctx.fillText(
      `Printed with love by ${data.f}  •  birthdaywishes365.com/surprise`,
      canvas.width / 2,
      1275
    );

    const link = document.createElement("a");
    link.download = `birthday-times-${data.n.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  // === RECIPIENT VIEW ===
  if (mode === "view" && recipientData) {
    const stats = computeLifeStats(recipientData.b);
    return (
      <div className="relative mx-auto max-w-3xl">
        {showConfetti && (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            {Array.from({ length: 28 }).map((_, idx) => (
              <span
                key={idx}
                className="animate-confetti absolute top-0 block h-3 w-2 rounded-xs"
                style={{
                  left: `${(idx * 3.6) % 100}%`,
                  backgroundColor: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
                  animationDelay: `${(idx % 7) * 0.12}s`,
                }}
              />
            ))}
          </div>
        )}

        {candlesLit ? (
          <section className="rounded-2xl border border-stone-200 bg-stone-900 px-6 py-12 text-center text-stone-100 shadow-xl">
            <p className="text-xs font-semibold tracking-widest text-orange-400 uppercase">
              A Birthday Surprise From {recipientData.f}
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl font-bold sm:text-4xl">
              Make a Wish, {recipientData.n}!
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-stone-300">
              Blow out all 5 candles to unlock your custom{" "}
              <span className="font-semibold text-orange-300">Birthday Times</span> front page.
            </p>

            {/* Interactive SVG / CSS Cake */}
            <div className="mx-auto mt-10 flex w-64 flex-col items-center">
              <div className="flex items-end justify-center gap-5">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div
                      className={`h-6 w-3.5 rounded-full transition-opacity duration-300 ${
                        candlesLit
                          ? "animate-flicker bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 shadow-[0_0_14px_rgba(251,191,36,0.9)]"
                          : "opacity-0"
                      }`}
                    />
                    <div className="mt-0.5 h-10 w-2.5 rounded-t-xs bg-gradient-to-b from-rose-300 to-rose-500" />
                  </div>
                ))}
              </div>
              <div className="h-6 w-48 rounded-t-xl bg-amber-100 border-b-4 border-pink-300" />
              <div className="h-14 w-56 rounded-b-xl bg-gradient-to-b from-amber-200 to-amber-400 shadow-inner" />
              <div className="mt-1 h-2.5 w-64 rounded-full bg-stone-700" />
            </div>

            {/* Blow Progress Meter */}
            <div className="mx-auto mt-8 max-w-xs">
              <div className="flex justify-between text-xs text-stone-400">
                <span>Blow Power</span>
                <span>{blowProgress}%</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-stone-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300 transition-all duration-100"
                  style={{ width: `${blowProgress}%` }}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {!micActive ? (
                <button
                  type="button"
                  onClick={startMicDetection}
                  className="w-full cursor-pointer rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500 sm:w-auto"
                >
                  Enable Mic &amp; Blow Candles
                </button>
              ) : (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-5 py-3 text-sm font-medium text-emerald-300">
                  Listening... Blow into your microphone!
                </div>
              )}

              <button
                type="button"
                onMouseDown={startHoldBlow}
                onMouseUp={stopHoldBlow}
                onMouseLeave={stopHoldBlow}
                onTouchStart={startHoldBlow}
                onTouchEnd={stopHoldBlow}
                className="w-full cursor-pointer select-none rounded-xl border border-stone-600 bg-stone-800 px-5 py-3 text-sm font-medium text-stone-200 transition hover:bg-stone-700 active:scale-95 sm:w-auto"
              >
                Hold Here to Blow (No Mic)
              </button>
            </div>

            {micError && <p className="mt-3 text-xs text-amber-300">{micError}</p>}
          </section>
        ) : (
          <section className="space-y-6">
            {/* Vintage Newspaper Broadsheet */}
            <article className="rounded-xl border-2 border-stone-900 bg-[#f4efe6] p-6 text-stone-900 shadow-lg sm:p-10">
              <div className="border-b-4 border-double border-stone-900 pb-4 text-center">
                <p className="text-[11px] font-semibold tracking-[0.25em] text-stone-600 uppercase">
                  Special Keepsake Edition • Printed Just For You
                </p>
                <h2 className="mt-1 font-serif-editorial text-4xl font-black tracking-tight sm:text-5xl">
                  THE BIRTHDAY TIMES
                </h2>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-800 pt-2 text-xs font-semibold uppercase text-stone-700">
                  <span>Born: {recipientData.b}</span>
                  <span>Honoring: {recipientData.n}</span>
                  <span>Age: {stats.age}</span>
                </div>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 md:border-r md:border-stone-400 md:pr-6">
                  <span className="inline-block bg-stone-900 px-2 py-0.5 text-[11px] font-bold tracking-wider text-amber-100 uppercase">
                    {recipientData.t === "roast"
                      ? "Exclusive Roast"
                      : recipientData.t === "funny"
                      ? "Front Page Humor"
                      : "Special Tribute"}
                  </span>
                  <h3 className="mt-3 font-serif-editorial text-2xl leading-tight font-bold sm:text-3xl">
                    {recipientData.h}
                  </h3>
                  <p className="mt-4 font-serif-editorial text-base leading-relaxed text-stone-800">
                    {recipientData.m}
                  </p>
                  <p className="mt-4 text-sm font-semibold italic text-stone-700">
                    — Reported with love by {recipientData.f}
                  </p>
                </div>

                {/* Life Stats Sidebar */}
                <aside className="rounded-lg border border-stone-800 bg-[#e7e0d3] p-4">
                  <h4 className="border-b border-stone-700 pb-1.5 font-serif-editorial text-sm font-bold uppercase">
                    Life Stats Almanac
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-xs text-stone-800">
                    <li>
                      <span className="block font-bold">Days on Earth</span>
                      {stats.daysAlive.toLocaleString()} days
                    </li>
                    <li>
                      <span className="block font-bold">Est. Heartbeats</span>
                      ~{stats.heartbeatsMillions.toLocaleString()} million
                    </li>
                    <li>
                      <span className="block font-bold">Solar Orbit Traveled</span>
                      {stats.orbitMillionKm.toLocaleString()} million km
                    </li>
                    <li>
                      <span className="block font-bold">Your Age on Mars</span>
                      {stats.marsAge} Martian years
                    </li>
                  </ul>
                  <div className="mt-4 border-t border-stone-400 pt-3 text-xs italic text-stone-700">
                    <span className="font-bold not-italic">Back in {stats.birthYear}:</span>{" "}
                    {stats.eraFact}
                  </div>
                </aside>
              </div>
            </article>

            {/* Action & Viral Loop Bar */}
            <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadPoster(recipientData)}
                  className="cursor-pointer rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Download Newspaper PNG
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCandlesLit(true);
                    setBlowProgress(0);
                  }}
                  className="cursor-pointer rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
                >
                  Relight Candles
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMode("create");
                  window.history.replaceState({}, "", "/surprise");
                }}
                className="cursor-pointer rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                Create One for a Friend (Free) →
              </button>
            </div>
          </section>
        )}
      </div>
    );
  }

  // === CREATOR VIEW ===
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="border-b border-stone-200 pb-4">
        <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
          Free Interactive Tool • No Sign-Up Needed
        </span>
        <h2 className="mt-2 font-serif-editorial text-2xl font-bold text-stone-900 sm:text-3xl">
          Create a Candle-Blowing Birthday Newspaper
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Your friend blows out virtual candles with their microphone (or a tap) to unlock a custom{" "}
          <strong>Birthday Times</strong> front page with their life stats and a personalized roast or tribute.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase">
            Recipient Name
          </label>
          <input
            type="text"
            maxLength={36}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            placeholder="e.g. Alex"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase">
            Birthdate (For Life Stats)
          </label>
          <input
            type="date"
            value={birthdate}
            onChange={(e) => setBirthdate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase">
            Relationship
          </label>
          <select
            value={relation}
            onChange={(e) => setRelation(e.target.value as SurpriseRelation)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          >
            <option value="best-friend">Best Friend</option>
            <option value="partner">Partner / Spouse</option>
            <option value="sibling">Sister / Brother</option>
            <option value="coworker">Coworker</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 uppercase">
            Newspaper Tone
          </label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value as SurpriseTone)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          >
            <option value="roast">Savage Roast (Funny)</option>
            <option value="funny">Playful &amp; Upbeat</option>
            <option value="heartfelt">Warm &amp; Heartfelt</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-semibold text-stone-700 uppercase">
          Inside Joke or Quirk (Optional)
        </label>
        <div className="mt-1 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            maxLength={80}
            value={quirk}
            onChange={(e) => setQuirk(e.target.value)}
            className="flex-1 rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            placeholder="e.g. always late with iced coffee"
          />
          <button
            type="button"
            onClick={handleAutoGenerate}
            className="cursor-pointer rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            ✨ Auto-Write Headline &amp; Story
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-semibold text-stone-700 uppercase">
          Front-Page Headline
        </label>
        <input
          type="text"
          maxLength={90}
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 font-serif-editorial text-sm font-bold focus:border-orange-500 focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <label className="block text-xs font-semibold text-stone-700 uppercase">
          Newspaper Column Message
        </label>
        <textarea
          rows={4}
          maxLength={420}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
        />
      </div>

      <div className="mt-4 sm:w-1/2">
        <label className="block text-xs font-semibold text-stone-700 uppercase">
          From (Your Name)
        </label>
        <input
          type="text"
          maxLength={30}
          value={fromName}
          onChange={(e) => setFromName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCreateLink}
          className="cursor-pointer rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
        >
          Generate Surprise Link
        </button>
        <button
          type="button"
          onClick={handlePreviewRecipient}
          className="cursor-pointer rounded-xl border border-stone-300 bg-stone-50 px-5 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
        >
          Preview Candle &amp; Newspaper
        </button>
      </div>

      {shareUrl && (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-xs font-semibold text-emerald-900 uppercase">
            Your Surprise Link is Ready! Send via WhatsApp or iMessage:
          </p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs text-stone-700"
            />
            <button
              type="button"
              onClick={handleCopyShareUrl}
              className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
            >
              {linkCopied ? "Copied Link!" : "Copy Link"}
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 border-t border-stone-200 pt-4 text-xs text-stone-500">
        Need more inspiration for your message? Browse{" "}
        <Link href="/" className="font-medium text-orange-700 underline hover:text-orange-800">
          290+ ready-to-copy birthday wishes
        </Link>{" "}
        or{" "}
        <Link
          href="/birthday-prayer"
          className="font-medium text-orange-700 underline hover:text-orange-800"
        >
          heartfelt birthday prayers
        </Link>
        .
      </div>
    </div>
  );
}

