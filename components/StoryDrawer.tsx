"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  X,
} from "lucide-react";
import {
  SceneryLandmark,
  TAY_NINH_PLACES,
  TRA_VINH_PLACES,
} from "@/data/storyChapters";

export type DrawerItem = SceneryLandmark;

export interface StoryDrawerProps {
  item: DrawerItem | null;
  onClose: () => void;
  onSelectItem: (item: DrawerItem) => void;
  onNavigateTarget: (href: string) => void;
}

export default function StoryDrawer({
  item,
  onClose,
  onSelectItem,
  onNavigateTarget,
}: StoryDrawerProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  const isLandmark = Boolean(item && item.imageUrl);
  const siblingList = item
    ? item.region === "tay-ninh"
      ? TAY_NINH_PLACES
      : TRA_VINH_PLACES
    : null;
  const currentIdx =
    siblingList && item
      ? siblingList.findIndex((p) => p.id === item.id)
      : -1;

  const handleStepLandmark = (delta: number) => {
    if (!siblingList || currentIdx < 0) return;
    const nextIdx =
      (currentIdx + delta + siblingList.length) % siblingList.length;
    onSelectItem(siblingList[nextIdx]);
  };

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Subtle parchment-tinted backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#1C100A]/24 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Editorial Side Drawer */}
          <motion.aside
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            initial={{ x: "100%", opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.6 }}
            transition={{
              type: "spring",
              stiffness: 290,
              damping: 32,
              mass: 0.9,
            }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[460px] bg-[#F3EBDD]/95 backdrop-blur-md border-l border-[rgba(28,16,10,0.1)] shadow-[-16px_0_48px_rgba(28,16,10,0.1)] flex flex-col overflow-y-auto"
          >
            {/* Top Header Bar */}
            <div className="flex items-center justify-between px-7 pt-6 pb-4 border-b border-[rgba(28,16,10,0.08)]">
              <div className="flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#9E3228]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#594234] font-medium">
                  {item.chapterBadge}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng thông tin"
                className="w-9 h-9 rounded-full border border-[rgba(28,16,10,0.12)] flex items-center justify-center text-[#1C100A] hover:bg-[#1C100A] hover:text-[#FAF7F2] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>

            {/* Body Content */}
            <div className="flex-1 px-7 py-6 flex flex-col gap-6">
              {/* Landmark Photograph + Inline Gallery Switcher when viewing Tây Ninh / Trà Vinh places */}
              {item && isLandmark && (
                <div className="space-y-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[rgba(28,16,10,0.1)] bg-[#DDD0BC]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover sepia-[0.05] contrast-[0.98]"
                    />
                  </div>
                  {siblingList && siblingList.length > 1 && (
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleStepLandmark(-1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(28,16,10,0.14)] px-3 py-1.5 text-xs text-[#1C100A] hover:bg-[#1C100A] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.3} />
                        <span>Địa điểm trước</span>
                      </button>
                      <span className="text-xs tracking-[0.18em] text-[#594234] tabular-nums">
                        0{currentIdx + 1} / 0{siblingList.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleStepLandmark(1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(28,16,10,0.14)] px-3 py-1.5 text-xs text-[#1C100A] hover:bg-[#1C100A] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                      >
                        <span>Địa điểm tiếp</span>
                        <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.3} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#855326]">
                  <Compass className="w-3.5 h-3.5" strokeWidth={1.25} />
                  <span>{item.coordinates}</span>
                </div>

                <h2
                  id="drawer-title"
                  className="font-editorial font-bold text-3xl sm:text-4xl leading-[1.15] text-[#1C100A] italic"
                >
                  {item.title}
                </h2>

                <div className="flex items-start gap-2 pt-1 text-xs text-[#594234]">
                  <MapPin
                    className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#4B664C]"
                    strokeWidth={1.25}
                  />
                  <span>{item.originMeta}</span>
                </div>
              </div>

              <p className="text-base leading-[1.75] text-[#1C100A]/85 font-light">
                {item.story}
              </p>

              {/* Hairline Spec Grid */}
              <div className="border-t border-b border-[rgba(28,16,10,0.1)] py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#594234] mb-4">
                  Thông Tin Địa Danh &amp; Cảm Hứng
                </p>
                <div className="grid grid-cols-2 gap-x-5 gap-y-4">
                  {item.specs.map((spec) => (
                    <div key={spec.label} className="space-y-1">
                      <dt className="text-xs text-[#594234]">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#1C100A]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasting Notes Bars */}
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#594234]">
                  Sắc Độ Cảm Xúc &amp; Hương Vị
                </p>
                <div className="space-y-3.5">
                  {item.tastingNotes.map((note, idx) => (
                    <div key={note.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[#1C100A]">
                        <span>{note.label}</span>
                        <span className="text-[#594234] tabular-nums">
                          {note.value}%
                        </span>
                      </div>
                      <div className="h-[3px] w-full rounded-full bg-[#1C100A]/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${note.value}%` }}
                          transition={{
                            duration: 0.7,
                            delay: 0.1 + idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full ${
                            idx === 0
                              ? "bg-[#986231]"
                              : idx === 1
                              ? "bg-[#4B664C]"
                              : "bg-[#1C100A]/75"
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="px-7 py-6 border-t border-[rgba(28,16,10,0.08)] bg-[#EADFCB]/65">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateTarget(item.ctaHref);
                }}
                className="w-full flex items-center justify-between rounded-full bg-[#1C100A] text-[#FAF7F2] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#2C1B12] transition-colors duration-200 cursor-pointer"
              >
                <span>{item.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
