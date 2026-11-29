import type { Metadata } from "next";
import { DM_Serif_Display, IBM_Plex_Mono } from "next/font/google";
import RealEstateExperience, {
  type RealEstatePost,
} from "@/components/real-estate/RealEstateExperience";
import { hasSupabaseConfig } from "@/lib/supabase-config";
import { formatBlogDate } from "@/lib/blog-format";
import { isBlogImageUrl } from "@/lib/blog-content";
import { pageMetadata } from "@/lib/seo";
import "./real-estate.css";

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  "DetaLabs AI builds AI systems that answer and analyse every property lead, and 3D-first films that sell real estate before it is built.";

export const metadata: Metadata = {
  ...pageMetadata("Real Estate AI & Property Films", description, "/real-estate"),
  title: { absolute: "DetaLabs AI | Every lead answered. Every property seen before it is built." },
};

// Rendered per request so the journal shows newly published Insights posts.
export const dynamic = "force-dynamic";

async function latestPosts(): Promise<RealEstatePost[]> {
  if (!hasSupabaseConfig()) return [];
  try {
    const { getLatestPublicBlogs } = await import("@/lib/blog-db");
    const posts = await getLatestPublicBlogs(3);
    return posts.map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      image: post.image && isBlogImageUrl(post.image) ? post.image : null,
      category: post.keywords?.[0] ?? null,
      date: formatBlogDate(post.date),
      dateTime: post.date,
    }));
  } catch {
    return []; // The journal section hides itself; the rest of the page still renders.
  }
}

export default async function RealEstatePage() {
  const posts = await latestPosts();
  return (
    <div className={`${serif.variable} ${mono.variable}`}>
      <RealEstateExperience posts={posts} />
    </div>
  );
}
