import CTAButton from "@/components/shared/CTAButton";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-teal-800)_0%,_transparent_60%)] opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            Powered by YipitData
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            How private AI &amp; software companies are actually performing
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-teal-200/90 md:text-xl">
            Proprietary spend data on 245,000+ AI and software vendors. See which
            companies are breaking out, which categories are accelerating, and what
            the market really looks like beyond fundraising headlines.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CTAButton href="/indices/ai-spend-index" variant="accent" size="lg">
              Explore the AI Spend Index
            </CTAButton>
            <CTAButton
              href="https://www.yipitdata.com/private-investors"
              variant="secondary"
              size="lg"
              external
              className="border-white/20 text-white hover:bg-white/10"
            >
              Try Signals
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
