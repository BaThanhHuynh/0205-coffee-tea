"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Coffee, Leaf, Sparkles } from "lucide-react";
import {
  OTHER_MENU,
  PHIN_MENU,
  PhinMenuItem,
  TEA_MENU,
} from "@/data/storyChapters";
import { useSmoothScroll } from "@/lib/useSmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { IllustratedParchmentBackdrop } from "@/components/ScrollStoryScenes";
import PhinCupIllustration from "@/components/PhinCupIllustration";
import ReservationModal from "@/components/ReservationModal";

export default function MenuPageClient() {
  useSmoothScroll();
  const [hoveredMenuId, setHoveredMenuId] = useState<string | null>(
    PHIN_MENU[0].id
  );
  const [menuTab, setMenuTab] = useState<"all" | "coffee" | "tea" | "other">("all");
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const syncHashBooking = () => {
      if (window.location.hash === "#dat-ban") {
        setBookingOpen(true);
      }
    };
    const rafId = window.requestAnimationFrame(syncHashBooking);
    window.addEventListener("hashchange", syncHashBooking);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncHashBooking);
    };
  }, []);

  const renderDrinkGrid = (items: PhinMenuItem[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
      {items.map((item, idx) => {
        const isHovered = hoveredMenuId === item.id;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: (idx % 2) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -3 }}
            onMouseEnter={() => setHoveredMenuId(item.id)}
            className={`rounded-2xl border p-4 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-6 transition-colors duration-300 cursor-default ${
              isHovered
                ? "bg-[#FAF7F2] border-[#B57F4A]/55 shadow-[0_12px_34px_rgba(36,22,15,0.06)]"
                : "bg-[#FAF7F2]/65 border-[rgba(36,22,15,0.08)]"
            }`}
          >
            <div className="flex justify-center sm:block shrink-0 pt-1 sm:pt-0">
              <PhinCupIllustration item={item} isHovered={isHovered} />
            </div>

            <div className="flex-1 min-w-0 w-full space-y-2.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[11px] uppercase tracking-[0.12em] font-medium whitespace-nowrap"
                    style={{
                      backgroundColor: `${item.palette.accentColor}1A`,
                      color: item.palette.accentColor,
                    }}
                  >
                    {item.badge}
                  </span>
                  <span className="text-base font-medium text-[#B57F4A] tabular-nums shrink-0">
                    {item.price}
                  </span>
                </div>
                <h2 className="font-editorial font-bold text-[22px] sm:text-2xl italic text-[#24160F] leading-snug">
                  {item.name}
                </h2>
              </div>

              <p className="text-xs text-[#6E5647] leading-relaxed">
                {item.subtitle}
              </p>

              <div className="pt-2.5 border-t border-[rgba(36,22,15,0.06)] flex items-start sm:items-center justify-between gap-3 text-xs text-[#6E5647]/90">
                <span className="sm:line-clamp-2 leading-relaxed">
                  {item.notes}
                </span>
                <span className="uppercase tracking-[0.14em] text-[#4B664C] shrink-0 font-medium whitespace-nowrap pt-0.5 sm:pt-0">
                  {item.volume}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#24160F] flex flex-col">
      <SiteHeader onOpenBooking={() => setBookingOpen(true)} />
      <IllustratedParchmentBackdrop />

      <main className="relative z-10 flex-1 pt-24 sm:pt-28 pb-20 sm:pb-24 px-4 sm:px-10 md:px-14 lg:px-24">
        <div className="max-w-[1260px] mx-auto space-y-8 sm:space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#6E5647] hover:text-[#24160F] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.3} />
              <span>Quay lại trang chủ 0205</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[rgba(36,22,15,0.1)] pb-8"
          >
            <div className="space-y-3 max-w-[58ch]">
              <h1 className="font-editorial font-bold italic text-4xl sm:text-5xl leading-[1.1] text-[#24160F]">
                Mời Bạn Chạm Vị Hai Miền
              </h1>
              <p className="text-base leading-[1.8] text-[#6E5647] font-light">
                Từ cà phê phin rang mộc giữ trọn độ đậm đà qua các dòng phin sữa
                đá, bạc xỉu, sữa tươi, đen không đường đến những ly trà thanh
                nhiệt dịu mát — hoa cúc, sen Trà Vinh, atiso đỏ, bí đao lá dứa
                và thảo mộc nhẹ bụng.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <motion.button
                type="button"
                onClick={() => setBookingOpen(true)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#24160F] text-[#FAF7F2] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#3A251A] transition-colors cursor-pointer"
              >
                <span>Đặt Bàn Ngay</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
              </motion.button>
            </div>
          </motion.div>

          {/* Category Tabs with Morphing Pill: All / Cà Phê Phin / Trà Thanh Nhiệt / Khác */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {(
              [
                {
                  id: "all",
                  label: `Tất cả (${PHIN_MENU.length + TEA_MENU.length + OTHER_MENU.length})`,
                },
                { id: "coffee", label: `Cà Phê Phin (${PHIN_MENU.length})` },
                { id: "tea", label: `Trà Thanh Nhiệt (${TEA_MENU.length})` },
                { id: "other", label: `Khác (${OTHER_MENU.length})` },
              ] as const
            ).map((tab) => {
              const active = menuTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMenuTab(tab.id)}
                  className={`relative rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] font-medium transition-colors cursor-pointer border ${
                    active
                      ? "text-[#FAF7F2] border-transparent"
                      : "bg-[#FAF7F2]/80 text-[#6E5647] border-[rgba(36,22,15,0.12)] hover:border-[#B57F4A] hover:text-[#24160F]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#24160F]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Menu Sections: Cà Phê Phin & Trà Thanh Nhiệt & Khác */}
          <div className="space-y-10 sm:space-y-12">
            {(menuTab === "all" || menuTab === "coffee") && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 border-b border-[rgba(36,22,15,0.08)] pb-3">
                  <div className="inline-flex items-center gap-2.5">
                    <Coffee
                      className="w-4 h-4 text-[#B57F4A] shrink-0"
                      strokeWidth={1.35}
                    />
                    <h2 className="font-editorial font-bold italic text-2xl text-[#24160F]">
                      Cà Phê Phin Rang Mộc
                    </h2>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#6E5647]">
                    06 Món Phin Truyền Thống
                  </span>
                </div>
                {renderDrinkGrid(PHIN_MENU)}
              </motion.div>
            )}

            {(menuTab === "all" || menuTab === "tea") && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 border-b border-[rgba(36,22,15,0.08)] pb-3">
                  <div className="inline-flex items-center gap-2.5">
                    <Leaf
                      className="w-4 h-4 text-[#4B664C] shrink-0"
                      strokeWidth={1.35}
                    />
                    <h2 className="font-editorial font-bold italic text-2xl text-[#24160F]">
                      Trà Thanh Nhiệt &amp; Dịu Mát
                    </h2>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#4B664C]">
                    06 Món Thảo Mộc Dễ Uống
                  </span>
                </div>
                {renderDrinkGrid(TEA_MENU)}
              </motion.div>
            )}

            {(menuTab === "all" || menuTab === "other") && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 border-b border-[rgba(36,22,15,0.08)] pb-3">
                  <div className="inline-flex items-center gap-2.5">
                    <Sparkles
                      className="w-4 h-4 text-[#9E3228] shrink-0"
                      strokeWidth={1.35}
                    />
                    <h2 className="font-editorial font-bold italic text-2xl text-[#24160F]">
                      Đặc Trưng Hai Miền &amp; Quen Thuộc
                    </h2>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#9E3228]">
                    06 Món Quen Thuộc &amp; Đặc Sản
                  </span>
                </div>
                {renderDrinkGrid(OTHER_MENU)}
              </motion.div>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />

      <ReservationModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
