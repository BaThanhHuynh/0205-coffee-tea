"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useSmoothScroll } from "@/lib/useSmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MasterpieceMarquee from "@/components/MasterpieceMarquee";
import { IllustratedParchmentBackdrop } from "@/components/ScrollStoryScenes";
import ReservationModal from "@/components/ReservationModal";

export interface IngredientBannerStep {
  step: string;
  eyebrow: string;
  title: string;
  accent: string;
  imageUrl: string;
  imageAlt: string;
  align: "left" | "right";
  scrimStyle: string;
  lead: string;
  details: string[];
  specs: Array<{ label: string; value: string }>;
}

function FullBleedIngredientBanner({
  item,
}: {
  item: IngredientBannerStep;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Smooth scroll-linked parallax pan & subtle cinematic zoom settle
  const imageY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1.11, 1.03, 1.08]
  );

  const isRight = item.align === "right";

  return (
    <motion.section
      ref={sectionRef}
      id={`ingredient-step-${item.step}`}
      initial={{ opacity: 0.3, clipPath: "inset(4% 2% 4% 2% round 24px)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 0px)" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] overflow-hidden flex items-center border-y border-[#FAF7F2]/10 bg-[#100805]"
    >
      {/* Parallax Full-Bleed Landscape Photography */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl}
          alt={item.imageAlt}
          className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.04]"
        />
      </motion.div>

      {/* Moody Dark Espresso Scrim Layer for Ultra-Crisp White Typography */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: item.scrimStyle }}
        aria-hidden="true"
      />

      {/* Subtle Ambient Vignette Top/Bottom */}
      <div
        className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0D0704]/70 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D0704]/80 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Text Content Directly Inside the Full-Bleed Visual */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-16 sm:py-20">
        <div
          className={`max-w-[680px] space-y-6 ${
            isRight ? "lg:ml-auto" : "lg:mr-auto"
          }`}
        >
          {/* Bold White Editorial Title */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="space-y-3"
          >
            <h2 className="font-editorial font-bold italic text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-[#FAF7F2] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
              {item.title}
            </h2>
            <p className="text-base sm:text-lg font-medium text-[#D8A36E]/95 leading-relaxed">
              {item.lead}
            </p>
          </motion.div>

          {/* Crisp Staggered Details List */}
          <ul className="space-y-3.5 pt-1">
            {item.details.map((line, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: isRight ? 18 : -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.14 + i * 0.08 }}
                className="flex items-start gap-3 text-base leading-[1.75] text-[#FAF7F2]/92 font-light"
              >
                <CheckCircle2
                  className="w-4 h-4 mt-1.5 shrink-0 text-[#D8A36E]"
                  strokeWidth={1.6}
                />
                <span>{line}</span>
              </motion.li>
            ))}
          </ul>

          {/* Spec Glass Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="pt-5 mt-2 border-t border-[#FAF7F2]/20 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {item.specs.map((sp) => (
              <div
                key={sp.label}
                className="rounded-xl bg-[#100805]/60 backdrop-blur-sm border border-[#FAF7F2]/12 px-4 py-3 space-y-0.5"
              >
                <span className="block text-xs uppercase tracking-[0.16em] text-[#CBB197]/85">
                  {sp.label}
                </span>
                <span className="block text-sm font-semibold text-[#FAF7F2]">
                  {sp.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default function IngredientShowcaseClient({
  steps,
}: {
  steps: IngredientBannerStep[];
}) {
  useSmoothScroll();
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#EADFCB] text-[#1C100A] flex flex-col">
      <SiteHeader onOpenBooking={() => setBookingOpen(true)} />
      <IllustratedParchmentBackdrop />

      <main className="relative z-10 flex-1 pt-28">
        {/* Editorial Page Intro Header */}
        <div className="max-w-[1260px] mx-auto px-6 sm:px-10 md:px-16 pb-12 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#594234] hover:text-[#1C100A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.3} />
              <span>Quay lại trang chủ 0205</span>
            </Link>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 border-b border-[rgba(28,16,10,0.12)] pb-10"
          >
            <h1 className="font-editorial font-bold italic text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#1C100A]">
              Từ Hạt Cà Phê Tươi, Lá Trà Thơm Đến Sự Nhất Quán Mỗi Ngày
            </h1>

            <p className="text-base sm:text-lg leading-[1.85] text-[#594234] font-light max-w-[66ch]">
              Một ly cà phê ngon không bắt đầu từ công thức cầu kỳ, mà bắt đầu
              từ việc chọn đúng nguyên liệu sạch và giữ kỷ luật nghiêm túc trong
              từng thao tác nhỏ nhất.
            </p>
          </motion.section>
        </div>

        {/* Sequential Full-Bleed Horizontal Banners */}
        <div className="w-full space-y-6 sm:space-y-8">
          {steps.map((item) => (
            <FullBleedIngredientBanner key={item.step} item={item} />
          ))}
        </div>

      </main>

      {/* Bold Continuous Right-to-Left Marquee (exclusive to /nguyen-lieu) */}
      <MasterpieceMarquee size="large" />

      <SiteFooter />

      <ReservationModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
