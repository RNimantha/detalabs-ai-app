import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/supabase/server";
import {
  requireBlogAdmin,
  readBlogJson,
  blogApiError,
  BlogHttpError,
} from "@/lib/blog-api";
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: NextRequest, { params }: Context) {
  try {
    await requireBlogAdmin(request);
    const id = z
      .string()
      .uuid()
      .parse((await params).id);
    const input = z
      .object({ is_approved: z.boolean() })
      .strict()
      .parse(await readBlogJson(request));
    const { data, error } = await supabaseAdmin
      .from("blog_comments")
      .update(input)
      .eq("id", id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new BlogHttpError(404, "Comment not found");
    return NextResponse.json({ comment: data });
  } catch (error) {
    return blogApiError(error);
  }
}
export async function DELETE(request: NextRequest, { params }: Context) {
  try {
    await requireBlogAdmin(request);
    const id = z
      .string()
      .uuid()
      .parse((await params).id);
    const { data, error } = await supabaseAdmin
      .from("blog_comments")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new BlogHttpError(404, "Comment not found");
    return NextResponse.json({ message: "Comment deleted" });
  } catch (error) {
    return blogApiError(error);
  }
}
