import CTAButton from "@/components/shared/CTAButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "How Signals measures private AI and software company performance. Data sources, panel scope, update cadence, and what the data does and does not cover.",
};

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-primary">
        About the Data
      </p>
      <h1 className="mt-3 text-4xl font-bold text-text-primary">
        Methodology
      </h1>
      <p className="mt-4 text-lg text-text-secondary leading-relaxed">
        Signals is built on proprietary spend data that tracks actual software
        purchasing behavior across a broad panel of companies. This page explains
        how we collect, process, and present the data that powers the content hub
        and the Signals platform.
      </p>

      <div className="mt-12 space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-text-primary">
            What Signals Measures
          </h2>
          <p className="mt-3 text-text-secondary leading-relaxed">
            Signals tracks real software purchasing activity to understand how
            private AI and B2B software companies are performing. Rather than
            relying on self-reported metrics, fundraising announcements, or
            headcount proxies, Signals observes what companies are actually buying
            and how those purchasing patterns change over time.
          </p>
          <p className="mt-3 text-text-secondary leading-relaxed">
            The core metrics include vendor-level spend growth and churn trends,
            customer acquisition and expansion signals, benchmarks across similar
            horizontal software vendors, and aggregated spend activity across key
            accounts.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text-primary">Data Sources</h2>
          <p className="mt-3 text-text-secondary leading-relaxed">
            Signals aggregates data from multiple proprietary sources, each
            contributing a different dimension of software spend visibility.
          </p>
          <div className="mt-6 space-y-4">
            <div className="rounded-lg border border-border-default bg-surface-primary p-6">
              <h3 className="font-semibold text-text-primary">
                First-Party Spend Data
              </h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                The primary data source captures detailed software purchasing
                records directly from a panel of companies. This provides
                transaction-level visibility into which vendors companies are
                buying from, how much they are spending, and how those
                relationships change over time. Coverage is strongest in
                mid-market accounts.
              </p>
            </div>
            <div className="rounded-lg border border-border-default bg-surface-primary p-6">
              <h3 className="font-semibold text-text-primary">
                Enterprise ERP-Based Data
              </h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                A supplementary enterprise data source provides ERP-derived
                software spend records from larger organizations. This adds
                enterprise-scale visibility and is considered highly reliable
                because it is system-generated rather than self-reported.
              </p>
            </div>
            <div className="rounded-lg border border-border-default bg-surface-primary p-6">
              <h3 className="font-semibold text-text-primary">
                Enterprise Self-Reported Data
              </h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                An additional enterprise source collects self-reported software
                spend information from a panel of enterprise respondents. While
                less granular than ERP-based data, it broadens the enterprise
                coverage footprint.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text-primary">Panel Scope</h2>
          <p className="mt-3 text-text-secondary leading-relaxed">
            The combined panel captures over $100 billion in yearly software
            spend across more than 1,000 companies. Vendor coverage extends to
            245,000+ AI and software vendors. The panel is strongest in mid-market
            accounts, with growing enterprise representation.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-brand-surface border border-brand-light p-4 text-center">
              <p className="text-2xl font-bold text-brand-primary">$100B+</p>
              <p className="mt-1 text-xs text-text-secondary">
                Yearly spend tracked
              </p>
            </div>
            <div className="rounded-lg bg-brand-surface border border-brand-light p-4 text-center">
              <p className="text-2xl font-bold text-brand-primary">1,000+</p>
              <p className="mt-1 text-xs text-text-secondary">
                Contributing companies
              </p>
            </div>
            <div className="rounded-lg bg-brand-surface border border-brand-light p-4 text-center">
              <p className="text-2xl font-bold text-brand-primary">245,000+</p>
              <p className="mt-1 text-xs text-text-secondary">
                Vendors covered
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text-primary">
            Update Cadence
          </h2>
          <p className="mt-3 text-text-secondary leading-relaxed">
            Data is refreshed on a monthly cadence. The AI Spend Index and
            related indices are updated accordingly. Breakouts draw from
            the most recent monthly data combined with trend analysis. Data
            typically lags real-time by 30-45 days due to collection and
            processing cycles.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text-primary">
            What Signals Does Not Cover
          </h2>
          <p className="mt-3 text-text-secondary leading-relaxed">
            Signals is a directional intelligence product, not a complete
            financial dataset. Users should understand the following limitations:
          </p>
          <ul className="mt-4 space-y-2">
            {[
              "Signals does not estimate company revenue. Spend data reflects observed purchasing activity, which correlates with but is not identical to vendor revenue.",
              "Coverage of pre-revenue and very early-stage companies is limited. Signals is most useful for companies with meaningful commercial traction.",
              "Deep vertical segmentation (e.g., by industry or geography) is not currently available in the public content hub, though some segmentation exists in the full Signals product.",
              "Real-time or predictive forecasts are not provided. The data reflects what has happened, not what will happen.",
              "Prosumer and SMB spend coverage is a developing area and not yet at the same depth as mid-market coverage.",
            ].map((item, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm text-text-secondary leading-relaxed"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neutral-400" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-text-primary">
            Index Methodology
          </h2>
          <p className="mt-3 text-text-secondary leading-relaxed">
            The AI Spend Index is a composite measure of spend momentum across a
            curated set of AI software companies. It is indexed to 100 at its
            baseline period and reflects weighted month-over-month changes in
            observed spend. Companies are included based on minimum spend
            thresholds, data quality standards, and category relevance. The index
            is designed to capture directional momentum rather than absolute
            dollar values.
          </p>
        </section>
      </div>

      <div className="mt-16 rounded-2xl bg-brand-dark p-10 text-center">
        <h3 className="text-2xl font-bold text-white">
          Want the full picture?
        </h3>
        <p className="mt-3 text-teal-200/80 leading-relaxed">
          The content hub shows a curated selection of Signals data. The full
          platform offers vendor-level detail, custom benchmarking, category
          drill-downs, and more.
        </p>
        <div className="mt-6">
          <CTAButton
            href="https://signals.yipitdata.com"
            variant="accent"
            size="lg"
            external
          >
            Explore Signals
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
