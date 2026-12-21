import { CardGrid, PostCard } from "@/components/Cards";
import { POSTS } from "@/lib/content/posts";
import { PageHeader } from "@/components/Headings";
import { CtaSection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { pageMeta } from "@/lib/content/site";

export const metadata = pageMeta("Blog", "Conselhos práticos sobre custos, decisões e manutenção de edifícios.", "/blog");

export default function BlogPage() {
  return (
    <>
      <PageHeader
        kicker="Blog"
        title="Para decidir com calma."
        text="Conselhos práticos para ler antes de começar uma obra."
        label="Leituras curtas"
      />
      <div className="tone-paper py-[clamp(60px,9vh,110px)]">
        <div className="wrap">
          <CardGrid>
            {POSTS.map((x) => (
              <PostCard key={x.slug} post={x} as="h2" />
            ))}
          </CardGrid>
        </div>
      </div>
      <CtaSection />
      <PageEffects />
    </>
  );
}
