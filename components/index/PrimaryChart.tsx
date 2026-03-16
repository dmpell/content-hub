"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import ChartContainer from "@/components/shared/ChartContainer";

interface PrimaryChartProps {
  data: { month: string; value: number; b2b?: number; b2c?: number }[];
}

type ViewMode = "combined" | "segments";

export default function PrimaryChart({ data }: PrimaryChartProps) {
  const [view, setView] = useState<ViewMode>("combined");
  const [isMounted, setIsMounted] = useState(false);
  const hasSegments = data.some((d) => d.b2b !== undefined);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <ChartContainer
        title="AI Spend Index Trend"
        subtitle="Indexed to 100 at baseline (April 2025)"
        takeaway="The index has risen 42.8% since tracking began, with acceleration in Q1 2026 driven by AI coding and foundation model spend."
        source="Signals proprietary spend panel | Monthly refresh"
      >
        {hasSegments && (
          <div className="mb-4 flex gap-2">
            <button
              onClick={() => setView("combined")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                view === "combined"
                  ? "bg-brand-primary text-white"
                  : "bg-surface-secondary text-text-secondary hover:bg-surface-tertiary"
              }`}
            >
              Combined
            </button>
            <button
              onClick={() => setView("segments")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                view === "segments"
                  ? "bg-brand-primary text-white"
                  : "bg-surface-secondary text-text-secondary hover:bg-surface-tertiary"
              }`}
            >
              B2B vs B2C
            </button>
          </div>
        )}

        <div className="h-80">
          {isMounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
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
                {view === "combined" ? (
                  <Line
                    type="monotone"
                    dataKey="value"
                    name="AI Spend Index"
                    stroke="var(--color-teal-700)"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 4, fill: "var(--color-teal-700)" }}
                  />
                ) : (
                  <>
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="b2b"
                      name="B2B"
                      stroke="var(--color-teal-700)"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="b2c"
                      name="B2C"
                      stroke="var(--color-orange-500)"
                      strokeWidth={2}
                      dot={false}
                    />
                  </>
                )}
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-lg bg-surface-secondary" aria-hidden="true" />
          )}
        </div>
      </ChartContainer>
    </section>
  );
}
