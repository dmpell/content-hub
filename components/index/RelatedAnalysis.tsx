import ContentCard from "@/components/shared/ContentCard";
import type { ContentMeta } from "@/lib/content";

interface RelatedAnalysisProps {
  breakouts: ContentMeta[];
  analysis: ContentMeta[];
}

export default function RelatedAnalysis({
  breakouts,
  analysis,
}: RelatedAnalysisProps) {
  const items = [...breakouts.slice(0, 2), ...analysis.slice(0, 2)];
  if (items.length === 0) return null;

  return (
    <section className="bg-surface-secondary py-12">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-lg font-semibold text-text-primary mb-6">
          Related Analysis
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const isBreakout = item.category === "Breakouts";
            return (
              <ContentCard
                key={item.slug}
                href={
                  isBreakout
                    ? `/breakouts/${item.slug}`
                    : `/analysis/${item.slug}`
                }
                title={item.title}
                excerpt={item.excerpt}
                date={item.date}
                tags={item.tags.slice(0, 2)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
