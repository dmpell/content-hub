import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getBreakouts, getBreakoutBySlug } from "@/lib/content";
import MetadataRow from "@/components/shared/MetadataRow";
import TagPill from "@/components/shared/TagPill";
import CTAButton from "@/components/shared/CTAButton";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const breakouts = getBreakouts();
  return breakouts.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBreakoutBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: `/og?title=${encodeURIComponent(post.title)}&subtitle=Breakouts`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function BreakoutPage({ params }: Props) {
  const { slug } = await params;
  const post = getBreakoutBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-6 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <TagPill key={tag} tag={tag} />
        ))}
      </div>
      <h1 className="text-3xl font-bold text-text-primary md:text-4xl">
        {post.title}
      </h1>
      <div className="mt-4">
        <MetadataRow
          date={post.date}
          author={post.author}
          cadence="Monthly"
        />
      </div>

      <div className="prose mt-10 max-w-none text-text-primary">
        <MDXRemote source={post.content} />
      </div>

      <div className="mt-16 rounded-xl bg-brand-surface border border-brand-light p-8 text-center">
        <h3 className="text-xl font-bold text-text-primary">
          Explore these companies in Signals
        </h3>
        <p className="mt-2 text-sm text-text-secondary">
          See full spend data, benchmarks, and competitive context for every
          company mentioned in this edition.
        </p>
        <div className="mt-6">
          <CTAButton
            href="https://yipitdata.com/request-demo"
            variant="primary"
            external
          >
            Request a Demo
          </CTAButton>
        </div>
      </div>
    </article>
  );
}
