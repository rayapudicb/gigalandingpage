import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { GlobalClientsSection } from "@/components/GlobalClientsSection";
import { Footer } from "@/components/Footer";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  weight: "400 700",
  variable: "--font-display",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/DMSans-Variable.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gigasys Technologies — GigaOps Platform, MaaS, Frontline Mobile & Enterprise Consulting",
    template: "%s | Gigasys Technologies",
  },
  description:
    "Enterprise operations software, hardware-agnostic Monitoring-as-a-Service (MaaS), offline-capable frontline mobile execution, pharma process safety, and systems integration from Gigasys Technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${plusJakarta.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body className="giga-surface font-sans-body min-h-screen antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <SmoothScrollProvider>
              <ScrollProgressRail />
              <Navbar />
              <main>{children}</main>
              <GlobalClientsSection />
              <Footer />
            </SmoothScrollProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
