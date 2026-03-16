interface ChartContainerProps {
  title: string;
  subtitle?: string;
  takeaway?: string;
  source?: string;
  children: React.ReactNode;
}

export default function ChartContainer({
  title,
  subtitle,
  takeaway,
  source,
  children,
}: ChartContainerProps) {
  return (
    <div className="rounded-xl border border-border-default bg-surface-primary p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        {subtitle && (
          <p className="mt-1 text-sm text-text-tertiary">{subtitle}</p>
        )}
      </div>
      {takeaway && (
        <div className="mb-4 rounded-lg bg-brand-surface px-4 py-3 text-sm text-brand-primary border-l-3 border-brand-primary">
          {takeaway}
        </div>
      )}
      <div className="w-full">{children}</div>
      {source && (
        <p className="mt-3 text-xs text-text-tertiary">
          Source: {source}
        </p>
      )}
    </div>
  );
}
