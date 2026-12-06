"use client";

import React from "react";

export interface MarqueeSegment {
  text: string;
  className: string;
}

export interface MasterpieceMarqueeProps {
  segments?: MarqueeSegment[];
  durationSeconds?: number;
  ariaLabel?: string;
  size?: "default" | "large";
}

const DEFAULT_SEGMENTS: MarqueeSegment[] = [
  { text: "Tất cả", className: "text-[#1D120C]" },
  { text: "tạo nên", className: "text-[#D4500A] inline-block translate-y-1" },
  { text: "một", className: "text-[#1D120C]" },
  { text: "kiệt tác", className: "text-[#B57F4A] inline-block -translate-y-1" },
  { text: "dành riêng", className: "text-[#1D120C]" },
  { text: "cho bạn", className: "text-[#D4500A] inline-block translate-y-1" },
];

const PHRASES = [0, 1, 2, 3];

export default function MasterpieceMarquee({
  segments = DEFAULT_SEGMENTS,
  durationSeconds,
  ariaLabel = "Thông điệp nghệ nhân 0205",
  size = "default",
}: MasterpieceMarqueeProps) {
  const isLarge = size === "large";

  return (
    <section
      aria-label={ariaLabel}
      className={`relative z-20 overflow-hidden bg-[#F4EFE6] border-t border-b border-[rgba(36,22,15,0.08)] select-none pointer-events-none ${
        isLarge ? "py-16 sm:py-24 lg:py-28" : "py-10 sm:py-14"
      }`}
    >
      {/* Subtle warm side fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10"
        style={{
          background:
            "linear-gradient(to right, #F4EFE6 0%, rgba(244,239,230,0) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10"
        style={{
          background:
            "linear-gradient(to left, #F4EFE6 0%, rgba(244,239,230,0) 100%)",
        }}
      />

      <div
        className="animate-marquee-rtl items-center"
        style={
          durationSeconds
            ? { animationDuration: `${durationSeconds}s` }
            : undefined
        }
      >
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1}
            className="flex items-center shrink-0"
          >
            {PHRASES.map((idx) => (
              <div
                key={`${trackIdx}-${idx}`}
                className={`flex items-center whitespace-nowrap ${
                  isLarge ? "px-10 sm:px-16 md:px-20" : "px-8 sm:px-14"
                }`}
              >
                <p
                  className={`font-sans font-extrabold leading-[1.05] tracking-[-0.03em] flex items-baseline ${
                    isLarge
                      ? "text-6xl sm:text-8xl md:text-[116px] lg:text-[148px] xl:text-[168px] gap-4 sm:gap-6"
                      : "text-5xl sm:text-7xl md:text-[88px] lg:text-[108px] gap-3 sm:gap-4"
                  }`}
                >
                  {segments.map((seg, segIdx) => (
                    <span key={segIdx} className={seg.className}>
                      {seg.text}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
