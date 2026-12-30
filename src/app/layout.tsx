import type { Metadata } from "next";
import localFont from "next/font/local";
import {
  Cairo,
  DM_Sans,
  IBM_Plex_Sans_Arabic,
  Inter,
  Oswald,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Poppins,
  Roboto,
  Space_Grotesk,
  Syne,
  Tektur,
  Unbounded,
  Zilla_Slab,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const basierCircle = localFont({
  src: [
    { path: "../../public/fonts/basiercircle-regular-webfont.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/basiercircle-medium-webfont.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/basiercircle-semibold-webfont.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/basiercircle-bold-webfont.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-basier",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

const geist = localFont({
  src: [
    { path: "../../public/fonts/geist-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/geist-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/geist-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/geist-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/geist-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../../public/fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/jetbrains-mono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const clashGrotesk = localFont({
  src: [
    { path: "../../public/fonts/clash-grotesk-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/clash-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash-grotesk",
  display: "swap",
});

const interDisplay = localFont({
  src: [
    { path: "../../public/fonts/inter-display-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/inter-display-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/inter-display-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/inter-display-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/inter-display-800.woff2", weight: "800", style: "normal" },
    { path: "../../public/fonts/inter-display-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-inter-display",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const tektur = Tektur({
  subsets: ["latin"],
  variable: "--font-tektur",
  display: "swap",
});

const zillaSlab = Zilla_Slab({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-zilla-slab",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShuffleKit — StrongX Modular Template Builder",
  description:
    "Assemble and customize websites using StrongX sections with global design tokens and unified motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    basierCircle.variable,
    unbounded.variable,
    geist.variable,
    jetbrainsMono.variable,
    clashGrotesk.variable,
    interDisplay.variable,
    tektur.variable,
    roboto.variable,
    cairo.variable,
    ibmArabic.variable,
    oswald.variable,
    inter.variable,
    spaceGrotesk.variable,
    dmSans.variable,
    playfair.variable,
    plusJakarta.variable,
    syne.variable,
    poppins.variable,
    zillaSlab.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontClasses}>
      <body className="antialiased overflow-x-hidden">
        <LanguageProvider initialLang="en">{children}</LanguageProvider>
      </body>
    </html>
  );
}
