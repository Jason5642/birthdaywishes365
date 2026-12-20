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
          title="Save as Artistic Card"
          aria-label="Create artistic card image"
          className="flex cursor-pointer items-center justify-center rounded-md border border-orange-200 bg-orange-50 px-2 py-1.5 text-xs font-medium text-orange-800 transition-colors hover:bg-orange-100"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-3.5 w-3.5"
          >
            <path
              fillRule="evenodd"
              d="M1 5.25A2.25 2.25 0 0 1 3.25 3h13.5A2.25 2.25 0 0 1 19 5.25v9.5A2.25 2.25 0 0 1 16.75 17H3.25A2.25 2.25 0 0 1 1 14.75v-9.5Zm1.5 5.81v3.69c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75v-2.69l-2.22-2.219a.75.75 0 0 0-1.06 0l-1.91 1.909.47.47a.75.75 0 1 1-1.06 1.06L6.53 8.091a.75.75 0 0 0-1.06 0l-2.97 2.97ZM12 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
              clipRule="evenodd"
            />
          </svg>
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

