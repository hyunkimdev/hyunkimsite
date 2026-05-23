import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Preloader } from "@/components/preloader/Preloader";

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
  title: "Hyun Kim — financial infrastructure",
  description:
    "웹개발 & 마케팅 다 하는 김현입니다. Payment infrastructure that powers your growth.",
  metadataBase: new URL("https://hyunkim.site"),
  openGraph: {
    title: "Hyun Kim — financial infrastructure",
    description:
      "웹개발 & 마케팅 다 하는 김현입니다. Payment infrastructure that powers your growth.",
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
    title: "Hyun Kim — financial infrastructure",
    description:
      "웹개발 & 마케팅 다 하는 김현입니다. Payment infrastructure that powers your growth.",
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
        <Preloader />
        {children}
      </body>
    </html>
  );
}
