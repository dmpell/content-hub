import Link from "next/link";
import ContentCard from "@/components/shared/ContentCard";
import type { ContentMeta } from "@/lib/content";

interface LatestBreakoutsProps {
  breakouts: ContentMeta[];
}

export default function LatestBreakouts({ breakouts }: LatestBreakoutsProps) {
  return (
    <section className="bg-surface-secondary py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text-primary">
              Breakouts
            </h2>
            <p className="mt-2 text-text-secondary">
              Private AI and software companies showing notable momentum this month
            </p>
          </div>
          <Link
            href="/breakouts"
            className="hidden text-sm font-semibold text-brand-primary hover:underline md:block"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {breakouts.slice(0, 3).map((b) => (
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

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/breakouts"
            className="text-sm font-semibold text-brand-primary hover:underline"
          >
            View all breakouts &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
