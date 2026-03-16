import IndexHero from "@/components/index/IndexHero";
import HeadlineInsightBand from "@/components/index/HeadlineInsightBand";
import PrimaryChart from "@/components/index/PrimaryChart";
import RankingsTable from "@/components/index/RankingsTable";
import RelatedAnalysis from "@/components/index/RelatedAnalysis";
import MethodologyCTAFooter from "@/components/index/MethodologyCTAFooter";
import { getAISpendIndex } from "@/lib/data";
import { getBreakouts, getAnalysisPosts } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Spend Index",
  description:
    "A recurring index tracking spend trends across leading AI software companies. Updated monthly with proprietary data from Signals by YipitData.",
  openGraph: {
    title: "AI Spend Index",
    description:
      "A recurring index tracking spend trends across leading AI software companies.",
    images: [
      {
        url: "/og?title=AI%20Spend%20Index&subtitle=Tracking%20spend%20momentum%20across%20leading%20AI%20software%20companies",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function AISpendIndexPage() {
  const index = getAISpendIndex();
  const breakouts = getBreakouts();
  const analysis = getAnalysisPosts();

  return (
    <>
      <IndexHero
        title={index.title}
        significance="Tracking spend momentum across leading AI software companies, segmented by B2B and B2C"
        lastUpdated={index.lastUpdated}
        cadence={index.cadence}
        currentValue={index.currentValue}
        previousValue={index.previousValue}
        ytdChange={index.ytdChange}
        biggestMover={index.biggestMover}
        segments={["All", "B2B", "B2C"]}
      />
      <HeadlineInsightBand
        insights={index.insights}
        editorialTakeaway={index.editorialTakeaway}
      />
      <PrimaryChart data={index.trendData} />
      <RankingsTable companies={index.companies} />
      <RelatedAnalysis breakouts={breakouts} analysis={analysis} />
      <MethodologyCTAFooter />
    </>
  );
}
