import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/mdx";
import { absoluteUrl, postPath } from "@/lib/seo";

export const dynamic = "force-static";

// URLs keep the trailing slash: without it GitHub Pages answers with a redirect.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts();
  const latest = posts.map((p) => p.metadata.updated).sort().at(-1);

  return [
    { url: absoluteUrl("/"), lastModified: latest },
    { url: absoluteUrl("/resume/"), lastModified: latest },
    { url: absoluteUrl("/blogs/"), lastModified: latest },
    ...posts.map((post) => ({
      url: absoluteUrl(postPath(post.slug)),
      lastModified: post.metadata.updated,
      ...(post.metadata.image && { images: [absoluteUrl(post.metadata.image)] }),
    })),
  ];
}
