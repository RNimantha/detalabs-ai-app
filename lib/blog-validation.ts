import { z } from "zod";
import {
  hasBlogContent,
  isBlogImageUrl,
  sanitizeBlogHtml,
} from "@/lib/blog-content";

const date = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date")
  .refine((value) => {
    const parsed = new Date(`${value}T12:00:00Z`);
    return (
      !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === value
    );
  }, "Choose a valid date");

export const blogInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a title")
    .max(200, "Keep the title under 200 characters"),
  author: z.string().trim().min(1, "Enter an author").max(120),
  content: z
    .string()
    .max(500_000, "This post is too large")
    .transform(sanitizeBlogHtml)
    .refine(hasBlogContent, "Write some content before saving"),
  excerpt: z.string().trim().max(500).optional().default(""),
  date,
  image: z
    .string()
    .trim()
    .refine(
      (value) => !value || isBlogImageUrl(value),
      "Use an HTTP(S) image URL or a local image path",
    )
    .nullable()
    .optional()
    .transform((value) => value || null),
  keywords: z
    .array(z.string().trim().min(1).max(80))
    .max(20)
    .nullable()
    .optional()
    .transform((value) => (value?.length ? [...new Set(value)] : null)),
  is_public: z.boolean().optional().default(false),
});
