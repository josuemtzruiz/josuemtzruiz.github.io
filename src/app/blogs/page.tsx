import React from "react";
import { getBlogPosts } from "@/lib/mdx";
import JsonLd from "@/components/json-ld";
import { blogJsonLd, pageMetadata, toPostSeo } from "@/lib/seo";
import BlogListClient from "./blog-list-client";

export const metadata = pageMetadata({
  title: "Blog de proyectos",
  description:
    "Blog de Josué Ignacio Martínez Ruiz: cómo hice Zahorí, OwlParking, Signal Lost y otros proyectos, qué pasó en cada competencia y lo que aprendí.",
  path: "/blogs/",
});

export default function BlogPage() {
  const all = getBlogPosts();
  const posts = all.map((post) => ({
    slug: post.slug,
    metadata: post.metadata,
    wordCount: post.content.trim().split(/\s+/).length,
  }));

  return (
    <>
      <JsonLd data={blogJsonLd(all.map(toPostSeo))} />
      <BlogListClient posts={posts} />
    </>
  );
}
