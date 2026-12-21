import type { Metadata } from "next";

export const SITE_NAME = "Constungola";

export const NAV_LINKS = [
  { href: "/servicos", label: "Serviços" },
  { href: "/projectos", label: "Projectos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/zonas", label: "Zonas" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
];

/** Title, description and share data for one page, so shared links never show the home page's text. */
export function pageMeta(title: string, description: string, path: string, image = "/assets/hero-house.jpg"): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: "pt_AO",
      title: `${title} · ${SITE_NAME}`,
      description,
      images: [{ url: image }],
    },
  };
}
