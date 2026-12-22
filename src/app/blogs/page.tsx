import React from "react";
import { getBlogPosts } from "@/lib/mdx";
import BlogListClient from "./blog-list-client";

export const metadata = {
  title: "Blog | Josué Martínez Ruiz",
  description: "Cómo hice mis proyectos, qué pasó en cada competencia y lo que aprendí.",
};

export default function BlogPage() {
  const posts = getBlogPosts().map((post) => ({
    slug: post.slug,
    metadata: post.metadata,
    wordCount: post.content.trim().split(/\s+/).length,
  }));

  return <BlogListClient posts={posts} />;
}
