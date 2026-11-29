import { hasSupabaseConfig } from "@/lib/supabase-config";
import { Section, Container, Action } from "@/components/marketing/shared";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blog } from "@/content/pages";
import { getBlogBySlug, getPublicPostNavigation } from "@/lib/blog-db";
import {
  absoluteUrl,
  breadcrumbSchema,
  defaultOgImage,
  schemaIds,
} from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import type { Metadata } from "next";
import BlogInteractions from "@/components/blog/BlogInteractions";
import CommentSection from "@/components/blog/CommentSection";
import { formatBlogDate } from "@/lib/blog-format";
import { isBlogImageUrl, sanitizeBlogHtml } from "@/lib/blog-content";

// Force dynamic rendering to prevent caching
export const dynamic = "force-dynamic";
export const revalidate = 0;

// Generate metadata for each blog post
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = hasSupabaseConfig()
    ? await getBlogBySlug((await params).slug)
    : null;
  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested article could not be found.",
    };
  }
  const path = `/blog/${post.slug}`;
  return {
    // The root layout's template adds "| DetaLabs AI".
    title: post.title,
    description: post.excerpt || post.title,
    alternates: { canonical: path },
    keywords:
      post.keywords?.join(", ") ||
      "AI, Machine Learning, Data Analytics, Insights",
    authors: [{ name: post.author }],
    openGraph: {
      title: `${post.title} | DetaLabs AI Insights`,
      description: post.excerpt || post.title,
      url: path,
      siteName: "DetaLabs AI",
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated_at || post.date,
      authors: [post.author],
      images: post.image ? [{ url: post.image }] : [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt || post.title,
      images: [post.image || defaultOgImage.url],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = hasSupabaseConfig()
    ? await getBlogBySlug((await params).slug)
    : null;

  if (!post) {
    notFound();
  }

  const navigation = await getPublicPostNavigation(post.slug);
  const category = post.keywords?.[0] || "DetaLabs AI Insights";

  return (
    <>
      <div className="blog-shell insights-article-shell v2-article">
        <div className="insights-article-container">
          <JsonLd
            data={[
              {
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: post.title,
                description: post.excerpt || post.title,
                url: absoluteUrl(`/blog/${post.slug}`),
                mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
                datePublished: post.date,
                dateModified: post.updated_at || post.date,
                image: post.image
                  ? absoluteUrl(post.image)
                  : absoluteUrl(defaultOgImage.url),
                author: { "@type": "Person", name: post.author },
                publisher: { "@id": schemaIds.organization },
                ...(post.keywords?.length
                  ? { keywords: post.keywords.join(", ") }
                  : {}),
              },
              breadcrumbSchema([
                { name: "Home", path: "/" },
                { name: "Insights", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ]),
            ]}
          />
          <article className="blog-reader insights-article">
            <header className="insights-article-header">
              <Link href="/blog" className="insights-back-link">
                <ArrowLeft size={16} aria-hidden="true" />
                {blog.back}
              </Link>
              <p className="insights-article-category">{category}</p>
              <h1>{post.title}</h1>
              {post.excerpt && (
                <p className="insights-article-introduction">{post.excerpt}</p>
              )}
              <div className="insights-article-meta">
                <span>{post.author}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              </div>
            </header>
            <div className="insights-article-body">
              {post.image && isBlogImageUrl(post.image) && (
                <div className="insights-article-cover">
                  <Image
                    unoptimized
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 900px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              )}

              <div
                className="blog-content text-gray-200 leading-relaxed prose prose-lg max-w-none prose-invert prose-headings:text-white prose-p:text-gray-200 prose-a:text-cyan-400 prose-a:no-underline hover:prose-a:underline prose-strong:text-white prose-code:text-cyan-400 prose-pre:bg-slate-800 prose-pre:border prose-pre:border-white/10 prose-blockquote:border-l-cyan-500 prose-blockquote:text-gray-300 prose-blockquote:bg-slate-800/50 prose-blockquote:pl-4 prose-blockquote:py-2 prose-blockquote:rounded-r-lg prose-ul:text-gray-200 prose-ol:text-gray-200 prose-li:text-gray-200 prose-img:rounded-lg prose-img:border prose-img:border-white/10"
                dangerouslySetInnerHTML={{
                  __html: sanitizeBlogHtml(post.content),
                }}
              />
            </div>
          </article>

          {(navigation.previous || navigation.next) && (
            <nav className="insights-post-nav" aria-label="More insights">
              {navigation.previous && (
                <Link
                  href={`/blog/${navigation.previous.slug}`}
                  rel="prev"
                  className="insights-post-nav-link is-prev"
                >
                  <span className="insights-post-nav-label">
                    <ArrowLeft size={15} aria-hidden="true" />
                    Previous
                  </span>
                  <span className="insights-post-nav-title">
                    {navigation.previous.title}
                  </span>
                </Link>
              )}
              {navigation.next && (
                <Link
                  href={`/blog/${navigation.next.slug}`}
                  rel="next"
                  className="insights-post-nav-link is-next"
                >
                  <span className="insights-post-nav-label">
                    Next
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                  <span className="insights-post-nav-title">
                    {navigation.next.title}
                  </span>
                </Link>
              )}
            </nav>
          )}

          <div className="insights-article-discussion">
            {/* Blog Interactions */}
            <BlogInteractions
              slug={(await params).slug}
              initialLikes={0}
              initialViews={0}
              initialCommentsCount={0}
            />

            {/* Comment Section */}
            <CommentSection key={post.id} slug={(await params).slug} />
          </div>
        </div>
      </div>
      <Section
        className="insights-next-step"
        aria-labelledby="insights-next-step-heading"
      >
        <Container>
          <div className="insights-next-step-copy">
            <p className="next-step-label">Next step</p>
            <h2 id="insights-next-step-heading">Start with a decision.</h2>
            <p>
              Let’s explore proven approaches that match your business, budget
              and immediate challenges.
            </p>
          </div>
          <div className="insights-next-step-action">
            <Action href="/contact">Start a conversation</Action>
          </div>
        </Container>
      </Section>
    </>
  );
}
