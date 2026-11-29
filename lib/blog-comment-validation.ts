import { z } from "zod";

export const commentInputSchema = z.object({
  author_name: z.string().trim().min(1, "Enter your name").max(100),
  author_email: z.string().trim().email("Enter a valid email address").max(254),
  content: z
    .string()
    .trim()
    .min(1, "Enter a comment")
    .max(5000, "Keep comments under 5,000 characters"),
});
