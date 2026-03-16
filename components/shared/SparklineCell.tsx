"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface SparklineCellProps {
  data: number[];
  positive?: boolean;
}

export default function SparklineCell({ data, positive }: SparklineCellProps) {
  const isUp = positive ?? data[data.length - 1] >= data[0];
  const color = isUp ? "var(--color-green-600)" : "var(--color-red-600)";
  const chartData = data.map((v, i) => ({ i, v }));
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="h-8 w-20" role="img" aria-label={`Trend: ${isUp ? "up" : "down"}`}>
      {isMounted ? (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={color}
              strokeWidth={1.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-full w-full rounded bg-surface-secondary" aria-hidden="true" />
      )}
    </div>
  );
}
