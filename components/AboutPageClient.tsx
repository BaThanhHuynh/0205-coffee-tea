"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useSmoothScroll } from "@/lib/useSmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ReservationModal from "@/components/ReservationModal";
import WordRevealHeading from "@/components/WordRevealHeading";

export interface AboutNotebookEntry {
  step: string;
  tabLabel: string;
  title: string;
  imageUrl: string;
  videoUrl?: string;
  mediaPositionClass?: string;
  imageAlt: string;
  caption: string;
  paragraphs: string[];
  highlight?: string;
  welcome?: string;
}

interface SlideTheme {
  bg: string;
  eyebrowColor: string;
  titleColor: string;
  bodyColor: string;
  arcColor: string;
  ringBorder: string;
  welcomeColor: string;
}

const SLIDE_THEMES: SlideTheme[] = [
  {
    bg: "#F4EFE6",
    eyebrowColor: "text-[#8A4D24]",
    titleColor: "text-[#24160F]",
    bodyColor: "text-[#3B261A]",
    arcColor: "#D9B684",
    ringBorder: "border-[#D7C2A3]",
    welcomeColor: "text-[#9E3228]",
  },
  {
    bg: "#384E3B",
    eyebrowColor: "text-[#E5B887]",
    titleColor: "text-[#FAF7F2]",
    bodyColor: "text-[#FAF7F2]/90",
    arcColor: "#F3DFC1",
    ringBorder: "border-[#FAF7F2]/25",
    welcomeColor: "text-[#E5B887]",
  },
  {
    bg: "#24160F",
    eyebrowColor: "text-[#E5B887]",
    titleColor: "text-[#FAF7F2]",
    bodyColor: "text-[#FAF7F2]/88",
    arcColor: "#E5B887",
    ringBorder: "border-[#E5B887]/35",
    welcomeColor: "text-[#E5B887]",
  },
  {
    bg: "#752922",
    eyebrowColor: "text-[#F5D6B3]",
    titleColor: "text-[#FAF7F2]",
    bodyColor: "text-[#FAF7F2]/92",
    arcColor: "#F5D6B3",
    ringBorder: "border-[#F5D6B3]/35",
    welcomeColor: "text-[#F5D6B3]",
  },
  {
    bg: "#FBF4E4",
    eyebrowColor: "text-[#9E3228]",
    titleColor: "text-[#24160F]",
    bodyColor: "text-[#352116]",
    arcColor: "#D9B684",
    ringBorder: "border-[#D6C1A0]",
    welcomeColor: "text-[#9E3228]",
  },
];

// Piecewise scroll curve: short readable dwell on each full-screen slide, smooth right-to-left glide between slides
const SCROLL_STOPS = [0, 0.08, 0.22, 0.32, 0.45, 0.55, 0.68, 0.78, 0.91, 1];

export default function AboutPageClient({
  entries,
}: {
  entries: AboutNotebookEntry[];
}) {
  useSmoothScroll();
  const trackRef = useRef<HTMLElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const xStops = useMemo(() => {
    if (entries.length === 5) {
      return [
        "0vw",
        "0vw",
        "-100vw",
        "-100vw",
        "-200vw",
        "-200vw",
        "-300vw",
        "-300vw",
        "-400vw",
        "-400vw",
      ];
    }
    return undefined;
  }, [entries.length]);

  const linearX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${Math.max(0, entries.length - 1) * 100}vw`]
  );
  const steppedX = useTransform(
    scrollYProgress,
    SCROLL_STOPS,
    xStops ?? [
      "0vw",
      "0vw",
      "-100vw",
      "-100vw",
      "-200vw",
      "-200vw",
      "-300vw",
      "-300vw",
      "-400vw",
      "-400vw",
    ]
  );
  const trackX = xStops ? steppedX : linearX;

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#24160F] flex flex-col">
      <SiteHeader onOpenBooking={() => setBookingOpen(true)} />

      <main className="relative z-10 flex-1">
        {/* Top Editorial Intro Header (above full-screen storytelling track) */}
        <section className="relative bg-[#F4EFE6] pt-24 sm:pt-28 pb-6 sm:pb-8">
          <div className="max-w-[1520px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12">
            <div className="max-w-[980px] space-y-4">
              <WordRevealHeading
                text="0205 – Từ Một Ước Mơ Nhỏ Đến Một Góc Cà Phê Phin 0205"
                className="font-editorial font-bold italic text-4xl sm:text-5xl lg:text-6xl leading-[1.12] text-[#24160F]"
              />

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#6E5647] font-light"
              >
                <span>Cuộn xuống</span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  aria-hidden="true"
                >
                  <ArrowDown className="w-3.5 h-3.5 text-[#9E3228]" />
                </motion.span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Full-Viewport Horizontal Scroll Story Gallery (moves right-to-left on vertical scroll) */}
        <section
          ref={trackRef}
          aria-label="Hành trình 0205 — Về Chúng Mình"
          className="relative w-full"
          style={{ height: `${Math.max(3, entries.length) * 100}vh` }}
        >
          <div className="sticky top-0 h-dvh w-full overflow-hidden">
            {/* Horizontal Sliding Track of Full-Viewport Panels */}
            <motion.div
              style={{
                x: trackX,
                width: `${entries.length * 100}vw`,
              }}
              className="flex h-full will-change-transform"
            >
              {entries.map((entry, idx) => {
                const theme = SLIDE_THEMES[idx % SLIDE_THEMES.length];
                return (
                  <article
                    key={entry.step}
                    style={{ backgroundColor: theme.bg }}
                    className="relative w-screen h-full shrink-0 flex items-center pt-[72px] sm:pt-[80px] pb-8 sm:pb-10 overflow-y-auto overflow-x-hidden"
                  >
                    <div className="w-full max-w-[1520px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-6 lg:gap-12 items-center my-auto">
                      {/* Left Column: Uniform Cup-Framed Centered Title + Clean Left-Aligned Narrative */}
                      <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-center space-y-3.5 sm:space-y-5 lg:space-y-7">
                        {/* Cup-Rim & Base Curved Framing around Centered Title */}
                        <div className="flex flex-col items-center space-y-3 sm:space-y-4">
                          <svg
                            viewBox="0 0 220 24"
                            className="w-36 sm:w-44 lg:w-48 h-auto"
                            aria-hidden="true"
                          >
                            <path
                              d="M 8 4 Q 110 16 212 4 L 209 14 Q 110 24 11 14 Z"
                              fill={theme.arcColor}
                            />
                          </svg>

                          <h2
                            className={`font-sans font-extrabold uppercase tracking-[0.04em] text-lg sm:text-2xl lg:text-[28px] leading-[1.25] text-center max-w-[23ch] px-2 ${theme.titleColor}`}
                          >
                            {entry.title}
                          </h2>

                          <svg
                            viewBox="0 0 150 22"
                            className="w-24 sm:w-32 lg:w-36 h-auto"
                            aria-hidden="true"
                          >
                            <path
                              d="M 8 4 Q 75 13 142 4 L 138 14 Q 75 22 12 14 Z"
                              fill={theme.arcColor}
                            />
                          </svg>
                        </div>

                        {/* Uniform Left-Aligned Body Paragraph Block */}
                        <div
                          className={`w-full max-w-[48ch] mx-auto text-left space-y-2.5 sm:space-y-3 text-[13.5px] sm:text-[15.5px] leading-[1.72] sm:leading-[1.8] font-normal ${theme.bodyColor}`}
                        >
                          {entry.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}

                          {entry.highlight && (
                            <p className={`font-semibold ${theme.titleColor}`}>
                              {entry.highlight}
                            </p>
                          )}

                          {entry.welcome && (
                            <p
                              className={`pt-0.5 font-editorial font-bold italic text-lg sm:text-xl ${theme.welcomeColor}`}
                            >
                              {entry.welcome}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Right Column: Large Circular Illustration */}
                      <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center">
                        <div
                          className={`relative w-[155px] h-[155px] sm:w-[210px] sm:h-[210px] md:w-[240px] md:h-[240px] lg:w-[390px] lg:h-[390px] xl:w-[440px] xl:h-[440px] rounded-full overflow-hidden border-[4px] sm:border-[6px] shadow-[0_24px_60px_rgba(14,7,4,0.28)] ${theme.ringBorder}`}
                        >
                          {entry.videoUrl && !failedVideos[entry.step] ? (
                            <video
                              src={entry.videoUrl}
                              poster={entry.imageUrl}
                              aria-label={entry.imageAlt}
                              autoPlay={!prefersReducedMotion}
                              loop
                              muted
                              playsInline
                              preload="metadata"
                              onError={() =>
                                setFailedVideos((prev) => ({
                                  ...prev,
                                  [entry.step]: true,
                                }))
                              }
                              className={`w-full h-full object-cover block ${entry.mediaPositionClass ?? "object-center"
                                }`}
                            />
                          ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={entry.imageUrl}
                              alt={entry.imageAlt}
                              className={`w-full h-full object-cover block ${entry.mediaPositionClass ?? "object-center"
                                }`}
                              loading={idx <= 1 ? "eager" : "lazy"}
                            />
                          )}
                        </div>
                        <p
                          className={`mt-2.5 sm:mt-3.5 font-editorial italic text-xs sm:text-sm text-center opacity-85 ${theme.eyebrowColor}`}
                        >
                          {entry.caption}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Closing Torn Vintage Note Card with Small Red Pushpin */}
        <section className="relative py-16 sm:py-24 px-5 sm:px-8 md:px-10 lg:px-12 bg-[#F4EFE6]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[960px] mx-auto relative pt-4"
          >
            {/* Outer drop-shadow follows the torn paper silhouette */}
            <div className="relative drop-shadow-[0_18px_32px_rgba(36,22,15,0.16)]">
              {/* Subtle aged backing scrap paper peeking behind */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-x-3 inset-y-1.5 bg-[#E6D5B8] rotate-[0.9deg] opacity-80"
                style={{
                  clipPath:
                    "polygon(0.6% 2.2%, 12% 1.2%, 28% 2.1%, 46% 1.1%, 67% 2.3%, 84% 1.2%, 99.2% 2.4%, 99.6% 28%, 98.9% 54%, 99.5% 81%, 98.7% 98.2%, 82% 99.1%, 63% 97.9%, 41% 99.2%, 19% 98%, 1.1% 99%, 0.4% 72%, 1% 42%)",
                }}
              />

              {/* Small Red Pushpin at Top-Center */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 -top-3.5 z-20 pointer-events-none select-none drop-shadow-[0_4px_5px_rgba(20,10,5,0.35)]"
              >
                <svg viewBox="0 0 40 44" className="w-8 h-9" fill="none">
                  <ellipse
                    cx="23"
                    cy="34"
                    rx="5.5"
                    ry="2.2"
                    fill="#24160F"
                    fillOpacity="0.22"
                  />
                  <path d="M19.5 23 L21.5 23 L20.5 34 Z" fill="#6D635B" />
                  <ellipse cx="20" cy="21" rx="8.5" ry="4.2" fill="#7D1F18" />
                  <ellipse cx="20" cy="19.5" rx="8.5" ry="4" fill="#B52B22" />
                  <path
                    d="M15.5 11.5 L24.5 11.5 L23 19.5 L17 19.5 Z"
                    fill="#9E251D"
                  />
                  <ellipse cx="20" cy="11" rx="10.5" ry="5.5" fill="#C9372C" />
                  <ellipse cx="20" cy="9.8" rx="9.6" ry="4.6" fill="#DE473C" />
                  <ellipse
                    cx="16.5"
                    cy="8.5"
                    rx="3.4"
                    ry="1.4"
                    transform="rotate(-14 16.5 8.5)"
                    fill="#FFD7D2"
                    fillOpacity="0.65"
                  />
                </svg>
              </div>

              {/* Main Torn Vintage Note Paper (Horizontal Layout) */}
              <div
                className="relative z-10 -rotate-[0.35deg] px-7 sm:px-11 md:px-14 pt-12 pb-10 sm:pb-12 text-[#24160F]"
                style={{
                  background:
                    "linear-gradient(160deg, #FBF4E4 0%, #F5E9D1 56%, #EEDEC0 100%)",
                  clipPath:
                    "polygon(0.5% 1.8%, 5% 0.9%, 11% 2.1%, 17% 1.0%, 24% 2.2%, 31% 1.1%, 38% 1.9%, 45% 0.8%, 52% 2.1%, 59% 1.0%, 66% 2.0%, 73% 0.9%, 80% 2.1%, 87% 1.1%, 94% 2.0%, 99.4% 1.3%, 98.9% 16%, 99.6% 32%, 98.8% 49%, 99.5% 66%, 97.9% 79%, 99.3% 86%, 98.8% 98.4%, 93% 97.6%, 86% 98.9%, 79% 97.7%, 71% 99.0%, 64% 97.8%, 56% 98.9%, 48% 97.5%, 40% 99.1%, 32% 97.8%, 24% 98.8%, 16% 97.6%, 9% 99.0%, 3% 97.9%, 0.7% 98.6%, 1.2% 83%, 0.4% 67%, 1.3% 50%, 0.5% 33%, 1.1% 17%)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(139, 102, 66, 0.14) 31px, rgba(139, 102, 66, 0.14) 32px)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, transparent 58%, rgba(164, 122, 74, 0.16) 100%)",
                  }}
                />

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-10 items-center">
                  {/* Left: Note Title & Main Quote */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="flex items-center gap-2.5">
                      <span className="h-[1.5px] w-6 bg-[#9E3228]/70" />
                      <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#8A4D24]">
                        Gửi bạn từ 0205
                      </span>
                    </div>

                    <h3 className="font-editorial font-bold italic text-2xl sm:text-[30px] leading-[1.2] tracking-tight text-[#24160F]">
                      MỘT GÓC NHỎ, GỬI TRỌN CHÂN TÌNH
                    </h3>

                    <blockquote className="font-editorial italic text-[19px] sm:text-[21px] leading-[1.55] text-[#352116] border-l-2 border-[#B57F4A]/80 pl-4">
                      “0205 có thể chưa phải là một nơi thật lớn, cũng chẳng có
                      điều gì quá xa hoa. Nhưng trong từng ly nước được trao đi,
                      chúng mình luôn gửi gắm sự chỉn chu, tâm huyết và niềm vui
                      của những người đang từng ngày vun đắp cho ước mơ của
                      mình.”
                    </blockquote>
                  </div>

                  {/* Right: Message Paragraphs & Closing Wish */}
                  <div className="md:col-span-7 md:border-l md:border-[#8B6642]/25 md:pl-8 lg:pl-10 space-y-4 text-sm sm:text-[15px] leading-[1.8] text-[#3B261A]">
                    <p>
                      Với chúng mình, mỗi vị khách ghé 0205 đều là một niềm vui.
                      Dù là một ly cà phê mang đi, một buổi chiều ngồi lại hay
                      đôi ba câu chuyện vu vơ, tất cả đều trở thành những kỷ
                      niệm đáng quý trên hành trình trưởng thành của 0205.
                    </p>

                    <p>
                      Cảm ơn bạn đã dành một chút thời gian ghé thăm và cho chúng
                      mình cơ hội được phục vụ.
                    </p>

                    <p className="font-semibold text-[#24160F]">
                      Hy vọng 0205 sẽ luôn là một góc nhỏ thân quen, nơi bạn có
                      thể tìm thấy một thức uống yêu thích và một chút bình yên
                      giữa những bộn bề thường nhật.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <SiteFooter />

      <ReservationModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
