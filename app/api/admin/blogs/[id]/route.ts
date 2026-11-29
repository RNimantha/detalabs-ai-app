import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getBlogById, updateBlog, deleteBlog } from "@/lib/blog-db";
import { blogInputSchema } from "@/lib/blog-validation";
import {
  requireBlogAdmin,
  readBlogJson,
  blogApiError,
  BlogHttpError,
} from "@/lib/blog-api";
type Context = { params: Promise<{ id: string }> };
async function existingId(context: Context) {
  const id = z
    .string()
    .uuid("Invalid post ID")
    .parse((await context.params).id);
  if (!(await getBlogById(id)))
    throw new BlogHttpError(404, "This post no longer exists.");
  return id;
}
export async function GET(request: NextRequest, context: Context) {
  try {
    await requireBlogAdmin(request);
    return NextResponse.json(
      { blog: await getBlogById(await existingId(context)) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return blogApiError(error);
  }
}
export async function PUT(request: NextRequest, context: Context) {
  try {
    await requireBlogAdmin(request);
    const id = await existingId(context);
    const input = blogInputSchema
      .partial()
      .strict()
      .refine(
        (value) => Object.keys(value).length > 0,
        "Provide changes to save",
      )
      .parse(await readBlogJson(request));
    return NextResponse.json({ blog: await updateBlog(id, input) });
  } catch (error) {
    return blogApiError(error);
  }
}
export async function DELETE(request: NextRequest, context: Context) {
  try {
    await requireBlogAdmin(request);
    await deleteBlog(await existingId(context));
    return NextResponse.json({ message: "Post deleted" });
  } catch (error) {
    return blogApiError(error);
  }
}
