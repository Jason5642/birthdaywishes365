"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BOARD_THEMES,
  decodeGiftWall,
  encodeGiftWall,
  generateQuickGiftLine,
  GIFT_BOX_COLORS,
  SAMPLE_GIFTS,
  type BoardStyle,
  type GiftSlot,
  type GiftTone,
  type GiftWallData,
} from "@/lib/giftwall";
import { computeLifeStats } from "@/lib/surprise";
import { StringLights } from "./StringLights";

const CONFETTI_COLORS = ["#f97316", "#eab308", "#ec4899", "#10b981", "#3b82f6"];
const STRIPE_SINGLE_URL = process.env.NEXT_PUBLIC_STRIPE_SINGLE_URL || "";
const STRIPE_ANNUAL_URL = process.env.NEXT_PUBLIC_STRIPE_ANNUAL_URL || "";

type PremiumThemeId = "golden" | "neon" | "fireworks";

const PREMIUM_THEMES: {
  id: PremiumThemeId;
  icon: string;
  name: string;
  desc: string;
  boardClass: string;
}[] = [
  {
    id: "golden",
    icon: "✨",
    name: "Golden Glow",
    desc: "Warm gold foil & shimmer",
    boardClass: "preview-golden",
  },
  {
    id: "neon",
    icon: "🌌",
    name: "Neon Party",
    desc: "Electric cyan & violet glow",
    boardClass: "preview-neon",
  },
  {
    id: "fireworks",
    icon: "🎆",
    name: "Fireworks",
    desc: "Festive coral & spark pulse",
    boardClass: "preview-fireworks",
  },
];

function getNextBirthdayYmd(birthdate: string): string {
  const parts = birthdate.split("-");
  const month = Number(parts[1]) || 6;
  const day = Number(parts[2]) || 15;
  const now = new Date();
  let year = now.getFullYear();
  const candidate = new Date(year, month - 1, day);
  if (candidate < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
    year += 1;
  }
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}${mm}${dd}`;
}

export function GiftWallApp() {
  const [isSharedWall, setIsSharedWall] = useState(false);

  // Wall state (defaults to interactive sample board)
  const [recipient, setRecipient] = useState("Alex");
  const [birthdate, setBirthdate] = useState("1998-06-15");
  const [boardStyle, setBoardStyle] = useState<BoardStyle>("cranberry");
  const [gifts, setGifts] = useState<GiftSlot[]>(SAMPLE_GIFTS);

  // Reveal mode & Premium live preview & checkout modal
  const [revealMode, setRevealMode] = useState<"birthday" | "week">("birthday");
  const [premiumPreview, setPremiumPreview] = useState<PremiumThemeId | null>(null);
  const [themesUnlocked, setThemesUnlocked] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"single" | "annual" | null>(null);

  // Share link & invite copy state
  const [shareUrl, setShareUrl] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [justWrappedSlot, setJustWrappedSlot] = useState<number | null>(null);
  const [copiedThankYou, setCopiedThankYou] = useState(false);

  // Active modals
  const [peekGift, setPeekGift] = useState<GiftSlot | null>(null);
  const [fillSlot, setFillSlot] = useState<number | null>(null);
  const [newSender, setNewSender] = useState("");
  const [newTone, setNewTone] = useState<GiftTone>("roast");
  const [newMessage, setNewMessage] = useState("");

  // Candle-blowing & Birthday Times Newspaper modal
  const [celebrateMode, setCelebrateMode] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [blowProgress, setBlowProgress] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const decoded = decodeGiftWall(params.get("w"));
    if (decoded) {
      setRecipient(decoded.recipient);
      setBirthdate(decoded.birthdate);
      setBoardStyle(decoded.style);
      setGifts(decoded.gifts);
      setIsSharedWall(true);
    }

    const unlockedParam = params.get("unlocked");
    if (unlockedParam === "single" || unlockedParam === "annual") {
      setThemesUnlocked(true);
      setPremiumPreview("golden");
      try {
        localStorage.setItem("bw365_themes_unlocked", unlockedParam);
      } catch {
        // Ignore storage errors
      }
    } else {
      try {
        const savedUnlock = localStorage.getItem("bw365_themes_unlocked");
        if (savedUnlock === "single" || savedUnlock === "annual") {
          setThemesUnlocked(true);
        }
      } catch {
        // Ignore storage errors
      }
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
      setMicError("Microphone unavailable. Hold the button below to blow!");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
      setMicError("Microphone blocked—hold the button below to blow out the candles!");
    }
  }

  function startHoldBlow() {
    if (!candlesLit) return;
    if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);
    holdTimerRef.current = window.setInterval(() => {
      setBlowProgress((prev) => {
        const next = Math.min(100, prev + 8);
        if (next >= 100) extinguishCandles();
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

  function buildShareUrl(nextGifts: GiftSlot[], nextRecipient = recipient, nextStyle = boardStyle) {
    const payload: GiftWallData = {
      recipient: nextRecipient.trim() || "Alex",
      birthdate,
      style: nextStyle,
      gifts: nextGifts,
    };
    const encoded = encodeGiftWall(payload);
    return `${window.location.origin}/surprise?w=${encoded}`;
  }

  function handleCreateFreshWall() {
    const initialGifts: GiftSlot[] = [];
    setGifts(initialGifts);
    setIsSharedWall(true);
    const url = buildShareUrl(initialGifts);
    setShareUrl(url);
    setCopiedLink(false);
    setCopiedInvite(false);
    window.history.replaceState({}, "", `/surprise?w=${url.split("?w=")[1]}`);
  }

  function handleAddGiftToSlot(e: React.FormEvent) {
    e.preventDefault();
    if (!fillSlot) return;
    const sender = newSender.trim() || "Friend";
    const message = newMessage.trim() || generateQuickGiftLine(recipient, newTone);
    const updated = [
      ...gifts.filter((g) => g.slot !== fillSlot),
      { slot: fillSlot, sender, tone: newTone, message },
    ].sort((a, b) => a.slot - b.slot);

    setGifts(updated);
    const url = buildShareUrl(updated);
    setShareUrl(url);
    setCopiedLink(false);
    setJustWrappedSlot(fillSlot);
    setFillSlot(null);
    setNewSender("");
    setNewMessage("");
    if (isSharedWall) {
      window.history.replaceState({}, "", `?w=${url.split("?w=")[1]}`);
    }
  }

  async function handleCopyLink() {
    const target = shareUrl || buildShareUrl(gifts);
    try {
      await navigator.clipboard.writeText(target);
      setShareUrl(target);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  }

  async function handleCopyInviteMessage() {
    const target = shareUrl || buildShareUrl(gifts);
    const remaining = Math.max(0, 12 - gifts.length);
    const text =
      remaining > 0
        ? `Only ${remaining} gift ${remaining === 1 ? "box" : "boxes"} left on ${recipient}'s birthday wall! Grab an empty box and hide a wish or roast (10 sec, no sign-up): ${target}`
        : `${recipient}'s 12-box birthday gift wall is full! Tap to peek and blow out the candles: ${target}`;
    try {
      await navigator.clipboard.writeText(text);
      setShareUrl(target);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 1800);
    } catch {
      setCopiedInvite(false);
    }
  }

  async function handleCopyThankYou() {
    const text = `My friends wrapped ${gifts.length} birthday surprises for me on BirthdayWishes365! 🎂 Make a free 12-box gift wall for your group chat: https://birthdaywishes365.com/surprise`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedThankYou(true);
      setTimeout(() => setCopiedThankYou(false), 1800);
    } catch {
      setCopiedThankYou(false);
    }
  }

  function handleDownloadIcs() {
    const ymd = getNextBirthdayYmd(birthdate);
    const targetUrl = shareUrl || buildShareUrl(gifts);
    const safeName = recipient.replace(/[\r\n]/g, " ");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//BirthdayWishes365//GiftWall//EN",
      "BEGIN:VEVENT",
      `DTSTART:${ymd}T090000`,
      `DTEND:${ymd}T093000`,
      `SUMMARY:Send ${safeName}'s Birthday Gift Wall!`,
      `DESCRIPTION:Open and send ${safeName}'s gift wall link: ${targetUrl}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${safeName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-birthday-reminder.ics`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function getGoogleCalendarUrl(): string {
    const ymd = getNextBirthdayYmd(birthdate);
    const targetUrl = shareUrl || (typeof window !== "undefined" ? buildShareUrl(gifts) : "https://birthdaywishes365.com/surprise");
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `Send ${recipient}'s Birthday Gift Wall!`,
      dates: `${ymd}T090000/${ymd}T093000`,
      details: `Open and send ${recipient}'s 12-box birthday gift wall: ${targetUrl}`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function handleDownloadPoster() {
    const stats = computeLifeStats(birthdate);
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#f4efe6";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 6;
    ctx.strokeRect(44, 44, canvas.width - 88, canvas.height - 88);
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

    ctx.fillStyle = "#1c1917";
    ctx.textAlign = "center";
    ctx.font = "bold 62px Georgia, serif";
    ctx.fillText("THE BIRTHDAY TIMES", canvas.width / 2, 145);

    ctx.font = "bold 22px Georgia, serif";
    ctx.fillStyle = "#57534e";
    ctx.fillText(
      `SPECIAL GIFT WALL EDITION  •  CELEBRATING ${recipient.toUpperCase()}  •  AGE ${stats.age}`,
      canvas.width / 2,
      195
    );

    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(80, 222);
    ctx.lineTo(canvas.width - 80, 222);
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 40px Georgia, serif";
    ctx.fillText(`${gifts.length} Friends Wrapped Birthday Wishes for ${recipient}!`, 88, 295);

    let y = 365;
    const featured = gifts.slice(0, 4);
    for (const g of featured) {
      ctx.fillStyle = "#1c1917";
      ctx.font = "bold 24px Georgia, serif";
      ctx.fillText(`From ${g.sender} (${g.tone.toUpperCase()}):`, 88, y);
      y += 34;

      ctx.fillStyle = "#292524";
      ctx.font = "24px Georgia, serif";
      const words = g.message.split(" ");
      let line = "";
      for (let i = 0; i < words.length; i++) {
        const test = line + words[i] + " ";
        if (ctx.measureText(test).width > canvas.width - 176 && i > 0) {
          ctx.fillText(line.trim(), 88, y);
          line = words[i] + " ";
          y += 34;
        } else {
          line = test;
        }
      }
      if (line.trim()) {
        ctx.fillText(line.trim(), 88, y);
        y += 46;
      }
    }

    const boxY = Math.max(y + 20, 930);
    ctx.fillStyle = "#e7e0d3";
    ctx.fillRect(88, boxY, canvas.width - 176, 250);
    ctx.strokeStyle = "#1c1917";
    ctx.lineWidth = 2;
    ctx.strokeRect(88, boxY, canvas.width - 176, 250);

    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 25px Georgia, serif";
    ctx.fillText(`LIFE STATS ALMANAC (${stats.age} YEARS)`, 120, boxY + 48);
    ctx.font = "23px Georgia, serif";
    ctx.fillText(`• Days on Earth: ${stats.daysAlive.toLocaleString()}`, 120, boxY + 95);
    ctx.fillText(`• Est. Heartbeats: ~${stats.heartbeatsMillions.toLocaleString()} million`, 120, boxY + 135);
    ctx.fillText(`• Solar Orbit: ${stats.orbitMillionKm.toLocaleString()} million km`, 120, boxY + 175);
    ctx.fillText(`• Martian Age: ${stats.marsAge} years`, 120, boxY + 215);

    ctx.textAlign = "center";
    ctx.fillStyle = "#1c1917";
    ctx.font = "bold 22px Georgia, serif";
    ctx.fillText("Create your own gift wall at birthdaywishes365.com/surprise", canvas.width / 2, 1275);

    const link = document.createElement("a");
    link.download = `birthday-times-${recipient.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  const theme = BOARD_THEMES[boardStyle];
  const stats = computeLifeStats(birthdate);
  const activePremium = PREMIUM_THEMES.find((t) => t.id === premiumPreview);

  return (
    <div className="party-sky relative overflow-hidden rounded-3xl border border-slate-800 text-slate-100 shadow-2xl">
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

      <StringLights />

      <div className="px-4 pb-10 pt-2 sm:px-8 sm:pb-12">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Interactive 12-Door Birthday Gift Wall */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-serif-editorial text-2xl font-bold text-white sm:text-3xl">
                  {isSharedWall ? `${recipient}'s Birthday Gift Wall` : "Birthday Gift Wall"}
                </h2>
                <p className="text-xs text-slate-300 sm:text-sm">
                  {gifts.length}/12 gifts wrapped •{" "}
                  {isSharedWall
                    ? "Tap an empty box to hide your note, or tap a gift to peek!"
                    : "Tap any glowing gift to peek, or an empty box to test wrapping!"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCelebrateMode(true);
                  setCandlesLit(true);
                  setBlowProgress(0);
                }}
                className="cursor-pointer rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-stone-950 shadow-md transition hover:bg-amber-300"
              >
                🎂 Blow Candles &amp; Unwrap
              </button>
            </div>

            {activePremium && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-amber-400/50 bg-amber-400/15 px-3.5 py-2 text-xs text-amber-200">
                <span>
                  {activePremium.icon} {themesUnlocked ? "Unlocked:" : "Previewing"}{" "}
                  <strong>{activePremium.name}</strong> animated effect
                </span>
                <button
                  type="button"
                  onClick={() => setPremiumPreview(null)}
                  className="cursor-pointer font-bold underline hover:text-white"
                >
                  {themesUnlocked ? "Turn Off" : "Exit Preview"}
                </button>
              </div>
            )}

            <div
              className={`rounded-2xl border-2 ${theme.boardBorder} ${theme.boardBg} ${
                activePremium ? activePremium.boardClass : ""
              } p-4 shadow-2xl transition-all sm:p-5`}
            >
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-3.5">
                {Array.from({ length: 12 }).map((_, index) => {
                  const slotNum = index + 1;
                  const gift = gifts.find((g) => g.slot === slotNum);
                  const gradient = GIFT_BOX_COLORS[index % GIFT_BOX_COLORS.length];

                  if (gift) {
                    return (
                      <button
                        key={slotNum}
                        type="button"
                        onClick={() => setPeekGift(gift)}
                        className="group relative flex aspect-square cursor-pointer flex-col items-center justify-between rounded-xl border border-amber-200/70 bg-white/10 p-2 shadow-[0_0_16px_rgba(251,191,36,0.22)] transition hover:-translate-y-0.5 hover:bg-white/15"
                      >
                        <span className="self-end text-[11px] opacity-85" aria-hidden="true">
                          🔒
                        </span>
                        <div
                          className={`relative flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${gradient} shadow-md sm:h-12 sm:w-12`}
                        >
                          <div className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-white/80" />
                          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-white/80" />
                          <span className="relative z-10 rounded-xs bg-stone-950/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {slotNum}
                          </span>
                        </div>
                        <span className="mt-1 w-full truncate rounded-xs bg-white px-1.5 py-0.5 text-center text-[11px] font-bold text-stone-900">
                          {gift.sender}
                        </span>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={slotNum}
                      type="button"
                      onClick={() => {
                        setFillSlot(slotNum);
                        setNewMessage("");
                      }}
                      className={`flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed ${theme.emptySlotBorder} ${theme.emptySlotBg} transition hover:border-amber-300/70 hover:bg-white/10`}
                    >
                      <span className="font-serif-editorial text-2xl font-bold text-white/85">
                        {slotNum}
                      </span>
                      <span className="mt-0.5 text-[10px] font-medium text-white/50">
                        + Wrap gift
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Cream-White Control Panel (Inspired by Adventfriends24) */}
          <div className="space-y-4 lg:col-span-5">
            <div className="space-y-4 rounded-2xl bg-[#fdfbf7] p-5 text-stone-900 shadow-2xl sm:p-6">
              <p className="text-sm leading-relaxed text-stone-700">
                Make a birthday gift wall in seconds. Share one link so friends hide wishes &amp; roasts
                inside 12 glowing gift boxes, then blow out the candles together.
              </p>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-800">
                    Birthday person&apos;s name
                  </label>
                  <input
                    type="text"
                    maxLength={32}
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="e.g. Alex"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-800">
                    Birthdate (for The Birthday Times stats)
                  </label>
                  <input
                    type="date"
                    value={birthdate}
                    onChange={(e) => setBirthdate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-bold text-stone-800">Reveal mode</span>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRevealMode("birthday")}
                      className={`cursor-pointer rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                        revealMode === "birthday"
                          ? "border-rose-600 bg-rose-50 text-rose-800 ring-1 ring-rose-600"
                          : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      🎂 Birthday Unwrap
                    </button>
                    <button
                      type="button"
                      onClick={() => setRevealMode("week")}
                      className={`cursor-pointer rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                        revealMode === "week"
                          ? "border-rose-600 bg-rose-50 text-rose-800 ring-1 ring-rose-600"
                          : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      📅 7-Day Birthday Week
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold text-stone-800">Board style</span>
                  <div className="mt-1 grid grid-cols-3 gap-2">
                    {(Object.keys(BOARD_THEMES) as BoardStyle[]).map((styleKey) => (
                      <button
                        key={styleKey}
                        type="button"
                        onClick={() => setBoardStyle(styleKey)}
                        className={`cursor-pointer rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                          boardStyle === styleKey
                            ? "border-rose-600 bg-rose-50 text-rose-800 ring-1 ring-rose-600"
                            : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
                        }`}
                      >
                        {BOARD_THEMES[styleKey].label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCreateFreshWall}
                  className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:from-rose-500 hover:to-red-500"
                >
                  Create my birthday wall link
                </button>
              </div>

              {/* Share & Invite Copy Box */}
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
                <p className="text-xs font-bold text-stone-800">
                  🔗 Pass it on ({Math.max(0, 12 - gifts.length)} boxes left)
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="flex-1 cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100"
                  >
                    {copiedLink ? "✓ Link Copied!" : "Copy link"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyInviteMessage}
                    className="flex-1 cursor-pointer rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800"
                  >
                    {copiedInvite
                      ? "✓ Nudge Copied!"
                      : gifts.length < 12
                      ? `Copy "${12 - gifts.length} left!" nudge`
                      : "Copy share message"}
                  </button>
                </div>
              </div>

              {/* Golden Upgrade Card with Live Preview & Value Pricing */}
              <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-50 to-amber-100/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-stone-900">✨ Wall &amp; gift upgrades</p>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    Cheaper than a paper card
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-stone-700">
                  Preview any animated theme live on your wall—zero subscriptions:
                </p>

                <div className="mt-3 space-y-2">
                  {PREMIUM_THEMES.map((pt) => {
                    const isPreviewing = premiumPreview === pt.id;
                    return (
                      <div
                        key={pt.id}
                        className="flex items-center justify-between rounded-xl border border-amber-200/90 bg-white/90 px-3 py-2"
                      >
                        <div>
                          <p className="text-xs font-bold text-stone-900">
                            {pt.icon} {pt.name}
                          </p>
                          <p className="text-[10px] text-stone-500">{pt.desc}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPremiumPreview(isPreviewing ? null : pt.id)}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                            isPreviewing
                              ? "border-amber-600 bg-amber-500 text-white"
                              : "border-stone-300 bg-white text-stone-800 hover:bg-stone-50"
                          }`}
                        >
                          {isPreviewing ? "Active" : "Preview"}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {themesUnlocked ? (
                  <p className="mt-3 rounded-xl bg-emerald-100 py-2 text-center text-xs font-bold text-emerald-900">
                    ✓ All 3 Animated Themes Unlocked! Click any theme above to apply.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (STRIPE_SINGLE_URL) {
                          window.open(STRIPE_SINGLE_URL, "_blank", "noopener,noreferrer");
                        } else {
                          setSelectedPlan("single");
                        }
                      }}
                      className="w-full cursor-pointer rounded-xl border border-amber-500/70 bg-gradient-to-b from-amber-300 to-amber-400 py-2.5 text-xs font-extrabold text-stone-950 shadow-sm transition hover:from-amber-200 hover:to-amber-300"
                    >
                      ✨ Unlock This Wall — $2.99 (One-Time)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (STRIPE_ANNUAL_URL) {
                          window.open(STRIPE_ANNUAL_URL, "_blank", "noopener,noreferrer");
                        } else {
                          setSelectedPlan("annual");
                        }
                      }}
                      className="w-full cursor-pointer rounded-xl border border-stone-900 bg-stone-900 py-2.5 text-xs font-bold text-amber-300 shadow-sm transition hover:bg-stone-800"
                    >
                      🔥 All-Year Party Pass — $7.99 (Unlimited Walls / 365 Days)
                    </button>
                  </div>
                )}
              </div>

              {/* Calendar Reminder (.ics + Google Calendar) */}
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
                <p className="text-xs font-bold text-stone-800">
                  📅 Remind me on their birthday morning
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100"
                  >
                    Apple / Outlook (.ics)
                  </button>
                  <a
                    href={getGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100"
                  >
                    Google Calendar
                  </a>
                </div>
              </div>

              <p className="text-center text-[11px] font-medium text-stone-500">
                No account · no email · ready in 10 seconds
              </p>
            </div>

            <div className="text-center text-xs text-slate-300">
              Need inspiration? Browse{" "}
              <Link href="/" className="font-semibold text-amber-300 underline hover:text-amber-200">
                296 Note Ideas
              </Link>{" "}
              · Waiting for friends? Play{" "}
              <Link href="/game" className="font-semibold text-amber-300 underline hover:text-amber-200">
                🎂 Cake Stack
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: Peek Gift */}
      {peekGift && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setPeekGift(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-amber-300/40 bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 uppercase">
                Box #{peekGift.slot} • {peekGift.tone}
              </span>
              <button
                type="button"
                onClick={() => setPeekGift(null)}
                className="cursor-pointer text-sm font-bold text-stone-500 hover:text-stone-900"
              >
                ✕
              </button>
            </div>
            <p className="mt-4 font-serif-editorial text-lg leading-relaxed text-stone-800">
              &ldquo;{peekGift.message}&rdquo;
            </p>
            <p className="mt-3 text-sm font-bold text-rose-700">— Wrapped by {peekGift.sender}</p>
          </div>
        </div>
      )}

      {/* MODAL 2: Wrap a Gift in Empty Slot */}
      {fillSlot !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setFillSlot(null)}
        >
          <form
            onSubmit={handleAddGiftToSlot}
            className="w-full max-w-md rounded-2xl bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif-editorial text-xl font-bold">
                Wrap Gift #{fillSlot} for {recipient}
              </h3>
              <button
                type="button"
                onClick={() => setFillSlot(null)}
                className="cursor-pointer text-sm font-bold text-stone-500 hover:text-stone-900"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-700">Your Name</label>
                <input
                  type="text"
                  required
                  maxLength={20}
                  value={newSender}
                  onChange={(e) => setNewSender(e.target.value)}
                  placeholder="e.g. Jordan"
                  className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">Tone</label>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  {(["roast", "funny", "sweet"] as GiftTone[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewTone(t)}
                      className={`cursor-pointer rounded-lg border py-1.5 text-xs font-semibold capitalize ${
                        newTone === t
                          ? "border-rose-600 bg-rose-50 text-rose-800"
                          : "border-stone-300 bg-white text-stone-700"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-stone-700">Your Note or Roast</label>
                  <button
                    type="button"
                    onClick={() => setNewMessage(generateQuickGiftLine(recipient, newTone))}
                    className="cursor-pointer text-xs font-semibold text-orange-700 hover:underline"
                  >
                    ✨ Auto-write
                  </button>
                </div>
                <textarea
                  rows={3}
                  required
                  maxLength={280}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Write a funny inside joke, roast, or heartfelt wish..."
                  className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-rose-600 py-2.5 text-sm font-bold text-white hover:bg-rose-500"
              >
                Lock &amp; Wrap Gift Box 🎁
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 3: Blow Candles -> Unlock The Birthday Times */}
      {celebrateMode && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={() => {
            stopMic();
            setCelebrateMode(false);
          }}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {candlesLit ? (
              <div className="text-center">
                <h3 className="font-serif-editorial text-3xl font-bold">Make a Wish, {recipient}!</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Blow out the candles to unlock your <strong>Birthday Times</strong> keepsake edition.
                </p>

                <div className="mx-auto mt-8 flex w-60 flex-col items-center">
                  <div className="flex items-end justify-center gap-4">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div className="animate-flicker h-6 w-3.5 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 shadow-[0_0_14px_rgba(251,191,36,0.9)]" />
                        <div className="mt-0.5 h-10 w-2.5 rounded-t-xs bg-gradient-to-b from-rose-300 to-rose-500" />
                      </div>
                    ))}
                  </div>
                  <div className="h-6 w-48 rounded-t-xl border-b-4 border-pink-300 bg-amber-100" />
                  <div className="h-14 w-56 rounded-b-xl bg-gradient-to-b from-amber-200 to-amber-400" />
                </div>

                <div className="mx-auto mt-6 max-w-xs">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300 transition-all duration-100"
                      style={{ width: `${blowProgress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  {!micActive ? (
                    <button
                      type="button"
                      onClick={startMicDetection}
                      className="cursor-pointer rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-500"
                    >
                      Enable Mic &amp; Blow
                    </button>
                  ) : (
                    <span className="rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-5 py-2.5 text-sm font-medium text-emerald-300">
                      Listening... Blow into your mic!
                    </span>
                  )}
                  <button
                    type="button"
                    onMouseDown={startHoldBlow}
                    onMouseUp={stopHoldBlow}
                    onMouseLeave={stopHoldBlow}
                    onTouchStart={startHoldBlow}
                    onTouchEnd={stopHoldBlow}
                    className="cursor-pointer select-none rounded-xl border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
                  >
                    Hold Here to Blow (No Mic)
                  </button>
                </div>
                {micError && <p className="mt-3 text-xs text-amber-300">{micError}</p>}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl border-2 border-stone-900 bg-[#f4efe6] p-5 text-stone-900">
                  <div className="border-b-2 border-stone-900 pb-3 text-center">
                    <h3 className="font-serif-editorial text-3xl font-black">THE BIRTHDAY TIMES</h3>
                    <p className="text-xs font-semibold uppercase text-stone-600">
                      Celebrating {recipient} • Age {stats.age} • {gifts.length} Wrapped Wishes
                    </p>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2 sm:col-span-2">
                      {gifts.slice(0, 4).map((g) => (
                        <div key={g.slot} className="border-b border-stone-300 pb-2 text-xs">
                          <span className="font-bold text-rose-800">{g.sender}:</span>{" "}
                          <span className="font-serif-editorial text-stone-800">{g.message}</span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-lg border border-stone-700 bg-[#e7e0d3] p-3 text-xs">
                      <p className="font-bold uppercase">Life Stats</p>
                      <p className="mt-1">Days: {stats.daysAlive.toLocaleString()}</p>
                      <p>Heartbeats: ~{stats.heartbeatsMillions.toLocaleString()}M</p>
                      <p>Mars Age: {stats.marsAge} yrs</p>
                      <p className="mt-2 italic text-stone-700">
                        {stats.birthYear}: {stats.eraFact}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadPoster}
                      className="cursor-pointer rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-300"
                    >
                      Download Newspaper PNG
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyThankYou}
                      className="cursor-pointer rounded-xl border border-amber-400/50 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/20"
                    >
                      {copiedThankYou ? "✓ Copied!" : "Copy Thank-You Post"}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCelebrateMode(false);
                        setRecipient("");
                        setGifts([]);
                        setIsSharedWall(false);
                        window.history.replaceState({}, "", "/surprise");
                      }}
                      className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-500"
                    >
                      🎁 Make One for a Friend
                    </button>
                    <button
                      type="button"
                      onClick={() => setCelebrateMode(false)}
                      className="cursor-pointer rounded-xl border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
                    >
                      Back
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 5: Viral Relay After Wrapping a Gift ("Pass it on" + "Fill one back") */}
      {justWrappedSlot !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setJustWrappedSlot(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-emerald-300 bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                ✓ Box #{justWrappedSlot} Wrapped!
              </span>
              <button
                type="button"
                onClick={() => setJustWrappedSlot(null)}
                className="cursor-pointer text-sm font-bold text-stone-500 hover:text-stone-900"
              >
                ✕
              </button>
            </div>

            <h3 className="mt-3 font-serif-editorial text-xl font-bold">
              Pass the updated link to the next friend!
            </h3>
            <p className="mt-1.5 text-sm text-stone-600">
              {12 - gifts.length > 0
                ? `There are ${12 - gifts.length} empty boxes left for ${recipient}. Drop the updated link back in your group chat so others can add theirs!`
                : `All 12 boxes for ${recipient} are filled! Send this wall to ${recipient} to blow out the candles.`}
            </p>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={handleCopyInviteMessage}
                className="w-full cursor-pointer rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
              >
                {copiedInvite
                  ? "✓ Copied Nudge Message!"
                  : `Copy "${Math.max(0, 12 - gifts.length)} boxes left!" group message`}
              </button>
              <button
                type="button"
                onClick={() => {
                  setJustWrappedSlot(null);
                  setRecipient("");
                  setGifts([]);
                  setIsSharedWall(false);
                  window.history.replaceState({}, "", "/surprise");
                }}
                className="w-full cursor-pointer rounded-xl border border-rose-300 bg-rose-50 py-2.5 text-xs font-bold text-rose-800 hover:bg-rose-100"
              >
                🎁 Fill one back: Start a Gift Wall for another friend →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Checkout Placeholder (Ready for Stripe / LemonSqueezy) */}
      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-amber-300 bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif-editorial text-xl font-bold">
                {selectedPlan === "single"
                  ? "✨ Unlock This Wall — $2.99"
                  : "🔥 All-Year Party Pass — $7.99"}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="cursor-pointer text-sm font-bold text-stone-500 hover:text-stone-900"
              >
                ✕
              </button>
            </div>
            <p className="mt-3 text-sm text-stone-700">
              {selectedPlan === "single" ? (
                <>
                  Unlock Golden Glow, Neon Party, and Fireworks effects on this gift wall!
                </>
              ) : (
                <>
                  Unlock all animated themes and keepsake newspaper exports for your birthday walls!
                </>
              )}
            </p>
            <p className="mt-2 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-900">
              <strong>🎉 Launch Week Special:</strong> All 3 animated themes are unlocked for{" "}
              <strong>free</strong> right now while we celebrate our launch!
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setThemesUnlocked(true);
                  setPremiumPreview("golden");
                  setSelectedPlan(null);
                  try {
                    localStorage.setItem("bw365_themes_unlocked", "launch-free");
                  } catch {
                    // Ignore storage errors
                  }
                }}
                className="cursor-pointer rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-300"
              >
                Activate Free Launch Themes ✨
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
