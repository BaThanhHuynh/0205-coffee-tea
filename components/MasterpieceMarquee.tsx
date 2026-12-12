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
  { text: "Tất Cả", className: "text-[#000000]" },
  { text: "Tạo Nên", className: "text-[#000000] inline-block translate-y-1" },
  { text: "Một", className: "text-[#000000]" },
  { text: "Kiệt Tác", className: "text-[#000000] inline-block -translate-y-1" },
  { text: "Dành Riêng", className: "text-[#000000]" },
  { text: "Cho Bạn", className: "text-[#000000] inline-block translate-y-1" },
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
      className={`relative z-20 overflow-hidden bg-[#F4EFE6] select-none pointer-events-none ${isLarge ? "py-10 sm:py-14 lg:py-16" : "py-7 sm:py-9"
        }`}
    >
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
                className={`flex items-center whitespace-nowrap ${isLarge ? "px-10 sm:px-16 md:px-20" : "px-8 sm:px-14"
                  }`}
              >
                <p
                  className={`font-sans font-extrabold leading-[1.05] tracking-[-0.03em] flex items-baseline ${isLarge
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
