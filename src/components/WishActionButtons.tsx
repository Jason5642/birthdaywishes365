"use client";

import { useState } from "react";
import { WishCardModal } from "./WishCardModal";

export function WishActionButtons() {
  const [copied, setCopied] = useState(false);
  const [cardData, setCardData] = useState<{ text: string; category: string } | null>(null);

  function readFromRow(el: HTMLButtonElement): { text: string; category: string } {
    const li = el.closest("li");
    const section = el.closest("section");
    const text = li?.querySelector("p")?.textContent?.trim() ?? "";
    const category = section?.getAttribute("data-category-title") ?? "Birthday Wishes";
    return { text, category };
  }

  async function handleCopy(e: React.MouseEvent<HTMLButtonElement>) {
    const { text } = readFromRow(e.currentTarget);
    if (!text) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  function handleOpenCard(e: React.MouseEvent<HTMLButtonElement>) {
    const data = readFromRow(e.currentTarget);
    if (data.text) setCardData(data);
  }

  return (
    <>
      <div className="wa">
        <button type="button" onClick={handleOpenCard} aria-label="Card" className="wc">
          🎨
        </button>
        <button type="button" onClick={handleCopy} className={copied ? "wb ok" : "wb"}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {cardData && (
        <WishCardModal
          text={cardData.text}
          categoryTitle={cardData.category}
          onClose={() => setCardData(null)}
        />
      )}
    </>
  );
}
