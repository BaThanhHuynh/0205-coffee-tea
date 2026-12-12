import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Montserrat,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserratLogoSub = Montserrat({
  variable: "--font-logo-sub",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://0205coffetea.shop";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "0205 Coffee & Tea",
  description:
    "Hành trình của hai đứa sinh viên từ Tây Ninh và Trà Vinh mở nên góc cà phê phin và trà thanh nhiệt 0205. Chuyên cà phê phin truyền thống, các biến thể từ phin cùng trà thảo mộc dịu mát.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    siteName: "0205 Coffee & Tea",
    title: "0205 Coffee & Tea",
    description:
      "Hành trình của hai đứa sinh viên từ Tây Ninh và Trà Vinh mở nên góc cà phê phin và trà thanh nhiệt 0205.",
    images: [
      {
        url: "/assets/images/brand/hero-phin-bg.webp",
        alt: "0205 Coffee & Tea — Cà Phê Phin & Trà Thanh Nhiệt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "0205 Coffee & Tea",
    description:
      "Hành trình của hai đứa sinh viên từ Tây Ninh và Trà Vinh mở nên góc cà phê phin và trà thanh nhiệt 0205.",
    images: ["/assets/images/brand/hero-phin-bg.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${cormorantGaramond.variable} ${montserratLogoSub.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F4EFE6] text-[#24160F] font-sans selection:bg-[#B57F4A]/20 selection:text-[#24160F] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
