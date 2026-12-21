import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/Headings";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { POSTS, getPost } from "@/lib/content/posts";
import { pageMeta } from "@/lib/content/site";

// All slugs are prerendered; blocking on unknown ones keeps a real 404 status.
export const instant = false;

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? pageMeta(post.title, post.summary, `/blog/${post.slug}`, post.image) : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader kicker={post.topic} title={post.title} text={post.summary} label="Blog" />
      <article className="tone-white py-[clamp(48px,7vh,88px)]">
        <div className="wrap">
          <div className="relative aspect-[21/9] overflow-hidden rounded-lg max-[700px]:aspect-[4/3]">
            <Image className="object-cover" src={post.image} alt={post.alt} fill preload sizes="(max-width: 1440px) 100vw, 1300px" />
          </div>
          <div className="mx-auto mt-14 max-w-[64ch]">
            {post.sections.map((s) => (
              <section key={s.title} className="mb-12">
                <h2 className="wide mb-4 text-[1.5rem] font-semibold tracking-[-0.01em]">{s.title}</h2>
                {s.text.map((t) => (
                  <p key={t} className="mb-4 text-[1.1rem] text-ink/85">
                    {t}
                  </p>
                ))}
              </section>
            ))}
            <Link className="btn btn-ghost" href="/blog">
              Todos os artigos
            </Link>
          </div>
        </div>
      </article>
      <CtaSection />
      <PageEffects />
    </>
  );
}
