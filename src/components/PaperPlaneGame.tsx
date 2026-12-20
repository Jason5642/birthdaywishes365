"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WISH_CATEGORIES } from "@/data/wishes";
import { StringLights } from "./StringLights";

type PlaneTheme = "botanical" | "celestial" | "confetti";
type AnimalMascot = "bear" | "bunny" | "kitty";
type GameStage = "compose" | "pen" | "fold" | "window" | "fly" | "landed" | "card";

interface PlanePayload {
  to: string;
  from: string;
  msg: string;
  theme: PlaneTheme;
  animal: AnimalMascot;
}

const VALID_THEMES = new Set<PlaneTheme>(["botanical", "celestial", "confetti"]);
const VALID_ANIMALS = new Set<AnimalMascot>(["bear", "bunny", "kitty"]);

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
    animal: VALID_ANIMALS.has(data.animal) ? data.animal : "bear",
  };
  const bytes = new TextEncoder().encode(JSON.stringify(clean));
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePlanePayload(raw: string | null): PlanePayload | null {
  if (!raw || raw.length > 1500 || !/^[A-Za-z0-9_-]+$/.test(raw)) return null;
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
    const animal = VALID_ANIMALS.has(parsed.animal as AnimalMascot)
      ? (parsed.animal as AnimalMascot)
      : "bear";
    if (!to || !msg) return null;
    return { to, from: from || "A Friend", msg, theme, animal };
  } catch {
    return null;
  }
}

const THEME_META: Record<
  PlaneTheme,
  {
    label: string;
    bgTop: string;
    bgBot: string;
    border: string;
    text: string;
    accent: string;
    planeTop: string;
    planeMid: string;
    planeBot: string;
  }
> = {
  botanical: {
    label: "🌿 Floral Peach",
    bgTop: "#fff9f0",
    bgBot: "#fde6d2",
    border: "#d97706",
    text: "#292524",
    accent: "#b45309",
    planeTop: "#fb7185",
    planeMid: "#e11d48",
    planeBot: "#fda4af",
  },
  celestial: {
    label: "✨ Midnight Gold",
    bgTop: "#0f172a",
    bgBot: "#1e1b4b",
    border: "#fbbf24",
    text: "#fefce8",
    accent: "#fcd34d",
    planeTop: "#fde047",
    planeMid: "#d97706",
    planeBot: "#fef08a",
  },
  confetti: {
    label: "🎂 Sky Candy",
    bgTop: "#eff6ff",
    bgBot: "#fce7f3",
    border: "#db2777",
    text: "#1c1917",
    accent: "#be185d",
    planeTop: "#38bdf8",
    planeMid: "#0284c7",
    planeBot: "#bae6fd",
  },
};

const ANIMAL_LABELS: Record<AnimalMascot, string> = {
  bear: "🐻 Party Bear",
  bunny: "🐰 Sweet Bunny",
  kitty: "🐱 Cozy Kitty",
};

export function drawCuteAnimal(
  ctx: CanvasRenderingContext2D,
  animal: AnimalMascot,
  cx: number,
  cy: number
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Party hat on top of animal
  ctx.fillStyle = "#f43f5e";
  ctx.beginPath();
  ctx.moveTo(0, -108);
  ctx.lineTo(-26, -56);
  ctx.lineTo(26, -56);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(0, -112, 8, 0, Math.PI * 2);
  ctx.fill();

  if (animal === "bear") {
    // Ears
    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.arc(-44, -44, 22, 0, Math.PI * 2);
    ctx.arc(44, -44, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.arc(-44, -44, 11, 0, Math.PI * 2);
    ctx.arc(44, -44, 11, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.ellipse(0, -4, 58, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Snout
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.ellipse(0, 14, 24, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#451a03";
    ctx.beginPath();
    ctx.ellipse(0, 7, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (animal === "bunny") {
    // Tall bunny ears
    ctx.fillStyle = "#fdf2f8";
    ctx.strokeStyle = "#f9a8d4";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-24, -84, 15, 42, -0.15, 0, Math.PI * 2);
    ctx.ellipse(24, -84, 15, 42, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fbcfe8";
    ctx.beginPath();
    ctx.ellipse(-24, -82, 8, 28, -0.15, 0, Math.PI * 2);
    ctx.ellipse(24, -82, 8, 28, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = "#fff1f2";
    ctx.beginPath();
    ctx.ellipse(0, -4, 56, 50, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f9a8d4";
    ctx.stroke();

    ctx.fillStyle = "#f43f5e";
    ctx.beginPath();
    ctx.ellipse(0, 8, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Kitty ears
    ctx.fillStyle = "#fb923c";
    ctx.beginPath();
    ctx.moveTo(-48, -16);
    ctx.lineTo(-42, -62);
    ctx.lineTo(-10, -44);
    ctx.closePath();
    ctx.moveTo(48, -16);
    ctx.lineTo(42, -62);
    ctx.lineTo(10, -44);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = "#fdba74";
    ctx.beginPath();
    ctx.ellipse(0, -4, 56, 48, 0, 0, Math.PI * 2);
    ctx.fill();

    // Whiskers
    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-56, 4);
    ctx.lineTo(-28, 8);
    ctx.moveTo(-56, 16);
    ctx.lineTo(-28, 14);
    ctx.moveTo(56, 4);
    ctx.lineTo(28, 8);
    ctx.moveTo(56, 16);
    ctx.lineTo(28, 14);
    ctx.stroke();

    ctx.fillStyle = "#be123c";
    ctx.beginPath();
    ctx.ellipse(0, 8, 5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cute sparkling eyes & rosy cheeks (shared)
  ctx.fillStyle = "#1c1917";
  ctx.beginPath();
  ctx.arc(-20, -10, 5.5, 0, Math.PI * 2);
  ctx.arc(20, -10, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-22, -12, 2, 0, Math.PI * 2);
  ctx.arc(18, -12, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(244,63,94,0.35)";
  ctx.beginPath();
  ctx.ellipse(-34, 4, 10, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(34, 4, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Happy smile
  ctx.strokeStyle = "#451a03";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 14, 10, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Balloon held on the side
  ctx.strokeStyle = "rgba(120,113,108,0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 24);
  ctx.lineTo(86, -42);
  ctx.stroke();
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.ellipse(88, -62, 18, 22, 0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function PaperPlaneGame() {
  const [stage, setStage] = useState<GameStage>("compose");

  const [toName, setToName] = useState("");
  const [fromName, setFromName] = useState("");
  const [message, setMessage] = useState("");
  const [theme, setTheme] = useState<PlaneTheme>("botanical");
  const [animal, setAnimal] = useState<AnimalMascot>("bear");

  // Pen writing animation state
  const [writtenCount, setWrittenCount] = useState(0);

  // Folding state (0 -> 1 -> 2 -> 3)
  const [foldStep, setFoldStep] = useState(0);

  // Window throw power
  const [throwPower, setThrowPower] = useState(0);
  const [isCharging, setIsCharging] = useState(false);

  // Flight progress
  const [flightZone, setFlightZone] = useState("🏙️ High Above City Skyscrapers");
  const [flightProgress, setFlightProgress] = useState(0);
  const [starsCollected, setStarsCollected] = useState(0);

  const [shareUrl, setShareUrl] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const penCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const flyCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const chargeTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  // Smooth high-altitude flight state (no bouncy gravity!)
  const planeYRef = useRef(135);
  const targetYRef = useRef(135);
  const prevYRef = useRef(135);
  const distanceRef = useRef(0);
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const starsRef = useRef<{ x: number; y: number; collected: boolean }[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const decoded = decodePlanePayload(params.get("p"));
    if (decoded) {
      setToName(decoded.to);
      setFromName(decoded.from);
      setMessage(decoded.msg);
      setTheme(decoded.theme);
      setAnimal(decoded.animal);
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
  const fullLetter = `Dear ${safeTo},\n${safeMsg}\n— ${safeFrom}`;

  // STAGE: PEN WRITING CHARACTER-BY-CHARACTER ON CANVAS
  useEffect(() => {
    if (stage !== "pen") return;
    setWrittenCount(0);
    const canvas = penCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 560;
    const H = 340;
    let idx = 0;

    const drawSheet = (count: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(0, 0, W, H);

      // Textured stationery paper
      ctx.fillStyle = "#fdfbf7";
      ctx.shadowColor = "rgba(0,0,0,0.35)";
      ctx.shadowBlur = 18;
      ctx.fillRect(55, 28, W - 110, H - 56);
      ctx.shadowBlur = 0;

      // Subtle ruled lines
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 1;
      for (let ly = 86; ly < H - 55; ly += 32) {
        ctx.beginPath();
        ctx.moveTo(85, ly);
        ctx.lineTo(W - 85, ly);
        ctx.stroke();
      }

      // Render typed text up to `count`
      const visible = fullLetter.slice(0, count);
      ctx.fillStyle = "#1c1917";
      ctx.font = "italic 18px Georgia, serif";
      const paragraphs = visible.split("\n");
      let currY = 78;
      let penX = 92;
      let penY = 78;

      for (const para of paragraphs) {
        const words = para.split(" ");
        let line = "";
        for (let i = 0; i < words.length; i++) {
          const test = line + words[i] + " ";
          if (ctx.measureText(test).width > W - 190 && i > 0) {
            ctx.fillText(line.trim(), 92, currY);
            line = words[i] + " ";
            currY += 32;
          } else {
            line = test;
          }
        }
        ctx.fillText(line.trimEnd(), 92, currY);
        penX = 92 + ctx.measureText(line.trimEnd()).width;
        penY = currY;
        currY += 36;
      }

      // Draw animated Fountain Pen right at the tip of the writing!
      if (count < fullLetter.length) {
        ctx.save();
        ctx.translate(penX + 2, penY - 2);
        ctx.rotate(0.45);
        // Gold nib
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-6, -16);
        ctx.lineTo(6, -16);
        ctx.closePath();
        ctx.fill();
        // Pen barrel
        ctx.fillStyle = "#be123c";
        ctx.fillRect(-6, -78, 12, 62);
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(-6, -24, 12, 6);
        ctx.restore();
      }
    };

    const timer = window.setInterval(() => {
      idx += 1;
      setWrittenCount(idx);
      drawSheet(idx);
      if (idx >= fullLetter.length) {
        window.clearInterval(timer);
      }
    }, 38);

    drawSheet(0);
    return () => window.clearInterval(timer);
  }, [stage, fullLetter]);

  // Step 2: Window charge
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
    if (throwPower < 15) setThrowPower(65);
    setStage("fly");
  }

  // Step 3: Smooth HIGH-ALTITUDE GLIDING across vast sky (City -> Forest -> Ocean -> Friend)
  useEffect(() => {
    if (stage !== "fly") return;
    const canvas = flyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 760;
    const H = 460;
    const TOTAL_DIST = 2400;
    const planeMeta = THEME_META[theme];

    planeYRef.current = 125;
    targetYRef.current = 125;
    prevYRef.current = 125;
    distanceRef.current = 0;
    trailRef.current = [];
    setFlightProgress(0);
    setStarsCollected(0);

    // Stars high in the sky
    starsRef.current = Array.from({ length: 10 }).map((_, i) => ({
      x: 260 + i * 210,
      y: 65 + ((i * 59) % 165),
      collected: false,
    }));

    const drawColoredPlane = (x: number, y: number, angle: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Colorful top wing
      ctx.fillStyle = planeMeta.planeTop;
      ctx.beginPath();
      ctx.moveTo(32, 0);
      ctx.lineTo(-24, -17);
      ctx.lineTo(-10, 0);
      ctx.closePath();
      ctx.fill();

      // Inner fold shadow
      ctx.fillStyle = planeMeta.planeMid;
      ctx.beginPath();
      ctx.moveTo(32, 0);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-18, 13);
      ctx.closePath();
      ctx.fill();

      // Lower wing
      ctx.fillStyle = planeMeta.planeBot;
      ctx.beginPath();
      ctx.moveTo(32, 0);
      ctx.lineTo(-18, 13);
      ctx.lineTo(-26, 20);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    };

    const tick = () => {
      distanceRef.current += 2.6;
      const dist = distanceRef.current;
      const pct = Math.min(100, Math.round((dist / TOTAL_DIST) * 100));
      setFlightProgress(pct);

      // Smooth gliding toward targetY (high-altitude ceiling 40 .. 250, well above ground!)
      prevYRef.current = planeYRef.current;
      planeYRef.current += (targetYRef.current - planeYRef.current) * 0.08;
      const vy = planeYRef.current - prevYRef.current;

      if (pct < 18) setFlightZone("🪟 Soaring Out Into the High Sky");
      else if (pct < 48) setFlightZone("🏙️ High Above City Skyscrapers");
      else if (pct < 74) setFlightZone("🌲 Gliding High Over the Forest");
      else setFlightZone(`🌊 Crossing the Moonlit Ocean to ${safeTo}`);

      // Vast high-altitude sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      if (pct < 48) {
        sky.addColorStop(0, "#0b132b");
        sky.addColorStop(0.55, "#312e81");
        sky.addColorStop(1, "#c2410c");
      } else if (pct < 74) {
        sky.addColorStop(0, "#090d1a");
        sky.addColorStop(0.6, "#1e293b");
        sky.addColorStop(1, "#065f46");
      } else {
        sky.addColorStop(0, "#090d1a");
        sky.addColorStop(0.6, "#1e1b4b");
        sky.addColorStop(1, "#0369a1");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // High-altitude stars & crescent moon
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      for (let i = 0; i < 32; i++) {
        const sx = ((i * 113 - dist * 0.25) % W + W) % W;
        const sy = (i * 43 + 16) % 210;
        ctx.fillRect(sx, sy, 2, 2);
      }
      ctx.fillStyle = "rgba(254, 240, 138, 0.85)";
      ctx.beginPath();
      ctx.arc(W - 95, 70, 22, 0, Math.PI * 2);
      ctx.fill();

      // Soft high-altitude clouds
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      for (let c = 0; c < 4; c++) {
        const cx = ((c * 240 + 140 - dist * 0.45) % (W + 180) + (W + 180)) % (W + 180) - 90;
        const cy = 90 + c * 42;
        ctx.beginPath();
        ctx.arc(cx, cy, 28, 0, Math.PI * 2);
        ctx.arc(cx + 26, cy - 8, 24, 0, Math.PI * 2);
        ctx.arc(cx + 50, cy, 25, 0, Math.PI * 2);
        ctx.fill();
      }

      // === DISTANT LANDSCAPES IN LOWER 28% (Creates deep high-altitude perspective) ===
      // 1. City Skyscrapers
      for (let b = 0; b < 16; b++) {
        const bx = 260 + b * 68 - dist;
        if (bx < -80 || bx > W + 40) continue;
        const bh = 60 + ((b * 37) % 85);
        const by = H - bh;
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(bx, by, 50, bh);
        ctx.fillStyle = "#fde047";
        for (let wy = by + 10; wy < H - 12; wy += 15) {
          for (let wx = bx + 8; wx < bx + 40; wx += 12) {
            if ((wx + wy + b) % 3 !== 0) ctx.fillRect(wx, wy, 5, 7);
          }
        }
      }

      // 2. Forest
      for (let t = 0; t < 20; t++) {
        const tx = 1150 + t * 48 - dist;
        if (tx < -60 || tx > W + 60) continue;
        const th = 52 + ((t * 23) % 58);
        ctx.fillStyle = t % 2 === 0 ? "#065f46" : "#047857";
        ctx.beginPath();
        ctx.moveTo(tx, H - th);
        ctx.lineTo(tx - 24, H);
        ctx.lineTo(tx + 24, H);
        ctx.closePath();
        ctx.fill();
      }

      // 3. Moonlit Ocean
      const oceanStart = Math.max(0, 1720 - dist);
      if (oceanStart < W) {
        ctx.fillStyle = "#0284c7";
        ctx.fillRect(oceanStart, H - 48, W - oceanStart, 48);
        ctx.strokeStyle = "rgba(186, 230, 253, 0.75)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let wx = oceanStart; wx <= W; wx += 18) {
          const wy = H - 44 + Math.sin((wx + dist * 0.7) * 0.06) * 4;
          if (wx === oceanStart) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      // Destination: Friend's hands
      const goalX = TOTAL_DIST - dist + 160;
      if (goalX < W + 70) {
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.roundRect(goalX - 55, H - 140, 110, 30, 15);
        ctx.fill();
        ctx.fillStyle = "#1c1917";
        ctx.font = "bold 12px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`For ${safeTo} 💛`, goalX, H - 121);
      }

      // Golden Stars
      const planeScreenX = 160;
      for (const st of starsRef.current) {
        if (st.collected) continue;
        const sx = st.x - dist + 160;
        if (sx < -30 || sx > W + 30) continue;

        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(sx, st.y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fffbeb";
        ctx.font = "bold 12px system-ui";
        ctx.textAlign = "center";
        ctx.fillText("★", sx, st.y + 4);

        if (Math.abs(sx - planeScreenX) < 34 && Math.abs(st.y - planeYRef.current) < 28) {
          st.collected = true;
          setStarsCollected((c) => c + 1);
        }
      }

      // Silky gliding ribbon trail
      trailRef.current.push({ x: planeScreenX - 18, y: planeYRef.current + 3 });
      for (let i = 0; i < trailRef.current.length; i++) {
        trailRef.current[i].x -= 2.6;
      }
      if (trailRef.current.length > 40) trailRef.current.shift();

      ctx.strokeStyle = "rgba(253, 224, 71, 0.65)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      trailRef.current.forEach((pt, idx) =>
        idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)
      );
      ctx.stroke();

      const angle = Math.max(-0.35, Math.min(0.35, vy * 0.08));
      drawColoredPlane(planeScreenX, planeYRef.current, angle);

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
  }, [stage, safeTo, theme]);

  // ArrowUp / ArrowDown / W / S smooth altitude control
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (stage !== "fly") return;
      if (e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        targetYRef.current = Math.max(42, targetYRef.current - 28);
      } else if (e.code === "ArrowDown" || e.code === "KeyS") {
        e.preventDefault();
        targetYRef.current = Math.min(265, targetYRef.current + 28);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage]);

  // Render Final Artistic Card WITH Cute Cartoon Animal!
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

    // Storybook watercolor blobs & sparkles
    ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
    ctx.beginPath();
    ctx.arc(190, 210, 140, 0, Math.PI * 2);
    ctx.arc(w - 180, h - 220, 170, 0, Math.PI * 2);
    ctx.fill();

    // Ornate scalloped/double border
    ctx.strokeStyle = meta.border;
    ctx.lineWidth = 10;
    ctx.strokeRect(46, 46, w - 92, h - 92);
    ctx.lineWidth = 2.5;
    ctx.strokeRect(66, 66, w - 132, h - 132);

    // Cute Cartoon Animal Mascot at top-center!
    drawCuteAnimal(ctx, animal, w / 2, 235);

    // Header
    ctx.fillStyle = meta.accent;
    ctx.textAlign = "center";
    ctx.font = "bold 28px Georgia, serif";
    ctx.fillText(`✈ SPECIAL DELIVERY FOR ${safeTo.toUpperCase()}`, w / 2, 370);

    // Message
    ctx.fillStyle = meta.text;
    ctx.font = "italic 42px Georgia, serif";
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

    let y = 465;
    for (const l of lines) {
      ctx.fillText(l, w / 2, y);
      y += 62;
    }

    ctx.fillStyle = meta.accent;
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText(`— With love, ${safeFrom}`, w / 2, Math.min(h - 165, y + 48));

    ctx.fillStyle = "#78716c";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText("Flown over city, forest & ocean • birthdaywishes365.com/plane", w / 2, h - 96);
  }, [stage, safeTo, safeFrom, safeMsg, theme, animal]);

  function handlePickRandomWish() {
    const all = WISH_CATEGORIES.flatMap((c) => c.wishes);
    const pick = all[Math.floor(Math.random() * all.length)];
    if (pick) setMessage(pick);
  }

  function handleStartPenWriting(e: React.FormEvent) {
    e.preventDefault();
    const encoded = encodePlanePayload({ to: safeTo, from: safeFrom, msg: safeMsg, theme, animal });
    setShareUrl(`${window.location.origin}/plane?p=${encoded}`);
    setFoldStep(0);
    setThrowPower(0);
    setStage("pen");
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
          animal,
        })}`
      : "https://birthdaywishes365.com/plane");

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    `✈️ I folded a colorful birthday paper plane for ${safeTo}! Guide it over the city, forest & ocean to unfold your card: ${currentUrl}`
  )}`;
  const twitterShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `✈️ I flew a colorful birthday paper plane high above the city, forest & ocean on BirthdayWishes365!`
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

  const activePlaneMeta = THEME_META[theme];

  return (
    <div className="party-sky overflow-hidden rounded-3xl border border-slate-800 text-slate-100 shadow-2xl">
      <StringLights />

      <div className="px-4 pb-10 pt-2 sm:px-8">
        {/* STEP 0: COMPOSE ON BLANK PAPER */}
        {stage === "compose" && (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleStartPenWriting}
              className="space-y-4 rounded-2xl bg-[#fdfbf7] p-6 text-stone-900 shadow-2xl lg:col-span-7"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
                  Step 1 • Compose Your Wish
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
                  rows={3}
                  required
                  maxLength={260}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a personal birthday message..."
                  className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 font-serif-editorial text-sm"
                />
              </div>

              <div>
                <span className="block text-xs font-bold text-stone-800">
                  Paper Plane Color &amp; Card Style
                </span>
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

              <div>
                <span className="block text-xs font-bold text-stone-800">
                  Cute Cartoon Mascot on Your Card
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(Object.keys(ANIMAL_LABELS) as AnimalMascot[]).map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setAnimal(a)}
                      className={`cursor-pointer rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                        animal === a
                          ? "border-amber-600 bg-amber-50 text-amber-900 ring-1 ring-amber-600"
                          : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      {ANIMAL_LABELS[a]}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 py-3.5 text-sm font-bold text-white shadow-lg transition hover:from-rose-500 hover:to-orange-500"
              >
                Pick Up the Pen &amp; Write ✒️
              </button>
            </form>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-amber-400/30 bg-white/10 p-6">
                <h2 className="font-serif-editorial text-2xl font-bold text-white">
                  You Control Every Step
                </h2>
                <ol className="mt-4 space-y-3 text-sm text-slate-200">
                  <li>
                    <strong>1. Pen Handwriting:</strong> Watch a fountain pen write your wish
                    letter-by-letter onto colored stationery.
                  </li>
                  <li>
                    <strong>2. Fold by Hand:</strong> Click 3 times to fold your colorful paper plane.
                  </li>
                  <li>
                    <strong>3. Throw Out the Window:</strong> Charge &amp; launch into the high sky.
                  </li>
                  <li>
                    <strong>4. Smooth High-Altitude Glide:</strong> Steer effortlessly high above{" "}
                    <strong>City Skyscrapers</strong>, <strong>Forests</strong>, and the{" "}
                    <strong>Moonlit Ocean</strong> to deliver your cute animal greeting card!
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: FOUNTAIN PEN HANDWRITING LETTER-BY-LETTER */}
        {stage === "pen" && (
          <div className="mx-auto max-w-xl space-y-5 rounded-2xl border border-amber-400/30 bg-slate-900/85 p-6 text-center shadow-2xl">
            <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
              Step 2 • Writing Your Wish With a Fountain Pen
            </span>
            <canvas
              ref={penCanvasRef}
              width={560}
              height={340}
              className="mx-auto block h-auto w-full rounded-xl border border-amber-400/30 shadow-xl"
            />
            {writtenCount >= fullLetter.length ? (
              <button
                type="button"
                onClick={() => setStage("fold")}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-stone-950 shadow-lg transition hover:from-amber-300 hover:to-orange-400"
              >
                Ink Dry! Fold Into a Colored Plane →
              </button>
            ) : (
              <p className="text-xs text-slate-300">Writing letter by letter...</p>
            )}
          </div>
        )}

        {/* STEP 2: INTERACTIVE 3-CLICK COLORED FOLDING */}
        {stage === "fold" && (
          <div className="mx-auto max-w-xl space-y-6 rounded-2xl border border-amber-400/30 bg-slate-900/80 p-6 text-center shadow-2xl">
            <div>
              <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                Step 3 • Fold by Hand ({foldStep}/3)
              </span>
              <h2 className="mt-2 font-serif-editorial text-2xl font-bold text-white">
                {foldStep === 0 && "Fold the left wing to the center"}
                {foldStep === 1 && "Now fold the right wing to the center"}
                {foldStep === 2 && "Crease into your colorful paper plane!"}
                {foldStep === 3 && "Your Colored Paper Plane is Ready!"}
              </h2>
            </div>

            <div className="mx-auto flex h-56 w-64 items-center justify-center">
              <svg viewBox="0 0 220 180" className="h-full w-full drop-shadow-xl">
                {foldStep === 0 && (
                  <g>
                    <rect x="35" y="15" width="150" height="150" rx="6" fill={activePlaneMeta.planeBot} />
                    <line
                      x1="110"
                      y1="15"
                      x2="110"
                      y2="165"
                      stroke="#ffffff"
                      strokeDasharray="4 4"
                    />
                  </g>
                )}
                {foldStep === 1 && (
                  <g>
                    <polygon points="110,15 185,15 185,165 35,165 35,85" fill={activePlaneMeta.planeBot} />
                    <polygon points="35,85 110,15 110,85" fill={activePlaneMeta.planeTop} />
                  </g>
                )}
                {foldStep === 2 && (
                  <g>
                    <polygon points="110,15 185,85 185,165 35,165 35,85" fill={activePlaneMeta.planeBot} />
                    <polygon points="35,85 110,15 110,85" fill={activePlaneMeta.planeTop} />
                    <polygon points="185,85 110,15 110,85" fill={activePlaneMeta.planeMid} />
                  </g>
                )}
                {foldStep === 3 && (
                  <g>
                    <polygon points="110,18 195,148 110,118" fill={activePlaneMeta.planeTop} />
                    <polygon points="110,18 25,148 110,118" fill={activePlaneMeta.planeBot} />
                    <polygon points="110,18 110,118 128,155" fill={activePlaneMeta.planeMid} />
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

        {/* STEP 3: THROW OUT THE WINDOW */}
        {stage === "window" && (
          <div className="mx-auto max-w-xl space-y-5 rounded-2xl border border-amber-400/30 bg-slate-900/80 p-6 text-center shadow-2xl">
            <span className="rounded-full bg-sky-400/20 px-3 py-1 text-xs font-bold text-sky-300">
              Step 4 • Launch High Into the Sky
            </span>
            <h2 className="font-serif-editorial text-2xl font-bold text-white">
              Hold &amp; Release to Throw Out the Window!
            </h2>

            <div className="relative mx-auto flex h-48 w-64 items-center justify-center overflow-hidden rounded-2xl border-4 border-amber-800 bg-gradient-to-b from-[#0b132b] to-[#312e81]">
              <div className="absolute inset-y-0 left-0 w-7 bg-rose-800/90" />
              <div className="absolute inset-y-0 right-0 w-7 bg-rose-800/90" />
              <span
                className="text-5xl transition-transform"
                style={{ transform: `translateX(${-throwPower * 0.2}px) rotate(-14deg)` }}
              >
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

        {/* STEP 4: SMOOTH HIGH-ALTITUDE GLIDING */}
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
              width={760}
              height={460}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const py = ((e.clientY - rect.top) / rect.height) * 460;
                targetYRef.current = Math.max(40, Math.min(265, py));
              }}
              onTouchMove={(e) => {
                const touch = e.touches[0];
                if (!touch) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const py = ((touch.clientY - rect.top) / rect.height) * 460;
                targetYRef.current = Math.max(40, Math.min(265, py));
              }}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                if (!touch) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const py = ((touch.clientY - rect.top) / rect.height) * 460;
                targetYRef.current = Math.max(40, Math.min(265, py));
              }}
              className="mx-auto block h-auto w-full cursor-ns-resize touch-none select-none rounded-2xl border-2 border-amber-400/40 shadow-2xl"
            />
            <p className="text-xs text-slate-300">
              <strong>Move your mouse or slide your finger up/down</strong> (or use{" "}
              <strong>↑ / ↓ Arrow keys</strong>) to glide freely high in the sky!
            </p>
          </div>
        )}

        {/* STEP 5: LANDED IN FRIEND'S HANDS */}
        {stage === "landed" && (
          <div className="mx-auto max-w-lg space-y-5 rounded-2xl border border-amber-400/40 bg-slate-900/90 p-8 text-center shadow-2xl">
            <p className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
              Special Delivery Arrived!
            </p>
            <h2 className="font-serif-editorial text-3xl font-bold text-white">
              The Paper Plane Landed in {safeTo}&apos;s Hands!
            </h2>
            <p className="text-sm text-slate-300">
              You glided high above the city, forest, and ocean and collected{" "}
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

        {/* STEP 6: UNFOLDED ARTISTIC CARD WITH CUTE ANIMAL + SOCIAL SHARE */}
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
