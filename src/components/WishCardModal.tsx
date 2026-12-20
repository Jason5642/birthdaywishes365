"use client";

import { useEffect, useRef, useState } from "react";
import { drawCuteAnimal } from "./PaperPlaneGame";

interface WishCardModalProps {
  text: string;
  categoryTitle: string;
  defaultTo?: string;
  defaultFrom?: string;
  onClose: () => void;
}

type CardThemeId = "botanical" | "celestial" | "confetti" | "newspaper";

interface CardTheme {
  id: CardThemeId;
  label: string;
  bgTop: string;
  bgBottom: string;
  border: string;
  textColor: string;
  accentColor: string;
  subColor: string;
}

const THEMES: CardTheme[] = [
  {
    id: "botanical",
    label: "🌿 Watercolor Floral",
    bgTop: "#fffaf3",
    bgBottom: "#fdeee0",
    border: "#d97706",
    textColor: "#292524",
    accentColor: "#b45309",
    subColor: "#78716c",
  },
  {
    id: "celestial",
    label: "✨ Midnight Gold",
    bgTop: "#0f172a",
    bgBottom: "#1e1b4b",
    border: "#fbbf24",
    textColor: "#fefce8",
    accentColor: "#fcd34d",
    subColor: "#cbd5e1",
  },
  {
    id: "confetti",
    label: "🎂 Party Confetti",
    bgTop: "#fff1f2",
    bgBottom: "#ffedd5",
    border: "#e11d48",
    textColor: "#1c1917",
    accentColor: "#be123c",
    subColor: "#78716c",
  },
  {
    id: "newspaper",
    label: "📰 Vintage Times",
    bgTop: "#f5efe6",
    bgBottom: "#ebe2d3",
    border: "#1c1917",
    textColor: "#1c1917",
    accentColor: "#991b1b",
    subColor: "#57534e",
  },
];

function drawArtisticDecorations(
  ctx: CanvasRenderingContext2D,
  themeId: CardThemeId,
  w: number,
  h: number
) {
  if (themeId === "botanical") {
    // Soft watercolor corner blooms & leaves
    const drawLeafCluster = (cx: number, cy: number, flipX: number, flipY: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(flipX, flipY);
      const leafColors = ["rgba(34,197,94,0.22)", "rgba(21,128,61,0.25)", "rgba(234,179,8,0.25)"];
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * 0.28) - 0.2);
        ctx.fillStyle = leafColors[i % leafColors.length];
        ctx.beginPath();
        ctx.ellipse(65, 18, 52, 16, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // Floral petals
      ctx.fillStyle = "rgba(244,63,94,0.22)";
      for (let p = 0; p < 5; p++) {
        ctx.save();
        ctx.rotate((p * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(22, 0, 18, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawLeafCluster(115, 115, 1, 1);
    drawLeafCluster(w - 115, h - 115, -1, -1);
  } else if (themeId === "celestial") {
    // Twinkling stars & crescent moon
    ctx.fillStyle = "rgba(253,224,71,0.75)";
    const stars = [
      [150, 160, 4], [240, 130, 3], [880, 180, 5], [930, 260, 3],
      [160, 880, 4], [230, 930, 3], [890, 880, 5], [820, 920, 3],
      [540, 135, 4], [740, 145, 3], [330, 910, 3],
    ];
    for (const [sx, sy, r] of stars) {
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Crescent moon top-right
    ctx.save();
    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.arc(w - 165, 165, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111834";
    ctx.beginPath();
    ctx.arc(w - 150, 157, 29, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (themeId === "confetti") {
    const colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7"];
    for (let i = 0; i < 42; i++) {
      const cx = ((i * 197 + 83) % (w - 160)) + 80;
      const cy = i < 21 ? ((i * 67) % 190) + 75 : h - (((i * 71) % 190) + 75);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i * 0.7) % Math.PI);
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = 0.65;
      ctx.fillRect(-10, -4, 20, 8);
      ctx.restore();
    }
  } else if (themeId === "newspaper") {
    // Wax seal bottom-right
    ctx.save();
    ctx.fillStyle = "#991b1b";
    ctx.beginPath();
    ctx.arc(w - 160, h - 150, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fef2f2";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w - 160, h - 150, 32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fef2f2";
    ctx.font = "bold 18px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("WISH", w - 160, h - 144);
    ctx.restore();
  }
}

export function WishCardModal({
  text,
  categoryTitle,
  defaultTo = "",
  defaultFrom = "",
  onClose,
}: WishCardModalProps) {
  const [themeId, setThemeId] = useState<CardThemeId>("botanical");
  const [animal, setAnimal] = useState<"bear" | "bunny" | "kitty">("bear");
  const [toName, setToName] = useState(defaultTo);
  const [fromName, setFromName] = useState(defaultFrom);
  const [showWatermark, setShowWatermark] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1080;
    const h = 1080;
    canvas.width = w;
    canvas.height = h;

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Artistic procedural background elements
    drawArtisticDecorations(ctx, theme.id, w, h);

    // Ornate double border
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 8;
    ctx.strokeRect(48, 48, w - 96, h - 96);
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, w - 132, h - 132);

    // Cute Cartoon Animal Mascot
    drawCuteAnimal(ctx, animal, w / 2, 230);

    // Top badge (shows "TO: [Name]" when provided, or category title)
    ctx.fillStyle = theme.accentColor;
    ctx.textAlign = "center";
    ctx.font = "bold 24px Georgia, serif";
    const headerLabel = toName.trim()
      ? `FOR ${toName.trim().toUpperCase()}`
      : categoryTitle.toUpperCase();
    ctx.fillText(headerLabel, w / 2, 360);

    // Divider
    ctx.strokeStyle = theme.accentColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 110, 382);
    ctx.lineTo(w / 2 + 110, 382);
    ctx.stroke();

    // Wrapped wish text
    ctx.fillStyle = theme.textColor;
    ctx.font = "italic 40px Georgia, serif";
    const maxWidth = w - 240;
    const words = text.split(" ");
    const lines: string[] = [];
    let currentLine = "";

    for (let i = 0; i < words.length; i++) {
      const testLine = currentLine + words[i] + " ";
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        lines.push(currentLine.trim());
        currentLine = words[i] + " ";
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine.trim()) lines.push(currentLine.trim());

    const lineHeight = 58;
    let startY = 455;

    for (const line of lines) {
      ctx.fillText(line, w / 2, startY);
      startY += lineHeight;
    }

    // Personal "From" signature
    if (fromName.trim()) {
      ctx.fillStyle = theme.accentColor;
      ctx.font = "bold 28px Georgia, serif";
      ctx.fillText(`— With love, ${fromName.trim()}`, w / 2, Math.min(h - 150, startY + 42));
    }

    // Optional subtle watermark (off by default for clean personal gifting)
    if (showWatermark) {
      ctx.fillStyle = theme.subColor;
      ctx.globalAlpha = 0.65;
      ctx.font = "18px Georgia, serif";
      ctx.fillText("birthdaywishes365.com", w / 2, h - 92);
      ctx.globalAlpha = 1;
    }
  }, [text, categoryTitle, theme, animal, toName, fromName, showWatermark]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `birthday-art-card-${themeId}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  const shareText = `${text}\n\n✨ Made with BirthdayWishes365: https://birthdaywishes365.com`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  async function handleCopyForSocial() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    } catch {
      setCopiedShare(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Artistic Birthday Card Studio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h3 className="font-serif-editorial text-lg font-bold text-stone-900">
            🎨 Artistic Greeting Card
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md px-2 py-1 text-sm font-medium text-stone-500 hover:bg-stone-100 hover:text-stone-800"
          >
            ✕
          </button>
        </div>

        {/* Artistic Theme & Animal selector */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setThemeId(t.id)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                themeId === t.id
                  ? "bg-stone-900 text-white"
                  : "border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(
            [
              ["bear", "🐻 Bear"],
              ["bunny", "🐰 Bunny"],
              ["kitty", "🐱 Kitty"],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setAnimal(id)}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                animal === id
                  ? "bg-amber-500 text-stone-950"
                  : "border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* To / From Signature + Optional Watermark */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <input
            type="text"
            maxLength={28}
            value={toName}
            onChange={(e) => setToName(e.target.value)}
            placeholder="To (e.g. Mom, Sarah)"
            className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-stone-800"
          />
          <input
            type="text"
            maxLength={28}
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            placeholder="From (Your Name)"
            className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-stone-800"
          />
        </div>

        <label className="mt-2 flex cursor-pointer items-center gap-1.5 text-[11px] text-stone-500">
          <input
            type="checkbox"
            checked={showWatermark}
            onChange={(e) => setShowWatermark(e.target.checked)}
            className="rounded-xs"
          />
          <span>Add tiny site credit (off by default for clean gifting)</span>
        </label>

        {/* Live Canvas Preview */}
        <div className="mt-3 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
          <canvas ref={canvasRef} className="mx-auto block h-auto w-full max-w-[340px]" />
        </div>

        {/* Social Media Share + Download */}
        <div className="mt-4 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 cursor-pointer rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-orange-500"
            >
              Download PNG Card
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              WhatsApp
            </a>
            <a
              href={twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-stone-900 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
            >
              X / Post
            </a>
            <button
              type="button"
              onClick={handleCopyForSocial}
              className="cursor-pointer rounded-xl border border-stone-300 px-3 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              {copiedShare ? "✓ Copied!" : "Copy Text"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
