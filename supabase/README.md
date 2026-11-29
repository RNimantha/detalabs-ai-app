# Blog and admin setup

Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and the server-only `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` and your deployment environment. Never expose the service role key in a browser variable.

For Cloudflare production, use the server runtime bindings `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`. They take precedence over the `NEXT_PUBLIC_` aliases and keep server-rendered articles working when a CI build has no public Supabase variables.

## New installation

1. Add this project's direct or session-pooler Postgres connection string as `SUPABASE_DB_URL` in `.env.local`, including the database password, then run `npm run db:migrate`. The script verifies that the database URL matches the configured Supabase project and applies the blog schema and storage policies in one transaction. Keep this URL server-only. Alternatively, run `complete-schema.sql` followed by `storage-policies.sql` in the Supabase SQL Editor.
2. Run `node supabase/setup-storage.js` to create or configure the public `blog-images` bucket. It allows JPEG, PNG, WebP and GIF files up to 5 MB.
3. Run `storage-policies.sql` in the SQL Editor. Public image reads are allowed; writes go through the admin upload API.
4. Run `node --env-file=.env.local supabase/create-admin.js` and follow the prompts to create an admin with a bcrypt password hash.
5. Start the application and sign in at `/admin/login`. Write posts at `/admin/uploader` and moderate comments at `/admin/comments`.

## Existing installation

After deploying the updated server APIs, run `blog-privacy.sql` and `storage-policies.sql` in the Supabase SQL Editor. They remove the old direct anonymous interaction access and permissive storage write policies without deleting posts, comments, likes, views or images. The service role retains access. Do not restore the old permissive policies.

The SQL files are provided for deployment; running the local build or tests does not apply them to your database.

## Admin sign-in

Admin access requires an explicit row in `blog_admin_users`; creating a Supabase Auth user alone does not grant access. Existing bcrypt-based admin accounts continue to use their original credentials. Explicitly linked Supabase Auth admins use their Supabase email and password; the server verifies the linked Auth user ID before issuing the website's admin session. Supabase passwords are not copied into the blog database.

## Writing and publishing

- New posts start as drafts. Saving a draft does not make it public.
- Select Published and save to publish immediately. The publication date is a display date, not a scheduler.
- Editing the title preserves the post URL. Saving with Draft selected hides a previously published post.
- Unsaved writing is backed up in the current browser. After a reload, use Restore writing. A browser backup is not a server save and should not be relied on across devices.
- Use the editor image button for inline images, or Upload image for a featured image. Wait for uploads to finish before saving.
- Comments require approval. Approved comments can be hidden again or deleted. Public API responses omit commenter email addresses.
- Likes and views are counted from their stored records rather than the legacy cached counters. A visitor view is deduplicated for 24 hours. Existing proxy-IP identification is retained; a browser cookie is used when no proxy IP is available.

## Validation

```bash
npm run test:blog
npm run test:blog:browser
npm run build
```

The browser checks require Google Chrome by default. Set `BLOG_TEST_BROWSER=chromium` to use a Playwright-installed Chromium (`npx playwright install chromium`). The suite starts a local Next.js server and a local Supabase stand-in with dummy keys; it never uses live database credentials or uploads production data. It covers writing, formatting, images, drafts, recovery, publishing, public reading, interactions, moderation, mobile layout and deletion. `BLOG_TEST_PORT` overrides port 3111.

If the blog cannot load, verify configuration and database policies before assuming there are no posts. If uploads fail, verify the bucket and service role permissions. Expired admin sessions require signing in again; the editor retains unsaved writing locally.
