import ContentCard from "@/components/shared/ContentCard";
import { getBreakouts } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Breakouts",
  description:
    "Private AI and software companies showing notable spend momentum in Signals data.",
};

export default function BreakoutsPage() {
  const breakouts = getBreakouts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl font-bold text-text-primary">
          Breakouts
        </h1>
        <p className="mt-3 text-lg text-text-secondary">
          Private AI and software companies showing notable spend momentum.
          Each edition highlights breakout companies, category trends, and
          what changed in the data.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {breakouts.map((b) => (
          <ContentCard
            key={b.slug}
            href={`/breakouts/${b.slug}`}
            title={b.title}
            excerpt={b.excerpt}
            date={b.date}
            tags={b.tags}
            author={b.author}
          />
        ))}
      </div>

      {breakouts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text-tertiary">
            No breakout editions published yet. Check back soon.
          </p>
        </div>
      )}
    </div>
  );
}
