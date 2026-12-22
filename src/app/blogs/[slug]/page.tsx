import React from "react";
import { getBlogPost, getBlogPosts } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import ScrollProgress from "@/components/ui/scroll-progress";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import RevealAnimation from "@/components/reveal-animations";
import FigmaEmbed from "@/components/figma-embed";
import BlogImage from "@/components/blog-image";
import JsonLd from "@/components/json-ld";
import { pageMetadata, postJsonLd, postPath, postShareImage, toPostSeo } from "@/lib/seo";

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const { title, seoTitle, summary, category, date, updated } = post.metadata;
  return pageMetadata({
    title: seoTitle ?? title,
    description: summary,
    path: postPath(slug),
    image: postShareImage(slug),
    imageAlt: title,
    type: "article",
    publishedTime: date,
    modifiedTime: updated,
    section: category,
  });
}

function estimateReadTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const components = {
  h1: (props: any) => (
    <h2 className="font-display text-2xl md:text-3xl leading-tight tracking-tight mt-14 mb-5 text-foreground" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="font-display text-xl md:text-2xl leading-tight tracking-tight mt-14 mb-4 text-foreground" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="font-display text-lg md:text-xl leading-snug mt-10 mb-3 text-foreground" {...props} />
  ),
  p: (props: any) => (
    <p className="text-foreground/75 leading-[1.8] mb-6 text-[17px]" {...props} />
  ),
  ul: (props: any) => (
    <ul className="mb-7 space-y-2.5 text-[17px] leading-[1.75] text-foreground/75 pl-5" {...props} />
  ),
  ol: (props: any) => (
    <ol className="mb-7 list-decimal space-y-2.5 text-[17px] leading-[1.75] text-foreground/75 pl-6 marker:text-muted-foreground" {...props} />
  ),
  li: (props: any) => (
    <li
      className="relative pl-1 [ul>&]:before:absolute [ul>&]:before:-left-4 [ul>&]:before:top-[0.75em] [ul>&]:before:h-1.5 [ul>&]:before:w-1.5 [ul>&]:before:rounded-full [ul>&]:before:bg-foreground/40 [ul>&]:before:content-['']"
      {...props}
    />
  ),
  blockquote: (props: any) => (
    <blockquote
      className="my-10 border-l-2 border-foreground pl-6 font-display text-xl leading-snug text-foreground [&>p]:mb-0 [&>p]:text-foreground [&>p]:text-xl"
      {...props}
    />
  ),
  code: (props: any) => (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[15px] text-foreground" {...props} />
  ),
  pre: (props: any) => (
    <pre className="mb-8 overflow-x-auto rounded-xl border border-border bg-muted/40 p-5 text-sm leading-relaxed" {...props} />
  ),
  a: (props: any) => (
    <a
      className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    />
  ),
  // MDX wraps images in <p>, so use spans (valid inside <p>) instead of figure.
  img: ({ alt, src }: any) => (
    <span className="my-10 block">
      <BlogImage src={src} alt={alt} className="rounded-xl" />
      {alt && <span className="mt-3 block text-center text-sm text-muted-foreground">{alt}</span>}
    </span>
  ),
  hr: () => <hr className="my-12 border-border" />,
  strong: (props: any) => <strong className="font-semibold text-foreground" {...props} />,
  FigmaEmbed,
};
/* eslint-enable @typescript-eslint/no-explicit-any */

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const readTime = estimateReadTime(post.content);

  // The next two posts, wrapping around, so every post is linked from others.
  const posts = getBlogPosts();
  const position = posts.findIndex((p) => p.slug === slug);
  const related = [1, 2]
    .map((offset) => posts[(position + offset) % posts.length])
    .filter((p, i, list) => p.slug !== slug && list.indexOf(p) === i);

  return (
    <div className="relative min-h-screen font-sans">
      <JsonLd data={postJsonLd(toPostSeo({ slug, metadata: post.metadata }))} />
      <ScrollProgress className="bg-foreground" />

      <div className="container mx-auto max-w-[760px] px-4 pt-32 pb-24">
        <RevealAnimation>
          <Link
            href="/blogs"
            className="group mb-12 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Blog
          </Link>
        </RevealAnimation>

        <RevealAnimation delay={0.1}>
          <header className="mb-12">
            <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
              <span className="text-foreground/80">{post.metadata.category}</span>
              <span aria-hidden>·</span>
              <span>{readTime} min de lectura</span>
            </div>
            <h1 className="font-display text-3xl leading-[1.1] tracking-tight md:text-5xl">
              {post.metadata.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
              {post.metadata.summary}
            </p>
            {post.metadata.author && (
              <p className="mt-6 text-sm text-muted-foreground">
                Por <span className="text-foreground">{post.metadata.author}</span>
              </p>
            )}
          </header>
        </RevealAnimation>

        {post.metadata.image && (
          <RevealAnimation delay={0.15}>
            <div className="mb-14">
              <BlogImage
                src={post.metadata.image}
                alt={post.metadata.title}
                priority
                className="aspect-video rounded-2xl object-cover object-center"
              />
            </div>
          </RevealAnimation>
        )}

        <RevealAnimation delay={0.2}>
          <article>
            <MDXRemote source={post.content} components={components} />
          </article>
        </RevealAnimation>

        {related.length > 0 && (
          <section className="mt-20 border-t border-border pt-10">
            <h2 className="mb-6 text-sm uppercase tracking-[0.2em] text-muted-foreground">Sigue leyendo</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blogs/${p.slug}`}
                  className="group rounded-xl border border-border p-5 transition-colors hover:border-foreground/40"
                >
                  <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{p.metadata.category}</p>
                  <h3 className="mt-2 font-display leading-snug group-hover:underline underline-offset-4 decoration-1">
                    {p.metadata.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground group-hover:text-foreground">
                    Leer
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
