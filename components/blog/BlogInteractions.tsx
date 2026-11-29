"use client";
import { useState, useEffect, useRef } from "react";
import { Heart, MessageCircle, Eye, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
interface Props {
  slug: string;
  initialLikes?: number;
  initialViews?: number;
  initialCommentsCount?: number;
  initialUserLiked?: boolean;
}
export default function BlogInteractions({
  slug,
  initialLikes = 0,
  initialViews = 0,
  initialCommentsCount = 0,
  initialUserLiked = false,
}: Props) {
  const [stats, setStats] = useState({
    likes: initialLikes,
    views: initialViews,
    commentsCount: initialCommentsCount,
  });
  const [liked, setLiked] = useState(initialUserLiked);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const pending = useRef(false);
  const currentSlug = useRef(slug);
  currentSlug.current = slug;
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    async function load() {
      try {
        // Sequential calls share the visitor cookie even without proxy IP headers.
        const viewResponse = await fetch(
          `/api/blog/${encodeURIComponent(slug)}/view`,
          { method: "POST" },
        );
        const response = await fetch(
          `/api/blog/${encodeURIComponent(slug)}/interactions`,
          { cache: "no-store" },
        );
        const data = await response.json();
        if (!response.ok || !viewResponse.ok)
          throw new Error("Counts are temporarily unavailable.");
        if (active) {
          setStats({
            likes: data.likes,
            views: data.views,
            commentsCount: data.commentsCount,
          });
          setLiked(data.userLiked);
        }
      } catch {
        if (active) setError("Counts are temporarily unavailable.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [slug]);
  async function toggleLike() {
    if (pending.current || loading) return;
    pending.current = true;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/blog/${encodeURIComponent(slug)}/interactions`,
        { method: "POST" },
      );
      const data = await response.json();
      if (!response.ok) throw new Error();
      if (currentSlug.current !== slug) return;
      setLiked(data.liked);
      setStats({
        likes: data.likes,
        views: data.views,
        commentsCount: data.commentsCount,
      });
    } catch {
      if (currentSlug.current === slug)
        setError("Your like could not be saved. Please try again.");
    } finally {
      pending.current = false;
      if (currentSlug.current === slug) setLoading(false);
    }
  }
  return (
    <>
      <div className="blog-engagement" aria-busy={loading}>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleLike}
          disabled={loading}
          aria-pressed={liked}
          aria-label={liked ? "Unlike this article" : "Like this article"}
          className="flex gap-2"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
          )}
          <span>{stats.likes} likes</span>
        </Button>
        <a
          href="#comments"
          className="flex items-center gap-2"
          onClick={() => {
            const details =
              document.querySelector<HTMLDetailsElement>("#comments details");
            if (details) details.open = true;
          }}
        >
          <MessageCircle className="h-4 w-4" />
          {stats.commentsCount} comments
        </a>
        <span className="flex items-center gap-2">
          <Eye className="h-4 w-4" />
          {stats.views} views
        </span>
      </div>
      {error && (
        <p role="status" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </>
  );
}
