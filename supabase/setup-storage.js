/**
 * Setup Supabase Storage Bucket for blog images
 * Creates the blog-images bucket and sets up public access
 */

const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

// Read .env.local file manually
const envPath = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
  const envFile = fs.readFileSync(envPath, "utf8");
  envFile.split("\n").forEach((line) => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const value = match[2].trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) process.env[key] = value;
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error(
    "Error: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env.local",
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function setupStorage() {
  try {
    const bucketName = "blog-images";

    console.log("Setting up storage bucket...");
    console.log("Bucket name:", bucketName);

    // Check if bucket exists
    const { data: buckets, error: listError } =
      await supabase.storage.listBuckets();

    if (listError) {
      console.error("Error listing buckets:", listError);
      process.exitCode = 1;
      return;
    }

    const bucketExists = buckets?.some((bucket) => bucket.name === bucketName);

    if (bucketExists) {
      const { error } = await supabase.storage.updateBucket(bucketName, {
        public: true,
        fileSizeLimit: 5242880,
        allowedMimeTypes: [
          "image/jpeg",
          "image/png",
          "image/gif",
          "image/webp",
        ],
      });
      if (error) throw error;
      console.log("✅ Existing bucket settings updated!");
    } else {
      // Create bucket
      const { data: bucket, error: createError } =
        await supabase.storage.createBucket(bucketName, {
          public: true,
          fileSizeLimit: 5242880, // 5MB
          allowedMimeTypes: [
            "image/jpeg",
            "image/png",
            "image/gif",
            "image/webp",
          ],
        });

      if (createError) {
        console.error("Error creating bucket:", createError);
        process.exitCode = 1;
        return;
      }

      console.log("✅ Bucket created successfully!");
    }

    console.log(
      "Run supabase/storage-policies.sql in the Supabase SQL Editor.",
    );
    console.log(
      "Uploads are restricted to the authenticated admin API; public access is read-only.",
    );
  } catch (error) {
    console.error("Error:", error);
    process.exitCode = 1;
  }
}

setupStorage();
