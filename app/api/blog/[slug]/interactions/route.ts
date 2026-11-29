import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/supabase/server";
import { getBlogBySlug } from "@/lib/blog-db";
import {
  blogApiError,
  BlogHttpError,
  requireBlogConfiguration,
} from "@/lib/blog-api";
import { blogVisitor, getBlogStats } from "@/lib/blog-interactions";
type Context = { params: Promise<{ slug: string }> };
export async function GET(request: NextRequest, context: Context) {
  try {
    requireBlogConfiguration(true);
    const blog = await getBlogBySlug((await context.params).slug);
    if (!blog) throw new BlogHttpError(404, "Post not found");
    const visitor = blogVisitor(request);
    const { data, error } = await supabaseAdmin
      .from("blog_likes")
      .select("id")
      .eq("blog_id", blog.id)
      .eq("user_ip", visitor.id)
      .maybeSingle();
    if (error) throw error;
    return visitor.respond({
      ...(await getBlogStats(blog.id)),
      userLiked: !!data,
    });
  } catch (error) {
    return blogApiError(error);
  }
}
export async function POST(request: NextRequest, context: Context) {
  try {
    requireBlogConfiguration(true);
    const blog = await getBlogBySlug((await context.params).slug);
    if (!blog) throw new BlogHttpError(404, "Post not found");
    const visitor = blogVisitor(request);
    const existing = await supabaseAdmin
      .from("blog_likes")
      .select("id")
      .eq("blog_id", blog.id)
      .eq("user_ip", visitor.id)
      .maybeSingle();
    if (existing.error) throw existing.error;
    const result = existing.data
      ? await supabaseAdmin
          .from("blog_likes")
          .delete()
          .eq("id", existing.data.id)
      : await supabaseAdmin
          .from("blog_likes")
          .insert({
            blog_id: blog.id,
            user_ip: visitor.id,
            user_agent:
              request.headers.get("user-agent")?.slice(0, 500) || null,
          });
    if (result.error && result.error.code !== "23505") throw result.error;
    return visitor.respond({
      ...(await getBlogStats(blog.id)),
      liked: !existing.data,
    });
  } catch (error) {
    return blogApiError(error);
  }
}
