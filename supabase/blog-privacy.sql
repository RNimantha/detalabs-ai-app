-- Apply once in the Supabase SQL Editor for existing installations.
-- All public comment/like/view operations now go through the validated server APIs.
-- Do not expose commenter email addresses or visitor identifiers via the anon API.
BEGIN;
DROP POLICY IF EXISTS "Public can view likes" ON public.blog_likes;
DROP POLICY IF EXISTS "Public can like blogs" ON public.blog_likes;
DROP POLICY IF EXISTS "Public can view approved comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Public can add comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Public can track views" ON public.blog_views;
REVOKE ALL ON public.blog_likes, public.blog_comments, public.blog_views FROM anon, authenticated;
GRANT ALL ON public.blog_likes, public.blog_comments, public.blog_views TO service_role;
COMMIT;
