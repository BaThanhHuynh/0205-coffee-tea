"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

export interface SiteHeaderProps {
  onOpenBooking?: () => void;
  onScrollSection?: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { href: "/nguyen-lieu", label: "Chọn Lọc Nguyên Liệu" },
  { href: "/ve-chung-minh", label: "Về Chúng Mình" },
  { href: "/hanh-trinh", label: "Hành Trình" },
  { href: "/menu", label: "Menu" },
] as const;

export default function SiteHeader({
  onOpenBooking,
  onScrollSection,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== isScrolled) {
      setIsScrolled(next);
    }
  });

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 text-[#FAF7F2] backdrop-blur-md border-b transition-all duration-300 ease-out ${
        isScrolled
          ? "bg-[#1D110A]/94 border-[#E5B887]/20 shadow-[0_10px_32px_rgba(14,7,4,0.34)]"
          : "bg-[#24160F]/95 border-[#FAF7F2]/10 shadow-[0_6px_28px_rgba(20,11,7,0.18)]"
      }`}
    >
      <div
        className={`max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between transition-[height] duration-300 ease-out ${
          isScrolled ? "h-[60px] sm:h-[64px]" : "h-[68px] sm:h-[76px]"
        }`}
      >
        <Link
          href="/"
          onClick={(e) => {
            setMobileMenuOpen(false);
            if (isHome && onScrollSection) {
              e.preventDefault();
              onScrollSection("#chapter-story-0205");
            }
          }}
          className="flex items-baseline gap-2.5 group"
        >
          <motion.span
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className={`font-editorial font-bold italic leading-none tracking-tight text-[#FAF7F2] group-hover:text-[#E5B887] transition-all duration-300 ${
              isScrolled ? "text-2xl sm:text-[34px]" : "text-3xl sm:text-[38px]"
            }`}
          >
            0205
          </motion.span>
          <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#D7C3AE]/90">
            Coffee &amp; Tea
          </span>
        </Link>

        {/* Desktop Nav with Morphing Hover Pill & Active Indicator */}
        <nav
          aria-label="Điều hướng chính"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden md:flex items-center gap-2 lg:gap-4"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const isHovered = hoveredHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className={`relative px-3 py-1.5 text-xs tracking-[0.16em] uppercase transition-colors ${
                  isActive
                    ? "text-[#E5B887]"
                    : "text-[#FAF7F2]/80 hover:text-[#FAF7F2]"
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="header-nav-hover"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FAF7F2]/8 border border-[#E5B887]/20"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-nav-active"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute left-3 right-3 -bottom-0.5 h-[1.5px] rounded-full bg-[#E5B887]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}

          {onOpenBooking ? (
            <motion.button
              type="button"
              onClick={onOpenBooking}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="ml-2 rounded-full bg-[#B57F4A] text-[#FAF7F2] px-5 py-2 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C9915A] transition-colors cursor-pointer shadow-[0_4px_14px_rgba(181,127,74,0.28)]"
            >
              Đặt Bàn
            </motion.button>
          ) : (
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="ml-2"
            >
              <Link
                href="/menu#dat-ban"
                className="inline-block rounded-full bg-[#B57F4A] text-[#FAF7F2] px-5 py-2 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C9915A] transition-colors shadow-[0_4px_14px_rgba(181,127,74,0.28)]"
              >
                Đặt Bàn
              </Link>
            </motion.div>
          )}
        </nav>

        {/* Mobile Hamburger Toggle (with morphing 3-line -> X icon) */}
        <div className="flex md:hidden items-center">
          <motion.button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            whileTap={{ scale: 0.92 }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            className="w-10 h-10 rounded-full border border-[#FAF7F2]/20 bg-[#FAF7F2]/5 flex items-center justify-center text-[#FAF7F2] hover:border-[#E5B887]/50 transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <motion.line
                x1="4"
                x2="20"
                y1="7"
                y2="7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                animate={
                  mobileMenuOpen
                    ? { rotate: 45, y: 5 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                style={{ transformOrigin: "12px 7px" }}
              />
              <motion.line
                x1="4"
                x2="20"
                y1="12"
                y2="12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                animate={
                  mobileMenuOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.18 }}
                style={{ transformOrigin: "12px 12px" }}
              />
              <motion.line
                x1="4"
                x2="20"
                y1="17"
                y2="17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                animate={
                  mobileMenuOpen
                    ? { rotate: -45, y: -5 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                style={{ transformOrigin: "12px 17px" }}
              />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Dropdown Drawer (includes Đặt Bàn inside hamburger menu) */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#1C110B]/98 border-t border-[#FAF7F2]/10"
          >
            <div className="px-6 py-5 flex flex-col gap-3.5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{
                      duration: 0.22,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-1 text-xs uppercase tracking-[0.18em] transition-colors ${
                        isActive
                          ? "text-[#E5B887] font-medium"
                          : "text-[#FAF7F2]/85 hover:text-[#FAF7F2]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5B887]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.24, delay: 0.18 }}
                className="pt-2 border-t border-[#FAF7F2]/10"
              >
                {onOpenBooking ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full rounded-full bg-[#B57F4A] text-[#FAF7F2] py-2.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C9915A] transition-colors cursor-pointer"
                  >
                    Đặt Bàn
                  </button>
                ) : (
                  <Link
                    href="/menu#dat-ban"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center rounded-full bg-[#B57F4A] text-[#FAF7F2] py-2.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C9915A] transition-colors"
                  >
                    Đặt Bàn
                  </Link>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
