"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ContentCard from "@/components/shared/ContentCard";
import type { ContentMeta } from "@/lib/content";

const FILTER_TAGS = [
  "All",
  "AI Software",
  "Developer Tools",
  "Enterprise",
  "Voice AI",
  "Market Structure",
];

interface AnalysisPageClientProps {
  posts: ContentMeta[];
}

export default function AnalysisPageClient({ posts }: AnalysisPageClientProps) {
  const searchParams = useSearchParams();
  const tagParam = searchParams.get("tag");
  const [activeTag, setActiveTag] = useState("All");

  useEffect(() => {
    if (tagParam && FILTER_TAGS.includes(tagParam)) {
      setActiveTag(tagParam);
    }
  }, [tagParam]);

  const filtered =
    activeTag === "All"
      ? posts
      : posts.filter((p) => p.tags.includes(activeTag));

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-2xl mb-8">
        <h1 className="text-4xl font-bold text-text-primary">Analysis</h1>
        <p className="mt-3 text-lg text-text-secondary">
          Longer-form research answering sharp market questions using Signals
          data. Each piece presents a thesis, examines the evidence, and delivers
          actionable insight.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {FILTER_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              activeTag === tag
                ? "bg-brand-primary text-white"
                : "bg-surface-secondary text-text-secondary hover:bg-surface-tertiary"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <ContentCard
            key={post.slug}
            href={`/analysis/${post.slug}`}
            title={post.title}
            excerpt={post.excerpt}
            date={post.date}
            tags={post.tags}
            author={post.author}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text-tertiary">
            No analysis posts match this filter.
          </p>
        </div>
      )}
    </div>
  );
}
