export const TAGS = [
  "AI Software",
  "Developer Tools",
  "Voice AI",
  "Workflow Automation",
  "Customer Support",
  "GTM",
  "Enterprise",
  "Mid-Market",
  "Market Structure",
  "Breakouts",
] as const;

export type Tag = (typeof TAGS)[number];

export const TAG_COLORS: Record<Tag, string> = {
  "AI Software": "bg-brand-light text-brand-primary",
  "Developer Tools": "bg-purple-100 text-purple-800",
  "Voice AI": "bg-blue-100 text-blue-800",
  "Workflow Automation": "bg-amber-100 text-amber-800",
  "Customer Support": "bg-emerald-100 text-emerald-800",
  "GTM": "bg-rose-100 text-rose-800",
  "Enterprise": "bg-indigo-100 text-indigo-800",
  "Mid-Market": "bg-cyan-100 text-cyan-800",
  "Market Structure": "bg-slate-100 text-slate-700",
  "Breakouts": "bg-orange-100 text-orange-800",
};
