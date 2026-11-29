"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function BlogError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="marketing-section">
      <div className="marketing-container">
        <h1>Insights are temporarily unavailable.</h1>
        <p className="page-intro">
          We could not load this page. Please try again in a moment.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Button onClick={reset}>Try again</Button>
          <Link href="/blog" className="text-link">
            Back to insights
          </Link>
        </div>
      </div>
    </section>
  );
}
