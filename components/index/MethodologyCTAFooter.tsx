import MethodologyBlock from "@/components/shared/MethodologyBlock";
import CTAButton from "@/components/shared/CTAButton";

export default function MethodologyCTAFooter() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Methodology
          </h2>
          <MethodologyBlock
            dataSource="Proprietary spend data from 1,000+ companies via SpendHound, Merlin, and Fallon panels"
            panelScope="Mid-market and enterprise B2B software purchasing activity"
            cadence="Monthly refresh with data typically lagging 30-45 days"
            caveats="Index reflects observed purchasing behavior, not company revenue. Coverage weighted toward mid-market. Enterprise panel expanding."
            collapsible={false}
            fullPageLink
          />
        </div>

        <div className="flex items-center justify-center">
          <div className="rounded-2xl bg-brand-dark p-10 text-center w-full">
            <h3 className="text-2xl font-bold text-white">
              Go deeper with Signals
            </h3>
            <p className="mt-3 text-teal-200/80 text-sm leading-relaxed">
              The index shows the headlines. Signals gives you the full picture:
              vendor-level data, customer counts, category benchmarks, and
              competitive intelligence across thousands of private software companies.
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
      </div>
    </section>
  );
}
