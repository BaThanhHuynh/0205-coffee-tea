"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";

const STORE_ADDRESS =
  "15/05, Đường TA05, Phường Thới An, Thành phố Hồ Chí Minh, Việt Nam";
const ENCODED_ADDRESS = encodeURIComponent(STORE_ADDRESS);
const GOOGLE_MAPS_DIRECT_URL = `https://www.google.com/maps/search/?api=1&query=${ENCODED_ADDRESS}`;

export interface GoogleMapSectionProps {
  onOpenBooking?: () => void;
}

export default function GoogleMapSection({
  onOpenBooking,
}: GoogleMapSectionProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();
  const embedSrc = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey)}&q=${ENCODED_ADDRESS}&zoom=16&language=vi`
    : `https://maps.google.com/maps?q=${ENCODED_ADDRESS}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="home-location-map"
      aria-label="Bản đồ chỉ đường 0205 Coffee & Tea"
      className="relative z-[18] w-full bg-[#F4EFE6] text-[#24160F] pt-16 sm:pt-20 pb-16 sm:pb-20 border-t border-[rgba(36,22,15,0.08)]"
    >
      <div className="max-w-[1260px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Interactive Google Map Embed (Left 7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="relative w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-[rgba(36,22,15,0.12)] bg-[#EAE2D3] shadow-[0_14px_40px_rgba(36,22,15,0.08)]">
            <iframe
              title="Bản đồ Google Maps — 0205 Coffee & Tea"
              src={embedSrc}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </motion.div>

        {/* Store Location & Quick Actions (Right 5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6 lg:pt-4"
        >
          <div className="space-y-3">
            <h2 className="font-editorial font-bold italic text-4xl sm:text-5xl leading-[1.1] text-[#24160F]">
              Ghé Quán 0205
            </h2>
            <p className="text-base leading-[1.8] text-[#6E5647] font-light">
              Một góc nhỏ bình yên giữa lòng Thới An, nơi hai đứa luôn chờ sẵn
              chiếc phin nhôm ấm nóng và những ly trà thanh mát đón bạn ghé
              chơi.
            </p>
          </div>

          <div className="space-y-3.5 border-y border-[rgba(36,22,15,0.1)] py-5 text-sm text-[#24160F]">
            <p className="flex items-start gap-3 leading-relaxed">
              <MapPin
                className="w-4 h-4 text-[#9E3228] shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <span>
                <strong className="font-semibold">Địa chỉ:</strong>{" "}
                {STORE_ADDRESS}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Clock
                className="w-4 h-4 text-[#B57F4A] shrink-0"
                strokeWidth={1.5}
              />
              <span>
                <strong className="font-semibold">Giờ mở cửa:</strong> 07:00 –
                22:00 mỗi ngày
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Phone
                className="w-4 h-4 text-[#4B664C] shrink-0"
                strokeWidth={1.5}
              />
              <span>
                <strong className="font-semibold">Hotline:</strong>{" "}
                <a
                  href="tel:0394950934"
                  className="hover:text-[#B57F4A] transition-colors tabular-nums"
                >
                  0394 950 934
                </a>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GOOGLE_MAPS_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#24160F] text-[#FAF7F2] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#3A251A] transition-colors"
            >
              <span>Chỉ Đường Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.3} />
            </a>
            {onOpenBooking && (
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 rounded-full border border-[#24160F]/30 bg-[#FAF7F2] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium text-[#24160F] hover:border-[#24160F] transition-colors cursor-pointer"
              >
                <span>Đặt Bàn</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
