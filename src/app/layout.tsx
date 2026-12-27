import type { Metadata } from "next";
import localFont from "next/font/local";
import { Poppins } from "next/font/google";
import "./globals.css";

const basierCircle = localFont({
  src: [
    {
      path: "../../public/fonts/basiercircle-regular-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/basiercircle-medium-webfont.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/basiercircle-semibold-webfont.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/basiercircle-bold-webfont.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-basier",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shuffle Editor",
  description:
    "Shuffle Visual Editor — Build Tailwind CSS & Next.js pages visually with Flex UI components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${basierCircle.variable} ${poppins.variable}`}>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
