import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/supabase/server";
import { requireBlogAdmin, blogApiError, BlogHttpError } from "@/lib/blog-api";

const types: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};
export async function POST(request: NextRequest) {
  try {
    await requireBlogAdmin(request);
    if (Number(request.headers.get("content-length")) > 6 * 1024 * 1024)
      throw new BlogHttpError(413, "Choose an image no larger than 5 MB.");
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File) || !file.size)
      throw new BlogHttpError(400, "Choose an image to upload.");
    if (!types[file.type])
      throw new BlogHttpError(400, "Choose a JPEG, PNG, WebP or GIF image.");
    if (file.size > 5 * 1024 * 1024)
      throw new BlogHttpError(413, "Choose an image no larger than 5 MB.");
    const bytes = new Uint8Array(await file.arrayBuffer());
    const signature =
      file.type === "image/jpeg"
        ? bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
        : file.type === "image/png"
          ? [137, 80, 78, 71, 13, 10, 26, 10].every((b, i) => bytes[i] === b)
          : file.type === "image/gif"
            ? ["GIF87a", "GIF89a"].includes(
                new TextDecoder().decode(bytes.slice(0, 6)),
              )
            : new TextDecoder().decode(bytes.slice(0, 4)) === "RIFF" &&
              new TextDecoder().decode(bytes.slice(8, 12)) === "WEBP";
    if (!signature)
      throw new BlogHttpError(400, "The file does not match its image type.");
    const path = `blog-images/${crypto.randomUUID()}.${types[file.type]}`;
    const { error } = await supabaseAdmin.storage
      .from("blog-images")
      .upload(path, bytes, { contentType: file.type, upsert: false });
    if (error) throw error;
    const { data } = supabaseAdmin.storage
      .from("blog-images")
      .getPublicUrl(path);
    return NextResponse.json({ url: data.publicUrl, path }, { status: 201 });
  } catch (error) {
    return blogApiError(error);
  }
}
