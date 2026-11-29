-- Run after creating the public blog-images bucket.
-- The authenticated admin upload API uses service_role and bypasses RLS.
-- Remove the old policies, which unintentionally allowed anonymous writes.
BEGIN;
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete" ON storage.objects;
CREATE POLICY "Public Access" ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'blog-images');
COMMIT;
