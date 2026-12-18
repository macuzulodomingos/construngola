import type { Metadata, Viewport } from "next";
import { Archivo, Figtree, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-figtree", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-plex-mono", display: "swap" });

// Set NEXT_PUBLIC_SITE_URL to the live address so share previews get absolute links.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Aldervale · Custom Homes in Stone, Glass and Timber",
  description:
    "Aldervale builds private homes in stone, glass and timber. One fixed price, one builder you can call, and an update every Friday.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Aldervale · Custom Homes",
    description: "Private homes in stone, glass and timber. One fixed price, one builder you can call.",
    images: [{ url: "/assets/hero-house.jpg", width: 1920, height: 1080 }],
  },
};

export const viewport: Viewport = { themeColor: "#141b22" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${figtree.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
