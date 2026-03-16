import Link from "next/link";
import TagPill from "./TagPill";

interface ContentCardProps {
  href: string;
  title: string;
  excerpt: string;
  date: string;
  tags?: string[];
  author?: string;
}

export default function ContentCard({
  href,
  title,
  excerpt,
  date,
  tags = [],
  author,
}: ContentCardProps) {
  return (
    <article className="group rounded-xl border border-border-default bg-surface-primary p-6 transition-all hover:border-brand-primary/30 hover:shadow-md">
      {tags.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TagPill key={tag} tag={tag} clickable />
          ))}
        </div>
      )}
      <Link href={href} className="block">
        <h3 className="text-lg font-semibold text-text-primary transition-colors group-hover:text-brand-primary">
          {title}
        </h3>
        <p className="mt-2 text-sm text-text-secondary line-clamp-2">
          {excerpt}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs text-text-tertiary">
          <span>
            {new Date(date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          {author && (
            <>
              <span>&middot;</span>
              <span>{author}</span>
            </>
          )}
        </div>
      </Link>
    </article>
  );
}
