import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/supabase/server";
import { requireBlogAdmin, blogApiError } from "@/lib/blog-api";
export async function GET(request: NextRequest) {
  try {
    await requireBlogAdmin(request);
    const { data, error } = await supabaseAdmin
      .from("blog_comments")
      .select("*,blog_blogs(id,slug,title)")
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
