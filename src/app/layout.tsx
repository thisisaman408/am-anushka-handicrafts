import type { Metadata } from "next";
import { Playfair_Display, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anushka Handicrafts — Jaipur Marble, Wood, Metal & Textile House · est. 2015",
  description:
    "A small Jaipur handicrafts house — Makrana marble figurines, sheesham wooden gifts, hand-finished brass and copper, festive textiles. Wholesale, retail and corporate-gift orders welcomed.",
  authors: [{ name: "Anushka Handicrafts" }],
  keywords: [
    "Jaipur handicrafts",
    "Makrana marble figurines",
    "marble Ganesha statue",
    "wooden gift items Jaipur",
    "brass handicrafts",
    "corporate gifts Jaipur",
    "Janta Market Jaipur",
    "Anushka Handicrafts",
  ],
  openGraph: {
    title: "Anushka Handicrafts — Jaipur · since 2015",
    description:
      "Marble · wood · metal · textile · paper. A Jaipur handicrafts house in Janta Market.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <div className="marble-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
