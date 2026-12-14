"use client";

import { useId } from "react";

type Props = { size?: number };

export function BrandMark({ size = 36 }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14B8A6" />
          <stop offset="1" stopColor="#115E59" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${id})`} />
      <path d="M16 30 h32 l-3 18 a6 6 0 0 1 -6 5 h-14 a6 6 0 0 1 -6 -5 z" fill="#fff" />
      <rect x="13" y="26" width="38" height="7" rx="3.5" fill="#CCFBF1" />
      <circle cx="32" cy="15" r="7" fill="#FBBF24" />
      <path d="M32 11.5 v7" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
