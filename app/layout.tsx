import type { Metadata, Viewport } from "next";
import { Archivo, Figtree, IBM_Plex_Mono } from "next/font/google";
import Environment from "@/components/Environment";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-figtree", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-plex-mono", display: "swap" });

// Set NEXT_PUBLIC_SITE_URL to the live address so share previews get absolute links.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Constungola · Construção geral em Angola", template: "%s · Constungola" },
  description:
    "A Constungola constrói casas, espaços comerciais e remodelações. Um preço fixo, um construtor a quem pode ligar e notícias da obra todas as sextas-feiras.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Constungola",
    locale: "pt_AO",
    title: "Constungola · Construção geral",
    description: "Casas, espaços comerciais e remodelações. Um preço fixo, um construtor a quem pode ligar.",
    images: [{ url: "/assets/hero-house.jpg", width: 1920, height: 1080 }],
  },
};

export const viewport: Viewport = { themeColor: "#0d274c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-AO" data-scroll-behavior="smooth" className={`${archivo.variable} ${figtree.variable} ${plexMono.variable}`}>
      <body>
        <a
          className="fixed top-[-60px] left-4 z-[100] rounded-lg bg-accent px-4 py-2.5 text-accent-ink no-underline transition-[top] duration-300 focus:top-4"
          href="#main"
        >
          Saltar para o conteúdo
        </a>
        <Environment />
        <Nav />
        {/* one shared landmark: visited pages stay in the document, so a <main> per page would repeat the id */}
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
