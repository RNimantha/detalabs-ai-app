import { NextRequest, NextResponse } from "next/server";
import { getAllBlogs, createBlog } from "@/lib/blog-db";
import { blogInputSchema } from "@/lib/blog-validation";
import { requireBlogAdmin, readBlogJson, blogApiError } from "@/lib/blog-api";
export async function GET(request: NextRequest) {
  try {
    await requireBlogAdmin(request);
    return NextResponse.json(
      { blogs: await getAllBlogs() },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return blogApiError(error);
  }
}
export async function POST(request: NextRequest) {
  try {
    await requireBlogAdmin(request);
    const input = blogInputSchema.strict().parse(await readBlogJson(request));
    return NextResponse.json(
      { blog: await createBlog(input) },
      { status: 201 },
    );
  } catch (error) {
    return blogApiError(error);
  }
}
