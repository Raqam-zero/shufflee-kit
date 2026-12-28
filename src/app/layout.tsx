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
  Unbounded,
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

export const metadata: Metadata = {
  title: "ShuffleKit — Power Gym Modular Template Builder",
  description:
    "Assemble and shuffle client websites using real Power Gym homepage sections with global design tokens and unified motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    basierCircle.variable,
    unbounded.variable,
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
  ].join(" ");

  return (
    <html lang="en" className={fontClasses}>
      <body className="antialiased overflow-x-hidden">
        <LanguageProvider initialLang="en">{children}</LanguageProvider>
      </body>
    </html>
  );
}
