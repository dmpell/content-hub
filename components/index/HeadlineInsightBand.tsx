interface HeadlineInsightBandProps {
  insights: string[];
  editorialTakeaway: string;
}

export default function HeadlineInsightBand({
  insights,
  editorialTakeaway,
}: HeadlineInsightBandProps) {
  return (
    <section className="bg-brand-surface border-b border-brand-light">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-primary mb-5">
          What Changed
        </h2>
        <ul className="space-y-3 mb-6">
          {insights.map((insight, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm text-text-primary leading-relaxed"
            >
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
              {insight}
            </li>
          ))}
        </ul>
        <div className="rounded-lg bg-surface-primary border border-border-default p-4">
          <p className="text-sm font-medium text-text-primary">
            <span className="text-brand-primary font-semibold">
              Editorial Takeaway:
            </span>{" "}
            {editorialTakeaway}
          </p>
        </div>
      </div>
    </section>
  );
}
