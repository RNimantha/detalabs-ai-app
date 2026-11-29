import { supabaseAdmin, supabase } from "@/supabase/server";
import { randomUUID } from "crypto";
import type { Blog, CreateBlogInput, UpdateBlogInput } from "@/supabase/types";

// Generate slug from title
export function generateSlug(title: string): string {
  return (
    title
      .normalize("NFKC")
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "post"
  );
}

// Get all blogs (public only for client-side)
export async function getPublicBlogs(): Promise<Blog[]> {
  const { data, error } = await supabase
    .from("blog_blogs")
    .select("*")
    .eq("is_public", true)
    .order("date", { ascending: false });
  if (error) throw new Error("Unable to load published posts");
  return data || [];
}

export type BlogPreview = Pick<
  Blog,
  "id" | "slug" | "title" | "excerpt" | "author" | "date" | "image" | "keywords"
>;

// Newest published posts for the homepage; selects only the fields the cards show.
export async function getLatestPublicBlogs(limit = 3): Promise<BlogPreview[]> {
  const { data, error } = await supabase
    .from("blog_blogs")
    .select("id, slug, title, excerpt, author, date, image, keywords")
    .eq("is_public", true)
    .order("date", { ascending: false })
    .limit(limit);
  if (error) throw new Error("Unable to load published posts");
  return data || [];
}

// Get all blogs (admin only)
export async function getAllBlogs(): Promise<Blog[]> {
  const { data, error } = await supabaseAdmin
    .from("blog_blogs")
    .select("*")
    .order("date", { ascending: false });

  if (error) {
    console.error("Error fetching all blogs:", error);
    throw new Error("Unable to load posts");
  }

  return data || [];
}

// Get blog by slug (public access)
export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from("blog_blogs")
    .select("*")
    .eq("slug", slug)
    .eq("is_public", true)
    .single();

  if (error) {
    // If not found in Supabase, return null (will trigger 404)
    if (error.code === "PGRST116") {
      return null;
    }
    console.error("Error fetching blog by slug:", error);
    throw new Error("Unable to load this post");
  }

  return data;
}

// Get blog by ID (admin only)
export async function getBlogById(id: string): Promise<Blog | null> {
  const { data, error } = await supabaseAdmin
    .from("blog_blogs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    console.error("Error fetching blog by ID:", error);
    throw new Error("Unable to load this post");
  }

  return data;
}

// Create new blog
export async function createBlog(input: CreateBlogInput): Promise<Blog> {
  const slug = generateSlug(input.title);

  const existing = await supabaseAdmin
    .from("blog_blogs")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();
  if (existing.error) throw new Error("Unable to check the post URL");
  const finalSlug = existing.data
    ? `${slug}-${randomUUID().slice(0, 8)}`
    : slug;

  let candidate = finalSlug;
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data, error } = await supabaseAdmin
      .from("blog_blogs")
      .insert({
        slug: candidate,
        title: input.title,
        content: input.content,
        excerpt: input.excerpt || null,
        author: input.author,
        date: input.date,
        image: input.image || null,
        keywords: input.keywords || null,
        is_public: input.is_public ?? false,
      })
      .select()
      .single();
    if (!error) return data;
    if (error.code !== "23505")
      throw new Error(`Failed to create blog: ${error.message}`);
    // Another writer may have claimed this title between the check and insert.
    candidate = `${slug}-${randomUUID().slice(0, 8)}`;
  }
  throw new Error("Unable to create a unique post URL. Please try again.");
}

// Update blog
export async function updateBlog(
  id: string,
  input: UpdateBlogInput,
): Promise<Blog> {
  // Published URLs stay stable when a title is edited.
  const updateData = { ...input, updated_at: new Date().toISOString() };

  const { data, error } = await supabaseAdmin
    .from("blog_blogs")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update blog: ${error.message}`);
  }

  return data;
}

// Delete blog
export async function deleteBlog(id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from("blog_blogs")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to delete blog: ${error.message}`);
  }
}

// Fetch lightweight published metadata for article-to-article navigation.
export async function getPublicPostNavigation(slug: string) {
  const { data, error } = await supabase
    .from("blog_blogs")
    .select("slug,title")
    .eq("is_public", true)
    .order("date", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) {
    console.error("Unable to load article navigation:", error.code);
    return { previous: null, next: null };
  }
  const posts = (data || []) as { slug: string; title: string }[];
  const index = posts.findIndex((post) => post.slug === slug);
  return {
    previous: index > 0 ? posts[index - 1] : null,
    next: index >= 0 ? posts[index + 1] || null : null,
  };
}
