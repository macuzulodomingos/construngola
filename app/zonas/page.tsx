import { PageHeader } from "@/components/Headings";
import AreaMap from "@/components/AreaMap";
import { CtaSection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { pageMeta } from "@/lib/content/site";

export const metadata = pageMeta("Zonas", "As províncias de Angola onde a Constungola constrói.", "/zonas");

export default function AreasPage() {
  return (
    <>
      <PageHeader
        kicker="Zonas"
        title="Onde construímos."
        text="Cada zona tem o seu clima, o seu solo e os seus materiais. A obra começa por aí. Se o seu local não está na lista, pergunte-nos."
        label="Angola"
        image="/assets/fotos/luanda.webp"
      />
      <div className="live-scope tone-white py-[clamp(60px,9vh,110px)]">
        <div className="wrap">
          <AreaMap as="h2" />
        </div>
      </div>
      <CtaSection />
      <PageEffects />
    </>
  );
}
