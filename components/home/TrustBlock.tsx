import Link from "next/link";

const PROOF_POINTS = [
  {
    stat: "$100B+",
    label: "Yearly software spend tracked",
  },
  {
    stat: "1,300+",
    label: "Companies contributing spend data",
  },
  {
    stat: "245,000+",
    label: "AI & software vendors covered",
  },
  {
    stat: "Monthly",
    label: "Data refresh cadence",
  },
];

export default function TrustBlock() {
  return (
    <section className="bg-surface-secondary py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-primary">
            Why Trust Signals
          </p>
          <h2 className="mt-2 text-3xl font-bold text-text-primary">
            Built on observed spend behavior
          </h2>
          <p className="mt-3 mx-auto max-w-2xl text-text-secondary">
            Signals tracks actual software purchasing activity across a broad
            panel of companies. The result is a ground-truth view of private company
            performance that fundraising data and headcount proxies cannot provide.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_POINTS.map((p) => (
            <div
              key={p.stat}
              className="rounded-xl border border-border-default bg-surface-primary p-6 text-center"
            >
              <p className="text-3xl font-bold text-brand-primary">{p.stat}</p>
              <p className="mt-2 text-sm text-text-secondary">{p.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/methodology"
            className="text-sm font-semibold text-brand-primary hover:underline"
          >
            Read our full methodology &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
