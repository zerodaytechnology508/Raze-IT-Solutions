import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { ReadingProgress } from "@/components/sections/reading-progress";
import { FinalCTA } from "@/components/sections/cta";
import { posts } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);
  const fallback = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const suggestions = related.length > 0 ? related : fallback;

  return (
    <>
      <ReadingProgress />
      <article className="relative overflow-hidden px-4 pb-16 pt-40 sm:px-6">
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="relative mx-auto max-w-3xl">
          <Reveal>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-sage transition-colors hover:text-glow"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to journal
            </Link>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Badge>{post.category}</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-sage/80">
                <Calendar className="size-3.5" aria-hidden />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-sage/80">
                <Clock className="size-3.5" aria-hidden />
                {post.readTime} read
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foam sm:text-5xl">
              {post.title}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 text-lg leading-relaxed text-sage">{post.excerpt}</p>
          </Reveal>

          <div className="mt-12 space-y-6 border-t border-white/8 pt-10">
            {post.content.map((paragraph, i) => (
              <Reveal key={i} delay={0.04 * Math.min(i, 4)}>
                <p className="text-base leading-[1.85] text-foam/85">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="glass rounded-3xl p-8 text-center">
              <p className="font-display text-xl font-semibold text-foam">
                Facing this exact problem?
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-sage">
                This article came from real client work. If it describes your situation, we can
                probably fix yours too.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-mint link-underline"
              >
                Talk to us about it
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </article>

      {/* Related */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6" aria-label="Related articles">
        <Reveal>
          <span className="eyebrow">Keep reading</span>
        </Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {suggestions.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link href={`/blog/${p.slug}`} className="glass card-hover group flex h-full flex-col rounded-3xl p-7">
                <Badge className="self-start">{p.category}</Badge>
                <h2 className="mt-4 flex-1 font-display text-xl font-semibold leading-snug text-foam transition-colors group-hover:text-glow">
                  {p.title}
                </h2>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-mint">
                  Read article
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
