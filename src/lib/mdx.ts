import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { z } from "zod";

const metadataSchema = z.object({
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  /** Shorter title for search results, where long ones get cut. */
  seoTitle: z.string().trim().min(1).optional(),
  image: z.string().trim().min(1).optional(),
  date: z.string().date(),
  updated: z.string().date(),
  author: z.string().trim().min(1).optional(),
  category: z.enum(["Competencias", "Proyectos", "Escuela"]).default("Escuela"),
  // Lower numbers come first; posts without an order go last.
  order: z.number().int().optional(),
});

export type BlogMetadata = z.infer<typeof metadataSchema>;

function getBlogsDirectory() {
  return path.join(process.cwd(), "src/content/blogs");
}

function readMDXFile(filePath: string) {
  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);
  const result = metadataSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid blog frontmatter in ${filePath}: ${result.error.message}`);
  }
  return { metadata: result.data, content };
}

export function getBlogPosts() {
  const dir = getBlogsDirectory();
  return fs.readdirSync(dir)
    .filter((file) => path.extname(file) === ".mdx")
    .map((file) => ({
      ...readMDXFile(path.join(dir, file)),
      slug: path.basename(file, ".mdx"),
    }))
    .sort((a, b) => (a.metadata.order ?? 999) - (b.metadata.order ?? 999));
}

export function getBlogPost(slug: string) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(slug)) return null;
  const filePath = path.join(getBlogsDirectory(), `${slug}.mdx`);
  try {
    return readMDXFile(filePath);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return null;
    throw error;
  }
}
