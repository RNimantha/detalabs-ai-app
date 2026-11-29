export async function uploadBlogImage(file: File): Promise<string> {
  if (
    !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)
  )
    throw new Error("Choose a JPEG, PNG, WebP or GIF image.");
  if (!file.size || file.size > 5 * 1024 * 1024)
    throw new Error("Choose an image no larger than 5 MB.");
  const body = new FormData();
  body.append("file", file);
  const response = await fetch("/api/admin/upload-image", {
    method: "POST",
    body,
  });
  const data = await response.json();
  if (!response.ok)
    throw new Error(
      response.status === 401
        ? "Your session expired. Sign in again before uploading."
        : data.error || "Image upload failed. Try again.",
    );
  if (typeof data.url !== "string")
    throw new Error("The upload returned no image URL.");
  return data.url;
}
