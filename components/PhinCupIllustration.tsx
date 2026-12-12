"use client";

import React, { useId } from "react";
import { PhinMenuItem } from "@/data/storyChapters";

export interface PhinCupIllustrationProps {
  item: PhinMenuItem;
  isHovered?: boolean;
  size?: "sm" | "hero";
  showLid?: boolean;
}

export default function PhinCupIllustration({
  item,
  isHovered = false,
  size = "sm",
  showLid = true,
}: PhinCupIllustrationProps) {
  const isHero = size === "hero";
  const { id, palette, paradeCutoutImage } = item;
  const reactId = useId().replace(/:/g, "");
  const uid = id.replace(/[^a-z0-9-]/gi, "");
  const gradId = `real-liq-${uid}-${reactId}`;
  const clipId = `real-clip-${uid}-${reactId}`;

  // Dark ink over lighter/translucent drinks; warm ivory silkscreen print over deep espresso/ruby drinks
  const isLightDrink =
    Boolean(palette.useDarkInk) ||
    id === "phin-bac-xiu" ||
    id === "phin-sua-tuoi";
  const isTea = item.category === "tea";
  const hasSaltedCream =
    id === "phin-kem-muoi" ||
    id === "tra-sen-vang-kem-muoi" ||
    id === "khac-cacao-kem-muoi";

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
      {showLid && (
        <div
          className={`absolute ${
            paradeCutoutImage ? "right-2 sm:right-3 lg:right-4" : "right-0"
          } z-0 transition-transform duration-500 ease-out ${
            isHero
              ? "bottom-4 w-24 h-24 sm:w-28 sm:h-28 lg:w-36 lg:h-36 drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)]"
              : "bottom-2 w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_6px_12px_rgba(20,11,7,0.28)]"
          } ${
            isHovered ? "translate-x-1 -translate-y-0.5 rotate-12 scale-105" : "-rotate-6"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/brand/lid-0205-new.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Main Real Cutout Cup (tactile clear PET body + dynamic drink + 0205 COFFEE & TEA artwork) */}
      <div
        className={`relative z-10 transition-transform duration-500 ease-out ${
          isHero
            ? `w-[235px] h-[304px] sm:w-[275px] sm:h-[355px] lg:w-[340px] lg:h-[440px] ${
                showLid ? "-translate-x-3" : ""
              } drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]`
            : `w-[104px] h-[135px] sm:w-[118px] sm:h-[153px] ${
                showLid ? "-translate-x-2" : ""
              } drop-shadow-[0_12px_18px_rgba(36,22,15,0.16)]`
        } ${
          isHovered ? "-translate-y-1.5 -rotate-2 scale-[1.04]" : ""
        }`}
      >
        {paradeCutoutImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={paradeCutoutImage}
            alt={item.name}
            draggable={false}
            className="w-full h-full object-contain select-none"
          />
        ) : (
          <>
            {/* 1. Drink liquid + ice/foam/tea infusion clipped precisely inside the real cup walls */}
            <svg
          viewBox="0 0 533 683"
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
              <path d="M47 124 Q266 114 485 124 L430 604 C427 624 355 634 268 634 C181 634 112 624 110 604 Z" />
            </clipPath>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            <g transform="translate(8, 0) scale(1.035)">
            {/* Main drink liquid starting above clipPath meniscus so corners never expose gaps */}
            <path
              d="M32 114 Q255 102 478 114 L478 620 L32 620 Z"
              fill={`url(#${gradId})`}
            />

            {/* Condensed milk / brown sugar bottom swirl */}
            {(id === "phin-sua-da" ||
              id === "phin-den-duong-nau" ||
              id === "khac-cacao-sua-da") && (
              <path
                d="M70 500 Q190 475 275 510 T435 492 L435 620 L70 620 Z"
                fill={palette.bottomColor}
                opacity="0.78"
              />
            )}

            {/* Layered milk ribbon for Bạc Xỉu / Sữa Tươi / Matcha Latte */}
            {(id === "phin-bac-xiu" || id === "phin-sua-tuoi") && (
              <path
                d="M40 185 Q175 162 275 192 T470 178 L470 620 L40 620 Z"
                fill={palette.midColor}
                opacity="0.9"
              />
            )}
            {id === "khac-matcha-latte" && (
              <path
                d="M40 215 Q175 190 275 220 T470 205 L470 620 L40 620 Z"
                fill="#F6F0E4"
                opacity="0.92"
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
                  hasSaltedCream
                    ? "M36 112 L474 112 L474 176 Q360 198 255 174 T36 184 Z"
                    : "M36 118 L474 118 L474 148 Q350 162 255 146 T36 152 Z"
                }
                fill={palette.foamColor}
                opacity={hasSaltedCream ? "0.96" : isTea ? "0.45" : "0.72"}
              />
            )}

            {/* Distinct botanical / fruit garnishes per tea variant */}
            {id === "tra-vai-hat-chia" && (
              <g>
                <ellipse cx="146" cy="166" rx="22" ry="15" transform="rotate(-14 146 166)" fill="#FFF4ED" fillOpacity="0.86" />
                <ellipse cx="362" cy="176" rx="20" ry="14" transform="rotate(16 362 176)" fill="#FFF4ED" fillOpacity="0.82" />
                <circle cx="195" cy="158" r="2.8" fill="#3A261B" opacity="0.8" />
                <circle cx="235" cy="178" r="2.4" fill="#3A261B" opacity="0.75" />
                <circle cx="272" cy="160" r="2.8" fill="#3A261B" opacity="0.8" />
                <circle cx="310" cy="186" r="2.5" fill="#3A261B" opacity="0.72" />
                <circle cx="168" cy="202" r="2.4" fill="#3A261B" opacity="0.72" />
                <circle cx="292" cy="208" r="2.6" fill="#3A261B" opacity="0.68" />
                <circle cx="222" cy="222" r="2.2" fill="#3A261B" opacity="0.62" />
              </g>
            )}
            {id === "tra-sen-vang-kem-muoi" && (
              <g opacity="0.9">
                <ellipse cx="168" cy="196" rx="13" ry="9" transform="rotate(-18 168 196)" fill="#F3D27A" />
                <ellipse cx="256" cy="204" rx="12" ry="8.5" transform="rotate(12 256 204)" fill="#F3D27A" />
                <ellipse cx="344" cy="194" rx="13" ry="9" transform="rotate(20 344 194)" fill="#F3D27A" />
              </g>
            )}
            {id === "tra-long-nhan-que-hoa" && (
              <g>
                <ellipse cx="152" cy="168" rx="19" ry="13" transform="rotate(-16 152 168)" fill="#F8E9C8" fillOpacity="0.85" />
                <ellipse cx="352" cy="174" rx="18" ry="12" transform="rotate(18 352 174)" fill="#F8E9C8" fillOpacity="0.82" />
                <circle cx="218" cy="160" r="3.2" fill="#FCE07B" opacity="0.92" />
                <circle cx="268" cy="174" r="2.8" fill="#FCE07B" opacity="0.88" />
                <circle cx="304" cy="156" r="3.2" fill="#FCE07B" opacity="0.92" />
                <circle cx="192" cy="194" r="2.6" fill="#FCE07B" opacity="0.8" />
              </g>
            )}
            {id === "luc-tra-mang-cau" && (
              <g>
                <ellipse cx="138" cy="154" rx="18" ry="7" transform="rotate(-24 138 154)" fill="#4D7A43" opacity="0.82" />
                <ellipse cx="370" cy="158" rx="16" ry="6.5" transform="rotate(20 370 158)" fill="#4D7A43" opacity="0.82" />
                <ellipse cx="212" cy="182" rx="22" ry="9" transform="rotate(-8 212 182)" fill="#F8FBF0" opacity="0.72" />
                <ellipse cx="306" cy="190" rx="24" ry="8.5" transform="rotate(10 306 190)" fill="#F8FBF0" opacity="0.68" />
              </g>
            )}
            {id === "tra-gung-mat-ong-chanh-vang" && (
              <g>
                <path d="M138 148 A36 36 0 0 0 206 172 Z" fill="#FFE36E" stroke="#F4C430" strokeWidth="3" opacity="0.92" />
                <ellipse cx="348" cy="166" rx="20" ry="9" transform="rotate(22 348 166)" fill="#F3D89A" opacity="0.86" />
                <ellipse cx="294" cy="182" rx="16" ry="7.5" transform="rotate(-14 294 182)" fill="#F3D89A" opacity="0.78" />
              </g>
            )}
            {id === "tra-bac-ha-mat-ong" && (
              <g opacity="0.86">
                <ellipse cx="144" cy="156" rx="20" ry="8.5" transform="rotate(-26 144 156)" fill="#3E7A44" />
                <line x1="128" y1="162" x2="160" y2="150" stroke="#DDF2D8" strokeWidth="1.6" strokeLinecap="round" />
                <ellipse cx="358" cy="162" rx="19" ry="8" transform="rotate(22 358 162)" fill="#3E7A44" />
                <line x1="342" y1="156" x2="374" y2="168" stroke="#DDF2D8" strokeWidth="1.6" strokeLinecap="round" />
                <ellipse cx="246" cy="168" rx="16" ry="7" transform="rotate(-10 246 168)" fill="#4D8C53" />
              </g>
            )}
            {id === "tra-ba-tuoc-cam-mat-ong" && (
              <g>
                <path d="M312 168 A38 38 0 0 0 384 146 Z" fill="#F5922E" stroke="#FFD08A" strokeWidth="2.8" opacity="0.92" />
                <ellipse cx="152" cy="164" rx="17" ry="6.5" transform="rotate(-20 152 164)" fill="#7A3615" opacity="0.6" />
              </g>
            )}
            {id === "tra-le-duong-phen-ky-tu" && (
              <g>
                <rect x="138" y="156" width="24" height="20" rx="5" transform="rotate(-14 150 166)" fill="#FBF5DD" opacity="0.86" />
                <rect x="342" y="164" width="22" height="19" rx="5" transform="rotate(16 353 173)" fill="#FBF5DD" opacity="0.82" />
                <ellipse cx="222" cy="164" rx="7" ry="4" transform="rotate(-24 222 164)" fill="#C83A2B" opacity="0.9" />
                <ellipse cx="276" cy="178" rx="7.5" ry="4" transform="rotate(18 276 178)" fill="#C83A2B" opacity="0.88" />
                <ellipse cx="304" cy="156" rx="6.5" ry="3.8" transform="rotate(-10 304 156)" fill="#C83A2B" opacity="0.85" />
              </g>
            )}
            {id === "khac-cacao-kem-muoi" && (
              <g fill="#4C2718" opacity="0.65">
                <circle cx="176" cy="144" r="2.6" />
                <circle cx="212" cy="134" r="2.2" />
                <circle cx="248" cy="146" r="2.8" />
                <circle cx="286" cy="136" r="2.2" />
                <circle cx="322" cy="144" r="2.5" />
                <circle cx="348" cy="134" r="2.0" />
              </g>
            )}
            {id === "khac-soda-nhiet-doi" && (
              <g fill="#FFFFFF" fillOpacity="0.45" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.4">
                <circle cx="148" cy="238" r="5" />
                <circle cx="192" cy="212" r="3.5" />
                <circle cx="246" cy="244" r="6" />
                <circle cx="298" cy="218" r="4" />
                <circle cx="348" cy="248" r="5.5" />
                <circle cx="176" cy="410" r="4.5" />
                <circle cx="268" cy="436" r="6.5" />
                <circle cx="328" cy="404" r="3.8" />
                <circle cx="218" cy="492" r="4.8" />
              </g>
            )}
            {id === "khac-hong-tra-tac-nha-dam" && (
              <g>
                <path d="M138 148 A34 34 0 0 0 202 170 Z" fill="#77A844" stroke="#B7DA7A" strokeWidth="2.6" opacity="0.9" />
                <rect x="234" y="164" width="18" height="16" rx="4" transform="rotate(-12 243 172)" fill="#F2FAF0" fillOpacity="0.72" />
                <rect x="330" y="172" width="17" height="15" rx="4" transform="rotate(16 338 179)" fill="#F2FAF0" fillOpacity="0.68" />
                <rect x="282" y="190" width="16" height="15" rx="4" transform="rotate(-8 290 197)" fill="#F2FAF0" fillOpacity="0.62" />
              </g>
            )}
            </g>
          </g>

          {/* Warm rising steam wisps above rim for hot teas */}
          {palette.isHot && (
            <g stroke="#EADBC8" strokeWidth="4.2" strokeLinecap="round" fill="none" opacity="0.62">
              <path d="M188 102 Q172 78 190 54 T184 24" />
              <path d="M266 96 Q282 70 264 46 T272 16" />
              <path d="M344 102 Q328 78 346 54 T340 24" />
            </g>
          )}
        </svg>

        {/* 2. Real Clear PET Cup Shell (cutout rim, ribbed collar, glossy cylindrical highlights, base thickness) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/brand/cup-0205-new-glass.png"
          alt=""
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

            {/* 3. Printed "0205 COFFEE & TEA" Logo + TÂY NINH × TRÀ VINH Heart & Scenery */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/brand/cup-0205-new-ink.png"
              alt=""
              className="absolute inset-0 w-full h-full object-contain pointer-events-none transition-[filter] duration-300"
              style={inkFilter ? { filter: inkFilter } : undefined}
            />
          </>
        )}
      </div>
    </div>
  );
}
