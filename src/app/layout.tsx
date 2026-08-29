import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cineon — Movies & TV",
    template: "%s | Cineon",
  },
  description: "Discover movies and TV shows. Track what you watch.",
  metadataBase: new URL("https://cineon.app"),
  openGraph: {
    siteName: "Cineon",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex flex-col min-h-dvh antialiased">
        <Header />
        {/*
          Main content is offset by the fixed header height so no page
          content is hidden beneath the navbar. Header is `h-16` (64px)
          on every breakpoint — `pt-16` mirrors it. Hero artwork may still
          extend visually behind the translucent navbar; only the important
          hero content sits below this offset.
        */}
        <main className="flex-1 pt-16">{children}</main>
        <footer className="border-t border-[var(--color-border)] py-8 text-center text-sm text-[var(--color-text-muted)]">
          <p>Cineon — movie and TV discovery</p>
        </footer>
      </body>
    </html>
  );
}
