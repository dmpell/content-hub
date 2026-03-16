import Link from "next/link";
import CTAButton from "@/components/shared/CTAButton";

export default function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="rounded-2xl bg-brand-dark px-8 py-16 text-center md:px-16">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          See what Signals sees
        </h2>
        <p className="mt-4 mx-auto max-w-xl text-lg text-teal-200/80">
          Get full access to vendor-level data, category benchmarks, and real-time
          spend trends across the private AI and software market.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <CTAButton
            href="https://yipitdata.com/request-demo"
            variant="accent"
            size="lg"
            external
          >
            Trial the Platform
          </CTAButton>
          <Link
            href="/indices/ai-spend-index"
            className="text-sm font-medium text-teal-300 hover:text-white transition-colors"
          >
            or explore the AI Spend Index &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
