"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import { WishCardModal } from "./WishCardModal";

interface WishActionButtonsProps {
  text: string;
  categoryTitle: string;
}

export function WishActionButtons({ text, categoryTitle }: WishActionButtonsProps) {
  const [openCard, setOpenCard] = useState(false);

  return (
    <>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => setOpenCard(true)}
          aria-label="Create card image"
          className="cursor-pointer rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-xs font-medium text-orange-800 transition-colors hover:bg-orange-100"
        >
          Card
        </button>
        <CopyButton text={text} />
      </div>

      {openCard && (
        <WishCardModal
          text={text}
          categoryTitle={categoryTitle}
          onClose={() => setOpenCard(false)}
        />
      )}
    </>
  );
}

