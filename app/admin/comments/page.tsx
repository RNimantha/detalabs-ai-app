"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatBlogDate } from "@/lib/blog-format";
import type { BlogComment } from "@/supabase/types";
interface Comment extends BlogComment {
  blog_blogs: { id: string; slug: string; title: string } | null;
}
export default function AdminComments() {
  const router = useRouter();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("pending");
  const [busy, setBusy] = useState<string | null>(null);
  const load = useCallback(async () => {
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/comments", {
        cache: "no-store",
      });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Unable to load comments");
      setComments(data.comments);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to load comments",
      );
    } finally {
      setLoading(false);
    }
  }, [router]);
  useEffect(() => {
    void load();
  }, [load]);
  async function update(comment: Comment, remove = false) {
    if (busy || (remove && !confirm("Permanently delete this comment?")))
      return;
    setBusy(comment.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/comments/${comment.id}`,
        remove
          ? { method: "DELETE" }
          : {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ is_approved: !comment.is_approved }),
            },
      );
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Unable to update this comment");
      setComments((prev) =>
        remove
          ? prev.filter((c) => c.id !== comment.id)
          : prev.map((c) =>
              c.id === comment.id
                ? { ...c, is_approved: data.comment.is_approved }
                : c,
            ),
      );
      setNotice(
        remove
          ? "Comment deleted."
          : comment.is_approved
            ? "Comment hidden from public Insights."
            : "Comment approved.",
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to update this comment",
      );
    } finally {
      setBusy(null);
    }
  }
  const visible = comments.filter(
    (c) => filter === "all" || c.is_approved === (filter === "approved"),
  );
  return (
    <main className="blog-admin min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-8 flex gap-6 text-sm" aria-label="Admin navigation">
          <Link href="/admin/uploader">Insights studio</Link>
          <Link href="/admin/contacts">Contacts</Link>
          <Link href="/blog" target="_blank" rel="noopener noreferrer">
            View insights
          </Link>
        </nav>
        <h1 className="text-3xl font-bold">Comment moderation</h1>
        <p className="mt-3 text-slate-300">
          {comments.filter((c) => !c.is_approved).length} pending ·{" "}
          {comments.filter((c) => c.is_approved).length} approved
        </p>
        <label htmlFor="comment-filter" className="mt-6 block">
          Show comments
        </label>
        <select
          id="comment-filter"
          className="my-3 rounded-md border border-slate-600 bg-slate-800 p-3"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="pending">Pending approval</option>
          <option value="approved">Approved</option>
          <option value="all">All comments</option>
        </select>
        {error && (
          <div
            role="alert"
            className="my-4 rounded-md bg-red-950 p-4 text-red-100"
          >
            <p>{error}</p>
            <Button className="mt-3" onClick={load}>
              Reload comments
            </Button>
          </div>
        )}
        {notice && (
          <p
            role="status"
            className="my-4 rounded-md bg-emerald-950 p-4 text-emerald-100"
          >
            {notice}
          </p>
        )}
        {loading ? (
          <p role="status">Loading comments…</p>
        ) : !visible.length ? (
          <p className="mt-6">No comments in this view.</p>
        ) : (
          <ul className="mt-6 space-y-5">
            {visible.map((comment) => (
              <li
                key={comment.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-6"
              >
                <div className="flex flex-wrap justify-between gap-3">
                  <h2 className="font-semibold">{comment.author_name}</h2>
                  <span className="text-sm text-slate-300">
                    {comment.is_approved ? "Approved" : "Pending"} ·{" "}
                    {formatBlogDate(comment.created_at)}
                  </span>
                </div>
                <a
                  href={`mailto:${comment.author_email}`}
                  className="mt-2 block break-all text-sm text-sky-300"
                >
                  {comment.author_email}
                </a>
                {comment.blog_blogs && (
                  <Link
                    href={`/blog/${comment.blog_blogs.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block underline"
                  >
                    {comment.blog_blogs.title}
                  </Link>
                )}
                <p className="my-5 whitespace-pre-wrap break-words">
                  {comment.content}
                </p>
                <div className="flex gap-3">
                  <Button disabled={!!busy} onClick={() => update(comment)}>
                    {busy === comment.id
                      ? "Updating…"
                      : comment.is_approved
                        ? "Hide comment"
                        : "Approve comment"}
                  </Button>
                  <Button
                    disabled={!!busy}
                    variant="destructive"
                    onClick={() => update(comment, true)}
                  >
                    Delete comment
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
