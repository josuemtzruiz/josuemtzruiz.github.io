import React from "react";
import { getBlogPosts } from "@/lib/mdx";
import BlogListClient from "./blog-list-client";

export const metadata = {
  title: "Blog | Portafolio",
  description: "Ideas, tutoriales y novedades.",
};

export default function BlogPage() {
  const posts = getBlogPosts().map((post) => ({
    slug: post.slug,
    metadata: post.metadata,
    wordCount: post.content.trim().split(/\s+/).length,
  }));

  return <BlogListClient posts={posts} />;
}
