"use client";

import React from "react";
import { PhinMenuItem } from "@/data/storyChapters";

export interface PhinCupIllustrationProps {
  item: PhinMenuItem;
  isHovered?: boolean;
  size?: "sm" | "hero";
}

export default function PhinCupIllustration({
  item,
  isHovered = false,
  size = "sm",
}: PhinCupIllustrationProps) {
  const isHero = size === "hero";
  const { id, palette } = item;
  const uid = id.replace(/[^a-z0-9-]/gi, "");
  const gradId = `real-liq-${uid}`;
  const clipId = `real-clip-${uid}`;

  // Dark ink over lighter/translucent drinks; warm ivory silkscreen print over deep espresso/ruby drinks
  const isLightDrink =
    Boolean(palette.useDarkInk) ||
    id === "phin-bac-xiu" ||
    id === "phin-sua-tuoi";
  const isTea = item.category === "tea";

  const printInk = isLightDrink ? "#261810" : "#FAF7F2";
  const inkFilter = isLightDrink
    ? undefined
    : "brightness(0) invert(0.97) sepia(0.08) saturate(0.45)";

  return (
    <div
      className={`relative shrink-0 select-none flex items-center justify-center ${
        isHero
          ? "w-[270px] h-[345px] sm:w-[320px] sm:h-[410px] lg:w-[390px] lg:h-[490px]"
          : "w-32 h-42 sm:w-36 sm:h-46"
      }`}
      aria-hidden="true"
    >
      {/* Companion Cutout Black 0205 Lid tucked beside lower-right */}
      <div
        className={`absolute right-0 z-0 transition-transform duration-500 ease-out ${
          isHero
            ? "bottom-4 w-24 h-24 sm:w-28 sm:h-28 lg:w-36 lg:h-36 drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)]"
            : "bottom-2 w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_6px_12px_rgba(20,11,7,0.28)]"
        } ${
          isHovered ? "translate-x-1 -translate-y-0.5 rotate-12 scale-105" : "-rotate-6"
        }`}
      >
        <div className="relative w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/lid-real-cutout.png"
            alt=""
            className="w-full h-full object-contain"
          />
          {/* Crisp 0205 italic logo + heart + WHERE OUR STORY BEGINS on lid center */}
          <svg
            viewBox="0 0 411 413"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <text
              x="206"
              y="188"
              textAnchor="middle"
              fill="#EAD9C7"
              fontSize="64"
              fontFamily="var(--font-display), Georgia, serif"
              fontStyle="italic"
              fontWeight="700"
              letterSpacing="-1"
            >
              0205
            </text>
            <line
              x1="146"
              y1="212"
              x2="188"
              y2="212"
              stroke="#EAD9C7"
              strokeOpacity="0.65"
              strokeWidth="2.2"
            />
            <path
              d="M206 221 C200 216 196 211 196 207 C196 203.5 198.8 201 202 201 C203.9 201 205.3 202.2 206 203.8 C206.7 202.2 208.1 201 210 201 C213.2 201 216 203.5 216 207 C216 211 212 216 206 221 Z"
              fill="#D4665E"
            />
            <line
              x1="224"
              y1="212"
              x2="266"
              y2="212"
              stroke="#EAD9C7"
              strokeOpacity="0.65"
              strokeWidth="2.2"
            />
            <text
              x="206"
              y="246"
              textAnchor="middle"
              fill="#EAD9C7"
              fontSize="18"
              fontWeight="600"
              letterSpacing="1.8"
              opacity="0.92"
            >
              WHERE OUR
            </text>
            <text
              x="206"
              y="269"
              textAnchor="middle"
              fill="#EAD9C7"
              fontSize="18"
              fontWeight="600"
              letterSpacing="1.8"
              opacity="0.92"
            >
              STORY BEGINS
            </text>
          </svg>
        </div>
      </div>

      {/* Main Real Cutout Cup (tactile clear PET body + dynamic drink + replaced 0205 logo & One piece + Tây Ninh/Trà Vinh artwork) */}
      <div
        className={`relative z-10 transition-transform duration-500 ease-out ${
          isHero
            ? "w-[235px] h-[304px] sm:w-[275px] sm:h-[355px] lg:w-[340px] lg:h-[440px] -translate-x-3 drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]"
            : "w-[104px] h-[135px] sm:w-[118px] sm:h-[153px] -translate-x-2 drop-shadow-[0_12px_18px_rgba(36,22,15,0.16)]"
        } ${
          isHovered ? "-translate-y-1.5 -rotate-2 scale-[1.04]" : ""
        }`}
      >
        {/* 1. Drink liquid + ice/foam/tea infusion clipped precisely inside the real cup walls */}
        <svg
          viewBox="0 0 510 660"
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.topColor} />
              <stop offset="52%" stopColor={palette.midColor} />
              <stop offset="100%" stopColor={palette.bottomColor} />
            </linearGradient>

            <clipPath id={clipId}>
              <path d="M42 108 L468 108 L412 582 C410 600 340 612 257 612 C174 612 104 600 103 582 Z" />
            </clipPath>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            {/* Main drink liquid starting below plastic rim collar */}
            <path
              d="M36 132 Q255 114 474 132 L474 620 L36 620 Z"
              fill={`url(#${gradId})`}
            />

            {/* Condensed milk / brown sugar bottom swirl */}
            {(id === "phin-sua-da" || id === "phin-den-duong-nau") && (
              <path
                d="M70 500 Q190 475 275 510 T435 492 L435 620 L70 620 Z"
                fill={palette.bottomColor}
                opacity="0.78"
              />
            )}

            {/* Layered milk ribbon for Bạc Xỉu / Sữa Tươi */}
            {(id === "phin-bac-xiu" || id === "phin-sua-tuoi") && (
              <path
                d="M40 185 Q175 162 275 192 T470 178 L470 620 L40 620 Z"
                fill={palette.midColor}
                opacity="0.9"
              />
            )}

            {/* Chamfered translucent ice cubes near top meniscus */}
            {palette.hasIce && (
              <g opacity={isLightDrink ? "0.45" : "0.24"}>
                <rect
                  x="110"
                  y="142"
                  width="68"
                  height="62"
                  rx="11"
                  transform="rotate(-12 144 173)"
                  fill="#FFFFFF"
                  stroke="#FFFFFF"
                  strokeOpacity="0.65"
                  strokeWidth="2.2"
                />
                <rect
                  x="312"
                  y="138"
                  width="70"
                  height="64"
                  rx="11"
                  transform="rotate(14 347 170)"
                  fill="#FFFFFF"
                  stroke="#FFFFFF"
                  strokeOpacity="0.65"
                  strokeWidth="2.2"
                />
                <rect
                  x="212"
                  y="152"
                  width="64"
                  height="58"
                  rx="11"
                  transform="rotate(5 244 181)"
                  fill="#FFFFFF"
                  stroke="#FFFFFF"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />
              </g>
            )}

            {/* Foam / salted cream / tea infusion shimmer cap */}
            {palette.foamColor && (
              <path
                d={
                  id === "phin-kem-muoi"
                    ? "M36 112 L474 112 L474 176 Q360 198 255 174 T36 184 Z"
                    : "M36 118 L474 118 L474 148 Q350 162 255 146 T36 152 Z"
                }
                fill={palette.foamColor}
                opacity={id === "phin-kem-muoi" ? "0.96" : isTea ? "0.45" : "0.72"}
              />
            )}

            {/* Botanical tea leaves / chia accent for cooling teas */}
            {isTea && (
              <g opacity="0.68">
                <ellipse
                  cx="134"
                  cy="146"
                  rx="16"
                  ry="6.5"
                  transform="rotate(-22 134 146)"
                  fill={palette.bottomColor}
                />
                <ellipse
                  cx="374"
                  cy="152"
                  rx="15"
                  ry="6"
                  transform="rotate(19 374 152)"
                  fill={palette.bottomColor}
                />
              </g>
            )}
          </g>
        </svg>

        {/* 2. Real Clear PET Cup Shell (cutout rim, ribbed collar, glossy cylindrical highlights, base thickness) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/cup-real-glass.png"
          alt=""
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

        {/* 3. Real Preserved Cup Print & Watercolor Scenery (Two places, TÂY NINH × TRÀ VINH, dashed route, COFFEE & TEA, Núi Bà Đen & Chùa Khmer) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/cup-real-ink.png"
          alt=""
          className="absolute inset-0 w-full h-full object-contain pointer-events-none transition-[filter] duration-300"
          style={inkFilter ? { filter: inkFilter } : undefined}
        />

        {/* 4. Replaced Signature "0205" Logo + "One piece" positioned strictly inside original slots */}
        <svg
          viewBox="0 0 510 660"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Line 2 (replaces plain 0205 under Two places): Website's italic bold Cormorant Garamond 0205 logo */}
          <text
            x="262"
            y="292"
            textAnchor="middle"
            fill={printInk}
            fontSize="86"
            fontFamily="var(--font-display), Georgia, serif"
            fontStyle="italic"
            fontWeight="700"
            letterSpacing="-2"
          >
            0205
          </text>

          {/* Line 4 (replaces One place under TÂY NINH × TRÀ VINH): One piece */}
          <text
            x="262"
            y="381"
            textAnchor="middle"
            fill={printInk}
            fontSize="54"
            fontFamily="var(--font-display), Georgia, serif"
            fontWeight="600"
            letterSpacing="-0.5"
          >
            One piece
          </text>
        </svg>
      </div>
    </div>
  );
}
