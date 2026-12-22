"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Post = {
  slug: string;
  metadata: {
    title: string;
    summary: string;
    image?: string;
    category: string;
  };
  wordCount: number;
};

const CATEGORY_ORDER = ["Competencias", "Proyectos", "Escuela"];

function readTime(wordCount: number) {
  return Math.max(1, Math.ceil(wordCount / 200));
}

const Meta = ({ post }: { post: Post }) => (
  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
    <span className="text-foreground/80">{post.metadata.category}</span>
    <span aria-hidden>·</span>
    <span>{readTime(post.wordCount)} min</span>
  </div>
);

const Cover = ({ post, className }: { post: Post; className?: string }) =>
  post.metadata.image ? (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-muted", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={post.metadata.image}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  ) : null;

export default function BlogListClient({ posts }: { posts: Post[] }) {
  const categories = useMemo(
    () => CATEGORY_ORDER.filter((c) => posts.some((p) => p.metadata.category === c)),
    [posts]
  );
  const [active, setActive] = useState<string>("Todas");
  const filtered = active === "Todas" ? posts : posts.filter((p) => p.metadata.category === active);
  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen font-sans">
      <div className="container mx-auto max-w-6xl px-4 pt-32 pb-24">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-12 border-b border-border pb-10"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-muted-foreground">Blog</p>
          <h1 className="font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
            Lo que construyo{" "}
            <br />y lo que aprendo
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Cómo hice mis proyectos, qué pasó en cada competencia y lo que me llevé de cada una.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por categoría">
            {["Todas", ...categories].map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors",
                  active === c
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.header>

        {featured && (
          <motion.div
            key={`featured-${featured.slug}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <Link
              href={`/blogs/${featured.slug}`}
              className="group mb-14 grid items-center gap-6 md:grid-cols-12 md:gap-10"
            >
              <Cover post={featured} className="aspect-[16/10] md:col-span-7" />
              <div className="md:col-span-5">
                <Meta post={featured} />
                <h2 className="mt-3 font-display text-2xl leading-tight tracking-tight md:text-3xl group-hover:underline underline-offset-4 decoration-1">
                  {featured.metadata.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{featured.metadata.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                  Leer publicación
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        )}

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + index * 0.05, ease: "easeOut" }}
            >
              <Link href={`/blogs/${post.slug}`} className="group flex h-full flex-col">
                <Cover post={post} className="mb-5 aspect-[16/10]" />
                <Meta post={post} />
                <h3 className="mt-2 font-display text-lg leading-snug tracking-tight group-hover:underline underline-offset-4 decoration-1">
                  {post.metadata.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {post.metadata.summary}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-24 text-center text-lg text-muted-foreground">
            Aún no hay publicaciones. Vuelve pronto.
          </p>
        )}
      </div>
    </div>
  );
}
