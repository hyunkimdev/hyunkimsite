import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Preloader } from "@/components/preloader/Preloader";
import { SmoothScroll } from "@/components/scroll/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

const pretendard = localFont({
  src: "../../public/fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "45 920",
});

export const metadata: Metadata = {
  title: "김현 — 웹개발 & 마케터",
  description:
    "웹사이트 제작부터 SEO, 광고 운영까지",
  metadataBase: new URL("https://hyunkim.site"),
  openGraph: {
    title: "김현 — 웹개발 & 마케터",
    description:
      "웹사이트 제작부터 SEO, 광고 운영까지",
    url: "https://hyunkim.site",
    siteName: "Hyun Kim",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hyun Kim — 웹개발 & 마케팅",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "김현 — 웹개발 & 마케터",
    description:
      "웹사이트 제작부터 SEO, 광고 운영까지",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} ${jbMono.variable} ${pretendard.variable}`}
    >
      <body>
        <SmoothScroll />
        <Preloader />
        {children}
      </body>
    </html>
  );
}
