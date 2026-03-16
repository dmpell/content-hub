import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Indices",
  description:
    "Recurring data indices tracking AI and software spend trends. Proprietary research from Signals by YipitData.",
};

const INDICES = [
  {
    title: "AI Spend Index",
    description:
      "Tracks spend momentum across leading AI software companies, segmented by B2B and B2C. Our flagship index, updated monthly.",
    href: "/indices/ai-spend-index",
    status: "Live" as const,
    cadence: "Monthly",
  },
  {
    title: "Category Momentum Index",
    description:
      "Tracks momentum across AI software categories including AI coding, voice AI, workflow automation, and more.",
    href: "#",
    status: "Coming Soon" as const,
    cadence: "Monthly",
  },
  {
    title: "Enterprise AI Adoption Index",
    description:
      "Tracks AI vendor adoption within enterprise accounts specifically, measuring deployment depth and spend concentration.",
    href: "#",
    status: "Coming Soon" as const,
    cadence: "Quarterly",
  },
  {
    title: "Breakout Software Index",
    description:
      "A rolling ranked view of breakout private software companies meeting minimum threshold criteria for momentum.",
    href: "#",
    status: "Coming Soon" as const,
    cadence: "Monthly",
  },
];

export default function IndicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-2xl mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-primary">
          Research Indices
        </p>
        <h1 className="mt-3 text-4xl font-bold text-text-primary">Indices</h1>
        <p className="mt-3 text-lg text-text-secondary">
          Recurring, data-backed indices that track AI and software market
          momentum. Each index is built on proprietary spend data and refreshed
          on a regular cadence.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {INDICES.map((index) => {
          const isLive = index.status === "Live";
          const Tag = isLive ? Link : "div";
          return (
            <Tag
              key={index.title}
              href={isLive ? index.href : undefined as unknown as string}
              className={`rounded-xl border p-8 transition-all ${
                isLive
                  ? "border-brand-primary/20 bg-surface-primary hover:shadow-lg hover:border-brand-primary/40 cursor-pointer"
                  : "border-border-default bg-surface-secondary cursor-default opacity-75"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    isLive
                      ? "bg-green-100 text-green-800"
                      : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  {index.status}
                </span>
                <span className="text-xs text-text-tertiary">
                  {index.cadence}
                </span>
              </div>
              <h2 className="text-xl font-bold text-text-primary">
                {index.title}
              </h2>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {index.description}
              </p>
              {isLive && (
                <p className="mt-4 text-sm font-semibold text-brand-primary">
                  View index &rarr;
                </p>
              )}
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
