"use client";

import React from "react";

export function StarburstShape({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M50 2 L61 20 L82 11 L78 32 L98 39 L84 55 L95 74 L74 77 L71 98 L53 86 L35 97 L31 76 L10 75 L20 56 L5 41 L24 32 L19 11 L39 20 Z"
      />
    </svg>
  );
}

export function ScallopShape({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M50 4 C60 4 64 13 73 16 C82 19 88 26 88 36 C88 45 96 50 94 60 C92 69 83 72 80 81 C77 90 67 93 58 90 C50 87 42 94 34 90 C25 86 21 77 14 72 C7 67 6 56 10 47 C14 38 9 28 16 21 C23 14 33 16 40 10 C44 6 47 4 50 4 Z"
      />
    </svg>
  );
}

export function ShieldShape({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M50 4 L88 18 V48 C88 72 70 89 50 96 C30 89 12 72 12 48 V18 Z"
      />
    </svg>
  );
}

export function DiamondSquircle({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect
        x="16"
        y="16"
        width="68"
        height="68"
        rx="22"
        transform="rotate(45 50 50)"
        fill="currentColor"
      />
    </svg>
  );
}
