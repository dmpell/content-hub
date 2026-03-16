"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import KPICard from "@/components/shared/KPICard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface FeaturedIndexProps {
  currentValue: number;
  previousValue: number;
  ytdChange: number;
  biggestMover: string;
  insights: string[];
  trendData: { month: string; value: number }[];
}

export default function FeaturedIndex({
  currentValue,
  previousValue,
  ytdChange,
  biggestMover,
  insights,
  trendData,
}: FeaturedIndexProps) {
  const momChange = ((currentValue - previousValue) / previousValue) * 100;
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary md:text-4xl">
          AI Spend Index
        </h2>
        <p className="mt-2 text-text-secondary">
          Tracking spend momentum across leading AI software companies
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <KPICard
          label="Index Value"
          value={currentValue.toFixed(1)}
          change={momChange}
          comparison="MoM"
          highlight
        />
        <KPICard
          label="YTD Change"
          value={`${ytdChange >= 0 ? "+" : ""}${ytdChange.toFixed(1)}%`}
          comparison="Since Jan 2025"
        />
        <KPICard
          label="Biggest Mover"
          value={biggestMover}
          comparison="This month"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-xl border border-border-default bg-surface-primary p-6">
          <h3 className="text-sm font-medium text-text-tertiary mb-4">
            Index Trend (12 Months)
          </h3>
          <div className="h-64">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-200)" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "var(--color-neutral-500)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "var(--color-neutral-500)" }}
                    tickLine={false}
                    axisLine={false}
                    domain={["dataMin - 5", "dataMax + 5"]}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid var(--color-neutral-200)",
                      fontSize: "13px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="var(--color-teal-700)"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 4, fill: "var(--color-teal-700)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full rounded-lg bg-surface-secondary" aria-hidden="true" />
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border-default bg-surface-primary p-6 h-full">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-primary mb-4">
              What Changed
            </h3>
            <ul className="space-y-3">
              {insights.map((insight, i) => (
                <li key={i} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-primary" />
                  {insight}
                </li>
              ))}
            </ul>
            <Link
              href="/indices/ai-spend-index"
              className="mt-6 inline-block text-sm font-semibold text-brand-primary hover:underline"
            >
              View full index &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
