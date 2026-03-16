"use client";

import Link from "next/link";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
}

const variants = {
  primary:
    "bg-brand-primary text-text-inverse hover:bg-brand-dark transition-colors",
  secondary:
    "border border-border-default text-text-primary hover:bg-surface-secondary transition-colors",
  accent:
    "bg-accent text-white hover:bg-accent-hover transition-colors font-semibold",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
}: CTAButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-lg font-medium ${variants[variant]} ${sizes[size]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
