import Link from "next/link";
import TagPill from "@/components/shared/TagPill";
import type { ContentMeta } from "@/lib/content";

interface FeaturedAnalysisProps {
  posts: ContentMeta[];
}

export default function FeaturedAnalysis({ posts }: FeaturedAnalysisProps) {
  const featured = posts.slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-text-primary">
            Latest Analysis
          </h2>
        </div>
        <Link
          href="/analysis"
          className="hidden text-sm font-semibold text-brand-primary hover:underline md:block"
        >
          View all &rarr;
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {featured.map((post) => (
          <article
            key={post.slug}
            className="group rounded-xl border border-border-default bg-surface-primary p-8 transition-all hover:border-brand-primary/30 hover:shadow-lg"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <TagPill key={tag} tag={tag} clickable />
              ))}
            </div>
            <Link href={`/analysis/${post.slug}`} className="block">
              <h3 className="text-xl font-bold text-text-primary transition-colors group-hover:text-brand-primary">
                {post.title}
              </h3>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-text-tertiary">
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span>&middot;</span>
                <span>{post.author}</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
