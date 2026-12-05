"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { ChapterId, SceneryLandmark } from "@/data/storyChapters";

export interface InlineLandmarkCarouselProps {
  regionLabel: string;
  places: SceneryLandmark[];
  selectedLandmarkId: string | null;
  onSelectLandmark: (landmark: SceneryLandmark) => void;
}

export function InlineLandmarkCarousel({
  regionLabel,
  places,
  selectedLandmarkId,
  onSelectLandmark,
}: InlineLandmarkCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = places[index] ?? places[0];
  const isSelected = selectedLandmarkId === current.id;

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + places.length) % places.length);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % places.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full max-w-[320px] rounded-2xl bg-[#F3EBDD]/92 backdrop-blur-md border p-2.5 shadow-[0_12px_34px_rgba(28,16,10,0.09)] transition-colors duration-300 ${
        isSelected
          ? "border-[#986231] ring-2 ring-[#986231]/22"
          : "border-[rgba(28,16,10,0.12)] hover:border-[#986231]/65"
      }`}
    >
      {/* 16:10 / 4:3 Landmark Photograph Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#DDD0BC]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.button
            key={current.id}
            type="button"
            onClick={() => onSelectLandmark(current)}
            initial={{ opacity: 0, x: direction * 20, scale: 1.03 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -20, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`Xem chi tiết ${current.title}`}
            className="group relative block w-full h-full cursor-pointer focus:outline-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.imageUrl}
              alt={current.title}
              className="w-full h-full object-cover sepia-[0.06] contrast-[0.98] saturate-[0.94] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C100A]/48 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#F3EBDD]/92 backdrop-blur-xs px-2.5 py-0.5 text-[11px] uppercase tracking-[0.14em] text-[#1C100A] font-medium">
              <MapPin className="w-2.5 h-2.5 text-[#9E3228]" strokeWidth={1.5} />
              <span>{regionLabel}</span>
            </span>

            <span className="absolute top-2.5 right-2.5 rounded-full bg-[#1C100A]/75 backdrop-blur-xs px-2 py-0.5 text-[11px] tracking-[0.14em] text-[#FAF7F2] tabular-nums">
              0{index + 1} / 0{places.length}
            </span>

            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#F3EBDD]/94 px-2.5 py-0.5 text-[11px] uppercase tracking-[0.12em] text-[#1C100A] opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Chi tiết</span>
              <ArrowUpRight className="w-2.5 h-2.5" strokeWidth={1.5} />
            </span>
          </motion.button>
        </AnimatePresence>
      </div>

      {/* Caption & Left/Right Arrow Controls */}
      <div className="pt-2.5 px-1 space-y-2">
        <button
          type="button"
          onClick={() => onSelectLandmark(current)}
          className="w-full text-left group cursor-pointer focus:outline-none"
        >
          <p className="font-editorial font-bold italic text-xl leading-snug text-[#1C100A] group-hover:text-[#9E3228] transition-colors line-clamp-1">
            {current.title}
          </p>
          <p className="text-xs text-[#594234] font-light line-clamp-1 mt-0.5">
            {current.subtitle}
          </p>
        </button>

        <div className="flex items-center justify-between pt-1.5 border-t border-[rgba(28,16,10,0.09)]">
          <div className="flex items-center gap-1.5">
            {places.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setDirection(idx > index ? 1 : -1);
                  setIndex(idx);
                }}
                aria-label={`Chọn ảnh ${idx + 1}: ${p.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === index
                    ? "w-4 bg-[#9E3228]"
                    : "w-1.5 bg-[#594234]/35 hover:bg-[#1C100A]/65"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Ảnh trước của ${regionLabel}`}
              className="w-7 h-7 rounded-full border border-[rgba(28,16,10,0.14)] bg-[#EADFCB]/75 flex items-center justify-center text-[#1C100A] hover:bg-[#1C100A] hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Ảnh tiếp theo của ${regionLabel}`}
              className="w-7 h-7 rounded-full border border-[rgba(28,16,10,0.14)] bg-[#EADFCB]/75 flex items-center justify-center text-[#1C100A] hover:bg-[#1C100A] hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export interface SurroundingSceneryProps {
  activeChapterId: ChapterId;
  exploreMode: boolean;
}

export default function SurroundingScenery({
  activeChapterId,
  exploreMode,
}: SurroundingSceneryProps) {
  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        fill="none"
      >
        <path
          d="M 180 610 C 420 695, 595 695, 720 665 C 845 635, 1020 695, 1260 610"
          stroke="#594234"
          strokeWidth="1.1"
          strokeDasharray="5 6"
          opacity={exploreMode || activeChapterId === "story-0205" ? 0.16 : 0.08}
          className="transition-opacity duration-700"
        />
      </svg>
    </div>
  );
}
