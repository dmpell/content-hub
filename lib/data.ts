import fs from "fs";
import path from "path";

export interface IndexCompany {
  rank: number;
  company: string;
  category: string;
  score: number;
  mom: number;
  ytd: number;
  trend: number[];
}

export interface IndexData {
  title: string;
  lastUpdated: string;
  cadence: string;
  currentValue: number;
  previousValue: number;
  ytdChange: number;
  biggestMover: string;
  biggestDecliner: string;
  editorialTakeaway: string;
  insights: string[];
  trendData: { month: string; value: number; b2b?: number; b2c?: number }[];
  companies: IndexCompany[];
}

export function getAISpendIndex(): IndexData {
  const filePath = path.join(
    process.cwd(),
    "content",
    "indices",
    "ai-spend-index.json"
  );
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}
