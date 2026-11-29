import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { validateAdminSession } from "@/lib/admin-auth";

export class BlogHttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export function requireBlogConfiguration(admin = false) {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    (admin && !process.env.SUPABASE_SERVICE_ROLE_KEY)
  ) {
    throw new BlogHttpError(
      503,
      "The blog service is not configured. Please contact the site administrator.",
    );
  }
}
export async function requireBlogAdmin(request: NextRequest) {
  const token = request.cookies.get("admin_session")?.value;
  if (!token) throw new BlogHttpError(401, "Sign in to manage the blog.");
  requireBlogConfiguration(true);
  if (!(await validateAdminSession(token)))
    throw new BlogHttpError(401, "Your session expired. Sign in again.");
}
export async function readBlogJson(request: NextRequest) {
  if (Number(request.headers.get("content-length")) > 600_000)
    throw new BlogHttpError(413, "This post is too large.");
  const text = await request.text();
  if (new TextEncoder().encode(text).length > 600_000)
    throw new BlogHttpError(413, "This post is too large.");
  try {
    return JSON.parse(text);
  } catch {
    throw new BlogHttpError(400, "Send a valid JSON object.");
  }
}
export function blogApiError(error: unknown) {
  if (error instanceof BlogHttpError)
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  if (error instanceof ZodError)
    return NextResponse.json(
      { error: error.issues[0]?.message || "Invalid input" },
      { status: 400 },
    );
  console.error("Blog request failed:", error);
  return NextResponse.json(
    {
      error:
        "The blog service could not complete this request. Please try again.",
    },
    { status: 500 },
  );
}
