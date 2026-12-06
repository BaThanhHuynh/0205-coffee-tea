"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  STORY_CHAPTERS,
  TAY_NINH_PLACES,
  TRA_VINH_PLACES,
} from "@/data/storyChapters";
import { useSmoothScroll } from "@/lib/useSmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { InlineLandmarkCarousel } from "@/components/SurroundingScenery";
import {
  IllustratedParchmentBackdrop,
  TayNinhScrollScene,
  TraVinhScrollScene,
} from "@/components/ScrollStoryScenes";
import StoryDrawer, { DrawerItem } from "@/components/StoryDrawer";
import ReservationModal from "@/components/ReservationModal";

export default function JourneyPageClient() {
  const router = useRouter();
  const tayNinhSectionRef = useRef<HTMLElement>(null);
  const traVinhSectionRef = useRef<HTMLElement>(null);
  const lenisRef = useSmoothScroll();

  const [selectedItem, setSelectedItem] = useState<DrawerItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const scrollToHash = (immediate = false) => {
      const hash = window.location.hash;
      if (!hash) return;
      const target = document.querySelector(hash);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(
          target as HTMLElement,
          immediate ? { offset: -72, immediate: true } : { offset: -72, duration: 0.9 }
        );
      } else {
        target.scrollIntoView({
          behavior: immediate ? "auto" : "smooth",
          block: "start",
        });
      }
    };

    const timerId = window.setTimeout(() => scrollToHash(true), 40);
    const onHashChange = () => scrollToHash(false);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [lenisRef]);

  const handleNavigateTarget = useCallback(
    (selector: string) => {
      if (selector === "#reservation") {
        setBookingOpen(true);
        return;
      }
      if (selector.startsWith("/")) {
        router.push(selector);
        return;
      }
      const el = document.querySelector(selector);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el as HTMLElement, {
          offset: -72,
          duration: 1.1,
        });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenisRef, router]
  );

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#24160F] flex flex-col">
      <SiteHeader onOpenBooking={() => setBookingOpen(true)} />

      <IllustratedParchmentBackdrop />

      <main className="relative z-10 flex-1 pt-24">
        <div className="max-w-[1320px] mx-auto px-6 md:px-14 lg:px-24 pt-4 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#6E5647] hover:text-[#24160F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.3} />
            <span>Quay lại trang chủ 0205</span>
          </Link>
        </div>

        {/* 1. HAI MIỀN ĐẤT, MỘT ĐIỂM HẸN + WHERE OUR STORY BEGINS */}
        <section
          id="chapter-oneplace"
          className="scroll-mt-24 min-h-[64vh] flex items-center px-6 md:px-14 lg:px-24 py-20 border-t border-b border-[rgba(36,22,15,0.08)] bg-[#FAF7F2]/50"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="max-w-[780px] w-full mx-auto text-center space-y-6"
          >
            <h1 className="font-editorial font-bold italic text-4xl sm:text-5xl lg:text-5xl xl:text-[58px] leading-[1.1] text-[#24160F]">
              {STORY_CHAPTERS[1].title}
            </h1>
            <p className="font-editorial font-bold italic text-xl sm:text-2xl text-[#B57F4A]">
              Where Our Story Begins
            </p>
            <p className="text-base sm:text-lg leading-[1.9] text-[#6E5647] font-light max-w-[60ch] mx-auto">
              {STORY_CHAPTERS[1].copy}
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/ve-chung-minh"
                className="inline-flex items-center gap-2 rounded-full border border-[#24160F]/25 bg-[#FAF7F2] px-7 py-3 text-xs uppercase tracking-[0.18em] font-medium text-[#24160F] hover:bg-[#24160F] hover:text-[#FAF7F2] transition-colors"
              >
                <span>Đọc hành trình từ sinh viên mở quán 0205</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.3} />
              </Link>
              <Link
                href="/nguyen-lieu"
                className="inline-flex items-center gap-2 rounded-full border border-[#B57F4A]/45 bg-[#FAF7F2]/80 px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium text-[#24160F] hover:border-[#24160F] transition-colors"
              >
                <span>Cách chọn lọc nguyên liệu</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.3} />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* 2. TÂY NINH — NÚI BÀ ĐEN & TUYẾN CÁP TREO */}
        <section
          ref={tayNinhSectionRef}
          id="chapter-tayninh"
          className="scroll-mt-24 min-h-screen flex items-center px-6 md:px-14 lg:px-24 py-20"
        >
          <div className="max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-5 order-2 lg:order-1"
            >
              <h2 className="font-editorial font-bold italic text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-[#24160F]">
                {STORY_CHAPTERS[2].title}
              </h2>
              <p className="text-base leading-[1.8] text-[#6E5647] font-light">
                {STORY_CHAPTERS[2].copy}
              </p>

              <div className="pt-2">
                <InlineLandmarkCarousel
                  regionLabel="Tây Ninh"
                  places={TAY_NINH_PLACES}
                  selectedLandmarkId={selectedItem?.id ?? null}
                  onSelectLandmark={(lm) => setSelectedItem(lm)}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <TayNinhScrollScene
                sectionRef={tayNinhSectionRef}
                onSelectLandmark={(lm) => setSelectedItem(lm)}
              />
            </motion.div>
          </div>
        </section>

        {/* 3. TRÀ VINH — MÁI CHÙA KHMER & AO SEN */}
        <section
          ref={traVinhSectionRef}
          id="chapter-travinh"
          className="scroll-mt-24 min-h-screen flex items-center px-6 md:px-14 lg:px-24 py-20"
        >
          <div className="max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <TraVinhScrollScene
                sectionRef={traVinhSectionRef}
                onSelectLandmark={(lm) => setSelectedItem(lm)}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-5"
            >
              <h2 className="font-editorial font-bold italic text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-[#24160F]">
                {STORY_CHAPTERS[3].title}
              </h2>
              <p className="text-base leading-[1.8] text-[#6E5647] font-light">
                {STORY_CHAPTERS[3].copy}
              </p>

              <div className="pt-2">
                <InlineLandmarkCarousel
                  regionLabel="Trà Vinh"
                  places={TRA_VINH_PLACES}
                  selectedLandmarkId={selectedItem?.id ?? null}
                  onSelectLandmark={(lm) => setSelectedItem(lm)}
                />
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <StoryDrawer
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onSelectItem={(next) => setSelectedItem(next)}
        onNavigateTarget={handleNavigateTarget}
      />

      <ReservationModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
