interface KPICardProps {
  label: string;
  value: string;
  change?: number;
  comparison?: string;
  highlight?: boolean;
}

export default function KPICard({
  label,
  value,
  change,
  comparison,
  highlight = false,
}: KPICardProps) {
  return (
    <div
      className={`rounded-xl border p-6 ${
        highlight
          ? "border-brand-primary bg-brand-surface shadow-sm"
          : "border-border-default bg-surface-primary"
      }`}
    >
      <p className="text-sm font-medium text-text-tertiary uppercase tracking-wide">
        {label}
      </p>
      <p
        className={`mt-2 text-3xl font-bold tracking-tight ${
          highlight ? "text-brand-primary" : "text-text-primary"
        }`}
      >
        {value}
      </p>
      {(change !== undefined || comparison) && (
        <div className="mt-2 flex items-center gap-2 text-sm">
          {change !== undefined && (
            <span
              className={`font-semibold ${
                change >= 0 ? "text-positive" : "text-negative"
              }`}
              aria-label={`${change >= 0 ? "Up" : "Down"} ${Math.abs(change).toFixed(1)} percent`}
            >
              {change >= 0 ? "\u25B2" : "\u25BC"} {Math.abs(change).toFixed(1)}%
            </span>
          )}
          {comparison && (
            <span className="text-text-tertiary">{comparison}</span>
          )}
        </div>
      )}
    </div>
  );
}
