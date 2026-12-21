"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { StringLights } from "./StringLights";

interface CakeLayer {
  x: number;
  y: number; // Logical height index (0 = base)
  width: number;
  baseColor: string;
  icingColor: string;
}

interface FallingPiece {
  x: number;
  y: number;
  width: number;
  vx: number;
  vy: number;
  color: string;
}

interface FloatingLabel {
  text: string;
  x: number;
  y: number;
  alpha: number;
}

const FLAVORS = [
  { base: "#f472b6", icing: "#fdf2f8" }, // Strawberry
  { base: "#fbbf24", icing: "#fefce8" }, // Vanilla Gold
  { base: "#78350f", icing: "#fde68a" }, // Chocolate
  { base: "#34d399", icing: "#ecfdf5" }, // Matcha Mint
  { base: "#60a5fa", icing: "#eff6ff" }, // Blueberry
  { base: "#fb923c", icing: "#fff7ed" }, // Caramel
];

const CANVAS_W = 420;
const CANVAS_H = 520;
const LAYER_H = 26;
const BASE_WIDTH = 200;

function getRankLabel(score: number): string {
  if (score >= 30) return "Birthday Legend 👑";
  if (score >= 20) return "Master Pastry Chef 🎂";
  if (score >= 10) return "Party Baker 🎉";
  return "Cake Apprentice 🧁";
}

export function CakeStackGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [gameState, setGameState] = useState<"ready" | "playing" | "gameover">("ready");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [copiedChallenge, setCopiedChallenge] = useState(false);

  // Mutable game refs for smooth 60fps loop
  const stateRef = useRef<"ready" | "playing" | "gameover">("ready");
  const stackRef = useRef<CakeLayer[]>([]);
  const movingRef = useRef<{
    x: number;
    width: number;
    speed: number;
    dir: 1 | -1;
    flavorIdx: number;
  }>({ x: 110, width: BASE_WIDTH, speed: 2.8, dir: 1, flavorIdx: 1 });
  const fallingRef = useRef<FallingPiece[]>([]);
  const labelsRef = useRef<FloatingLabel[]>([]);
  const cameraYRef = useRef(0);
  const targetCameraYRef = useRef(0);
  const streakRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("bw365_cake_best") || "0");
      if (Number.isFinite(saved) && saved > 0) setBestScore(saved);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const initGame = useCallback(() => {
    const baseLayer: CakeLayer = {
      x: (CANVAS_W - BASE_WIDTH) / 2,
      y: 0,
      width: BASE_WIDTH,
      baseColor: FLAVORS[0].base,
      icingColor: FLAVORS[0].icing,
    };
    stackRef.current = [baseLayer];
    movingRef.current = {
      x: 20,
      width: BASE_WIDTH,
      speed: 2.9,
      dir: 1,
      flavorIdx: 1,
    };
    fallingRef.current = [];
    labelsRef.current = [];
    cameraYRef.current = 0;
    targetCameraYRef.current = 0;
    streakRef.current = 0;
    stateRef.current = "playing";
    setScore(0);
    setStreak(0);
    setCopiedChallenge(false);
    setGameState("playing");
  }, []);

  const dropLayer = useCallback(() => {
    if (stateRef.current === "ready") {
      initGame();
      return;
    }
    if (stateRef.current !== "playing") return;

    const stack = stackRef.current;
    const prev = stack[stack.length - 1];
    const curr = movingRef.current;
    const flavor = FLAVORS[curr.flavorIdx % FLAVORS.length];

    const delta = curr.x - prev.x;
    const absDelta = Math.abs(delta);

    // Missed completely
    if (absDelta >= curr.width) {
      fallingRef.current.push({
        x: curr.x,
        y: stack.length,
        width: curr.width,
        vx: delta > 0 ? 1.5 : -1.5,
        vy: 0,
        color: flavor.base,
      });
      stateRef.current = "gameover";
      setGameState("gameover");
      const finalScore = stack.length - 1;
      setBestScore((prevBest) => {
        const nextBest = Math.max(prevBest, finalScore);
        try {
          localStorage.setItem("bw365_cake_best", String(nextBest));
        } catch {
          // Ignore
        }
        return nextBest;
      });
      return;
    }

    let placedX = curr.x;
    let placedWidth = curr.width - absDelta;

    // Perfect snap tolerance (6px)
    if (absDelta <= 6) {
      placedX = prev.x;
      placedWidth = prev.width;
      streakRef.current += 1;
      setStreak(streakRef.current);

      if (streakRef.current >= 3 && placedWidth < BASE_WIDTH) {
        placedWidth = Math.min(BASE_WIDTH, placedWidth + 10);
        placedX = Math.max(0, Math.min(CANVAS_W - placedWidth, placedX - 5));
        labelsRef.current.push({
          text: "STREAK +SIZE! ✨",
          x: placedX + placedWidth / 2,
          y: stack.length,
          alpha: 1,
        });
      } else {
        labelsRef.current.push({
          text: "PERFECT! ✨",
          x: placedX + placedWidth / 2,
          y: stack.length,
          alpha: 1,
        });
      }
    } else {
      streakRef.current = 0;
      setStreak(0);
      if (delta > 0) {
        placedX = curr.x;
        fallingRef.current.push({
          x: prev.x + prev.width,
          y: stack.length,
          width: absDelta,
          vx: 1.6,
          vy: 0,
          color: flavor.base,
        });
      } else {
        placedX = prev.x;
        fallingRef.current.push({
          x: curr.x,
          y: stack.length,
          width: absDelta,
          vx: -1.6,
          vy: 0,
          color: flavor.base,
        });
      }
    }

    stack.push({
      x: placedX,
      y: stack.length,
      width: placedWidth,
      baseColor: flavor.base,
      icingColor: flavor.icing,
    });

    const newScore = stack.length - 1;
    setScore(newScore);

    if (stack.length > 7) {
      targetCameraYRef.current = (stack.length - 7) * LAYER_H;
    }

    const nextSpeed = Math.min(6.4, 2.9 + newScore * 0.11);
    const nextDir: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
    movingRef.current = {
      x: nextDir === 1 ? 10 : CANVAS_W - placedWidth - 10,
      width: placedWidth,
      speed: nextSpeed,
      dir: nextDir,
      flavorIdx: (curr.flavorIdx + 1) % FLAVORS.length,
    };
  }, [initGame]);

  // Keyboard spacebar / enter support
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.code === "Space" || e.code === "Enter") {
        if (document.activeElement?.tagName === "BUTTON") return;
        e.preventDefault();
        dropLayer();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dropLayer]);

  // 60fps Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const toScreenY = (layerIdx: number, camY: number) =>
      CANVAS_H - 64 - layerIdx * LAYER_H + camY;

    const drawCakeLayer = (
      x: number,
      screenY: number,
      w: number,
      baseColor: string,
      icingColor: string
    ) => {
      ctx.fillStyle = baseColor;
      ctx.fillRect(x, screenY, w, LAYER_H - 2);
      ctx.fillStyle = icingColor;
      ctx.fillRect(x, screenY, w, 6);
    };

    const loop = () => {
      // Smooth camera
      cameraYRef.current += (targetCameraYRef.current - cameraYRef.current) * 0.12;
      const camY = cameraYRef.current;

      // Sky background
      const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
      grad.addColorStop(0, "#0b132b");
      grad.addColorStop(1, "#1e294b");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle stars
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      for (let i = 0; i < 24; i++) {
        const sx = (i * 73 + 29) % CANVAS_W;
        const sy = ((i * 97 + 17 + camY * 0.2) % (CANVAS_H - 80) + CANVAS_H) % (CANVAS_H - 80);
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Cake stand / plate
      const plateY = toScreenY(0, camY) + LAYER_H - 2;
      ctx.fillStyle = "#e7e5e4";
      ctx.fillRect(60, plateY, CANVAS_W - 120, 10);
      ctx.fillStyle = "#a8a29e";
      ctx.fillRect(CANVAS_W / 2 - 22, plateY + 10, 44, 18);

      // Draw stacked layers
      const stack = stackRef.current;
      for (let i = 0; i < stack.length; i++) {
        const l = stack[i];
        const sy = toScreenY(l.y, camY);
        if (sy < -40 || sy > CANVAS_H + 40) continue;
        drawCakeLayer(l.x, sy, l.width, l.baseColor, l.icingColor);
      }

      // Draw active moving layer
      if (stateRef.current === "playing") {
        const m = movingRef.current;
        m.x += m.speed * m.dir;
        if (m.x <= 8) {
          m.x = 8;
          m.dir = 1;
        } else if (m.x + m.width >= CANVAS_W - 8) {
          m.x = CANVAS_W - m.width - 8;
          m.dir = -1;
        }
        const flavor = FLAVORS[m.flavorIdx % FLAVORS.length];
        const sy = toScreenY(stack.length, camY);
        drawCakeLayer(m.x, sy, m.width, flavor.base, flavor.icing);
      }

      // Draw candle on top when gameover
      if (stateRef.current === "gameover" && stack.length > 0) {
        const top = stack[stack.length - 1];
        const sy = toScreenY(top.y, camY);
        const cx = top.x + top.width / 2;
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(cx - 3, sy - 20, 6, 20);
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.ellipse(cx, sy - 26, 4, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw falling sliced pieces
      for (let i = fallingRef.current.length - 1; i >= 0; i--) {
        const p = fallingRef.current[i];
        p.x += p.vx;
        p.vy += 0.35;
        const sy = toScreenY(p.y, camY) + p.vy * 6;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, sy, p.width, LAYER_H - 2);
        if (sy > CANVAS_H + 50) {
          fallingRef.current.splice(i, 1);
        }
      }

      // Floating "PERFECT!" labels
      for (let i = labelsRef.current.length - 1; i >= 0; i--) {
        const lbl = labelsRef.current[i];
        lbl.alpha -= 0.022;
        const sy = toScreenY(lbl.y, camY) - (1 - lbl.alpha) * 28;
        ctx.fillStyle = `rgba(253, 224, 71, ${Math.max(0, lbl.alpha)})`;
        ctx.font = "bold 14px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(lbl.text, lbl.x, sy);
        if (lbl.alpha <= 0) labelsRef.current.splice(i, 1);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    // Draw initial ready cake
    if (stackRef.current.length === 0) {
      stackRef.current = [
        {
          x: (CANVAS_W - BASE_WIDTH) / 2,
          y: 0,
          width: BASE_WIDTH,
          baseColor: FLAVORS[0].base,
          icingColor: FLAVORS[0].icing,
        },
      ];
    }

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  async function handleCopyChallenge() {
    const text = `I just stacked a ${score}-tier birthday cake (${getRankLabel(
      score
    )})! Can you beat my score? https://birthdaywishes365.com/game`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedChallenge(true);
      setTimeout(() => setCopiedChallenge(false), 1800);
    } catch {
      setCopiedChallenge(false);
    }
  }

  return (
    <div className="party-sky overflow-hidden rounded-3xl border border-slate-800 text-slate-100 shadow-2xl">
      <StringLights />

      <div className="grid items-center gap-8 px-4 pb-10 pt-2 sm:px-8 lg:grid-cols-12">
        {/* Left: Interactive Game Canvas */}
        <div className="flex flex-col items-center lg:col-span-7">
          <div className="mb-3 flex w-full max-w-[420px] items-center justify-between text-xs font-bold">
            <span className="rounded-full bg-white/10 px-3 py-1 text-amber-300">
              Tier Score: {score}
            </span>
            {streak >= 2 && (
              <span className="rounded-full bg-amber-400 px-3 py-1 text-stone-950">
                🔥 {streak}x Perfect
              </span>
            )}
            <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
              Best: {bestScore}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400/40 shadow-2xl">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onClick={dropLayer}
              className="block h-auto w-full max-w-[420px] cursor-pointer touch-manipulation select-none"
            />

            {gameState === "ready" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/60 p-6 text-center backdrop-blur-[2px]">
                <p className="font-serif-editorial text-3xl font-bold text-white">
                  Birthday Cake Stack
                </p>
                <p className="mt-2 max-w-xs text-xs text-slate-200">
                  Tap anywhere or press <strong>Spacebar</strong> to drop each cake layer neatly on top.
                </p>
                <button
                  type="button"
                  onClick={initGame}
                  className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:from-rose-500 hover:to-red-500"
                >
                  🎂 Start Stacking
                </button>
              </div>
            )}

            {gameState === "gameover" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 p-6 text-center backdrop-blur-xs">
                <p className="text-xs font-bold tracking-widest text-amber-300 uppercase">
                  {getRankLabel(score)}
                </p>
                <p className="mt-1 font-serif-editorial text-4xl font-black text-white">
                  {score}-Tier Cake!
                </p>
                <p className="mt-1 text-xs text-slate-300">Personal Best: {bestScore} tiers</p>

                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={initGame}
                    className="cursor-pointer rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-500"
                  >
                    Play Again
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyChallenge}
                    className="cursor-pointer rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-stone-950 hover:bg-amber-300"
                  >
                    {copiedChallenge ? "✓ Copied Score!" : "Share Challenge"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Rules & Viral Loop Card */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl">
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              Party Mini-Game
            </span>
            <h2 className="mt-2 font-serif-editorial text-2xl font-bold">
              Stack the Tallest Birthday Cake
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-stone-700">
              <li>• Tap the cake or press <strong>Space</strong> to drop each layer.</li>
              <li>• Any overhang gets sliced off—stay centered!</li>
              <li>• Hit <strong>3 Perfects in a row</strong> to widen your cake layer.</li>
            </ul>

            <div className="mt-5 border-t border-stone-200 pt-4">
              <p className="text-xs font-bold text-stone-800">
                Done playing? Wrap a real birthday surprise:
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                <Link
                  href="/surprise"
                  className="rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-4 py-2.5 text-center text-sm font-bold text-white hover:from-rose-500 hover:to-red-500"
                >
                  🎁 Create a 12-Box Gift Wall (Free)
                </Link>
                <Link
                  href="/"
                  className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-center text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  Browse 352 Birthday Wishes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

