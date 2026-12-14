"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ChevronDown, ChevronUp } from "lucide-react";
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
import WordRevealHeading from "@/components/WordRevealHeading";
import StudioDrinkShowcase from "@/components/StudioDrinkShowcase";

type CategoryId = "coffee" | "tea" | "other";

interface MenuSectionConfig {
  id: CategoryId;
  anchorId: string;
  title: string;
  browseLabel: string;
  accent: string;
  items: PhinMenuItem[];
}

const MENU_SECTIONS: MenuSectionConfig[] = [
  {
    id: "coffee",
    anchorId: "menu-coffee",
    title: "Đặc trưng",
    browseLabel: "Đặc trưng",
    accent: "#B57F4A",
    items: PHIN_MENU,
  },
  {
    id: "tea",
    anchorId: "menu-tea",
    title: "TRÀ THANH NHIỆT",
    browseLabel: "TRÀ THANH NHIỆT",
    accent: "#4B664C",
    items: TEA_MENU,
  },
  {
    id: "other",
    anchorId: "menu-other",
    title: "ĐẶC TRƯNG & KHÁC",
    browseLabel: "ĐẶC TRƯNG & KHÁC",
    accent: "#9E3228",
    items: OTHER_MENU,
  },
];

const PARADE_DRINKS: PhinMenuItem[] = [
  PHIN_MENU[0], // Phin Sữa Đá
  TEA_MENU[0],  // Trà Vải Hạt Chia
  TEA_MENU[1],  // Trà Sen Vàng Kem Muối
  PHIN_MENU[5], // Phin Kem Muối | Dẻo
  TEA_MENU[3],  // Lục Trà Mãng Cầu
  PHIN_MENU[1], // Phin Bạc Xỉu
  OTHER_MENU[6], // Matcha Latte
  OTHER_MENU[9], // Soda Đại Dương / Việt Quất / Phúc Bồn Tử
];

const PARADE_BG_COLORS = [
  "#11A873",
  "#11A873",
  "#4CC2ED",
  "#4CC2ED",
  "#FBB418",
  "#FBB418",
  "#F25C19",
  "#F25C19",
  "#11A873",
];

// Giữ mỗi màu ~2.5s rồi chuyển mượt ~0.5s (tổng 3s/màu trong chu kỳ 12s)
const PARADE_BG_TIMES = [0, 0.2083, 0.25, 0.4583, 0.5, 0.7083, 0.75, 0.9583, 1];

export default function MenuPageClient() {
  const lenisRef = useSmoothScroll();
  const allItems = useMemo(
    () => [...PHIN_MENU, ...TEA_MENU, ...OTHER_MENU],
    []
  );

  const [activeDrinkId, setActiveDrinkId] = useState<string>(PHIN_MENU[0].id);
  const [activeCategory, setActiveCategory] = useState<CategoryId>("coffee");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);
  const [variantTick, setVariantTick] = useState(0);
  const scrollLockUntilRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const activeSection = useMemo(
    () => MENU_SECTIONS.find((s) => s.id === activeCategory) ?? MENU_SECTIONS[0],
    [activeCategory]
  );

  const activeDrink = useMemo(
    () => allItems.find((item) => item.id === activeDrinkId) ?? PHIN_MENU[0],
    [allItems, activeDrinkId]
  );

  // Preload menu preview photos (including rotating variants) so switching stays instant without flash
  useEffect(() => {
    const urls = new Set<string>();
    allItems.forEach((item) => {
      if (item.previewImage) urls.add(item.previewImage);
      item.previewVariants?.forEach((variant) => {
        if (variant.previewImage) urls.add(variant.previewImage);
      });
    });
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [allItems]);

  // Rotate multi-flavor drink labels & preview photos in sync every 2 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setVariantTick((prev) => prev + 1);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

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

  // Track which menu section is currently in view for the BROWSE MENU indicator
  useEffect(() => {
    const elements = MENU_SECTIONS.map((s) => ({
      id: s.id,
      el: document.getElementById(s.anchorId),
    })).filter((item): item is { id: CategoryId; el: HTMLElement } =>
      Boolean(item.el)
    );

    if (elements.length === 0) return;

    const visibleIds = new Set<CategoryId>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const matched = elements.find((e) => e.el === entry.target);
          if (!matched) return;
          if (entry.isIntersecting) {
            visibleIds.add(matched.id);
          } else {
            visibleIds.delete(matched.id);
          }
        });
        const firstVisible = elements.find((e) => visibleIds.has(e.id));
        if (firstVisible && Date.now() >= scrollLockUntilRef.current) {
          setActiveCategory(firstVisible.id);
          if (typeof window !== "undefined" && window.innerWidth >= 1024) {
            const sec = MENU_SECTIONS.find((s) => s.id === firstVisible.id);
            if (sec) {
              setActiveDrinkId((prev) =>
                sec.items.some((item) => item.id === prev) ? prev : sec.items[0].id
              );
            }
          }
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (section: MenuSectionConfig) => {
      scrollLockUntilRef.current = Date.now() + 950;
      setActiveCategory(section.id);
      if (typeof window !== "undefined" && window.innerWidth >= 1024) {
        setActiveDrinkId(section.items[0].id);
      }

      window.requestAnimationFrame(() => {
        const el = document.getElementById(section.anchorId);
        if (!el) return;
        if (lenisRef.current) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(el, { offset: 0, duration: 0.85 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    },
    [lenisRef]
  );

  const scrollToMenuStart = useCallback(() => {
    const el = document.getElementById("menu-content");
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 0.85 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [lenisRef]);

  const renderBrowseMenu = () => (
    <nav
      aria-label="Điều hướng nhóm thức uống"
      className="flex flex-col gap-2"
    >
      {MENU_SECTIONS.map((sec, idx) => {
        const isCurrent = activeCategory === sec.id;
        const activeIdx = MENU_SECTIONS.findIndex(
          (s) => s.id === activeCategory
        );
        const dist = activeIdx >= 0 ? Math.abs(idx - activeIdx) : idx;
        const itemOpacity = isCurrent ? 1 : dist === 1 ? 0.45 : 0.25;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToSection(sec)}
            aria-current={isCurrent ? "location" : undefined}
            style={{ opacity: itemOpacity }}
            className="group relative flex items-center gap-2 text-left cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#D4500A]/55 rounded-sm transition-opacity duration-200 hover:!opacity-100"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors ${isCurrent
                ? "bg-[#D4500A]"
                : "bg-[#24160F]/30 group-hover:bg-[#B57F4A]"
                }`}
            />
            <span
              className={`relative text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] pb-1 transition-colors ${isCurrent
                ? "text-[#D4500A]"
                : "text-[#6E5647] group-hover:text-[#24160F]"
                }`}
            >
              {sec.browseLabel}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#D4500A] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isCurrent
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  }`}
              />
            </span>
          </button>
        );
      })}
    </nav>
  );

  const selectDrink = useCallback((sectionId: CategoryId, drinkId: string) => {
    setActiveDrinkId(drinkId);
    setActiveCategory(sectionId);
  }, []);

  const selectDrinkDesktop = useCallback(
    (sectionId: CategoryId, drinkId: string) => {
      if (typeof window !== "undefined" && window.innerWidth < 1024) return;
      selectDrink(sectionId, drinkId);
    },
    [selectDrink]
  );

  const renderDrinkVisual = (drink: PhinMenuItem) => {
    const activeVariant = drink.previewVariants?.length
      ? drink.previewVariants[variantTick % drink.previewVariants.length]
      : undefined;
    const resolvedPreviewImage = activeVariant?.previewImage ?? drink.previewImage;
    const resolvedAlt =
      activeVariant && drink.rotatingNamePrefix
        ? `${drink.rotatingNamePrefix} ${activeVariant.label}`
        : drink.name;
    const imageKey = activeVariant
      ? `${drink.id}-${activeVariant.label}`
      : drink.id;

    return (
      <div className="pointer-events-none relative z-0 flex items-center justify-center h-[220px] sm:h-[310px] md:h-[350px] lg:h-[min(374px,calc(100svh-230px))] xl:h-[min(395px,calc(100svh-230px))] w-full lg:w-auto lg:aspect-[3/4] overflow-visible">
        {/* Soft borderless ambient halo morphing cleanly with the selected drink */}
        <motion.div
          aria-hidden="true"
          animate={{ backgroundColor: drink.palette.midColor }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute w-28 h-28 sm:w-44 sm:h-44 lg:w-56 lg:h-56 xl:w-64 xl:h-64 rounded-full opacity-20 blur-3xl"
        />

        <AnimatePresence initial={false}>
          <motion.div
            key={resolvedPreviewImage ? "photo-stage" : drink.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.72,
              ease: [0.25, 0.2, 0.75, 0.8],
            }}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            {resolvedPreviewImage ? (
              <div className="relative w-full aspect-[3/4] rounded-none overflow-hidden shadow-[0_24px_54px_rgba(36,22,15,0.18)] ring-1 ring-[#24160F]/10 bg-[#EAE2D6]">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={imageKey}
                    src={resolvedPreviewImage}
                    alt={resolvedAlt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: prefersReducedMotion
                        ? 0.01
                        : activeVariant
                          ? 0.5
                          : 0.72,
                      ease: [0.25, 0.2, 0.75, 0.8],
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-center select-none"
                  />
                </AnimatePresence>
              </div>
            ) : (
              <div className="scale-[0.48] sm:scale-[0.66] lg:scale-[0.66] xl:scale-[0.72] origin-center">
                <PhinCupIllustration
                  item={drink}
                  isHovered={true}
                  size="hero"
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  };

  const renderMenuItemCard = (
    item: PhinMenuItem,
    idx: number,
    section: MenuSectionConfig
  ) => {
    const isActive = activeDrinkId === item.id;
    const isExpandedMobile = expandedMobileId === item.id;
    const activeVariant = item.previewVariants?.length
      ? item.previewVariants[variantTick % item.previewVariants.length]
      : undefined;
    return (
      <motion.article
        key={item.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.55,
          delay: (idx % 2) * 0.06,
          ease: [0.22, 1, 0.36, 1],
        }}
        onMouseEnter={() => selectDrinkDesktop(section.id, item.id)}
        onFocus={() => selectDrinkDesktop(section.id, item.id)}
        onClick={() => {
          selectDrink(section.id, item.id);
          setExpandedMobileId((prev) => (prev === item.id ? null : item.id));
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectDrink(section.id, item.id);
            setExpandedMobileId((prev) => (prev === item.id ? null : item.id));
          }
        }}
        role="button"
        tabIndex={0}
        aria-expanded={isExpandedMobile}
        className="group relative cursor-pointer outline-none rounded-md focus-visible:ring-1 focus-visible:ring-[#9E3228]/55"
      >
        <div className="flex flex-col gap-1.5 sm:gap-2 transition-opacity duration-300 group-hover:opacity-65 group-focus-visible:opacity-65">
          {/* Drink Name */}
          <h3
            className={`font-sans font-bold text-[15px] sm:text-lg lg:text-[19px] leading-snug transition-colors ${isActive
              ? "text-[#9E3228]"
              : "text-[#24160F] group-hover:text-[#9E3228]"
              }`}
          >
            {activeVariant && item.rotatingNamePrefix && item.previewVariants ? (
              <>
                <span className="sr-only">{item.name}</span>
                <span aria-hidden="true" className="inline-flex flex-wrap items-center gap-x-1.5">
                  <span>{item.rotatingNamePrefix}</span>
                  <span className="relative inline-block overflow-hidden -my-0.5 leading-snug">
                    {/* Invisible sizer lấy chiều rộng lớn nhất trong các vị để không bị giật layout */}
                    <span className="invisible grid py-0.5">
                      {item.previewVariants.map((variant) => (
                        <span
                          key={variant.label}
                          className="col-start-1 row-start-1 whitespace-nowrap"
                        >
                          {variant.label}
                        </span>
                      ))}
                    </span>
                    <AnimatePresence initial={false}>
                      <motion.span
                        key={activeVariant.label}
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        exit={{ y: "-100%", opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0.01 : 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0 py-0.5 whitespace-nowrap"
                      >
                        {activeVariant.label}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
              </>
            ) : (
              item.name
            )}
          </h3>

          {/* Description + Volume (always visible on desktop) */}
          <p className="hidden lg:block text-[13.5px] leading-[1.65] text-[#6E5647] font-light">
            {item.subtitle}. {item.notes}
            <span className="ml-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#4B664C]">
              ({item.volume})
            </span>
          </p>
        </div>

        {/* Mobile Expandable Description when tapped */}
        <div className="lg:hidden">
          <AnimatePresence initial={false}>
            {isExpandedMobile && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.28,
                  ease: [0.25, 0.2, 0.75, 0.8],
                }}
                className="overflow-hidden"
              >
                <p className="pt-1.5 text-[12px] sm:text-[13px] leading-[1.6] text-[#6E5647] font-light">
                  {item.subtitle}. {item.notes}
                  <span className="ml-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-[#4B664C]">
                    ({item.volume})
                  </span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.article>
    );
  };

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#24160F] flex flex-col">
      <SiteHeader onOpenBooking={() => setBookingOpen(true)} />
      <IllustratedParchmentBackdrop />

      <main className="relative z-10 flex-1">
        {/* Top Page Intro Header (moved to very top above cup parade) */}
        <section className="relative pt-24 sm:pt-28 pb-4 sm:pb-5 overflow-x-clip">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <WordRevealHeading
              text="Phin Đậm Đà, Trà Thơm & Đặc Sản Bản Địa"
              spread
              className="menu-hero-heading font-editorial font-bold uppercase italic text-[#24160F] text-balance"
            />
          </div>
        </section>

        {/* Animated Full-Bleed Drink Cup Parade Hero (right-to-left, rolling-hill wave, 3s bright color shifts) */}
        <motion.section
          aria-label="Bộ sưu tập món nước 0205"
          initial={{ backgroundColor: PARADE_BG_COLORS[0] }}
          animate={
            prefersReducedMotion ? undefined : { backgroundColor: PARADE_BG_COLORS }
          }
          transition={{
            duration: 12,
            times: PARADE_BG_TIMES,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative h-[350px] sm:h-[415px] lg:h-[470px] w-full bg-[#11A873] overflow-hidden flex items-end select-none"
        >
          <div
            className="animate-marquee-rtl items-end"
            style={{ animationDuration: "28s" }}
          >
            {[0, 1].map((trackIdx) => (
              <div
                key={trackIdx}
                aria-hidden={trackIdx === 1}
                className="flex items-end shrink-0"
              >
                {PARADE_DRINKS.map((drink, idx) => (
                  <div
                    key={`${trackIdx}-${drink.id}`}
                    className="w-[180px] sm:w-[225px] lg:w-[270px] shrink-0 flex justify-center items-end -mb-14 sm:-mb-16"
                  >
                    <div
                      className="group animate-cup-bob flex flex-col items-center"
                      style={{
                        animationDelay: `-${((idx % PARADE_DRINKS.length) * 0.45).toFixed(2)}s`,
                      }}
                    >
                      <div className="mb-2 sm:mb-2.5 text-center px-2 relative z-10 pointer-events-none">
                        <span className="inline-block text-xs sm:text-sm tracking-[0.06em] font-medium text-[#000000] whitespace-nowrap opacity-0 translate-y-1.5 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0">
                          {drink.name}
                        </span>
                      </div>
                      <div className="h-[205px] sm:h-[268px] lg:h-[336px] flex items-end justify-center">
                        {drink.paradeCutoutImage ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={drink.paradeCutoutImage}
                            alt={drink.name}
                            draggable={false}
                            loading="eager"
                            decoding="async"
                            className="h-[200px] sm:h-[260px] lg:h-[326px] w-auto max-w-[172px] sm:max-w-[218px] lg:max-w-[262px] object-contain object-bottom drop-shadow-[0_20px_28px_rgba(0,0,0,0.34)] select-none"
                          />
                        ) : (
                          <div className="scale-[0.64] sm:scale-[0.72] lg:scale-[0.74] origin-bottom">
                            <PhinCupIllustration
                              item={drink}
                              size="hero"
                              showLid={false}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToMenuStart}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex flex-col items-center gap-1.5 px-3 py-1 text-[#000000] hover:opacity-70 transition-opacity cursor-pointer"
          >
            <ArrowDown
              className={`w-4 h-4 sm:w-5 sm:h-5 ${prefersReducedMotion ? "" : "animate-bounce"}`}
              strokeWidth={1.8}
            />
            <span className="text-xs sm:text-sm tracking-[0.06em] font-medium whitespace-nowrap">
              ( Cuộn để xem thêm )
            </span>
          </button>
        </motion.section>

        {/* Studio Beverage Showcase (6 Featured Drinks below moving cup parade) */}
        <StudioDrinkShowcase />

        <div
          id="menu-content"
          className="scroll-mt-[60px] sm:scroll-mt-[64px] pt-6 sm:pt-8 pb-12 sm:pb-16 overflow-x-clip"
        >
          <div className="max-w-[1520px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 space-y-6 lg:space-y-8">
            {/* Mobile/Tablet Collapsible Category List (KOI Thé style) */}
            <div className="lg:hidden">
              <div className="border border-[#24160F] bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={() => setMobileCatOpen((prev) => !prev)}
                  aria-expanded={mobileCatOpen}
                  aria-controls="mobile-category-dropdown"
                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#24160F] cursor-pointer outline-none"
                >
                  <span>{activeSection.browseLabel}</span>
                  {mobileCatOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#24160F]" strokeWidth={1.8} />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#24160F]" strokeWidth={1.8} />
                  )}
                </button>

                {mobileCatOpen && (
                  <nav
                    id="mobile-category-dropdown"
                    aria-label="Điều hướng nhóm thức uống"
                    className="border-t border-[#24160F] divide-y divide-[rgba(36,22,15,0.14)]"
                  >
                    {MENU_SECTIONS.map((sec) => {
                      const isCurrent = activeCategory === sec.id;
                      return (
                        <button
                          key={`mobile-opt-${sec.id}`}
                          type="button"
                          onClick={() => {
                            setMobileCatOpen(false);
                            scrollToSection(sec);
                          }}
                          aria-current={isCurrent ? "location" : undefined}
                          className={`group w-full px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors outline-none ${isCurrent
                            ? "text-[#D4500A] bg-[#F4EFE6]/60"
                            : "text-[#6E5647]/80 hover:text-[#24160F] hover:bg-[#F4EFE6]/40"
                            }`}
                        >
                          <span className="relative inline-block pb-1">
                            {sec.browseLabel}
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#D4500A] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isCurrent
                                ? "scale-x-100"
                                : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                                }`}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                )}
              </div>
            </div>

            {/* 2-Column Editorial Menu Split: Left Drink Lists, Right Single Sticky Visual (mobile) & Sticky Nav+Visual (desktop) */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
              {/* LEFT COLUMN: All Menu Categories & Items */}
              <div className="lg:col-span-8 space-y-6 sm:space-y-8">
                {MENU_SECTIONS.map((section, sectionIdx) => (
                  <section
                    key={section.id}
                    id={section.anchorId}
                    className={`scroll-mt-[60px] sm:scroll-mt-[64px] pt-10 sm:pt-12 space-y-6 sm:space-y-7 ${sectionIdx === MENU_SECTIONS.length - 1
                      ? "min-h-[calc(100vh-12rem)]"
                      : ""
                      }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      onMouseEnter={() =>
                        selectDrinkDesktop(section.id, section.items[0].id)
                      }
                      className="cursor-default"
                    >
                      <h2 className="font-sans font-extrabold uppercase tracking-[0.01em] text-[40px] sm:text-[46px] lg:text-[46px] leading-[1.04] text-[#24160F]">
                        {section.title}
                      </h2>
                    </motion.div>

                    {/* Mobile: left 57% item stack beside single sticky right visual; Desktop: full 2-col grid */}
                    <div className="w-[57%] lg:w-full pl-2 sm:pl-3 lg:pl-4">
                      {section.id === "tea" || section.id === "other" ? (
                        <div className="space-y-9 sm:space-y-11">
                          {(section.id === "tea"
                            ? [
                              { label: "Trà Lạnh", items: section.items.filter((i) => i.temperature === "iced") },
                              { label: "Trà Nóng", items: section.items.filter((i) => i.temperature === "hot") },
                            ]
                            : [
                              { label: "Đặc Trưng", items: section.items.filter((i) => i.otherGroup === "signature") },
                              { label: "Thức Uống Khác", items: section.items.filter((i) => i.otherGroup === "other") },
                            ]
                          ).map((group) => (
                            <div key={group.label} className="space-y-4 sm:space-y-5">
                              <h3
                                className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em]"
                                style={{ color: section.accent }}
                              >
                                {group.label}
                              </h3>
                              <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-x-8 lg:gap-x-12 gap-y-5 sm:gap-y-6 lg:gap-y-8">
                                {group.items.map((item, idx) =>
                                  renderMenuItemCard(item, idx, section)
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-x-8 lg:gap-x-12 gap-y-5 sm:gap-y-6 lg:gap-y-8">
                          {section.items.map((item, idx) =>
                            renderMenuItemCard(item, idx, section)
                          )}
                        </div>
                      )}
                    </div>
                  </section>
                ))}
              </div>

              {/* Mobile Right Single Sticky Visual (fixed in lower-right column, changes only on tap) */}
              <div className="lg:hidden pointer-events-none absolute inset-y-0 right-0 w-[41%] pt-[165px] sm:pt-[190px]">
                <div className="sticky top-[max(230px,calc(58svh-130px))] sm:top-[max(260px,calc(56svh-150px))]">
                  <div className="w-full max-w-[165px] sm:max-w-[230px] md:max-w-[260px] ml-auto">
                    {renderDrinkVisual(activeDrink)}
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN (Desktop Sticky): Raised Category Nav + Crossfade Drink Visual */}
              <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-[72px] lg:h-[calc(100svh-80px)] lg:items-center lg:justify-end lg:pr-6 xl:pr-4">
                <div className="flex flex-col gap-3">
                  <div className="relative z-20">{renderBrowseMenu()}</div>
                  {renderDrinkVisual(activeDrink)}
                </div>
              </aside>
            </div>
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
