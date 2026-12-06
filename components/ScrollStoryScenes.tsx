"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { interpolate } from "flubber";
import { MapPin } from "lucide-react";
import {
  SceneryLandmark,
  TAY_NINH_PLACES,
  TRA_VINH_PLACES,
} from "@/data/storyChapters";

/**
 * Clean warm parchment background with ultra-subtle radial ambient glow
 * (zero distracting text watermark behind illustrations).
 */
export function IllustratedParchmentBackdrop() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, #FAF7F2 0%, #F4EFE6 58%, #EFE7D9 100%)",
        }}
      />
    </div>
  );
}

// Morphing SVG paths for 5-point stars (arched flanking "Two Places • One Piece")
const STAR_PATH_SHARP =
  "M 0 -10 L 2.41 -3.32 L 9.51 -3.09 L 3.90 1.27 L 5.88 8.09 L 0 4.10 L -5.88 8.09 L -3.90 1.27 L -9.51 -3.09 L -2.41 -3.32 Z";
const STAR_PATH_BLOOM =
  "M 0 -9.5 L 3.06 -4.21 L 9.04 -2.94 L 4.95 1.61 L 5.58 7.69 L 0 5.20 L -5.58 7.69 L -4.95 1.61 L -9.04 -2.94 L -3.06 -4.21 Z";

// Morphing SVG paths for the 3 coffee beans emblem
const BEAN_PATH_PLUMP =
  "M24 5 C35 5 41 13.5 41 24 C41 34.5 35 43 24 43 C13 43 7 34.5 7 24 C7 13.5 13 5 24 5 Z";
const BEAN_PATH_ELONGATED =
  "M24 3.5 C32.5 6.5 38.5 14 38.5 24 C38.5 34 33 44.5 24 44.5 C15 44.5 9.5 34 9.5 24 C9.5 14 15.5 6.5 24 3.5 Z";

function createSafeInterpolator(
  fromPath: string,
  toPath: string,
  maxSegmentLength: number
): (t: number) => string {
  try {
    return interpolate(fromPath, toPath, { maxSegmentLength });
  } catch {
    return (t: number) => (t < 0.5 ? fromPath : toPath);
  }
}

const STAR_INTERPOLATOR = createSafeInterpolator(
  STAR_PATH_SHARP,
  STAR_PATH_BLOOM,
  1.5
);
const BEAN_INTERPOLATOR = createSafeInterpolator(
  BEAN_PATH_PLUMP,
  BEAN_PATH_ELONGATED,
  1.8
);

const HERO_STARS = [
  { side: "left" as const, x: 81.9, y: 109.2, scale: 0.54, rotate: -29, opacity: 0.88, delay: 0.28, phase: 0 },
  { side: "left" as const, x: 104.9, y: 96.5, scale: 0.84, rotate: -26, opacity: 0.94, delay: 0.2, phase: 1.1 },
  { side: "left" as const, x: 133.1, y: 83.2, scale: 1.22, rotate: -22, opacity: 1, delay: 0.1, phase: 2.2 },
  { side: "right" as const, x: 506.9, y: 83.2, scale: 1.22, rotate: 22, opacity: 1, delay: 0.1, phase: 0.6 },
  { side: "right" as const, x: 535.1, y: 96.5, scale: 0.84, rotate: 26, opacity: 0.94, delay: 0.2, phase: 1.7 },
  { side: "right" as const, x: 558.1, y: 109.2, scale: 0.54, rotate: 29, opacity: 0.88, delay: 0.28, phase: 2.8 },
];

const HERO_COFFEE_BEANS = [
  {
    id: "bean-left",
    sizeClass: "w-6 h-6 sm:w-7 sm:h-7",
    baseRotate: -22,
    translateY: "translate-y-0.5",
    enterFrom: { x: -16, y: 8 },
    floatY: [0, -3.5, 0],
    floatX: [0, -1.5, 0],
    delay: 0.65,
    phase: 0,
  },
  {
    id: "bean-center",
    sizeClass: "w-8 h-8 sm:w-10 sm:h-10",
    baseRotate: 0,
    translateY: "",
    enterFrom: { x: 0, y: 14 },
    floatY: [0, -5, 0],
    floatX: [0, 0, 0],
    delay: 0.55,
    phase: 1.4,
  },
  {
    id: "bean-right",
    sizeClass: "w-6 h-6 sm:w-7 sm:h-7",
    baseRotate: 22,
    translateY: "translate-y-0.5",
    enterFrom: { x: 16, y: 8 },
    floatY: [0, -3.5, 0],
    floatX: [0, 1.5, 0],
    delay: 0.72,
    phase: 2.6,
  },
];

/**
 * Chapter 1 Visual: Badge-style editorial layout over full-bleed phin coffee background:
 * 1) Curved "Two Places • One Piece" flanked by 3 arched 5-point stars on each side
 * 2) Two crisp horizontal lines framing the preserved "0205 Coffee & Tea" logo
 * 3) Tight cluster of 3 morphing coffee beans directly beneath the bottom rule
 * 4) Weaving curves from Tây Ninh & Trà Vinh into the Bordeaux heart below
 */
export function HeartWeaveHeroVisual({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Immediate subtle zoom & heart bloom on early scroll [0 -> 0.25]
  const heartPulseScale = useTransform(scrollYProgress, [0, 0.22], [1, 1.12]);
  const numberY = useTransform(scrollYProgress, [0, 0.5], [0, -24]);
  const lowerY = useTransform(scrollYProgress, [0, 0.5], [0, 14]);

  const starRefs = useRef<Array<SVGPathElement | null>>([]);
  const beanRefs = useRef<Array<SVGPathElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;

      HERO_STARS.forEach((star, idx) => {
        const el = starRefs.current[idx];
        if (el) {
          const t = 0.5 + 0.5 * Math.sin(elapsed * 1.9 + star.phase);
          el.setAttribute("d", STAR_INTERPOLATOR(t));
        }
      });

      HERO_COFFEE_BEANS.forEach((bean, idx) => {
        const el = beanRefs.current[idx];
        if (el) {
          const t = 0.5 + 0.5 * Math.sin(elapsed * 1.65 + bean.phase);
          el.setAttribute("d", BEAN_INTERPOLATOR(t));
        }
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative w-full max-w-[820px] mx-auto flex flex-col items-center justify-center py-2 select-none">
      {/* 1. Top Curved Arch: 3 5-point Stars + "Two Places • One Piece" + 3 5-point Stars */}
      <motion.div
        style={{ y: numberY }}
        className="w-full max-w-[780px] flex flex-col items-center"
      >
        <motion.svg
          viewBox="0 0 640 120"
          className="w-full max-w-[660px] h-auto overflow-visible mb-1"
          fill="none"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <path id="hero-top-arch" d="M 132.90 94.77 A 460 460 0 0 1 507.10 94.77" />
          </defs>

          {/* 3 Left & 3 Right Arched 5-Point Stars (exact circular arc matching text) */}
          {HERO_STARS.map((star, idx) => (
            <g
              key={`star-${idx}`}
              transform={`translate(${star.x}, ${star.y}) rotate(${star.rotate}) scale(${star.scale})`}
            >
              <motion.g
                initial={{
                  opacity: 0,
                  x: star.side === "left" ? -14 : 14,
                }}
                animate={{ opacity: star.opacity, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: star.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <path
                  ref={(el) => {
                    starRefs.current[idx] = el;
                  }}
                  d={STAR_PATH_SHARP}
                  fill="#FAF7F2"
                />
              </motion.g>
            </g>
          ))}

          {/* Arched Script/Italic Text along true circular arc */}
          <text
            fill="#FAF7F2"
            fontSize="35"
            fontWeight="600"
            letterSpacing="1.2"
            className="font-editorial italic drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            <textPath
              href="#hero-top-arch"
              startOffset="50%"
              textAnchor="middle"
            >
              Two Places • One Piece
            </textPath>
          </text>
        </motion.svg>

        {/* 2. Top/Bottom Framing Rules sized tightly to match "0205 Coffee & Tea" width */}
        <div className="inline-flex flex-col items-stretch max-w-full">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-px bg-[#FAF7F2]/85 origin-center -mb-4 sm:-mb-6 md:-mb-7"
          />

          {/* Single-row "0205 Coffee & Tea" preserving original logo styling */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-row flex-wrap sm:flex-nowrap items-baseline justify-center gap-3 sm:gap-4 md:gap-5 px-1 sm:px-1.5 pt-0 pb-3.5 sm:pb-4 text-center"
          >
            <span className="font-editorial font-bold italic text-[74px] sm:text-[106px] md:text-[128px] leading-none tracking-tight text-[#FAF7F2] drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              0205
            </span>
            <span className="text-2xl sm:text-[32px] md:text-[42px] lg:text-[50px] font-medium uppercase tracking-[0.15em] text-[#D7C3AE]/90 whitespace-nowrap drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
              Coffee &amp; Tea
            </span>
          </motion.h1>

          {/* Bottom Horizontal Framing Rule (snug against logo) */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-px bg-[#FAF7F2]/85 origin-center"
          />
        </div>
      </motion.div>

      {/* 3. Tight Cluster of 3 Morphing Coffee Beans directly under the bottom rule */}
      <motion.div
        style={{ y: lowerY }}
        className="mt-2.5 sm:mt-3 flex items-center justify-center gap-0.5 sm:gap-1"
        aria-hidden="true"
      >
        {HERO_COFFEE_BEANS.map((bean, idx) => (
          <motion.div
            key={bean.id}
            className={bean.translateY}
            initial={{ opacity: 0, x: bean.enterFrom.x, y: bean.enterFrom.y }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.7,
              delay: bean.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.div
              animate={{
                y: bean.floatY,
                x: bean.floatX,
                rotate: [bean.baseRotate - 3, bean.baseRotate + 3, bean.baseRotate - 3],
              }}
              transition={{
                duration: 4 + idx * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg
                viewBox="0 0 48 48"
                className={`${bean.sizeClass} drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]`}
                fill="none"
              >
                <path
                  ref={(el) => {
                    beanRefs.current[idx] = el;
                  }}
                  d={BEAN_PATH_PLUMP}
                  fill="#FAF7F2"
                />
                <path
                  d="M24 8.5 C20 16 28 32 24 39.5"
                  stroke="#1C0F08"
                  strokeOpacity="0.92"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* 4. Weaving Curves from Tây Ninh & Trà Vinh forming a compact outline Heart (no red fill) */}
      <div className="relative w-full max-w-[660px] mt-1">
        <svg
          viewBox="0 0 640 140"
          className="w-full h-auto overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* Subtle guide dashed tracks */}
          <path
            d="M 28 40 C 145 40, 230 104, 320 122"
            stroke="#FAF7F2"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <path
            d="M 612 40 C 495 40, 410 104, 320 122"
            stroke="#FAF7F2"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 5"
          />

          <motion.g
            style={{
              scale: heartPulseScale,
              transformOrigin: "320px 86px",
            }}
          >
            {/* Left Curve (Tây Ninh) — draws into compact left half of heart */}
            <motion.path
              d="M 28 40 C 125 40, 195 82, 265 65 C 292 58, 310 56, 320 69 C 304 48, 278 55, 282 80 C 285 101, 305 113, 320 124"
              stroke="#FAF7F2"
              strokeOpacity="0.92"
              strokeWidth="1.75"
              strokeLinecap="round"
              initial={{ pathLength: 0.05, opacity: 0.25 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Right Curve (Trà Vinh) — symmetric mirror drawing into right half of heart */}
            <motion.path
              d="M 612 40 C 515 40, 445 82, 375 65 C 348 58, 330 56, 320 69 C 336 48, 362 55, 358 80 C 355 101, 335 113, 320 124"
              stroke="#E5B887"
              strokeWidth="1.75"
              strokeLinecap="round"
              initial={{ pathLength: 0.05, opacity: 0.25 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.g>

          {/* Symmetric Region Pin Labels (outer <g> locks translate coordinates) */}
          <g transform="translate(28, 40)">
            <motion.g
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <circle r="4.5" fill="#E5B887" />
              <text
                x="0"
                y="-13"
                textAnchor="start"
                fill="#FAF7F2"
                fillOpacity="0.9"
                fontSize="10"
                letterSpacing="2.2"
                fontWeight="500"
              >
                TÂY NINH
              </text>
            </motion.g>
          </g>

          <g transform="translate(612, 40)">
            <motion.g
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <circle r="4.5" fill="#E5B887" />
              <text
                x="0"
                y="-13"
                textAnchor="end"
                fill="#FAF7F2"
                fillOpacity="0.9"
                fontSize="10"
                letterSpacing="2.2"
                fontWeight="500"
              >
                TRÀ VINH
              </text>
            </motion.g>
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Chapter 2 Interactive + Scroll-Driven Scene: Tây Ninh
 * Features sharpened Núi Bà Đen & rice fields with scroll parallax,
 * smooth pointer 2.5D tilt/parallax, and clickable landmark pins.
 */
export function TayNinhScrollScene({
  sectionRef,
  onSelectLandmark,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  onSelectLandmark?: (landmark: SceneryLandmark) => void;
}) {
  const [activePin, setActivePin] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll parallax
  const peakY = useTransform(scrollYProgress, [0.05, 0.55, 0.95], [70, 0, -40]);
  const peakOpacity = useTransform(scrollYProgress, [0.06, 0.32, 0.9], [0, 1, 0.92]);
  const peakScale = useTransform(scrollYProgress, [0.06, 0.5], [0.94, 1.03]);

  const fieldsY = useTransform(scrollYProgress, [0.1, 0.58, 0.95], [45, 0, -18]);
  const fieldsOpacity = useTransform(scrollYProgress, [0.12, 0.38, 0.9], [0, 1, 0.94]);

  // Direct mouse-hover 2.5D parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smX = useSpring(mx, { stiffness: 140, damping: 22 });
  const smY = useSpring(my, { stiffness: 140, damping: 22 });
  const peakHoverX = useTransform(smX, [-1, 1], [-10, 10]);
  const peakHoverY = useTransform(smY, [-1, 1], [-7, 7]);
  const fieldsHoverX = useTransform(smX, [-1, 1], [14, -14]);
  const fieldsHoverY = useTransform(smY, [-1, 1], [9, -9]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    setActivePin(null);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full aspect-[4/3] max-w-[640px] mx-auto select-none group"
    >
      {/* Layer 1: Núi Bà Đen Peak, Clouds & Cable Car */}
      <motion.div
        style={{
          y: peakY,
          opacity: peakOpacity,
          scale: peakScale,
          x: peakHoverX,
          translateY: peakHoverY,
        }}
        className="absolute inset-x-0 top-0 h-[70%]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/layers/tayninh-peak.png"
          alt="Minh họa Núi Bà Đen và tuyến cáp treo Tây Ninh"
          className="w-full h-full object-contain object-top drop-shadow-[0_12px_28px_rgba(36,22,15,0.08)]"
        />

        {/* Interactive Pin 1: Đỉnh Núi & Cáp Treo */}
        <button
          type="button"
          onMouseEnter={() => setActivePin("peak")}
          onClick={() => onSelectLandmark?.(TAY_NINH_PLACES[0])}
          aria-label="Khám phá Núi Bà Đen & Tuyến Cáp Treo"
          className="absolute left-[36%] top-[14%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/94 backdrop-blur-sm border border-[rgba(36,22,15,0.14)] px-2.5 py-1 text-xs uppercase tracking-[0.12em] text-[#24160F] shadow-sm hover:border-[#9E3228] hover:scale-105 transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#9E3228] animate-pulse" />
          <span>Đỉnh 986m • Cáp Treo</span>
        </button>

        {/* Interactive Pin 2: Cáp treo / Hồ Dầu Tiếng */}
        <button
          type="button"
          onMouseEnter={() => setActivePin("pin")}
          onClick={() => onSelectLandmark?.(TAY_NINH_PLACES[2])}
          aria-label="Khám phá Hồ Dầu Tiếng Tây Ninh"
          className={`absolute right-[6%] top-[62%] flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs uppercase tracking-[0.12em] backdrop-blur-sm transition-all cursor-pointer ${activePin === "pin"
              ? "bg-[#24160F] text-[#FAF7F2] border-[#24160F]"
              : "bg-[#FAF7F2]/92 text-[#6E5647] border-[rgba(36,22,15,0.12)] hover:text-[#24160F] hover:border-[#B57F4A]"
            }`}
        >
          <MapPin className="w-2.5 h-2.5 text-[#9E3228]" strokeWidth={1.5} />
          <span>Hồ Dầu Tiếng</span>
        </button>
      </motion.div>

      {/* Layer 2: Rice Fields Foreground */}
      <motion.div
        style={{
          y: fieldsY,
          opacity: fieldsOpacity,
          x: fieldsHoverX,
          translateY: fieldsHoverY,
        }}
        className="absolute inset-x-0 bottom-0 h-[42%] pointer-events-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/layers/tayninh-fields.png"
          alt="Minh họa cánh đồng Tây Ninh"
          className="w-full h-full object-contain object-bottom"
        />
      </motion.div>
    </div>
  );
}

/**
 * Chapter 3 Interactive + Scroll-Driven Scene: Trà Vinh
 * Features sharpened Khmer Pagoda, ancient trees & lotus pond with scroll parallax,
 * smooth pointer 2.5D depth, and clickable landmark pins.
 */
export function TraVinhScrollScene({
  sectionRef,
  onSelectLandmark,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  onSelectLandmark?: (landmark: SceneryLandmark) => void;
}) {
  const [activePin, setActivePin] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const pagodaY = useTransform(scrollYProgress, [0.05, 0.55, 0.95], [70, 0, -35]);
  const pagodaOpacity = useTransform(scrollYProgress, [0.06, 0.32, 0.9], [0, 1, 0.92]);
  const pagodaScale = useTransform(scrollYProgress, [0.06, 0.5], [0.94, 1.03]);

  const lotusY = useTransform(scrollYProgress, [0.1, 0.58, 0.95], [45, 0, -16]);
  const lotusScrollX = useTransform(scrollYProgress, [0.1, 0.88], [-18, 14]);
  const lotusOpacity = useTransform(scrollYProgress, [0.12, 0.4, 0.9], [0, 1, 0.94]);

  // Direct mouse-hover 2.5D parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smX = useSpring(mx, { stiffness: 140, damping: 22 });
  const smY = useSpring(my, { stiffness: 140, damping: 22 });
  const pagodaHoverX = useTransform(smX, [-1, 1], [-10, 10]);
  const pagodaHoverY = useTransform(smY, [-1, 1], [-7, 7]);
  const lotusHoverX = useTransform(smX, [-1, 1], [14, -14]);
  const lotusHoverY = useTransform(smY, [-1, 1], [8, -8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    setActivePin(null);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full aspect-[4/3] max-w-[640px] mx-auto select-none group"
    >
      {/* Layer 1: Golden Khmer Pagoda & Ancient Trees */}
      <motion.div
        style={{
          y: pagodaY,
          opacity: pagodaOpacity,
          scale: pagodaScale,
          x: pagodaHoverX,
          translateY: pagodaHoverY,
        }}
        className="absolute inset-x-0 top-0 h-[69%]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/layers/travinh-pagoda.png"
          alt="Minh họa Chùa Khmer và cây cổ thụ Trà Vinh"
          className="w-full h-full object-contain object-top drop-shadow-[0_12px_28px_rgba(36,22,15,0.08)]"
        />

        {/* Interactive Pin 1: Chùa Âng Cổ Tự */}
        <button
          type="button"
          onMouseEnter={() => setActivePin("pagoda")}
          onClick={() => onSelectLandmark?.(TRA_VINH_PLACES[0])}
          aria-label="Khám phá Chùa Âng Trà Vinh"
          className="absolute left-[55%] top-[16%] -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/94 backdrop-blur-sm border border-[rgba(36,22,15,0.14)] px-2.5 py-1 text-xs uppercase tracking-[0.12em] text-[#24160F] shadow-sm hover:border-[#9E3228] hover:scale-105 transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#B57F4A] animate-pulse" />
          <span>Chùa Khmer Cổ</span>
        </button>
      </motion.div>

      {/* Layer 2: Lotus Pond Foreground */}
      <motion.div
        style={{
          y: lotusY,
          x: lotusScrollX,
          opacity: lotusOpacity,
          translateX: lotusHoverX,
          translateY: lotusHoverY,
        }}
        className="absolute inset-x-0 bottom-0 h-[41%]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/layers/travinh-lotus.png"
          alt="Minh họa hồ sen Trà Vinh"
          className="w-full h-full object-contain object-bottom pointer-events-none"
        />

        {/* Interactive Pin 2: Ao Bà Om & Hồ Sen */}
        <button
          type="button"
          onMouseEnter={() => setActivePin("lotus")}
          onClick={() => onSelectLandmark?.(TRA_VINH_PLACES[1])}
          aria-label="Khám phá Ao Bà Om & Hồ Sen Trà Vinh"
          className={`absolute left-[18%] bottom-[16%] flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs uppercase tracking-[0.12em] backdrop-blur-sm transition-all cursor-pointer ${activePin === "lotus"
              ? "bg-[#24160F] text-[#FAF7F2] border-[#24160F]"
              : "bg-[#FAF7F2]/92 text-[#6E5647] border-[rgba(36,22,15,0.12)] hover:text-[#24160F] hover:border-[#4B664C]"
            }`}
        >
          <MapPin className="w-2.5 h-2.5 text-[#4B664C]" strokeWidth={1.5} />
          <span>Ao Sen Cổ Thụ</span>
        </button>
      </motion.div>
    </div>
  );
}
