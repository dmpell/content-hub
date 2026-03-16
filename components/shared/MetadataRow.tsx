import Link from "next/link";

interface MetadataRowProps {
  date?: string;
  author?: string;
  cadence?: string;
  methodologyHref?: string;
}

export default function MetadataRow({
  date,
  author,
  cadence,
  methodologyHref = "/methodology",
}: MetadataRowProps) {
  const items: string[] = [];
  if (date) items.push(new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }));
  if (author) items.push(author);
  if (cadence) items.push(cadence);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-tertiary">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-3">
          {i > 0 && <span className="text-border-default">&middot;</span>}
          {item}
        </span>
      ))}
      {methodologyHref && (
        <>
          {items.length > 0 && <span className="text-border-default">&middot;</span>}
          <Link
            href={methodologyHref}
            className="text-brand-primary hover:underline"
          >
            Methodology
          </Link>
        </>
      )}
    </div>
  );
}
