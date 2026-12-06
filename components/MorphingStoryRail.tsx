"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { interpolate } from "flubber";
import { STORY_CHAPTERS } from "@/data/storyChapters";

export interface MorphingStoryRailProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
}

// 5 custom single-contour closed SVG paths (48x48) matching the 5 chapters
const CHAPTER_SVG_PATHS: string[] = [
  // 1. Heart Emblem (0205 + Trái tim)
  "M24 39 C15 32 8 25 8 17 C8 11.5 12.5 8 17.5 8 C20.8 8 22.8 10 24 12.5 C25.2 10 27.2 8 30.5 8 C35.5 8 40 11.5 40 17 C40 25 33 32 24 39 Z",
  // 2. Two Places, One Piece • Where Our Story Begins
  "M8 24 C8 15 15 8 24 8 C33 8 40 15 40 24 C40 33 33 40 24 40 C15 40 8 33 8 24 Z",
  // 3. Núi Bà Đen Peak Silhouette (Tây Ninh)
  "M6 37 L24 9 L42 37 C36 39 12 39 6 37 Z",
  // 4. Chùa Khmer Roof & Lotus Pond Silhouette (Trà Vinh)
  "M24 7 L31 19 L39 27 L34 27 L34 38 L14 38 L14 27 L9 27 L17 19 Z",
  // 5. Traditional Phin Filter Silhouette (Phin Menu)
  "M10 15 L38 15 L36 19 L34 19 L32 34 L16 34 L14 19 L12 19 Z",
];

const CHAPTER_ACCENT_DETAILS: (string | null)[] = [
  "M12 21 Q24 26 36 21",
  "M13 24 Q24 17 35 24 M13 24 Q24 31 35 24",
  "M14 26 Q24 31 34 26 M24 9 L24 14",
  "M10 41 Q24 43 38 41 M24 7 L24 12",
  "M9 36 L39 36 M24 34 L24 40",
];

export default function MorphingStoryRail({
  scrollProgressRef,
  activeChapterIndex,
  onSelectChapter,
}: MorphingStoryRailProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const interpolators = useMemo(() => {
    const list: Array<(t: number) => string> = [];
    for (let i = 0; i < CHAPTER_SVG_PATHS.length - 1; i++) {
      try {
        list.push(
          interpolate(CHAPTER_SVG_PATHS[i], CHAPTER_SVG_PATHS[i + 1], {
            maxSegmentLength: 2,
          })
        );
      } catch {
        list.push((t: number) =>
          t < 0.5 ? CHAPTER_SVG_PATHS[i] : CHAPTER_SVG_PATHS[i + 1]
        );
      }
    }
    return list;
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastProgress = -1;

    const tick = () => {
      const raw = Math.max(0, Math.min(1, scrollProgressRef.current));
      if (Math.abs(raw - lastProgress) > 0.0004) {
        lastProgress = raw;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleY(${raw.toFixed(4)})`;
        }

        if (pathRef.current) {
          const maxIdx = CHAPTER_SVG_PATHS.length - 1;
          const scaled = raw * maxIdx;
          const segIndex = Math.min(maxIdx - 1, Math.floor(scaled));
          const localT = Math.max(0, Math.min(1, scaled - segIndex));
          const interp = interpolators[segIndex];
          if (interp) {
            pathRef.current.setAttribute("d", interp(localT));
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [interpolators, scrollProgressRef]);

  const activeChapter = STORY_CHAPTERS[activeChapterIndex] ?? STORY_CHAPTERS[0];
  const activeDetailPath = CHAPTER_ACCENT_DETAILS[activeChapterIndex] ?? null;
  const isOverDarkHero = activeChapterIndex === 0;

  return (
    <aside
      aria-label="Tiến trình câu chuyện"
      className="fixed left-5 xl:left-9 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-5"
    >
      <div className="relative flex flex-col items-center gap-1.5">
        <div className="w-11 h-11 rounded-full bg-[#FAF7F2]/90 backdrop-blur-sm border border-[rgba(36,22,15,0.08)] flex items-center justify-center shadow-[0_4px_20px_rgba(36,22,15,0.04)]">
          <svg
            viewBox="0 0 48 48"
            className="w-6 h-6 overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d={CHAPTER_SVG_PATHS[0]}
              stroke="#24160F"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {activeDetailPath && (
              <path
                d={activeDetailPath}
                stroke="#B57F4A"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-opacity duration-300"
              />
            )}
          </svg>
        </div>
        <span
          className={`text-xs tracking-[0.18em] uppercase font-medium transition-colors duration-300 ${
            isOverDarkHero ? "text-[#FAF7F2]/85" : "text-[#6E5647]"
          }`}
        >
          {activeChapter.indexLabel} / 05
        </span>
      </div>

      <div className="relative flex flex-col items-center justify-between h-44 py-1">
        <div
          className={`absolute top-1 bottom-1 w-px transition-colors duration-300 ${
            isOverDarkHero ? "bg-[#FAF7F2]/25" : "bg-[#24160F]/10"
          }`}
        />
        <div
          ref={progressBarRef}
          className={`absolute top-1 bottom-1 w-px origin-top transition-colors duration-300 ${
            isOverDarkHero ? "bg-[#E5B887]" : "bg-[#B57F4A]"
          }`}
          style={{ transform: "scaleY(0)" }}
        />

        {STORY_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeChapterIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelectChapter(idx)}
              aria-label={`Đi tới chương ${chapter.indexLabel}: ${chapter.title}`}
              className="group relative z-10 flex items-center justify-center w-6 h-6 focus:outline-none"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? isOverDarkHero
                      ? "w-2 h-2 bg-[#E5B887] ring-4 ring-[#E5B887]/25"
                      : "w-2 h-2 bg-[#9E3228] ring-4 ring-[#9E3228]/15"
                    : isOverDarkHero
                      ? "w-1.5 h-1.5 bg-[#FAF7F2]/50 group-hover:bg-[#FAF7F2] group-hover:scale-125"
                      : "w-1.5 h-1.5 bg-[#6E5647]/40 group-hover:bg-[#24160F] group-hover:scale-125"
                }`}
              />
              <span className="pointer-events-none absolute left-7 whitespace-nowrap rounded-full bg-[#FAF7F2]/95 border border-[rgba(36,22,15,0.08)] px-3 py-1 text-xs tracking-[0.16em] uppercase text-[#24160F] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-sm">
                {chapter.indexLabel} · {chapter.title}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
