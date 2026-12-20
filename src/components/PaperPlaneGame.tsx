"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WISH_CATEGORIES } from "@/data/wishes";
import { StringLights } from "./StringLights";

type PlaneTheme = "botanical" | "celestial" | "confetti";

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
  const [stage, setStage] = useState<"compose" | "flying" | "delivered">("compose");
  const [stageCaption, setStageCaption] = useState("Folding your birthday wish...");

  const [toName, setToName] = useState("Mia");
  const [fromName, setFromName] = useState("Sam");
  const [message, setMessage] = useState(
    "Wishing you a year filled with unexpected wins, calm mornings, and evenings surrounded by people who truly get you."
  );
  const [theme, setTheme] = useState<PlaneTheme>("botanical");

  const [shareUrl, setShareUrl] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const flightCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const sparklesRef = useRef<{ x: number; y: number; alpha: number }[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const decoded = decodePlanePayload(params.get("p"));
    if (decoded) {
      setToName(decoded.to);
      setFromName(decoded.from);
      setMessage(decoded.msg);
      setTheme(decoded.theme);
      setStage("flying");
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // 4-Stage Paper Plane Journey Animation
  useEffect(() => {
    if (stage !== "flying") return;
    const canvas = flightCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 680;
    const H = 380;
    const startTime = performance.now();
    const DURATION = 6600;
    const trail: { x: number; y: number }[] = [];

    const drawPlane = (x: number, y: number, angle: number, scale: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      // Upper wing
      ctx.fillStyle = "#fffaf0";
      ctx.beginPath();
      ctx.moveTo(28, 0);
      ctx.lineTo(-22, -16);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fill();

      // Inner fold shadow
      ctx.fillStyle = "#e7e5e4";
      ctx.beginPath();
      ctx.moveTo(28, 0);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-16, 12);
      ctx.closePath();
      ctx.fill();

      // Lower wing
      ctx.fillStyle = "#f5f5f4";
      ctx.beginPath();
      ctx.moveTo(28, 0);
      ctx.lineTo(-16, 12);
      ctx.lineTo(-24, 18);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#d6d3d1";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION);

      ctx.clearRect(0, 0, W, H);

      if (t < 0.27) {
        // STAGE 1: Folding letter on cozy desk
        setStageCaption("1/4 • Folding your wish into a paper plane...");
        const localT = t / 0.27;
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(0, 0, W, H);

        // Warm desk lamp glow
        const glow = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 260);
        glow.addColorStop(0, "rgba(251, 191, 36, 0.22)");
        glow.addColorStop(1, "rgba(15, 23, 42, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        // Morphing paper sheet -> plane
        const foldRatio = Math.min(1, localT * 1.15);
        const sheetW = 200 * (1 - foldRatio * 0.65);
        const sheetH = 140 * (1 - foldRatio * 0.55);

        if (foldRatio < 0.65) {
          ctx.save();
          ctx.translate(W / 2, H / 2);
          ctx.fillStyle = "#fdfbf7";
          ctx.fillRect(-sheetW / 2, -sheetH / 2, sheetW, sheetH);
          // Fold crease lines
          ctx.strokeStyle = "#d97706";
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(-sheetW / 2, -sheetH / 2);
          ctx.lineTo(0, 0);
          ctx.lineTo(sheetW / 2, -sheetH / 2);
          ctx.stroke();
          ctx.restore();
        } else {
          drawPlane(W / 2, H / 2, -0.15, 1.35);
        }
      } else if (t < 0.52) {
        // STAGE 2: Launching out of the open window!
        setStageCaption("2/4 • Flying out the window into the night sky...");
        const localT = (t - 0.27) / 0.25;

        // Twilight sky outside
        const sky = ctx.createLinearGradient(0, 0, W, H);
        sky.addColorStop(0, "#0f172a");
        sky.addColorStop(1, "#312e81");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        // Window frame on left
        ctx.fillStyle = "#334155";
        ctx.fillRect(0, 0, 145, H);
        ctx.fillStyle = "#0b132b";
        ctx.fillRect(28, 55, 95, 220);
        // Window sill & curtains
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(20, 275, 115, 14);
        ctx.fillStyle = "#be123c";
        ctx.fillRect(24, 55, 22, 220);

        const px = 85 + localT * 480;
        const py = 185 - Math.sin(localT * Math.PI * 0.7) * 90;
        trail.push({ x: px, y: py });

        ctx.strokeStyle = "rgba(253, 224, 71, 0.55)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        trail.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();

        drawPlane(px, py, -0.25 + localT * 0.15, 1.15);
      } else if (t < 0.82) {
        // STAGE 3: Soaring past clouds, stars & balloons
        setStageCaption("3/4 • Gliding across the sky to your friend (tap for sparkles!)...");
        const localT = (t - 0.52) / 0.3;

        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, "#0b132b");
        sky.addColorStop(0.65, "#1e1b4b");
        sky.addColorStop(1, "#4c1d95");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        // Stars
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        for (let i = 0; i < 28; i++) {
          const sx = ((i * 97 + 30 - localT * 180) % W + W) % W;
          const sy = (i * 53 + 20) % (H - 80);
          ctx.fillRect(sx, sy, 2.5, 2.5);
        }

        // Drifting clouds
        ctx.fillStyle = "rgba(255,255,255,0.14)";
        for (let c = 0; c < 4; c++) {
          const cx = ((c * 210 + 120 - localT * 260) % (W + 160) + (W + 160)) % (W + 160) - 80;
          const cy = 75 + c * 65;
          ctx.beginPath();
          ctx.arc(cx, cy, 32, 0, Math.PI * 2);
          ctx.arc(cx + 28, cy - 8, 26, 0, Math.PI * 2);
          ctx.arc(cx + 54, cy, 28, 0, Math.PI * 2);
          ctx.fill();
        }

        // Floating birthday balloons
        const balloons = [
          { bx: 520 - localT * 240, by: 270 - localT * 70, color: "#f43f5e" },
          { bx: 610 - localT * 290, by: 160 - localT * 40, color: "#fbbf24" },
        ];
        for (const b of balloons) {
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.ellipse(b.bx, b.by, 15, 19, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,0.5)";
          ctx.beginPath();
          ctx.moveTo(b.bx, b.by + 19);
          ctx.lineTo(b.bx, b.by + 48);
          ctx.stroke();
        }

        const px = 90 + localT * 500;
        const py = 175 + Math.sin(localT * Math.PI * 2.5) * 35;
        trail.push({ x: px, y: py });
        if (trail.length > 35) trail.shift();

        ctx.strokeStyle = "rgba(253, 224, 71, 0.7)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        trail.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();

        drawPlane(px, py, Math.cos(localT * Math.PI * 2.5) * 0.18, 1.2);
      } else {
        // STAGE 4: Landing into friend's hands
        setStageCaption(`4/4 • Special delivery arriving for ${toName}!`);
        const localT = (t - 0.82) / 0.18;

        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, "#1e1b4b");
        sky.addColorStop(1, "#7c2d12");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        // Welcoming silhouette hands on bottom-right
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.roundRect(W / 2 - 55, H - 72, 110, 26, 12);
        ctx.fill();
        ctx.fillStyle = "#1c1917";
        ctx.font = "bold 12px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`For ${toName} 💛`, W / 2, H - 55);

        const px = 140 + localT * (W / 2 - 140);
        const py = 90 + localT * (H - 185);
        drawPlane(px, py, 0.25 * (1 - localT), 1.25);
      }

      // Draw interactive sparkles
      for (let i = sparklesRef.current.length - 1; i >= 0; i--) {
        const sp = sparklesRef.current[i];
        sp.alpha -= 0.03;
        ctx.fillStyle = `rgba(253, 224, 71, ${Math.max(0, sp.alpha)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2);
        ctx.fill();
        if (sp.alpha <= 0) sparklesRef.current.splice(i, 1);
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setStage("delivered");
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [stage, toName]);

  // Render Artistic Greeting Card once delivered
  useEffect(() => {
    if (stage !== "delivered") return;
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

    // Artistic corner ornaments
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
        ctx.translate(((i * 179) % (w - 160)) + 80, i < 18 ? 110 + (i * 19) % 90 : h - 110 - ((i * 17) % 90));
        ctx.rotate(i * 0.6);
        ctx.fillStyle = cols[i % cols.length];
        ctx.globalAlpha = 0.6;
        ctx.fillRect(-10, -4, 20, 8);
        ctx.restore();
      }
    }

    // Double border
    ctx.strokeStyle = meta.border;
    ctx.lineWidth = 8;
    ctx.strokeRect(48, 48, w - 96, h - 96);
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, w - 132, h - 132);

    // Header
    ctx.fillStyle = meta.accent;
    ctx.textAlign = "center";
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText(`✈ SPECIAL DELIVERY FOR ${toName.toUpperCase()}`, w / 2, 185);

    // Message
    ctx.fillStyle = meta.text;
    ctx.font = "italic 44px Georgia, serif";
    const words = message.split(" ");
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

    // Signature
    ctx.fillStyle = meta.accent;
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText(`— With love, ${fromName}`, w / 2, Math.min(h - 190, y + 60));

    ctx.fillStyle = "#78716c";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText("Sent via Paper Plane at birthdaywishes365.com/plane", w / 2, h - 105);
  }, [stage, toName, fromName, message, theme]);

  function handlePickRandomWish() {
    const all = WISH_CATEGORIES.flatMap((c) => c.wishes);
    const pick = all[Math.floor(Math.random() * all.length)];
    if (pick) setMessage(pick);
  }

  function handleLaunch(e: React.FormEvent) {
    e.preventDefault();
    const encoded = encodePlanePayload({ to: toName, from: fromName, msg: message, theme });
    const url = `${window.location.origin}/plane?p=${encoded}`;
    setShareUrl(url);
    setCopiedLink(false);
    setStage("flying");
  }

  function handleDownloadCard() {
    const canvas = cardCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `paper-plane-card-${toName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  const currentUrl =
    shareUrl ||
    (typeof window !== "undefined"
      ? `${window.location.origin}/plane?p=${encodePlanePayload({ to: toName, from: fromName, msg: message, theme })}`
      : "https://birthdaywishes365.com/plane");

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    `✈️ I folded a birthday paper plane for ${toName}! Watch it fly to you: ${currentUrl}`
  )}`;
  const twitterShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `✈️ I sent a flying birthday wish via BirthdayWishes365! Watch it land:`
  )}&url=${encodeURIComponent(currentUrl)}`;
  const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;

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
        {stage === "compose" && (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleLaunch}
              className="space-y-4 rounded-2xl bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl lg:col-span-7"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
                  ✈️ Interactive Paper Plane Wish
                </span>
                <button
                  type="button"
                  onClick={handlePickRandomWish}
                  className="cursor-pointer text-xs font-bold text-rose-700 hover:underline"
                >
                  ✨ Pick a Random Wish
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-stone-800">To (Friend&apos;s Name)</label>
                  <input
                    type="text"
                    required
                    maxLength={30}
                    value={toName}
                    onChange={(e) => setToName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-800">From (Your Name)</label>
                  <input
                    type="text"
                    required
                    maxLength={30}
                    value={fromName}
                    onChange={(e) => setFromName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800">
                  Write Your Birthday Wish on the Paper
                </label>
                <textarea
                  rows={4}
                  required
                  maxLength={260}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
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
                Fold &amp; Fly Paper Plane ✈️
              </button>
            </form>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-amber-400/30 bg-white/10 p-6">
                <h2 className="font-serif-editorial text-2xl font-bold text-white">
                  How the Paper Plane Works
                </h2>
                <ol className="mt-4 space-y-3 text-sm text-slate-200">
                  <li>1. Write a personal note on the stationery paper (or click Pick a Random Wish).</li>
                  <li>2. Watch it fold into a paper plane, fly out the window, and glide across the sky.</li>
                  <li>3. When it lands in your friend&apos;s hands, it unfolds into an <strong>Artistic Greeting Card</strong> you can share on WhatsApp, X, Facebook, or Instagram!</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {stage === "flying" && (
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <p className="text-sm font-bold text-amber-300">{stageCaption}</p>
            <canvas
              ref={flightCanvasRef}
              width={680}
              height={380}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const sx = ((e.clientX - rect.left) / rect.width) * 680;
                const sy = ((e.clientY - rect.top) / rect.height) * 380;
                for (let i = 0; i < 6; i++) {
                  sparklesRef.current.push({
                    x: sx + (Math.random() - 0.5) * 40,
                    y: sy + (Math.random() - 0.5) * 40,
                    alpha: 1,
                  });
                }
              }}
              className="mx-auto block h-auto w-full cursor-pointer rounded-2xl border-2 border-amber-400/40 shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setStage("delivered")}
              className="cursor-pointer text-xs font-semibold text-slate-400 underline hover:text-white"
            >
              Skip to Card Reveal →
            </button>
          </div>
        )}

        {stage === "delivered" && (
          <div className="mx-auto max-w-2xl space-y-5 text-center">
            <span className="inline-block rounded-full bg-emerald-400/20 px-4 py-1 text-xs font-bold text-emerald-300">
              ✈️ Delivered to {toName}!
            </span>

            <div className="overflow-hidden rounded-2xl border-2 border-amber-400/40 bg-white shadow-2xl">
              <canvas ref={cardCanvasRef} className="mx-auto block h-auto w-full max-w-[460px]" />
            </div>

            {/* Social Media Share Bar */}
            <div className="rounded-2xl bg-[#fdfbf7] p-5 text-stone-900 shadow-xl">
              <p className="text-xs font-bold tracking-wider text-stone-600 uppercase">
                Send This Flying Card to Your Friend&apos;s Social Media
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="cursor-pointer rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
                >
                  {copiedLink ? "✓ Plane Link Copied!" : "Copy Flying Link"}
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
                  onClick={() => setStage("flying")}
                  className="cursor-pointer text-orange-700 hover:underline"
                >
                  ↻ Replay Flight
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStage("compose");
                    window.history.replaceState({}, "", "/plane");
                  }}
                  className="cursor-pointer text-rose-700 hover:underline"
                >
                  ✈️ Fold Another Paper Plane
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

