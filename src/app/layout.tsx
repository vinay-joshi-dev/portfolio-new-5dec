import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.seoTitle,
    template: "%s — Vinay Joshi",
  },
  description: SITE_CONFIG.seoDescription,
  keywords: [
    "Vinay Joshi",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "Next.js",
    "TypeScript",
    "React",
    "DuoChat",
    "India",
  ],
  authors: [{ name: "Vinay Joshi", url: SITE_CONFIG.contact.github }],
  creator: "Vinay Joshi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Vinay Joshi — Software Engineer",
    title: SITE_CONFIG.seoTitle,
    description: SITE_CONFIG.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seoTitle,
    description: SITE_CONFIG.seoDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAFA",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bg text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-ink focus:text-surface focus:px-4 focus:py-2 focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <Navbar />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
