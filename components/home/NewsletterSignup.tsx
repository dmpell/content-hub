"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // TODO: wire to actual email capture endpoint
    setSubmitted(true);
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="rounded-2xl border border-border-default bg-surface-secondary px-8 py-10 md:px-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="max-w-lg text-center md:text-left">
            <h3 className="text-xl font-bold text-text-primary">
              Stay in the loop
            </h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              Breakout companies, index moves, and new analysis — delivered to
              your inbox every month.
            </p>
          </div>

          {submitted ? (
            <p className="text-sm font-medium text-brand-primary">
              You&apos;re on the list. Watch your inbox.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 rounded-lg border border-border-default bg-surface-primary px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
