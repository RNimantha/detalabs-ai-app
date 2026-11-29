import { createHash, randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/supabase/server";

export const publicCommentFields = "id,author_name,content,created_at";
export function blogVisitor(request: NextRequest) {
  const ip =
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim();
  const cookie = request.cookies.get("blog_visitor")?.value;
  const id =
    ip || (cookie && /^[a-f0-9-]{36}$/.test(cookie) ? cookie : randomUUID());
  return {
    id,
    respond: (data: unknown, status = 200) => {
      const response = NextResponse.json(data, {
        status,
        headers: { "Cache-Control": "no-store" },
      });
      if (!ip)
        response.cookies.set("blog_visitor", id, {
          httpOnly: true,
          sameSite: "lax",
          secure: request.nextUrl.protocol === "https:",
          maxAge: 365 * 86400,
          path: "/",
        });
      return response;
    },
  };
}
export function viewRecordId(
  blogId: string,
  visitor: string,
  now = new Date(),
) {
  const hex = createHash("sha256")
    .update(`${blogId}:${visitor}:${now.toISOString().slice(0, 10)}`)
    .digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}
export async function getBlogStats(blogId: string) {
  const results = await Promise.all([
    supabaseAdmin
      .from("blog_likes")
      .select("id", { count: "exact", head: true })
      .eq("blog_id", blogId),
    supabaseAdmin
      .from("blog_views")
      .select("id", { count: "exact", head: true })
      .eq("blog_id", blogId),
    supabaseAdmin
      .from("blog_comments")
      .select("id", { count: "exact", head: true })
      .eq("blog_id", blogId)
      .eq("is_approved", true),
  ]);
  for (const result of results) if (result.error) throw result.error;
  return {
    likes: results[0].count || 0,
    views: results[1].count || 0,
    commentsCount: results[2].count || 0,
  };
}
