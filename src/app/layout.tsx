import type { Metadata, Viewport } from "next";
import {
  Caveat,
  Cormorant_Garamond,
  DM_Sans,
  IBM_Plex_Mono,
  Instrument_Serif,
  Syne,
} from "next/font/google";
import { EXHIBITION_CONFIG } from "@/config/exhibition";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(EXHIBITION_CONFIG.siteUrl),
  title: {
    default: EXHIBITION_CONFIG.title,
    template: "%s | Vinay Joshi",
  },
  description: EXHIBITION_CONFIG.description,
  authors: [{ name: "Vinay Joshi" }],
  creator: "Vinay Joshi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Vinay Joshi — Experimental Digital Portfolio",
    title: EXHIBITION_CONFIG.title,
    description: EXHIBITION_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: EXHIBITION_CONFIG.title,
    description: EXHIBITION_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F0EDE5",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${cormorant.variable} ${syne.variable} ${dmSans.variable} ${ibmPlexMono.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[#F0EDE5] text-[#171717] font-sans antialiased">
        <a
          href="#exhibition-main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-[#FF5429] focus:text-[#F0EDE5] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-widest"
        >
          SKIP TO EXHIBITION
        </a>
        {children}
      </body>
    </html>
  );
}
