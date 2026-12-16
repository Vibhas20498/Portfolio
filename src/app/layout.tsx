import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Instrument_Serif,
  Space_Grotesk,
  Antonio,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CinematicIntroBanner } from "@/components/CinematicIntroBanner";
import { CustomCursor } from "@/components/CustomCursor";
import { PortfolioAtmosphere } from "@/components/PortfolioAtmosphere";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600"],
});

const antonio = Antonio({
  subsets: ["latin"],
  variable: "--font-antonio",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vibhas Kadam — Creative Technologist | AI, Data & Software",
  description:
    "Personal portfolio of Vibhas Kadam — Creative Technologist, AI & ML Enthusiast, Data Analyst, and Software Developer crafting intelligent, meaningful digital experiences.",
  keywords: [
    "Vibhas Kadam",
    "Creative Technologist",
    "AI & Machine Learning",
    "Data Analytics",
    "Software Developer",
    "UI/UX Design",
    "Next.js Portfolio",
  ],
  openGraph: {
    title: "Vibhas Kadam — Turning Ideas Into Intelligent Experiences",
    description:
      "Exploring the intersection of AI, data, software engineering, and thoughtful UI/UX design.",
    type: "website",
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
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${antonio.variable} h-full`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap"
        />
      </head>
      <body className="min-h-full bg-ivory text-navy font-sans antialiased selection:bg-lime selection:text-navy">
        <MotionProvider>
          <SmoothScrollProvider>
            <PortfolioAtmosphere />
            <CinematicIntroBanner />
            <ScrollProgressBar />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-50 bg-grain opacity-80 mix-blend-multiply"
            />
            <CustomCursor />
            <div className="relative z-10">{children}</div>
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
