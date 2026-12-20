"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WISH_CATEGORIES } from "@/data/wishes";
import { StringLights } from "./StringLights";

type PlaneTheme = "botanical" | "celestial" | "confetti";
type GameStage = "compose" | "fold" | "window" | "fly" | "landed" | "card";

interface PlanePayload {
  to: string;
  from: string;
  msg: string;
  theme: PlaneTheme;
}

const VALID_THEMES = new Set<PlaneTheme>(["botanical", "celestial", "confetti"]);

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

function encodePlanePayload(data: PlanePayload): string {
  const clean: PlanePayload = {
    to: cleanText(data.to, 30) || "Friend",
    from: cleanText(data.from, 30) || "Your Friend",
    msg: cleanText(data.msg, 260) || "Wishing you the brightest year ahead!",
    theme: VALID_THEMES.has(data.theme) ? data.theme : "botanical",
  };
  const bytes = new TextEncoder().encode(JSON.stringify(clean));
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePlanePayload(raw: string | null): PlanePayload | null {
  if (!raw || raw.length > 1400 || !/^[A-Za-z0-9_-]+$/.test(raw)) return null;
  try {
    const padded = raw.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((raw.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object") return null;

    const to = cleanText(parsed.to, 30);
    const from = cleanText(parsed.from, 30);
    const msg = cleanText(parsed.msg, 260);
    const theme = VALID_THEMES.has(parsed.theme as PlaneTheme)
      ? (parsed.theme as PlaneTheme)
      : "botanical";
    if (!to || !msg) return null;
    return { to, from: from || "A Friend", msg, theme };
  } catch {
    return null;
  }
}

const THEME_META: Record<
  PlaneTheme,
  { label: string; bgTop: string; bgBot: string; border: string; text: string; accent: string }
> = {
  botanical: {
    label: "🌿 Watercolor Floral",
    bgTop: "#fffaf3",
    bgBot: "#fdeee0",
    border: "#d97706",
    text: "#292524",
    accent: "#b45309",
  },
  celestial: {
    label: "✨ Midnight Gold",
    bgTop: "#0f172a",
    bgBot: "#1e1b4b",
    border: "#fbbf24",
    text: "#fefce8",
    accent: "#fcd34d",
  },
  confetti: {
    label: "🎂 Party Confetti",
    bgTop: "#fff1f2",
    bgBot: "#ffedd5",
    border: "#e11d48",
    text: "#1c1917",
    accent: "#be123c",
  },
};

export function PaperPlaneGame() {
  const [stage, setStage] = useState<GameStage>("compose");

  // Blank by default so the user actually writes their own wish
  const [toName, setToName] = useState("");
  const [fromName, setFromName] = useState("");
  const [message, setMessage] = useState("");
  const [theme, setTheme] = useState<PlaneTheme>("botanical");

  // Interactive Step 1: Folding (0 -> 1 -> 2 -> 3)
  const [foldStep, setFoldStep] = useState(0);

  // Interactive Step 2: Window throw power (0 -> 100)
  const [throwPower, setThrowPower] = useState(0);
  const [isCharging, setIsCharging] = useState(false);

  // Interactive Step 3: Flight progress & stars
  const [flightZone, setFlightZone] = useState("🏙️ Over City Skyscrapers");
  const [flightProgress, setFlightProgress] = useState(0);
  const [starsCollected, setStarsCollected] = useState(0);

  const [shareUrl, setShareUrl] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const flyCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const chargeTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  // Flight physics refs
  const planeYRef = useRef(180);
  const planeVyRef = useRef(0);
  const holdingUpRef = useRef(false);
  const distanceRef = useRef(0);
  const starsRef = useRef<{ x: number; y: number; collected: boolean }[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const decoded = decodePlanePayload(params.get("p"));
    if (decoded) {
      setToName(decoded.to);
      setFromName(decoded.from);
      setMessage(decoded.msg);
      setTheme(decoded.theme);
      setFoldStep(3);
      setStage("fly");
    }
    return () => {
      if (chargeTimerRef.current) window.clearInterval(chargeTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const safeTo = toName.trim() || "Friend";
  const safeFrom = fromName.trim() || "Me";
  const safeMsg = message.trim() || "Wishing you the happiest year ahead!";

  // Step 2: Charge throw power
  function startCharge() {
    if (stage !== "window") return;
    setIsCharging(true);
    if (chargeTimerRef.current) window.clearInterval(chargeTimerRef.current);
    chargeTimerRef.current = window.setInterval(() => {
      setThrowPower((prev) => Math.min(100, prev + 6));
    }, 35);
  }

  function releaseThrow() {
    if (!isCharging) return;
    setIsCharging(false);
    if (chargeTimerRef.current) {
      window.clearInterval(chargeTimerRef.current);
      chargeTimerRef.current = null;
    }
    if (throwPower >= 15) {
      setStage("fly");
    } else {
      // Even a quick tap launches it smoothly!
      setThrowPower(60);
      setStage("fly");
    }
  }

  // Step 3: Interactive Flight across City -> Forest -> Ocean -> Friend's Hands
  const flapPlane = useCallback(() => {
    if (stage !== "fly") return;
    planeVyRef.current = -4.6;
  }, [stage]);

  useEffect(() => {
    if (stage !== "fly") return;
    const canvas = flyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 720;
    const H = 380;
    const TOTAL_DIST = 2200; // ~12-14 seconds of interactive flight

    planeYRef.current = 150;
    planeVyRef.current = -1.5;
    distanceRef.current = 0;
    setFlightProgress(0);
    setStarsCollected(0);

    // Spawn 10 collectible wish stars across the journey
    starsRef.current = Array.from({ length: 10 }).map((_, i) => ({
      x: 240 + i * 195,
      y: 75 + ((i * 67) % 195),
      collected: false,
    }));

    const drawPlane = (x: number, y: number, angle: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = "#fffaf0";
      ctx.beginPath();
      ctx.moveTo(26, 0);
      ctx.lineTo(-20, -14);
      ctx.lineTo(-9, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#d6d3d1";
      ctx.beginPath();
      ctx.moveTo(26, 0);
      ctx.lineTo(-9, 0);
      ctx.lineTo(-15, 11);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#f5f5f4";
      ctx.beginPath();
      ctx.moveTo(26, 0);
      ctx.lineTo(-15, 11);
      ctx.lineTo(-22, 16);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      distanceRef.current += 2.8;
      const dist = distanceRef.current;
      const pct = Math.min(100, Math.round((dist / TOTAL_DIST) * 100));
      setFlightProgress(pct);

      // Physics
      if (holdingUpRef.current) {
        planeVyRef.current = Math.max(-4.2, planeVyRef.current - 0.35);
      } else {
        planeVyRef.current = Math.min(4.2, planeVyRef.current + 0.19);
      }
      planeYRef.current += planeVyRef.current;
      if (planeYRef.current < 26) {
        planeYRef.current = 26;
        planeVyRef.current = 0;
      }
      if (planeYRef.current > H - 65) {
        planeYRef.current = H - 65;
        planeVyRef.current = -2.2; // Gentle bounce off ground/waves
      }

      // Determine current zone (0-20% Window/Suburb, 20-48% City, 48-74% Forest, 74-100% Ocean)
      if (pct < 20) setFlightZone("🪟 Leaving Your Window");
      else if (pct < 48) setFlightZone("🏙️ Flying Over City Skyscrapers");
      else if (pct < 74) setFlightZone("🌲 Gliding Over the Forest");
      else setFlightZone(`🌊 Crossing the Ocean to ${safeTo}`);

      // Sky gradient shifts with journey
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      if (pct < 48) {
        sky.addColorStop(0, "#1e1b4b");
        sky.addColorStop(1, "#9a3412");
      } else if (pct < 74) {
        sky.addColorStop(0, "#0f172a");
        sky.addColorStop(1, "#064e3b");
      } else {
        sky.addColorStop(0, "#090d1a");
        sky.addColorStop(1, "#0c4a6e");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Twinkling stars
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 113 - dist * 0.4) % W + W) % W;
        const sy = (i * 47 + 18) % 190;
        ctx.fillRect(sx, sy, 2, 2);
      }

      // === LANDSCAPE 1: CITY SKYSCRAPERS (dist 250..1150) ===
      const cityOffset = dist;
      for (let b = 0; b < 14; b++) {
        const bx = 380 + b * 75 - cityOffset;
        if (bx < -80 || bx > W + 40) continue;
        const bh = 95 + ((b * 43) % 130);
        const by = H - bh;
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(bx, by, 58, bh);
        // Lit skyscraper windows
        ctx.fillStyle = "#fde047";
        for (let wy = by + 12; wy < H - 18; wy += 18) {
          for (let wx = bx + 10; wx < bx + 46; wx += 14) {
            if ((wx + wy + b) % 3 !== 0) ctx.fillRect(wx, wy, 7, 9);
          }
        }
      }

      // === LANDSCAPE 2: FOREST (dist 950..1750) ===
      for (let t = 0; t < 18; t++) {
        const tx = 1120 + t * 52 - dist;
        if (tx < -60 || tx > W + 60) continue;
        const th = 70 + ((t * 29) % 75);
        ctx.fillStyle = t % 2 === 0 ? "#065f46" : "#047857";
        ctx.beginPath();
        ctx.moveTo(tx, H - th);
        ctx.lineTo(tx - 28, H);
        ctx.lineTo(tx + 28, H);
        ctx.closePath();
        ctx.fill();
      }

      // === LANDSCAPE 3: OCEAN WAVES (dist 1550..2250) ===
      const oceanStart = Math.max(0, 1620 - dist);
      if (oceanStart < W) {
        ctx.fillStyle = "#0284c7";
        ctx.fillRect(oceanStart, H - 56, W - oceanStart, 56);
        ctx.strokeStyle = "rgba(186, 230, 253, 0.7)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let wx = oceanStart; wx <= W; wx += 18) {
          const wy = H - 52 + Math.sin((wx + dist * 0.8) * 0.06) * 5;
          if (wx === oceanStart) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      // === DESTINATION: FRIEND'S HANDS AT END ===
      const goalX = TOTAL_DIST - dist + 140;
      if (goalX < W + 60) {
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.roundRect(goalX - 50, H - 92, 100, 28, 14);
        ctx.fill();
        ctx.fillStyle = "#1c1917";
        ctx.font = "bold 12px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`For ${safeTo} 💛`, goalX, H - 74);
      }

      // Collectible Golden Wish Stars
      const planeScreenX = 140;
      for (const st of starsRef.current) {
        if (st.collected) continue;
        const sx = st.x - dist + 140;
        if (sx < -30 || sx > W + 30) continue;

        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(sx, st.y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fffbeb";
        ctx.font = "bold 11px system-ui";
        ctx.textAlign = "center";
        ctx.fillText("★", sx, st.y + 4);

        if (Math.abs(sx - planeScreenX) < 30 && Math.abs(st.y - planeYRef.current) < 26) {
          st.collected = true;
          setStarsCollected((c) => c + 1);
        }
      }

      // Draw Player's Paper Plane
      const angle = Math.max(-0.45, Math.min(0.45, planeVyRef.current * 0.08));
      drawPlane(planeScreenX, planeYRef.current, angle);

      if (dist >= TOTAL_DIST) {
        setStage("landed");
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [stage, safeTo]);

  // Keyboard controls for interactive flight
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (stage === "fly" && (e.code === "Space" || e.code === "ArrowUp")) {
        e.preventDefault();
        holdingUpRef.current = true;
        flapPlane();
      }
    }
    function onKeyUp(e: KeyboardEvent) {
      if (e.code === "Space" || e.code === "ArrowUp") {
        holdingUpRef.current = false;
      }
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [stage, flapPlane]);

  // Render Artistic Greeting Card once unfolded
  useEffect(() => {
    if (stage !== "card") return;
    const canvas = cardCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1080;
    const h = 1080;
    canvas.width = w;
    canvas.height = h;
    const meta = THEME_META[theme];

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, meta.bgTop);
    grad.addColorStop(1, meta.bgBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (theme === "botanical") {
      const drawCorner = (cx: number, cy: number, fx: number, fy: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(fx, fy);
        for (let i = 0; i < 6; i++) {
          ctx.save();
          ctx.rotate(i * 0.28 - 0.2);
          ctx.fillStyle = i % 2 === 0 ? "rgba(34,197,94,0.22)" : "rgba(234,179,8,0.24)";
          ctx.beginPath();
          ctx.ellipse(65, 18, 52, 16, 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      };
      drawCorner(110, 110, 1, 1);
      drawCorner(w - 110, h - 110, -1, -1);
    } else if (theme === "celestial") {
      ctx.fillStyle = "rgba(253,224,71,0.75)";
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        ctx.arc(((i * 193) % (w - 160)) + 80, ((i * 137) % (h - 160)) + 80, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const cols = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6"];
      for (let i = 0; i < 36; i++) {
        ctx.save();
        ctx.translate(
          ((i * 179) % (w - 160)) + 80,
          i < 18 ? 110 + ((i * 19) % 90) : h - 110 - ((i * 17) % 90)
        );
        ctx.rotate(i * 0.6);
        ctx.fillStyle = cols[i % cols.length];
        ctx.globalAlpha = 0.6;
        ctx.fillRect(-10, -4, 20, 8);
        ctx.restore();
      }
    }

    ctx.strokeStyle = meta.border;
    ctx.lineWidth = 8;
    ctx.strokeRect(48, 48, w - 96, h - 96);
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, w - 132, h - 132);

    ctx.fillStyle = meta.accent;
    ctx.textAlign = "center";
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText(`✈ SPECIAL DELIVERY FOR ${safeTo.toUpperCase()}`, w / 2, 185);

    ctx.fillStyle = meta.text;
    ctx.font = "italic 44px Georgia, serif";
    const words = safeMsg.split(" ");
    const lines: string[] = [];
    let line = "";
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (ctx.measureText(test).width > w - 240 && i > 0) {
        lines.push(line.trim());
        line = words[i] + " ";
      } else {
        line = test;
      }
    }
    if (line.trim()) lines.push(line.trim());

    let y = Math.max(320, (h - lines.length * 66) / 2);
    for (const l of lines) {
      ctx.fillText(l, w / 2, y);
      y += 66;
    }

    ctx.fillStyle = meta.accent;
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText(`— With love, ${safeFrom}`, w / 2, Math.min(h - 190, y + 60));

    ctx.fillStyle = "#78716c";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText("Flown over city, forest & ocean • birthdaywishes365.com/plane", w / 2, h - 105);
  }, [stage, safeTo, safeFrom, safeMsg, theme]);

  function handlePickRandomWish() {
    const all = WISH_CATEGORIES.flatMap((c) => c.wishes);
    const pick = all[Math.floor(Math.random() * all.length)];
    if (pick) setMessage(pick);
  }

  function handleStartFolding(e: React.FormEvent) {
    e.preventDefault();
    const encoded = encodePlanePayload({ to: safeTo, from: safeFrom, msg: safeMsg, theme });
    setShareUrl(`${window.location.origin}/plane?p=${encoded}`);
    setFoldStep(0);
    setThrowPower(0);
    setStage("fold");
  }

  function handleDownloadCard() {
    const canvas = cardCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `paper-plane-card-${safeTo.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  const currentUrl =
    shareUrl ||
    (typeof window !== "undefined"
      ? `${window.location.origin}/plane?p=${encodePlanePayload({
          to: safeTo,
          from: safeFrom,
          msg: safeMsg,
          theme,
        })}`
      : "https://birthdaywishes365.com/plane");

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    `✈️ I folded a birthday paper plane for ${safeTo}! Fly it to your hands and unfold your card: ${currentUrl}`
  )}`;
  const twitterShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `✈️ I flew a birthday paper plane over the city, forest & ocean on BirthdayWishes365!`
  )}&url=${encodeURIComponent(currentUrl)}`;
  const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    currentUrl
  )}`;

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  }

  return (
    <div className="party-sky overflow-hidden rounded-3xl border border-slate-800 text-slate-100 shadow-2xl">
      <StringLights />

      <div className="px-4 pb-10 pt-2 sm:px-8">
        {/* STEP 0: COMPOSE ON BLANK PAPER */}
        {stage === "compose" && (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleStartFolding}
              className="space-y-4 rounded-2xl bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl lg:col-span-7"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
                  Step 1 • Write on Blank Stationery
                </span>
                <button
                  type="button"
                  onClick={handlePickRandomWish}
                  className="cursor-pointer text-xs font-bold text-rose-700 hover:underline"
                >
                  ✨ Need inspiration?
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-stone-800">
                    To (Friend&apos;s Name)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={30}
                    value={toName}
                    onChange={(e) => setToName(e.target.value)}
                    placeholder="e.g. Mia"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-800">
                    From (Your Name)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={30}
                    value={fromName}
                    onChange={(e) => setFromName(e.target.value)}
                    placeholder="e.g. Sam"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800">
                  Write Your Own Birthday Wish
                </label>
                <textarea
                  rows={4}
                  required
                  maxLength={260}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a personal birthday message, inside joke, or blessing..."
                  className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 font-serif-editorial text-sm"
                />
              </div>

              <div>
                <span className="block text-xs font-bold text-stone-800">Artistic Card Style</span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(Object.keys(THEME_META) as PlaneTheme[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setTheme(k)}
                      className={`cursor-pointer rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                        theme === k
                          ? "border-rose-600 bg-rose-50 text-rose-800 ring-1 ring-rose-600"
                          : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      {THEME_META[k].label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 py-3.5 text-sm font-bold text-white shadow-lg transition hover:from-rose-500 hover:to-orange-500"
              >
                Start Folding My Paper Plane →
              </button>
            </form>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-amber-400/30 bg-white/10 p-6">
                <h2 className="font-serif-editorial text-2xl font-bold text-white">
                  You Control Every Step
                </h2>
                <ol className="mt-4 space-y-3 text-sm text-slate-200">
                  <li>
                    <strong>1. Write:</strong> Fill the blank sheet with your own birthday wish.
                  </li>
                  <li>
                    <strong>2. Fold by Hand:</strong> Click 3 times to fold each wing &amp; crease.
                  </li>
                  <li>
                    <strong>3. Throw Out the Window:</strong> Charge your throw &amp; launch it into
                    the sky.
                  </li>
                  <li>
                    <strong>4. Fly Across 4 Worlds:</strong> Tap/hold to steer over <strong>City
                    Skyscrapers</strong>, <strong>Forests</strong>, and the <strong>Ocean</strong> into
                    your friend&apos;s hands!
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: INTERACTIVE 3-CLICK FOLDING */}
        {stage === "fold" && (
          <div className="mx-auto max-w-xl space-y-6 rounded-2xl border border-amber-400/30 bg-slate-900/80 p-6 text-center shadow-2xl">
            <div>
              <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                Step 2 • Fold by Hand ({foldStep}/3)
              </span>
              <h2 className="mt-2 font-serif-editorial text-2xl font-bold text-white">
                {foldStep === 0 && "Fold the left corner to the center"}
                {foldStep === 1 && "Now fold the right corner to the center"}
                {foldStep === 2 && "Crease down the middle into a plane!"}
                {foldStep === 3 && "Your Paper Plane is Ready!"}
              </h2>
            </div>

            {/* Interactive SVG Paper that folds step by step */}
            <div className="mx-auto flex h-56 w-64 items-center justify-center">
              <svg viewBox="0 0 220 180" className="h-full w-full drop-shadow-xl">
                {foldStep === 0 && (
                  <g>
                    <rect x="35" y="15" width="150" height="150" rx="4" fill="#fdfbf7" />
                    <line
                      x1="110"
                      y1="15"
                      x2="110"
                      y2="165"
                      stroke="#d97706"
                      strokeDasharray="4 4"
                    />
                    <text x="110" y="95" textAnchor="middle" fill="#78716c" fontSize="11">
                      For {safeTo}
                    </text>
                  </g>
                )}
                {foldStep === 1 && (
                  <g>
                    <polygon points="110,15 185,15 185,165 35,165 35,85" fill="#fdfbf7" />
                    <polygon points="35,85 110,15 110,85" fill="#e7e0d3" />
                  </g>
                )}
                {foldStep === 2 && (
                  <g>
                    <polygon points="110,15 185,85 185,165 35,165 35,85" fill="#fdfbf7" />
                    <polygon points="35,85 110,15 110,85" fill="#e7e0d3" />
                    <polygon points="185,85 110,15 110,85" fill="#d6cfc2" />
                  </g>
                )}
                {foldStep === 3 && (
                  <g>
                    <polygon points="110,18 195,148 110,118" fill="#fffaf0" />
                    <polygon points="110,18 25,148 110,118" fill="#e7e5e4" />
                    <polygon points="110,18 110,118 128,155" fill="#d6d3d1" />
                  </g>
                )}
              </svg>
            </div>

            {foldStep < 3 ? (
              <button
                type="button"
                onClick={() => setFoldStep((s) => s + 1)}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-stone-950 shadow-lg transition hover:from-amber-300 hover:to-orange-400"
              >
                {foldStep === 0 && "Fold Left Wing ↘"}
                {foldStep === 1 && "↙ Fold Right Wing"}
                {foldStep === 2 && "Crease & Shape Plane ✈️"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStage("window")}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:from-rose-500 hover:to-red-500"
              >
                Walk to the Open Window →
              </button>
            )}
          </div>
        )}

        {/* STEP 2: THROW OUT THE WINDOW */}
        {stage === "window" && (
          <div className="mx-auto max-w-xl space-y-5 rounded-2xl border border-amber-400/30 bg-slate-900/80 p-6 text-center shadow-2xl">
            <span className="rounded-full bg-sky-400/20 px-3 py-1 text-xs font-bold text-sky-300">
              Step 3 • Launch Out the Window
            </span>
            <h2 className="font-serif-editorial text-2xl font-bold text-white">
              Hold &amp; Release to Throw Out the Window!
            </h2>

            {/* Window Scene */}
            <div className="relative mx-auto flex h-48 w-64 items-center justify-center overflow-hidden rounded-2xl border-4 border-amber-800 bg-gradient-to-b from-[#0b132b] to-[#312e81]">
              <div className="absolute inset-y-0 left-0 w-7 bg-rose-800/90" />
              <div className="absolute inset-y-0 right-0 w-7 bg-rose-800/90" />
              <span className="text-5xl transition-transform" style={{ transform: `translateX(${-throwPower * 0.2}px) rotate(-12deg)` }}>
                ✈️
              </span>
            </div>

            <div className="mx-auto max-w-xs">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Throw Power</span>
                <span>{throwPower}%</span>
              </div>
              <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all"
                  style={{ width: `${throwPower}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onMouseDown={startCharge}
              onMouseUp={releaseThrow}
              onMouseLeave={releaseThrow}
              onTouchStart={startCharge}
              onTouchEnd={releaseThrow}
              className="cursor-pointer select-none rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg active:scale-95"
            >
              Hold &amp; Release to Fly Out Window 🪟
            </button>
          </div>
        )}

        {/* STEP 3: INTERACTIVE FLIGHT OVER CITY -> FOREST -> OCEAN */}
        {stage === "fly" && (
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="rounded-full bg-amber-400/20 px-3 py-1 text-amber-300">
                {flightZone}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-yellow-300">
                ★ Stars: {starsCollected}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
                Distance: {flightProgress}%
              </span>
            </div>

            <canvas
              ref={flyCanvasRef}
              width={720}
              height={380}
              onMouseDown={() => {
                holdingUpRef.current = true;
                flapPlane();
              }}
              onMouseUp={() => {
                holdingUpRef.current = false;
              }}
              onMouseLeave={() => {
                holdingUpRef.current = false;
              }}
              onTouchStart={() => {
                holdingUpRef.current = true;
                flapPlane();
              }}
              onTouchEnd={() => {
                holdingUpRef.current = false;
              }}
              className="mx-auto block h-auto w-full cursor-pointer touch-manipulation select-none rounded-2xl border-2 border-amber-400/40 shadow-2xl"
            />
            <p className="text-xs text-slate-300">
              <strong>Tap / Hold Screen</strong> (or press <strong>Spacebar</strong>) to glide higher
              and collect stars!
            </p>
          </div>
        )}

        {/* STEP 4: LANDED IN FRIEND'S HANDS -> CLICK TO UNFOLD */}
        {stage === "landed" && (
          <div className="mx-auto max-w-lg space-y-5 rounded-2xl border border-amber-400/40 bg-slate-900/90 p-8 text-center shadow-2xl">
            <p className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
              Special Delivery Arrived!
            </p>
            <h2 className="font-serif-editorial text-3xl font-bold text-white">
              The Paper Plane Landed in {safeTo}&apos;s Hands!
            </h2>
            <p className="text-sm text-slate-300">
              You flew over the city, forest, and ocean and collected{" "}
              <strong className="text-amber-300">{starsCollected} ★ wish stars</strong>.
            </p>
            <div className="text-6xl">🤲✈️</div>
            <button
              type="button"
              onClick={() => setStage("card")}
              className="cursor-pointer rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-7 py-3.5 text-sm font-bold text-stone-950 shadow-lg transition hover:from-amber-300 hover:to-orange-400"
            >
              Tap to Unfold Artistic Card ✨
            </button>
          </div>
        )}

        {/* STEP 5: UNFOLDED ARTISTIC CARD + SOCIAL SHARE */}
        {stage === "card" && (
          <div className="mx-auto max-w-2xl space-y-5 text-center">
            <div className="overflow-hidden rounded-2xl border-2 border-amber-400/40 bg-white shadow-2xl">
              <canvas ref={cardCanvasRef} className="mx-auto block h-auto w-full max-w-[460px]" />
            </div>

            <div className="rounded-2xl bg-[#fdfbf7] p-5 text-stone-900 shadow-xl">
              <p className="text-xs font-bold tracking-wider text-stone-600 uppercase">
                Send This Interactive Journey to Your Friend&apos;s Social Media
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="cursor-pointer rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
                >
                  {copiedLink ? "✓ Link Copied!" : "Copy Flying Link"}
                </button>
                <a
                  href={whatsappShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  WhatsApp
                </a>
                <a
                  href={twitterShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-500"
                >
                  X / Twitter
                </a>
                <a
                  href={facebookShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-600"
                >
                  Facebook
                </a>
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  className="cursor-pointer rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-orange-500"
                >
                  Download Artistic PNG
                </button>
              </div>

              <div className="mt-4 flex justify-center gap-4 border-t border-stone-200 pt-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setStage("fly")}
                  className="cursor-pointer text-orange-700 hover:underline"
                >
                  ↻ Fly Again
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setToName("");
                    setFromName("");
                    setMessage("");
                    setFoldStep(0);
                    setThrowPower(0);
                    setStage("compose");
                    window.history.replaceState({}, "", "/plane");
                  }}
                  className="cursor-pointer text-rose-700 hover:underline"
                >
                  ✈️ Fold a New Plane
                </button>
                <Link href="/" className="text-stone-600 hover:underline">
                  Browse 320 Wishes
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
