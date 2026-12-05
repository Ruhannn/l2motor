"use client";

import type { MouseEvent } from "react";
import { useState } from "react";

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={`size-4.5 ${filled ?? " fill-[#1f6c9f]"}`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
      />
    </svg>
  );
}

export function FavoriteButton({
  carId,
  initialFavorite = false,
  className = "",
}: {
  carId: string;
  initialFavorite?: boolean;
  className?: string;
}) {
  const [favorite, setFavorite] = useState(initialFavorite);

  async function toggleFavorite(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();

    if (favorite) {
      await fetch(`/api/favorites/${carId}`, { method: "DELETE" });
    } else {
      await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ carId }),
      });
    }

    setFavorite(!favorite);
  }

  return (
    <button
      type="button"
      onClick={toggleFavorite}
      className={`grid size-9.5 place-items-center rounded-full border border-black/10 transition hover:scale-105 ${
        favorite ? "bg-[#e1f3fe] text-[#1f6c9f]" : "bg-white/90 text-ink hover:bg-white"
      } ${className}`}
    >
      <HeartIcon filled={favorite} />
    </button>
  );
}
