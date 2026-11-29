import { hasSupabaseConfig } from "@/lib/supabase-config";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { formatBlogDate } from "@/lib/blog-format";
import { isBlogImageUrl } from "@/lib/blog-content";
import { blog } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { PageHero, V2Page, LetsTalk } from "@/components/marketing/v2";
import type { Blog } from "@/supabase/types";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata("Insights", blog.description, "/blog");

export default async function BlogPage() {
  let posts: Blog[] = [];
  let unavailable = !hasSupabaseConfig();
  if (hasSupabaseConfig()) {
    try {
      const { getPublicBlogs } = await import("@/lib/blog-db");
      posts = await getPublicBlogs();
    } catch {
      unavailable = true;
    }
  }
  return (
    <V2Page>
      <div className="hv-stage v2-stage">
        <PageHero tag={blog.tag} title={blog.titleLead} pill={blog.titlePill} intro={<p>{blog.description}</p>} />
      </div>
      <div className="v2-wrap v2-overlap">
        <div className="hv-panel v2-panel v2-blog-panel">
          {posts.length ? (
            <ul className="v2-blog-grid">
              {posts.map((post, i) => (
                <li key={post.id} className={`v2-post${i === 0 ? " is-lead" : ""}`}>
                  <div className="v2-post-media">
                    {post.image && isBlogImageUrl(post.image) ? (
                      <Image
                        unoptimized
                        src={post.image}
                        alt=""
                        fill
                        sizes={i === 0 ? "(max-width: 900px) 100vw, 640px" : "(max-width: 900px) 100vw, 420px"}
                      />
                    ) : (
                      <span className="v2-post-fallback" aria-hidden="true">
                        {post.title}
                      </span>
                    )}
                  </div>
                  <div className="v2-post-body">
                    {post.keywords?.[0] && <span className="v2-post-tag">{post.keywords[0]}</span>}
                    <h2>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    {i === 0 && post.excerpt && <p className="v2-post-excerpt">{post.excerpt}</p>}
                    <div className="v2-post-meta">
                      <span>
                        {post.author} · <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                      </span>
                      <span className="v2-post-read" aria-hidden="true">
                        {blog.read}
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="v2-blog-empty">{unavailable ? blog.unavailable : blog.empty}</p>
          )}
        </div>
      </div>
      <LetsTalk />
    </V2Page>
  );
}
