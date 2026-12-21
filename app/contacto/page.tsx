import Faq from "@/components/Faq";
import Visit from "@/components/Visit";
import PageEffects from "@/components/PageEffects";
import { pageMeta } from "@/lib/content/site";

export const metadata = pageMeta("Contacto", "Agende uma visita ao local e fale-nos da sua obra.", "/contacto");

export default function ContactPage() {
  return (
    <>
      <Visit as="h1" />
      <Faq />
      <PageEffects />
    </>
  );
}
