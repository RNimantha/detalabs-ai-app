"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { blogInputSchema } from "@/lib/blog-validation";
import { blogText, isBlogImageUrl, sanitizeBlogHtml } from "@/lib/blog-content";
import { formatBlogDate, localBlogDate } from "@/lib/blog-format";
import { uploadBlogImage } from "@/lib/blog-upload";
import type { Blog } from "@/supabase/types";

const BlogEditor = dynamic(() => import("@/components/blog/BlogEditor"), {
  ssr: false,
  loading: () => <p className="p-6 text-slate-700">Loading editor…</p>,
});
interface Draft {
  title: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  keywords: string;
  is_public: boolean;
}
const emptyDraft = (): Draft => ({
  title: "",
  content: "",
  excerpt: "",
  author: "",
  date: localBlogDate(),
  image: "",
  keywords: "",
  is_public: false,
});
const draftKey = "detalabs-blog-draft-v1";

export default function AdminUploader() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [inlineUploading, setInlineUploading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);
  const [form, setForm] = useState<Draft>(emptyDraft);
  const [dirty, setDirty] = useState(false);
  const [recovery, setRecovery] = useState<{
    form: Draft;
    editingId: string | null;
  } | null>(null);
  const [draftStatus, setDraftStatus] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const featuredInput = useRef<HTMLInputElement>(null);
  const busy = saving || uploading || inlineUploading;
  const safeContent = useMemo(
    () => sanitizeBlogHtml(form.content),
    [form.content],
  );
  const words = blogText(safeContent).split(/\s+/).filter(Boolean).length;

  const fetchBlogs = useCallback(async () => {
    setLoadError("");
    try {
      const response = await fetch("/api/admin/blogs", { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load posts");
      setBlogs(data.blogs);
    } catch {
      setLoadError(
        "Posts could not be loaded. Check your connection and retry.",
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void fetchBlogs();
  }, [fetchBlogs]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(draftKey);
      if (saved) {
        const value = JSON.parse(saved);
        const f = value.form;
        if (
          f &&
          [
            "title",
            "content",
            "excerpt",
            "author",
            "date",
            "image",
            "keywords",
          ].every((key) => typeof f[key] === "string") &&
          typeof f.is_public === "boolean" &&
          (value.editingId === null || typeof value.editingId === "string")
        )
          setRecovery(value);
      }
    } catch {
      setDraftStatus("Local draft recovery is unavailable in this browser.");
    }
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(draftKey, JSON.stringify({ form, editingId }));
        setDraftStatus("Unsaved changes backed up on this browser.");
      } catch {
        setDraftStatus(
          "Browser backup unavailable. Save your draft before leaving.",
        );
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [form, editingId, dirty]);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (dirty || busy) {
        if (dirty) {
          try {
            localStorage.setItem(draftKey, JSON.stringify({ form, editingId }));
          } catch {}
        }
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, busy, form, editingId]);

  function change<K extends keyof Draft>(key: K, value: Draft[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
    setNotice("");
  }
  function backupNow() {
    if (dirty) {
      try {
        localStorage.setItem(draftKey, JSON.stringify({ form, editingId }));
      } catch {}
    }
  }
  function confirmLeave() {
    if (!(dirty || busy)) return true;
    if (
      !confirm(
        "Leave this editor? Unsaved writing can be restored from this browser’s backup.",
      )
    )
      return false;
    backupNow();
    return true;
  }
  function clearBackup() {
    try {
      localStorage.removeItem(draftKey);
    } catch {}
    setRecovery(null);
    setDraftStatus("");
  }
  function switchDraft(blog?: Blog) {
    if (
      busy ||
      (dirty && !window.confirm("Discard the unsaved changes to this post?"))
    )
      return;
    setEditingId(blog?.id ?? null);
    setForm(
      blog
        ? {
            title: blog.title,
            content: blog.content,
            excerpt: blog.excerpt || "",
            author: blog.author,
            date: blog.date.slice(0, 10),
            image: blog.image || "",
            keywords: blog.keywords?.join(", ") || "",
            is_public: blog.is_public,
          }
        : emptyDraft(),
    );
    setRevision((value) => value + 1);
    setDirty(false);
    setError("");
    setNotice("");
    clearBackup();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function save() {
    if (busy) return;
    const parsed = blogInputSchema.safeParse({
      ...form,
      keywords: form.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        editingId ? `/api/admin/blogs/${editingId}` : "/api/admin/blogs",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        },
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          response.status === 401
            ? "Your session expired. Your writing is backed up in this browser. Sign in again to save."
            : data.error || "Unable to save this post",
        );
      setEditingId(data.blog.id);
      setForm((prev) => ({ ...prev, content: data.blog.content }));
      setDirty(false);
      clearBackup();
      setNotice(
        data.blog.is_public
          ? "Post published. It is now available in Insights."
          : "Draft saved. It is not visible in public Insights.",
      );
      await fetchBlogs();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to save this post. Your writing is still here.",
      );
    } finally {
      setSaving(false);
    }
  }
  async function remove(blog: Blog) {
    if (
      busy ||
      deleting ||
      !window.confirm(`Permanently delete “${blog.title}” and its comments?`)
    )
      return;
    setDeleting(blog.id);
    setError("");
    try {
      const response = await fetch(`/api/admin/blogs/${blog.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Unable to delete this post");
      setBlogs((prev) => prev.filter((post) => post.id !== blog.id));
      if (editingId === blog.id) {
        setEditingId(null);
        setForm(emptyDraft());
        setRevision((v) => v + 1);
        setDirty(false);
        clearBackup();
      }
      setNotice("Post deleted.");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to delete this post",
      );
    } finally {
      setDeleting(null);
    }
  }
  const visible = blogs.filter(
    (post) =>
      (filter === "all" || post.is_public === (filter === "published")) &&
      `${post.title} ${post.author}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );

  return (
    <div className="blog-admin min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-700 bg-slate-900 p-4 sm:p-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Insights studio</h1>
            <p className="mt-1 text-sm text-slate-300">
              Write, preview and publish your articles.
            </p>
          </div>
          <nav
            aria-label="Admin navigation"
            className="flex flex-wrap gap-4 text-sm"
          >
            <Link
              href="/admin/comments"
              onClick={(e) => {
                if (!confirmLeave()) e.preventDefault();
              }}
            >
              Comments
            </Link>
            <Link
              href="/admin/contacts"
              onClick={(e) => {
                if (!confirmLeave()) e.preventDefault();
              }}
            >
              Contacts
            </Link>
            <Link href="/blog" target="_blank" rel="noopener noreferrer">
              View insights
            </Link>
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                if (
                  dirty &&
                  !confirm(
                    "Sign out? Unsaved writing will remain backed up on this browser.",
                  )
                )
                  return;
                backupNow();
                try {
                  const response = await fetch("/api/admin/logout", {
                    method: "POST",
                  });
                  if (response.ok) router.replace("/admin/login");
                  else setError("Unable to sign out. Try again.");
                } catch {
                  setError(
                    "Unable to sign out. Check your connection and try again.",
                  );
                }
              }}
            >
              Sign out
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        {recovery && (
          <div
            className="rounded-lg border border-amber-500 bg-amber-950 p-4"
            role="status"
          >
            <p>
              There is unsaved writing from an earlier session on this browser.
            </p>
            <div className="mt-3 flex gap-3">
              <Button
                onClick={() => {
                  setForm(recovery.form);
                  setEditingId(recovery.editingId);
                  setRevision((v) => v + 1);
                  setDirty(true);
                  setRecovery(null);
                }}
              >
                Restore writing
              </Button>
              <Button
                variant="outline"
                className="bg-white text-slate-900"
                onClick={clearBackup}
              >
                Discard backup
              </Button>
            </div>
          </div>
        )}
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-600 bg-red-950 p-4 text-red-100"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            role="status"
            className="rounded-lg border border-emerald-600 bg-emerald-950 p-4 text-emerald-100"
          >
            {notice}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">
            {editingId ? "Edit post" : "New post"}
          </h2>
          <Button
            variant="outline"
            disabled={busy}
            className="bg-white text-slate-900"
            onClick={() => switchDraft()}
          >
            New post
          </Button>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section
            aria-label="Post editor"
            className="min-w-0 rounded-xl border border-slate-700 bg-slate-900 p-4 sm:p-6"
          >
            <fieldset disabled={busy} className="space-y-6 disabled:opacity-75">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  maxLength={200}
                  value={form.title}
                  onChange={(e) => change("title", e.target.value)}
                  placeholder="Give your article a clear title"
                />
              </div>
              <div>
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  maxLength={500}
                  value={form.excerpt}
                  onChange={(e) => change("excerpt", e.target.value)}
                  placeholder="A short introduction for the Insights listing and search results"
                />
                <p className="mt-1 text-sm text-slate-400">
                  {form.excerpt.length}/500 characters
                </p>
              </div>
              <div>
                <p className="mb-2 font-medium">Article content *</p>
                <BlogEditor
                  key={revision}
                  initialValue={form.content}
                  onChange={(value) => change("content", value)}
                  disabled={saving || uploading}
                  onUploadChange={setInlineUploading}
                />
                <p className="mt-2 text-sm text-slate-300">
                  {words} words · About {Math.max(1, Math.ceil(words / 200))}{" "}
                  min read
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="author">Author *</Label>
                  <Input
                    id="author"
                    maxLength={120}
                    value={form.author}
                    onChange={(e) => change("author", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="date">Publication date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={form.date}
                    onChange={(e) => change("date", e.target.value)}
                  />
                  <p className="mt-1 text-sm text-slate-400">
                    Display date only; publishing makes the post live
                    immediately.
                  </p>
                </div>
              </div>
              <div>
                <Label htmlFor="image">Featured image URL</Label>
                <div className="flex flex-wrap gap-2">
                  <Input
                    id="image"
                    value={form.image}
                    onChange={(e) => change("image", e.target.value)}
                    placeholder="https://… or /image.jpg"
                    className="min-w-0 flex-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-white text-slate-900"
                    onClick={() => featuredInput.current?.click()}
                  >
                    {uploading ? "Uploading…" : "Upload image"}
                  </Button>
                  {form.image && (
                    <Button
                      type="button"
                      variant="outline"
                      className="bg-white text-slate-900"
                      onClick={() => change("image", "")}
                    >
                      Remove
                    </Button>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  JPEG, PNG, WebP or GIF. Maximum 5 MB.
                </p>
              </div>
              <div>
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  value={form.keywords}
                  onChange={(e) => change("keywords", e.target.value)}
                  placeholder="AI, property films, call intelligence"
                />
                <p className="mt-1 text-sm text-slate-400">
                  Separate with commas. Up to 20 keywords.
                </p>
              </div>
              <div>
                <Label htmlFor="visibility">Visibility</Label>
                <select
                  id="visibility"
                  className="mt-1 block w-full rounded-md border border-slate-600 bg-slate-800 p-3 text-white"
                  value={form.is_public ? "published" : "draft"}
                  onChange={(e) =>
                    change("is_public", e.target.value === "published")
                  }
                >
                  <option value="draft">Draft — only visible to admins</option>
                  <option value="published">
                    Published — visible to everyone
                  </option>
                </select>
              </div>
            </fieldset>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button disabled={busy} onClick={save}>
                {saving
                  ? "Saving…"
                  : form.is_public
                    ? "Publish post"
                    : "Save draft"}
              </Button>
              {editingId &&
                blogs.find((post) => post.id === editingId)?.is_public && (
                  <Link
                    href={`/blog/${blogs.find((post) => post.id === editingId)!.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    View published post
                  </Link>
                )}
            </div>
            <p role="status" className="mt-3 text-sm text-slate-300">
              {draftStatus ||
                (dirty ? "Unsaved changes" : "No unsaved changes")}
            </p>
          </section>
          <aside
            aria-label="Article preview"
            className="min-w-0 lg:sticky lg:top-6"
          >
            <h2 className="mb-3 text-lg font-semibold">Reader preview</h2>
            <article className="blog-reader rounded-xl border border-slate-300 bg-white p-5 text-slate-900 sm:p-8">
              <p className="mb-3 text-sm text-slate-600">
                {form.is_public ? "Public after saving" : "Draft preview"}
              </p>
              <h1 className="break-words text-3xl font-bold">
                {form.title || "Your article title"}
              </h1>
              <p className="my-4 text-sm text-slate-600">
                {form.author || "Author"} · {formatBlogDate(form.date)}
              </p>
              {form.excerpt && (
                <p className="mb-6 text-lg text-slate-600">{form.excerpt}</p>
              )}
              {form.image && isBlogImageUrl(form.image) && (
                <Image
                  unoptimized
                  src={form.image}
                  alt={form.title || "Featured image"}
                  width={800}
                  height={500}
                  className="mb-6 h-auto w-full rounded-lg"
                />
              )}
              {safeContent ? (
                <div
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: safeContent }}
                />
              ) : (
                <p className="text-slate-500">
                  Your formatted article will appear here as you write.
                </p>
              )}
            </article>
          </aside>
        </div>
        <section
          aria-label="Manage posts"
          className="rounded-xl border border-slate-700 bg-slate-900 p-4 sm:p-6"
        >
          <h2 className="mb-4 text-xl font-semibold">
            All posts ({blogs.length})
          </h2>
          <div className="mb-6 flex flex-wrap gap-3">
            <Input
              aria-label="Search posts"
              placeholder="Search title or author"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="max-w-sm"
            />
            <select
              aria-label="Filter posts by visibility"
              className="rounded-md border border-slate-600 bg-slate-800 px-3"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All posts</option>
              <option value="published">Published</option>
              <option value="draft">Drafts</option>
            </select>
          </div>
          {loadError ? (
            <div role="alert">
              <p>{loadError}</p>
              <Button className="mt-3" onClick={fetchBlogs}>
                Retry loading posts
              </Button>
            </div>
          ) : loading ? (
            <p role="status">Loading posts…</p>
          ) : !visible.length ? (
            <p className="text-slate-300">
              {blogs.length
                ? "No posts match your search."
                : "No posts yet. Save your first draft above."}
            </p>
          ) : (
            <ul className="divide-y divide-slate-700">
              {visible.map((post) => (
                <li
                  key={post.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-5"
                >
                  <div className="min-w-0">
                    <h3 className="break-words font-semibold">{post.title}</h3>
                    <p className="mt-1 text-sm text-slate-300">
                      {post.author} · {formatBlogDate(post.date)} ·{" "}
                      {post.is_public ? "Published" : "Draft"}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      disabled={busy || !!deleting}
                      variant="outline"
                      className="bg-white text-slate-900"
                      onClick={() => switchDraft(post)}
                    >
                      Edit<span className="sr-only"> {post.title}</span>
                    </Button>
                    {post.is_public && (
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-center underline"
                      >
                        View<span className="sr-only"> {post.title}</span>
                      </Link>
                    )}
                    <Button
                      disabled={busy || !!deleting}
                      variant="destructive"
                      onClick={() => remove(post)}
                    >
                      {deleting === post.id ? "Deleting…" : "Delete"}
                      <span className="sr-only"> {post.title}</span>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <input
        ref={featuredInput}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        aria-label="Upload featured image"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (!file || busy) return;
          setUploading(true);
          setError("");
          try {
            change("image", await uploadBlogImage(file));
          } catch (error) {
            setError(
              error instanceof Error ? error.message : "Image upload failed",
            );
          } finally {
            setUploading(false);
          }
        }}
      />
    </div>
  );
}
