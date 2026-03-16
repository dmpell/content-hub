"use client";

import Link from "next/link";
import { TAG_COLORS, type Tag } from "@/lib/taxonomy";

interface TagPillProps {
  tag: string;
  size?: "sm" | "md";
  clickable?: boolean;
}

export default function TagPill({ tag, size = "sm", clickable = false }: TagPillProps) {
  const colorClass =
    TAG_COLORS[tag as Tag] ?? "bg-surface-tertiary text-text-secondary";

  const classes = `inline-block rounded-full font-medium ${colorClass} ${
    size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
  }${clickable ? " hover:ring-2 hover:ring-brand-primary/30 transition-shadow" : ""}`;

  if (clickable) {
    return (
      <Link
        href={`/analysis?tag=${encodeURIComponent(tag)}`}
        onClick={(e) => e.stopPropagation()}
        className={classes}
      >
        {tag}
      </Link>
    );
  }

  return (
    <span className={classes}>
      {tag}
    </span>
  );
}
