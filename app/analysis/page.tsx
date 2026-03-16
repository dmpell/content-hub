import { Suspense } from "react";
import { getAnalysisPosts } from "@/lib/content";
import AnalysisPageClient from "./AnalysisPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Analysis",
  description:
    "Deep-dive research on AI and software market trends using proprietary Signals data. Thesis-driven analysis with charts and interpretation.",
};

export default function AnalysisPage() {
  const posts = getAnalysisPosts();
  return (
    <Suspense>
      <AnalysisPageClient posts={posts} />
    </Suspense>
  );
}
