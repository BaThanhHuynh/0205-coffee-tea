"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PHIN_MENU, PhinMenuItem, TEA_MENU } from "@/data/storyChapters";

interface StudioDrinkEntry {
  region: string;
  shortName: string;
  item: PhinMenuItem;
  bannerImage: string;
  bannerAlt: string;
  spotlightPosition: string;
}

const STUDIO_DRINKS: StudioDrinkEntry[] = [
  {
    region: "Đặc trưng",
    shortName: "Phindi Hạnh Nhân",
    item: PHIN_MENU[4], // phin-den-duong-nau
    bannerImage: "/assets/images/menu/banner-phindi-hanh-nhan.webp",
    bannerAlt:
      "Phindi Hạnh Nhân 0205 — Cà phê đậm đà, hạnh nhân béo ngậy, sữa tươi mát lạnh",
    spotlightPosition: "49% 52%",
  },
  {
    region: "Nguyên Bản",
    shortName: "Phin Đen",
    item: PHIN_MENU[3], // phin-den-khong-duong
    bannerImage: "/assets/images/menu/banner-phin-den.webp",
    bannerAlt:
      "Đặc trưng Đen 0205 — Pha phin truyền thống, 100% Robusta đậm đà, mát lạnh sảng khoái",
    spotlightPosition: "40% 52%",
  },
  {
    region: "Đặc trưng",
    shortName: "Phin Đen Sữa",
    item: PHIN_MENU[0], // phin-sua-da
    bannerImage: "/assets/images/menu/banner-phin-den-sua.webp",
    bannerAlt:
      "Phin Sữa — Đặc trưng Đen Sữa 0205 đậm đà, béo ngậy, thơm lừng",
    spotlightPosition: "50% 52%",
  },
  {
    region: "Trà Lạnh",
    shortName: "Trà Sen Vàng Kem Muối",
    item: TEA_MENU[1], // tra-sen-vang-kem-muoi
    bannerImage: "/assets/images/menu/banner-tra-sen-vang.webp",
    bannerAlt:
      "Trà Sen Vàng Kem Muối 0205 — Trà ô long ủ lạnh, hạt sen vàng bùi thanh, kem muối đánh tay",
    spotlightPosition: "50% 52%",
  },
  {
    region: "Trà Lạnh",
    shortName: "Lục Trà Mãng Cầu",
    item: TEA_MENU[3], // luc-tra-mang-cau
    bannerImage: "/assets/images/menu/banner-luc-tra-mang-cau.webp",
    bannerAlt:
      "Lục Trà Mãng Cầu 0205 — Lục trà xanh ủ lạnh, mãng cầu xiêm tươi giã tay, đường phèn thanh mát",
    spotlightPosition: "50% 52%",
  },
  {
    region: "Trà nóng",
    shortName: "Trà Bạc Hà Mật Ong",
    item: TEA_MENU[5], // tra-bac-ha-mat-ong
    bannerImage: "/assets/images/menu/banner-tra-bac-ha-mat-ong.webp",
    bannerAlt:
      "Trà Bạc Hà Mật Ong 0205 — Lá bạc hà tươi hãm nóng, mật ong rừng thanh dịu",
    spotlightPosition: "50% 54%",
  },
  {
    region: "Trà nóng",
    shortName: "Trà Lê Đường Phèn & Kỷ Tử",
    item: TEA_MENU[7], // tra-le-duong-phen-ky-tu
    bannerImage: "/assets/images/menu/menu-tra-le-duong-phen-ky-tu.webp",
    bannerAlt:
      "Trà Lê Đường Phèn & Kỷ Tử 0205 — Lê tươi hầm chậm, đường phèn thanh dịu, kỷ tử đỏ dưỡng lành",
    spotlightPosition: "50% 58%",
  },
];

export default function StudioDrinkShowcase() {
  const [activeIdx, setActiveIdx] = useState(2); // Default: Phin Đen Sữa (Phin Sữa Đá)
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Preload all showcase banner photos for instant crossfade transitions
  useEffect(() => {
    STUDIO_DRINKS.forEach((entry) => {
      const img = new window.Image();
      img.src = entry.bannerImage;
    });
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STUDIO_DRINKS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const current = STUDIO_DRINKS[activeIdx];

  return (
    <section
      aria-label="Studio ảnh món nước nổi bật 0205"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative w-full min-h-[520px] sm:min-h-[580px] lg:h-[calc(100svh-64px)] lg:min-h-[520px] lg:max-h-[720px] scroll-mt-[64px] flex items-center overflow-hidden select-none"
    >
      {/* Full-Section Crisp Background Image (no blur, no gradient overlay) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={`bg-${current.bannerImage}`}
            src={current.bannerImage}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.72,
              ease: [0.25, 0.2, 0.75, 0.8],
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
      </div>

      {/* Main Studio Stage Content */}
      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 py-8 sm:py-10 lg:py-8 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-6 xl:gap-10 items-center">
        {/* LEFT: Restored Large 2-Line Studio Heading */}
        <div className="lg:self-start lg:pt-4 flex flex-col justify-between gap-6">
          <div className="text-left">
            <h2 className="font-sans font-extrabold uppercase tracking-[0.03em] text-4xl sm:text-5xl lg:text-[38px] xl:text-[48px] leading-[1.22] text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.65)]">
              <span className="block">MÓN NƯỚC</span>
              <span className="block mt-0.5">NỔI BẬT</span>
            </h2>
          </div>
        </div>

        {/* CENTER: Larger Centered Continuously Rotating Spotlight Circle */}
        <div className="relative flex items-center justify-center lg:justify-self-center">
          <motion.div
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 24, ease: "linear", repeat: Infinity }}
            className="relative z-10 w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] lg:w-[380px] lg:h-[380px] xl:w-[460px] xl:h-[460px] shrink-0 aspect-square rounded-full overflow-hidden shadow-[0_26px_65px_rgba(36,22,15,0.32)] bg-[#E6D6BC]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={`spot-${current.item.id}`}
                src={current.bannerImage}
                alt={current.bannerAlt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.72,
                  ease: [0.25, 0.2, 0.75, 0.8],
                }}
                style={{ objectPosition: current.spotlightPosition }}
                className="absolute inset-0 w-full h-full object-cover scale-[1.18] select-none pointer-events-none"
              />
            </AnimatePresence>
          </motion.div>
        </div>

        {/* RIGHT: Desktop 7-Drink List + Mobile Active Title & Pagination Dots */}
        <div className="lg:self-center flex flex-col justify-center">
          {/* Mobile / Tablet Compact Carousel Label + Dots */}
          <div
            aria-live="polite"
            className="lg:hidden flex flex-col items-center text-center pt-1 pb-2"
          >
            <motion.div
              key={`mobile-label-${current.item.id}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="block text-xs sm:text-[13px] italic tracking-[0.08em] font-semibold text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
                / {current.region}
              </span>
              <span className="mt-0.5 relative inline-block font-sans font-extrabold text-xl sm:text-2xl pb-1.5 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                {current.shortName}
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-0 right-0 bottom-0 h-[3px] bg-[#D4500A] origin-left"
                />
              </span>
            </motion.div>

            <div
              role="group"
              aria-label="Chọn món nước nổi bật trong studio"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setActiveIdx((prev) => (prev + 1) % STUDIO_DRINKS.length);
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setActiveIdx(
                    (prev) =>
                      (prev - 1 + STUDIO_DRINKS.length) % STUDIO_DRINKS.length
                  );
                }
              }}
              className="mt-3 flex items-center justify-center gap-0.5"
            >
              {STUDIO_DRINKS.map((entry, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={`dot-${entry.item.id}`}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={entry.shortName}
                    onClick={() => setActiveIdx(idx)}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#D4500A]"
                  >
                    {isSelected ? (
                      <span className="w-3 h-3 rounded-full flex items-center justify-center bg-white shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
                        <span className="w-1 h-1 rounded-full bg-[#24160F]" />
                      </span>
                    ) : (
                      <span className="w-2.5 h-2.5 rounded-full bg-white/80 shadow-[0_1px_4px_rgba(0,0,0,0.65)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Interactive 7-Drink Selector List */}
          <nav
            aria-label="Chọn món nước nổi bật trong studio"
            className="hidden lg:block lg:w-fit lg:ml-auto space-y-2.5 xl:space-y-3"
          >
            {STUDIO_DRINKS.map((entry, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={entry.item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  aria-current={isSelected ? "true" : undefined}
                  className="group w-full text-left block cursor-pointer transition-opacity"
                >
                  <span
                    className={`block text-xs italic tracking-[0.06em] transition-opacity text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] ${isSelected
                      ? "font-semibold opacity-100"
                      : "opacity-90 group-hover:opacity-100"
                      }`}
                  >
                    / {entry.region}
                  </span>
                  <span
                    className={`relative inline-block font-sans font-bold text-[17px] xl:text-[18px] leading-snug pb-1 transition-opacity text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] ${isSelected
                      ? "opacity-100"
                      : "opacity-90 group-hover:opacity-100"
                      }`}
                  >
                    {entry.shortName}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-[#D4500A] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isSelected
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        }`}
                    />
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
