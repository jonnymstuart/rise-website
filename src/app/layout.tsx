import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

/**
 * Type system:
 *  - PP Eiko (Regular only) -> display serif (headlines, logo, quotes)
 *  - ABC Diatype Italic (trial) -> italic accents inside display copy
 *  - ABC Diatype Variable (trial, wght 200-1000) -> one-pager statement
 *  - Inter -> body/UI grotesque until the full upright family is licensed
 */
const eiko = localFont({
  src: "../../public/fonts/PPEiko-Regular.otf",
  variable: "--font-display",
  display: "swap",
  weight: "400",
});

const diatypeItalic = localFont({
  src: "../../public/fonts/ABCDiatype-RegularItalic-Trial.otf",
  variable: "--font-accent",
  display: "swap",
  weight: "400",
  style: "italic",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const diatype = localFont({
  src: "../../public/fonts/ABCDiatypeVariable-Trial.ttf",
  variable: "--font-diatype",
  display: "swap",
  weight: "200 1000",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://explode.studio"),
  title: {
    default: "EXPLODE Studio — Growth venture studio",
    template: "%s — Explode Studio",
  },
  description:
    "EXPLODE Studio is a growth venture studio working towards human health, wealth, and connection.",
  keywords: [
    "Explode Studio",
    "product design",
    "development",
    "AI agents",
    "GEO",
    "Lisbon studio",
    "design subscription",
  ],
  openGraph: {
    title: "EXPLODE Studio — Growth venture studio",
    description:
      "EXPLODE Studio is a growth venture studio working towards human health, wealth, and connection.",
    type: "website",
    locale: "en_US",
    siteName: "Explode Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${eiko.variable} ${diatypeItalic.variable} ${inter.variable} ${diatype.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-page text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
