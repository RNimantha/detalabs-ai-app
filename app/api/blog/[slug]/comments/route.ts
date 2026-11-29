import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/supabase/server";
import { getBlogBySlug } from "@/lib/blog-db";
import {
  blogApiError,
  BlogHttpError,
  requireBlogConfiguration,
  readBlogJson,
} from "@/lib/blog-api";
import { publicCommentFields } from "@/lib/blog-interactions";
import { commentInputSchema } from "@/lib/blog-comment-validation";
type Context = { params: Promise<{ slug: string }> };
export async function GET(_request: NextRequest, { params }: Context) {
  try {
    requireBlogConfiguration(true);
    const blog = await getBlogBySlug((await params).slug);
    if (!blog) throw new BlogHttpError(404, "Post not found");
    const { data, error } = await supabaseAdmin
      .from("blog_comments")
      .select(publicCommentFields)
      .eq("blog_id", blog.id)
      .eq("is_approved", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return NextResponse.json(
      { comments: data || [] },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return blogApiError(error);
  }
}
export async function POST(request: NextRequest, { params }: Context) {
  try {
    requireBlogConfiguration(true);
    const blog = await getBlogBySlug((await params).slug);
    if (!blog) throw new BlogHttpError(404, "Post not found");
    const input = commentInputSchema.parse(await readBlogJson(request));
    const { error } = await supabaseAdmin
      .from("blog_comments")
      .insert({ ...input, blog_id: blog.id, is_approved: false });
    if (error) throw error;
    return NextResponse.json(
      { message: "Comment submitted. It will appear after approval." },
      { status: 201 },
    );
  } catch (error) {
    return blogApiError(error);
  }
}
