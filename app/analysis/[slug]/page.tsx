import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAnalysisPosts, getAnalysisBySlug } from "@/lib/content";
import MetadataRow from "@/components/shared/MetadataRow";
import TagPill from "@/components/shared/TagPill";
import CTAButton from "@/components/shared/CTAButton";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAnalysisPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getAnalysisBySlug(slug);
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
          url: `/og?title=${encodeURIComponent(post.title)}&subtitle=Analysis`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function AnalysisPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getAnalysisBySlug(slug);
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
        <MetadataRow date={post.date} author={post.author} />
      </div>

      <div className="prose mt-10 max-w-none text-text-primary">
        <MDXRemote source={post.content} />
      </div>

      <div className="mt-16 rounded-xl bg-brand-surface border border-brand-light p-8 text-center">
        <h3 className="text-xl font-bold text-text-primary">
          See the data behind this analysis
        </h3>
        <p className="mt-2 text-sm text-text-secondary">
          Signals gives you vendor-level spend data, competitive benchmarks, and
          category trends across thousands of private AI and software companies.
        </p>
        <div className="mt-6">
          <CTAButton
            href="https://signals.yipitdata.com"
            variant="primary"
            external
          >
            Explore Signals
          </CTAButton>
        </div>
      </div>
    </article>
  );
}
