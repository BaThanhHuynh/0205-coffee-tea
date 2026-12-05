"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export interface SiteFooterProps {
  footerRef?: React.RefObject<HTMLElement | null>;
  onOpenBooking?: () => void;
}

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2Z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M19.3 6.6c-1.5-.3-2.7-1.4-3.1-2.9V3h-3.1v12.1c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .6 0 .8.1V9.6c-.3 0-.5-.1-.8-.1-3.1 0-5.6 2.5-5.6 5.6s2.5 5.6 5.6 5.6 5.6-2.5 5.6-5.6V8.9c1.1.8 2.5 1.3 4 1.3V7.1c-.3 0-.6-.3-.9-.5Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8ZM10 15.1V8.9L15.4 12 10 15.1Z" />
      </svg>
    ),
  },
];

export default function SiteFooter({ footerRef }: SiteFooterProps) {
  return (
    <footer
      ref={footerRef}
      className="relative z-10 bg-[#140B06] text-[#FAF7F2] border-t border-[#FAF7F2]/10 py-7 md:py-9"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-start text-left">
        {/* Left: Large Logo & Brand + Copyright */}
        <div className="md:col-span-4 space-y-2">
          <Link
            href="/"
            className="inline-flex items-baseline gap-3 group"
          >
            <span className="font-editorial font-bold italic text-4xl sm:text-[46px] tracking-tight leading-none text-[#FAF7F2] group-hover:text-[#D8A36E] transition-colors">
              0205
            </span>
            <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#CBB197]/90">
              Coffee &amp; Tea
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-[#FAF7F2]/70 font-light">
            © 2026 0205 Coffee &amp; Tea. All rights reserved.
          </p>
        </div>

        {/* Center: Address, Email, Hotline */}
        <div className="md:col-span-5 space-y-1.5 text-xs sm:text-sm text-[#FAF7F2]/85 font-light">
          <p className="flex items-start gap-2.5 leading-relaxed">
            <MapPin
              className="w-4 h-4 text-[#D8A36E] shrink-0 mt-0.5"
              strokeWidth={1.4}
            />
            <span>
              <strong className="font-semibold text-[#FAF7F2]">Địa chỉ:</strong>{" "}
              15/05, Đường TA05, Phường Thới An, Thành phố Hồ Chí Minh, Việt Nam
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <Mail
              className="w-4 h-4 text-[#D8A36E] shrink-0"
              strokeWidth={1.4}
            />
            <span>
              <strong className="font-semibold text-[#FAF7F2]">
                Email liên hệ:
              </strong>{" "}
              <a
                href="mailto:0205coffetea@gmail.com"
                className="hover:text-[#D8A36E] transition-colors break-all"
              >
                0205coffetea@gmail.com
              </a>
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone
              className="w-4 h-4 text-[#D8A36E] shrink-0"
              strokeWidth={1.4}
            />
            <span>
              <strong className="font-semibold text-[#FAF7F2]">Hotline:</strong>{" "}
              <a
                href="tel:0394950934"
                className="hover:text-[#D8A36E] transition-colors tabular-nums"
              >
                0394950934
              </a>
            </span>
          </p>
        </div>

        {/* Right: Social Follow (Left-aligned uniformly) */}
        <div className="md:col-span-3 space-y-2.5 text-left">
          <p className="font-editorial font-bold italic text-xl text-[#FAF7F2]">
            Theo dõi tụi mình
          </p>
          <div className="flex items-center justify-start gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                whileHover={{ y: -2, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="w-9 h-9 rounded-full border border-[#FAF7F2]/20 bg-[#21130C]/85 flex items-center justify-center text-[#FAF7F2]/85 hover:border-[#D8A36E] hover:bg-[#986231] hover:text-[#FAF7F2] transition-colors"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
