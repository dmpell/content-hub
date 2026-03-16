import Hero from "@/components/home/Hero";
import FeaturedIndex from "@/components/home/FeaturedIndex";
import LatestBreakouts from "@/components/home/LatestBreakouts";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import FeaturedAnalysis from "@/components/home/FeaturedAnalysis";
import TrustBlock from "@/components/home/TrustBlock";
import CTASection from "@/components/home/CTASection";
import { getAISpendIndex } from "@/lib/data";
import { getBreakouts, getAnalysisPosts } from "@/lib/content";

export default function HomePage() {
  const index = getAISpendIndex();
  const breakouts = getBreakouts();
  const analysis = getAnalysisPosts();

  return (
    <>
      <Hero />
      <FeaturedIndex
        currentValue={index.currentValue}
        previousValue={index.previousValue}
        ytdChange={index.ytdChange}
        biggestMover={index.biggestMover}
        insights={index.insights}
        trendData={index.trendData}
      />
      <LatestBreakouts breakouts={breakouts} />
      <NewsletterSignup />
      <FeaturedAnalysis posts={analysis} />
      <TrustBlock />
      <CTASection />
    </>
  );
}
