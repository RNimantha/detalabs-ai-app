import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/supabase/server";
import { getBlogBySlug } from "@/lib/blog-db";
import {
  blogApiError,
  BlogHttpError,
  requireBlogConfiguration,
} from "@/lib/blog-api";
import {
  blogVisitor,
  getBlogStats,
  viewRecordId,
} from "@/lib/blog-interactions";
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    requireBlogConfiguration(true);
    const blog = await getBlogBySlug((await params).slug);
    if (!blog) throw new BlogHttpError(404, "Post not found");
    const visitor = blogVisitor(request);
    const recent = await supabaseAdmin
      .from("blog_views")
      .select("id")
      .eq("blog_id", blog.id)
      .eq("user_ip", visitor.id)
      .gte("viewed_at", new Date(Date.now() - 86400000).toISOString())
      .limit(1);
    if (recent.error) throw recent.error;
    if (!recent.data?.length) {
      const { error } = await supabaseAdmin
        .from("blog_views")
        .insert({
          id: viewRecordId(blog.id, visitor.id),
          blog_id: blog.id,
          user_ip: visitor.id,
          user_agent: request.headers.get("user-agent")?.slice(0, 500) || null,
        });
      // Deterministic primary keys make simultaneous view requests idempotent.
      if (error && error.code !== "23505") throw error;
    }
    return visitor.respond({ success: true, ...(await getBlogStats(blog.id)) });
  } catch (error) {
    return blogApiError(error);
  }
}
