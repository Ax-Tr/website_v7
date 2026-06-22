import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import MotionProvider from "./components/MotionProvider";
import "./globals.css";

// Self-hosted, preloaded, swap-free → no FOUT/FOIT and no font-driven layout shift.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

// Display face for headings (via --font-display): geometric sans that echoes the
// Axiora wordmark. Variable font, so all weights ship in one preloaded file.
const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora"
});

export const metadata: Metadata = {
  title: "Axiora Global Solutions — Layered Reality Interface",
  description:
    "A premium layered website experience for Axiora Global Solutions: AI, SaaS, hiring, payments, and business transformation."
};

export const viewport: Viewport = {
  themeColor: "#1e50c8"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
