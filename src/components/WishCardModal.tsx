"use client";

import { useEffect, useRef, useState } from "react";

interface WishCardModalProps {
  text: string;
  categoryTitle: string;
  onClose: () => void;
}

type CardThemeId = "sunset" | "newspaper" | "midnight" | "botanical";

interface CardTheme {
  id: CardThemeId;
  label: string;
  bg: string;
  border: string;
  textColor: string;
  accentColor: string;
  subColor: string;
}

const THEMES: CardTheme[] = [
  {
    id: "sunset",
    label: "Warm Sunset",
    bg: "#fff7ed",
    border: "#ea580c",
    textColor: "#1c1917",
    accentColor: "#c2410c",
    subColor: "#78716c",
  },
  {
    id: "newspaper",
    label: "Vintage Times",
    bg: "#f4efe6",
    border: "#1c1917",
    textColor: "#1c1917",
    accentColor: "#1c1917",
    subColor: "#57534e",
  },
  {
    id: "midnight",
    label: "Midnight Gold",
    bg: "#1c1917",
    border: "#fbbf24",
    textColor: "#fafaf9",
    accentColor: "#fbbf24",
    subColor: "#a8a29e",
  },
  {
    id: "botanical",
    label: "Sage Cream",
    bg: "#f0fdf4",
    border: "#15803d",
    textColor: "#14532d",
    accentColor: "#166534",
    subColor: "#4d7c0f",
  },
];

export function WishCardModal({ text, categoryTitle, onClose }: WishCardModalProps) {
  const [themeId, setThemeId] = useState<CardThemeId>("sunset");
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

    // Background
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, w, h);

    // Decorative double border
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 10;
    ctx.strokeRect(48, 48, w - 96, h - 96);
    ctx.lineWidth = 2;
    ctx.strokeRect(68, 68, w - 136, h - 136);

    // Top badge
    ctx.fillStyle = theme.accentColor;
    ctx.textAlign = "center";
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText(categoryTitle.toUpperCase(), w / 2, 165);

    // Divider
    ctx.strokeStyle = theme.accentColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 120, 195);
    ctx.lineTo(w / 2 + 120, 195);
    ctx.stroke();

    // Wrapped wish text centered vertically
    ctx.fillStyle = theme.textColor;
    ctx.font = "44px Georgia, serif";
    const maxWidth = w - 220;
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

    const lineHeight = 68;
    const totalTextHeight = lines.length * lineHeight;
    let startY = Math.max(290, (h - totalTextHeight) / 2 + 24);

    for (const line of lines) {
      ctx.fillText(line, w / 2, startY);
      startY += lineHeight;
    }

    // Footer watermark
    ctx.fillStyle = theme.subColor;
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillText("birthdaywishes365.com", w / 2, h - 115);
  }, [text, categoryTitle, theme]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `birthday-wish-card-${themeId}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Download Birthday Wish Card"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h3 className="font-serif-editorial text-lg font-bold text-stone-900">
            Save as Shareable Card
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md px-2 py-1 text-sm font-medium text-stone-500 hover:bg-stone-100 hover:text-stone-800"
          >
            ✕
          </button>
        </div>

        {/* Theme selector */}
        <div className="mt-4 flex flex-wrap gap-2">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setThemeId(t.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                themeId === t.id
                  ? "bg-stone-900 text-white"
                  : "border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Live Canvas Preview */}
        <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
          <canvas ref={canvasRef} className="mx-auto block h-auto w-full max-w-[380px]" />
        </div>

        <div className="mt-4 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="cursor-pointer rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-500"
          >
            Download PNG Card
          </button>
        </div>
      </div>
    </div>
  );
}

