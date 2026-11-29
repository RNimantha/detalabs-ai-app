import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { hasSupabaseConfig } from "@/lib/supabase-config";
import { formatBlogDate } from "@/lib/blog-format";
import { isBlogImageUrl } from "@/lib/blog-content";
import type { BlogPreview } from "@/lib/blog-db";
import { home } from "@/content/site";
import { Container, Section } from "@/components/marketing/shared";

/** Homepage strip of the newest published posts. Renders nothing when none are available. */
export default async function LatestInsights() {
  if (!hasSupabaseConfig()) return null;
  let posts: BlogPreview[] = [];
  try {
    const { getLatestPublicBlogs } = await import("@/lib/blog-db");
    posts = await getLatestPublicBlogs(3);
  } catch {
    return null;
  }
  if (!posts.length) return null;
  const [lead, ...rest] = posts;
  return (
    <Section className="insights-section">
      <Container>
        <div className="insights-header">
          <div className="section-heading">
            <p className="eyebrow">{home.insightsEyebrow}</p>
            <h2>{home.insightsTitle}</h2>
            <p>{home.insightsIntro}</p>
          </div>
          <Link className="insights-all" href="/blog">
            {home.insightsLink}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={`insights-grid ${rest.length ? "" : "is-single"}`}>
          <InsightCard post={lead} featured />
          {rest.length > 0 && (
            <div className="insights-stack">
              {rest.map((post) => (
                <InsightCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}

function InsightCard({ post, featured = false }: { post: BlogPreview; featured?: boolean }) {
  const hasImage = !!post.image && isBlogImageUrl(post.image);
  return (
    <article className={`insight-card ${featured ? "is-featured" : ""}`}>
      <div className="insight-media">
        {hasImage ? (
          <Image
            unoptimized
            src={post.image!}
            alt=""
            fill
            sizes={featured ? "(max-width: 900px) 100vw, 55vw" : "(max-width: 900px) 100vw, 20vw"}
          />
        ) : (
          <span className="insight-placeholder" aria-hidden="true">
            {post.title.charAt(0)}
          </span>
        )}
      </div>
      <div className="insight-body">
        <p className="insight-meta">
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.author}</span>
        </p>
        <h3>
          <Link href={`/blog/${post.slug}`} className="insight-link">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && <p className="insight-excerpt">{post.excerpt}</p>}
        <span className="insight-read" aria-hidden="true">
          {home.insightsRead}
          <ArrowUpRight size={15} />
        </span>
      </div>
    </article>
  );
}
