"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PHIN_MENU, PhinMenuItem, TEA_MENU } from "@/data/storyChapters";
import { useSmoothScroll } from "@/lib/useSmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  HeartWeaveHeroVisual,
  IllustratedParchmentBackdrop,
} from "@/components/ScrollStoryScenes";
import PhinCupIllustration from "@/components/PhinCupIllustration";
import MasterpieceMarquee, {
  MarqueeSegment,
} from "@/components/MasterpieceMarquee";
import GoogleMapSection from "@/components/GoogleMapSection";
import ReservationModal from "@/components/ReservationModal";

const HERO_COFFEE_ITEM = PHIN_MENU[0]; // Phin Sữa Đá 0205
const HERO_TEA_ITEM = TEA_MENU[2]; // Trà Atiso Đỏ Hoa Hồng
const HERO_OTHER_ITEM: PhinMenuItem = {
  ...TEA_MENU[1],
  palette: {
    topColor: "#9C511E",
    midColor: "#C97A36",
    bottomColor: "#EDC791",
    foamColor: "#FFF8EE",
    hasIce: true,
    accentColor: "#9C511E",
    useDarkInk: false,
  },
};

const HOME_SLOGAN_SEGMENTS: MarqueeSegment[] = [
  { text: "Hai miền đất", className: "text-[#1D120C]" },
  { text: "góp trọn", className: "text-[#D4500A] inline-block translate-y-1" },
  { text: "chân tình", className: "text-[#B57F4A] inline-block -translate-y-1" },
  { text: "trong từng", className: "text-[#1D120C]" },
  { text: "sản phẩm của", className: "text-[#D4500A] inline-block translate-y-1" },
  { text: "0205", className: "font-editorial italic text-[#9E3228] inline-block -translate-y-0.5" },
];

export default function EditorialExperience() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const footerTriggerRef = useRef<HTMLElement>(null);
  const lenisRef = useSmoothScroll();

  const [bookingOpen, setBookingOpen] = useState(false);
  const [coffeeHovered, setCoffeeHovered] = useState(false);
  const [teaHovered, setTeaHovered] = useState(false);
  const [otherHovered, setOtherHovered] = useState(false);

  const scrollToTarget = useCallback((selector: string) => {
    if (selector === "#reservation") {
      setBookingOpen(true);
      return;
    }
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, {
        offset: -40,
        duration: 1.25,
      });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [lenisRef]);

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#24160F]">
      {/* Dark Contrasting Espresso Header */}
      <SiteHeader
        onOpenBooking={() => setBookingOpen(true)}
        onScrollSection={scrollToTarget}
      />

      {/* Clean Parchment Ambient Backdrop */}
      <IllustratedParchmentBackdrop />

      {/* Main Home Flow */}
      <main className="relative z-20">
        {/* 1. FULL-BLEED PHIN COFFEE HERO */}
        <section
          ref={heroSectionRef}
          id="chapter-story-0205"
          className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center items-center px-6 md:px-14 lg:px-24 pt-24 pb-16"
        >
          {/* Full-bleed edge-to-edge phin coffee background with soft dark scrim */}
          <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
            <motion.img
              src="/images/hero-phin-bg.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1.03 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#140B07]/56 via-[#180E08]/46 to-[#140B07]/64" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,11,7,0.22)_0%,rgba(20,11,7,0.56)_100%)]" />
          </div>

          <div className="relative z-10 max-w-[1040px] w-full mx-auto flex flex-col items-center text-center">
            <HeartWeaveHeroVisual sectionRef={heroSectionRef} />
          </div>
        </section>

        {/* SLOGAN MARQUEE BAND — CHẠY TỪ PHẢI SANG LIÊN TỤC TỪ TỪ */}
        <MasterpieceMarquee
          segments={HOME_SLOGAN_SEGMENTS}
          durationSeconds={38}
          ariaLabel="Slogan 0205 Coffee & Tea"
        />

        {/* 2. FULL-BLEED CÀ PHÊ BANNER — FADE TỪ TRÁI SANG PHẢI */}
        <section
          id="home-coffee-showcase"
          className="relative z-[22] w-full overflow-hidden lg:overflow-visible bg-[#0E0704] text-[#FAF7F2] py-12 sm:py-14 lg:py-0 lg:h-[360px] flex items-center border-t border-[#FAF7F2]/10"
        >
          {/* Dramatic dark espresso-left to warm roasted-caramel glow clipped inside banner */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 74% 52%, rgba(181,127,74,0.44) 0%, rgba(112,64,31,0.26) 34%, rgba(14,7,4,0.98) 72%)",
              }}
            />
            <div className="absolute left-1/2 -translate-x-1/2 top-[28%] lg:left-auto lg:translate-x-0 lg:right-[12%] lg:top-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#C8935A]/18 blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-[1260px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy Block (desktop) / Second on mobile — Fade Left to Right */}
            <motion.div
              initial={{ opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-2 lg:order-1 space-y-4 text-left flex flex-col items-start"
            >
              <h2 className="font-editorial font-bold italic uppercase tracking-[0.02em] text-5xl sm:text-6xl lg:text-[60px] leading-none text-[#F3DFC1]">
                CÀ PHÊ
              </h2>

              <p className="text-sm sm:text-base leading-[1.75] text-[#FAF7F2]/90 font-light max-w-[48ch]">
                Sự kết hợp hài hòa giữa hạt Robusta và Arabica rang mộc tuyển
                chọn, ủ chậm qua từng chiếc phin nhôm truyền thống để giữ trọn
                hương cacao nướng đậm đà, hậu vị ngọt thanh và thật thà trong
                từng giọt cà phê 0205.
              </p>

              <div className="pt-1.5">
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center rounded-sm border border-[#FAF7F2]/65 px-10 py-2.5 text-xs sm:text-sm uppercase tracking-[0.22em] font-medium text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#140B07] transition-colors"
                >
                  MENU
                </Link>
              </div>
            </motion.div>

            {/* Right Cutout Coffee Cup — Oversized & overflowing banner top/bottom */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setCoffeeHovered(true)}
              onMouseLeave={() => setCoffeeHovered(false)}
              className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center relative lg:-my-16"
            >
              <div className="relative flex items-center justify-center">
                <PhinCupIllustration
                  item={HERO_COFFEE_ITEM}
                  isHovered={coffeeHovered}
                  size="hero"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. FULL-BLEED TRÀ BANNER — FADE TỪ PHẢI SANG TRÁI */}
        <section
          id="home-tea-showcase"
          className="relative z-[24] w-full overflow-hidden lg:overflow-visible bg-[#1E3B27] text-[#FAF7F2] py-12 sm:py-14 lg:py-0 lg:h-[360px] flex items-center border-t border-[#FAF7F2]/12"
        >
          {/* Brighter botanical forest-sage backdrop clipped inside banner */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 26% 52%, rgba(145,196,138,0.46) 0%, rgba(72,118,76,0.36) 38%, rgba(26,54,35,0.96) 76%)",
              }}
            />
            <div className="absolute left-1/2 -translate-x-1/2 top-[28%] lg:left-[12%] lg:translate-x-0 lg:top-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#8FC08A]/24 blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-[1260px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Cutout Tea Cup (first on mobile & desktop) — Oversized & overflowing banner top/bottom */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setTeaHovered(true)}
              onMouseLeave={() => setTeaHovered(false)}
              className="lg:col-span-6 order-1 flex items-center justify-center relative lg:-my-16"
            >
              <div className="relative flex items-center justify-center">
                <PhinCupIllustration
                  item={HERO_TEA_ITEM}
                  isHovered={teaHovered}
                  size="hero"
                />
              </div>
            </motion.div>

            {/* Right Copy Block — Right-aligned on both mobile and desktop, Fade Right to Left */}
            <motion.div
              initial={{ opacity: 0, x: 56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-2 space-y-4 text-right flex flex-col items-end"
            >
              <h2 className="font-editorial font-bold italic uppercase tracking-[0.02em] text-5xl sm:text-6xl lg:text-[60px] leading-none text-[#E3EFE0]">
                TRÀ
              </h2>

              <p className="text-sm sm:text-base leading-[1.75] text-[#FAF7F2]/90 font-light max-w-[48ch]">
                Tuyển chọn từ những búp trà hái sớm, hoa cúc vàng, nhụy sen Trà
                Vinh và atiso đỏ ủ mới mỗi ca trong ngày, mang đến hương vị
                thanh nhiệt dịu mát, chát nhẹ đầu lưỡi và hậu ngọt êm bụng.
              </p>

              <div className="pt-1.5">
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center rounded-sm border border-[#FAF7F2]/65 px-10 py-2.5 text-xs sm:text-sm uppercase tracking-[0.22em] font-medium text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#1E3B27] transition-colors"
                >
                  MENU
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. FULL-BLEED KHÁC BANNER — MÀU BE ẤM, FADE TỪ TRÁI SANG PHẢI */}
        <section
          id="home-other-showcase"
          className="relative z-[26] w-full overflow-hidden lg:overflow-visible bg-[#E7DAC5] text-[#24160F] py-12 sm:py-14 lg:py-0 lg:h-[360px] flex items-center border-t border-[#24160F]/10"
        >
          {/* Warm beige backdrop with soft cream glow behind cup */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 74% 52%, rgba(250,247,242,0.82) 0%, rgba(231,218,197,0.94) 48%, rgba(214,196,168,0.98) 100%)",
              }}
            />
            <div className="absolute left-1/2 -translate-x-1/2 top-[28%] lg:left-auto lg:translate-x-0 lg:right-[12%] lg:top-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#FAF7F2]/55 blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-[1260px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy Block (desktop) / Second on mobile — Fade Left to Right */}
            <motion.div
              initial={{ opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-2 lg:order-1 space-y-4 text-left flex flex-col items-start"
            >
              <h2 className="font-editorial font-bold italic uppercase tracking-[0.02em] text-5xl sm:text-6xl lg:text-[60px] leading-none text-[#24160F]">
                KHÁC
              </h2>

              <p className="text-sm sm:text-base leading-[1.75] text-[#3E281C]/90 font-normal max-w-[48ch]">
                Không dừng lại ở cà phê phin và trà thanh nhiệt, 0205 còn ấp ủ
                những thức uống đặc trưng mang đậm dấu ấn Tây Ninh và Trà Vinh
                từ hương dừa sáp béo thơm, thốt nốt ngọt dịu đến mãng cầu núi
                Bà thanh mát.
              </p>

              <div className="pt-1.5">
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center rounded-sm border border-[#24160F]/70 px-10 py-2.5 text-xs sm:text-sm uppercase tracking-[0.22em] font-medium text-[#24160F] hover:bg-[#24160F] hover:text-[#FAF7F2] transition-colors"
                >
                  MENU
                </Link>
              </div>
            </motion.div>

            {/* Right Cutout Specialty Cup — Oversized & overflowing banner top/bottom */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setOtherHovered(true)}
              onMouseLeave={() => setOtherHovered(false)}
              className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center relative lg:-my-16 lg:translate-y-4"
            >
              <div className="relative flex items-center justify-center">
                <PhinCupIllustration
                  item={HERO_OTHER_ITEM}
                  isHovered={otherHovered}
                  size="hero"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. GOOGLE MAPS API — ĐỊA CHỈ & CHỈ ĐƯỜNG TRƯỚC FOOTER */}
        <GoogleMapSection onOpenBooking={() => setBookingOpen(true)} />
      </main>

      {/* Dark Contrasting Espresso Footer */}
      <SiteFooter
        footerRef={footerTriggerRef}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Minimalist Table Reservation Modal */}
      <ReservationModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
