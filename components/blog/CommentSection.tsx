"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { commentInputSchema } from "@/lib/blog-comment-validation";
import { formatBlogDate } from "@/lib/blog-format";
import type { PublicBlogComment } from "@/supabase/types";
export default function CommentSection({ slug }: { slug: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState<PublicBlogComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    author_name: "",
    author_email: "",
    content: "",
  });
  const fetchComments = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setLoadError("");
      try {
        const response = await fetch(
          `/api/blog/${encodeURIComponent(slug)}/comments`,
          { cache: "no-store", signal },
        );
        const data = await response.json();
        if (!response.ok) throw new Error();
        if (!signal?.aborted) setComments(data.comments);
      } catch {
        if (!signal?.aborted)
          setLoadError("Comments could not be loaded. Please try again.");
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [slug],
  );
  useEffect(() => {
    const controller = new AbortController();
    setComments([]);
    setSubmitted(false);
    setError("");
    void fetchComments(controller.signal);
    return () => controller.abort();
  }, [fetchComments]);
  useEffect(() => {
    const revealFromHash = () => {
      if (window.location.hash === "#comments" && detailsRef.current)
        detailsRef.current.open = true;
    };
    revealFromHash();
    window.addEventListener("hashchange", revealFromHash);
    return () => window.removeEventListener("hashchange", revealFromHash);
  }, [slug]);
  return (
    <section id="comments" className="blog-discussion scroll-mt-24">
      <details
        ref={detailsRef}
        className="insights-comments"
        onToggle={(event) => setOpen(event.currentTarget.open)}
      >
        <summary>
          <h2>
            Comments{!loading && !loadError ? ` (${comments.length})` : ""}
          </h2>
          <span className="comments-toggle-label">
            {open ? "Close comments" : "Open comments"}
          </span>
          <ChevronDown
            className={open ? "rotate-180" : ""}
            size={20}
            aria-hidden="true"
          />
        </summary>
        <div className="comments-panel">
          {submitted ? (
            <div
              role="status"
              className="mb-8 rounded-lg border border-emerald-300 bg-emerald-50 p-6 text-emerald-900"
            >
              <p>Thank you. Your comment will appear after approval.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => setSubmitted(false)}
              >
                Write another comment
              </Button>
            </div>
          ) : (
            <form
              className="mb-8 space-y-5"
              onSubmit={async (event) => {
                event.preventDefault();
                if (submitting) return;
                const parsed = commentInputSchema.safeParse(form);
                if (!parsed.success) {
                  setError(parsed.error.issues[0].message);
                  return;
                }
                setSubmitting(true);
                setError("");
                try {
                  const response = await fetch(
                    `/api/blog/${encodeURIComponent(slug)}/comments`,
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(parsed.data),
                    },
                  );
                  const data = await response.json();
                  if (!response.ok)
                    throw new Error(
                      data.error || "Unable to submit your comment",
                    );
                  setSubmitted(true);
                  setForm({ author_name: "", author_email: "", content: "" });
                } catch (error) {
                  setError(
                    error instanceof Error
                      ? error.message
                      : "Unable to submit your comment. Please try again.",
                  );
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="comment-name">Name *</label>
                  <Input
                    id="comment-name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={form.author_name}
                    onChange={(e) =>
                      setForm({ ...form, author_name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label htmlFor="comment-email">Email *</label>
                  <Input
                    id="comment-email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={form.author_email}
                    onChange={(e) =>
                      setForm({ ...form, author_email: e.target.value })
                    }
                  />
                  <p className="mt-2 text-sm text-slate-600">
                    Your email will not be published.
                  </p>
                </div>
              </div>
              <div>
                <label htmlFor="comment-content">Comment *</label>
                <Textarea
                  id="comment-content"
                  required
                  maxLength={5000}
                  rows={5}
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                />
              </div>
              {error && (
                <p role="alert" className="text-red-700">
                  {error}
                </p>
              )}
              <Button type="submit" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit for approval"}
              </Button>
            </form>
          )}
          {loading ? (
            <p role="status">Loading comments…</p>
          ) : loadError ? (
            <div role="alert">
              <p>{loadError}</p>
              <Button
                variant="outline"
                className="mt-3"
                onClick={() => fetchComments()}
              >
                Retry
              </Button>
            </div>
          ) : !comments.length ? (
            <p>No approved comments yet. Start the conversation.</p>
          ) : (
            <ul className="space-y-4">
              {comments.map((comment) => (
                <li key={comment.id} className="comment-card">
                  <h3 className="font-semibold">{comment.author_name}</h3>
                  <time
                    dateTime={comment.created_at}
                    className="mt-1 block text-sm text-slate-600"
                  >
                    {formatBlogDate(comment.created_at)}
                  </time>
                  <p className="mt-4 whitespace-pre-wrap break-words">
                    {comment.content}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </details>
    </section>
  );
}
