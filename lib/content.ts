import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

export interface ContentMeta {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  tags: string[];
  category?: string;
  featured?: boolean;
}

export interface ContentItem extends ContentMeta {
  content: string;
}

function getContentFromDir(dir: string): ContentItem[] {
  const fullPath = path.join(contentDir, dir);
  if (!fs.existsSync(fullPath)) return [];

  const files = fs.readdirSync(fullPath).filter((f) => f.endsWith(".mdx"));

  return files
    .map((filename) => {
      const filePath = path.join(fullPath, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);

      return {
        slug: filename.replace(/\.mdx$/, ""),
        title: data.title ?? "",
        date: data.date ?? "",
        author: data.author ?? "Signals Research",
        excerpt: data.excerpt ?? "",
        tags: data.tags ?? [],
        category: data.category,
        featured: data.featured ?? false,
        content,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBreakouts(): ContentItem[] {
  return getContentFromDir("breakouts");
}

export function getAnalysisPosts(): ContentItem[] {
  return getContentFromDir("analysis");
}

export function getBreakoutBySlug(slug: string): ContentItem | undefined {
  return getBreakouts().find((b) => b.slug === slug);
}

export function getAnalysisBySlug(slug: string): ContentItem | undefined {
  return getAnalysisPosts().find((a) => a.slug === slug);
}
