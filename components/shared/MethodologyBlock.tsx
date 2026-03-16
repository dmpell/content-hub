"use client";

import { useState } from "react";
import Link from "next/link";

interface MethodologyBlockProps {
  dataSource?: string;
  panelScope?: string;
  cadence?: string;
  caveats?: string;
  collapsible?: boolean;
  fullPageLink?: boolean;
}

export default function MethodologyBlock({
  dataSource = "Proprietary spend data from 1,000+ companies",
  panelScope = "Mid-market and enterprise B2B software spend",
  cadence = "Monthly refresh",
  caveats = "Reflects observed purchasing activity; not a direct revenue estimate",
  collapsible = true,
  fullPageLink = true,
}: MethodologyBlockProps) {
  const [open, setOpen] = useState(!collapsible);

  const content = (
    <div className="grid gap-3 sm:grid-cols-2 text-sm text-text-secondary">
      <div>
        <p className="font-medium text-text-primary">Data Source</p>
        <p>{dataSource}</p>
      </div>
      <div>
        <p className="font-medium text-text-primary">Panel Scope</p>
        <p>{panelScope}</p>
      </div>
      <div>
        <p className="font-medium text-text-primary">Update Cadence</p>
        <p>{cadence}</p>
      </div>
      <div>
        <p className="font-medium text-text-primary">Caveats</p>
        <p>{caveats}</p>
      </div>
    </div>
  );

  return (
    <div className="rounded-xl border border-border-light bg-surface-secondary p-6">
      {collapsible ? (
        <>
          <button
            onClick={() => setOpen(!open)}
            className="flex w-full items-center justify-between text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            <span>About this data</span>
            <svg
              className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {open && <div className="mt-4">{content}</div>}
        </>
      ) : (
        content
      )}
      {fullPageLink && (
        <div className={collapsible && !open ? "mt-2" : "mt-4"}>
          <Link
            href="/methodology"
            className="text-sm text-brand-primary hover:underline"
          >
            View full methodology &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
