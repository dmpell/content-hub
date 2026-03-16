"use client";

import { useState } from "react";
import MetadataRow from "@/components/shared/MetadataRow";
import KPICard from "@/components/shared/KPICard";

interface IndexHeroProps {
  title: string;
  significance: string;
  lastUpdated: string;
  cadence: string;
  currentValue: number;
  previousValue: number;
  ytdChange: number;
  biggestMover: string;
  segments?: string[];
  onSegmentChange?: (segment: string) => void;
}

export default function IndexHero({
  title,
  significance,
  lastUpdated,
  cadence,
  currentValue,
  previousValue,
  ytdChange,
  biggestMover,
  segments,
  onSegmentChange,
}: IndexHeroProps) {
  const [activeSegment, setActiveSegment] = useState(segments?.[0] ?? "All");
  const momChange = ((currentValue - previousValue) / previousValue) * 100;

  function handleSegment(seg: string) {
    setActiveSegment(seg);
    onSegmentChange?.(seg);
  }

  return (
    <section className="border-b border-border-default bg-surface-primary">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-primary">
          Flagship Index
        </p>
        <h1 className="mt-3 text-4xl font-bold text-text-primary md:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-lg text-text-secondary max-w-2xl">
          {significance}
        </p>

        <div className="mt-4">
          <MetadataRow
            date={lastUpdated}
            author="Signals Research"
            cadence={cadence}
          />
        </div>

        {segments && segments.length > 1 && (
          <div className="mt-6 flex gap-2">
            {segments.map((seg) => (
              <button
                key={seg}
                onClick={() => handleSegment(seg)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeSegment === seg
                    ? "bg-brand-primary text-white"
                    : "bg-surface-secondary text-text-secondary hover:bg-surface-tertiary"
                }`}
              >
                {seg}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard
            label="Current Value"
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
            comparison="This period"
          />
          <KPICard
            label="MoM Change"
            value={`${momChange >= 0 ? "+" : ""}${momChange.toFixed(1)}%`}
            change={momChange}
            comparison="vs prior month"
          />
        </div>
      </div>
    </section>
  );
}
