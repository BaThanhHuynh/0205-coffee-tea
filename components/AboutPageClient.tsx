"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Coffee,
  Heart,
  Motorbike,
  Utensils,
} from "lucide-react";
import { useSmoothScroll } from "@/lib/useSmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { IllustratedParchmentBackdrop } from "@/components/ScrollStoryScenes";
import ReservationModal from "@/components/ReservationModal";

export interface AboutMilestone {
  step: string;
  label: string;
  title: string;
  icon: "heart" | "utensils" | "motorbike" | "coffee";
  body: string;
}

export default function AboutPageClient({
  milestones,
}: {
  milestones: AboutMilestone[];
}) {
  useSmoothScroll();
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#24160F] flex flex-col">
      <SiteHeader onOpenBooking={() => setBookingOpen(true)} />
      <IllustratedParchmentBackdrop />

      <main className="relative z-10 flex-1 pt-28 pb-24 px-6 md:px-14 lg:px-24">
        <div className="max-w-[980px] mx-auto space-y-16">
          {/* Back link */}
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

          {/* Editorial Intro Header */}
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 border-b border-[rgba(36,22,15,0.1)] pb-14"
          >
            <h1 className="font-editorial font-bold italic text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#24160F]">
              Từ Những Ca Phục Vụ, Cuốc Xe Grab Đến Góc Cà Phê Phin 0205
            </h1>

            <p className="text-base sm:text-lg leading-[1.85] text-[#6E5647] font-light max-w-[65ch]">
              Chào bạn, tụi mình là hai đứa sáng lập nên 0205. Quán nhỏ này
              không bắt đầu từ một kế hoạch kinh doanh hoành tráng nào cả — nó
              bắt đầu từ những năm tháng sinh viên nghèo khó, làm thêm đủ nghề
              để tự nuôi ước mơ và giữ một lời hứa rất giản dị với nhau.
            </p>
          </motion.section>

          {/* 4 Honest Story Milestones */}
          <section className="space-y-10">
            {milestones.map((item, idx) => {
              const fromLeft = idx % 2 === 0;
              return (
                <motion.article
                  key={item.step}
                  initial={{ opacity: 0, x: fromLeft ? -32 : 32, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-2xl bg-[#FAF7F2]/90 border border-[rgba(36,22,15,0.08)] p-7 sm:p-9 shadow-[0_8px_30px_rgba(36,22,15,0.04)] hover:border-[#B57F4A]/45 transition-colors grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                >
                  <div className="md:col-span-4 space-y-3">
                    <div className="inline-flex items-center gap-2.5">
                      <motion.span
                        whileHover={{ scale: 1.08, rotate: 6 }}
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 20,
                        }}
                        className="w-9 h-9 rounded-full bg-[#24160F] text-[#FAF7F2] flex items-center justify-center"
                      >
                        {item.icon === "heart" && (
                          <Heart
                            className="w-4 h-4 text-[#E5B887]"
                            strokeWidth={1.3}
                          />
                        )}
                        {item.icon === "utensils" && (
                          <Utensils
                            className="w-4 h-4 text-[#E5B887]"
                            strokeWidth={1.3}
                          />
                        )}
                        {item.icon === "motorbike" && (
                          <Motorbike
                            className="w-4 h-4 text-[#E5B887]"
                            strokeWidth={1.3}
                          />
                        )}
                        {item.icon === "coffee" && (
                          <Coffee
                            className="w-4 h-4 text-[#E5B887]"
                            strokeWidth={1.3}
                          />
                        )}
                      </motion.span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#B57F4A] font-medium">
                        CHẶNG {item.step}
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#6E5647]">
                      {item.label}
                    </p>
                  </div>

                  <div className="md:col-span-8 space-y-3">
                    <h2 className="font-editorial font-bold italic text-2xl sm:text-3xl leading-snug text-[#24160F]">
                      {item.title}
                    </h2>
                    {item.step === "01" ? (
                      <p className="text-base leading-[1.85] text-[#24160F]/85 font-light">
                        Ngày mới bước chân vào đại học, gia đình cả hai đều làm
                        nông, buôn bán nhỏ nên tụi mình tự nhủ phải tự lo tiền
                        trọ, tiền học. Một đứa quen cái nắng rát của{" "}
                        <Link
                          href="/hanh-trinh#chapter-tayninh"
                          className="font-medium text-[#4B664C] underline decoration-[#4B664C]/55 underline-offset-4 hover:text-[#24160F] hover:decoration-[#24160F] transition-colors"
                        >
                          Tây Ninh
                        </Link>
                        , đứa kia mang chất hiền lành từ xóm nhỏ{" "}
                        <Link
                          href="/hanh-trinh#chapter-travinh"
                          className="font-medium text-[#B57F4A] underline decoration-[#B57F4A]/55 underline-offset-4 hover:text-[#24160F] hover:decoration-[#24160F] transition-colors"
                        >
                          Trà Vinh
                        </Link>{" "}
                        — gặp nhau trong giảng đường rồi thành bạn đồng hành lúc
                        nào không hay.
                      </p>
                    ) : (
                      <p className="text-base leading-[1.85] text-[#24160F]/85 font-light">
                        {item.body}
                      </p>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </section>

          {/* Sincere Promise Quote */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl bg-[#24160F] text-[#FAF7F2] p-8 sm:p-12 space-y-6"
          >
            <blockquote className="font-editorial font-bold italic text-2xl sm:text-3xl leading-[1.35] text-[#FAF7F2]">
              “Có thể quán của tụi mình còn nhỏ, bàn ghế còn mộc mạc, nhưng từng
              giọt cà phê phin trao đến tay bạn đều là công sức chắt chiu, sự
              thật thà và tất cả lòng biết ơn của hai đứa.”
            </blockquote>
            <p className="text-sm text-[#FAF7F2]/75 font-light leading-relaxed max-w-[60ch]">
              Mỗi lượt bạn ghé uống một ly phin sữa đá, ngồi trú nắng hay kể một
              câu chuyện nhỏ đều là động lực để tụi mình cố gắng hơn mỗi ngày.
              Mong được đón bạn như một người thân quen ghé thăm nhà.
            </p>

            <div className="pt-3 flex flex-wrap gap-3.5">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#B57F4A] text-[#FAF7F2] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C9915A] transition-colors"
              >
                <span>Menu</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.3} />
              </Link>
              <Link
                href="/hanh-trinh"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 text-[#FAF7F2] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF7F2]/10 transition-colors"
              >
                <span>Khám Phá Hành Trình 0205</span>
              </Link>
            </div>
          </motion.section>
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
