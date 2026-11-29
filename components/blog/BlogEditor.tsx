"use client";

import { useEffect, useRef, useState } from "react";
import type Quill from "quill";
import { uploadBlogImage } from "@/lib/blog-upload";
import "quill/dist/quill.snow.css";

export default function BlogEditor({
  initialValue,
  onChange,
  disabled,
  onUploadChange,
}: {
  initialValue: string;
  onChange: (html: string) => void;
  disabled: boolean;
  onUploadChange: (uploading: boolean) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const quill = useRef<Quill | null>(null);
  const selection = useRef<{ index: number; length: number } | null>(null);
  const callbacks = useRef({ onChange, onUploadChange });
  callbacks.current = { onChange, onUploadChange };
  const initial = useRef(initialValue);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [uploading, setUploading] = useState(false);
  const alive = useRef(false);

  useEffect(() => {
    alive.current = true;
    let cancelled = false;
    const container = host.current!;
    import("quill")
      .then(({ default: Editor }) => {
        if (cancelled) return;
        const editorNode = document.createElement("div");
        container.appendChild(editorNode);
        const editor = new Editor(editorNode, {
          theme: "snow",
          placeholder: "Start writing your article…",
          modules: {
            toolbar: {
              container: [
                [{ header: [2, 3, 4, false] }],
                ["bold", "italic", "underline", "strike"],
                [{ list: "ordered" }, { list: "bullet" }],
                [{ align: [] }],
                ["blockquote", "code-block"],
                ["link", "image"],
                ["clean"],
              ],
              handlers: {
                image: () => {
                  selection.current = editor.getSelection(true);
                  input.current?.click();
                },
              },
            },
            history: { userOnly: true },
          },
        });
        editor.root.setAttribute("aria-label", "Article content");
        editor.root.setAttribute("aria-multiline", "true");
        editor.root.setAttribute("role", "textbox");
        editor.clipboard.dangerouslyPasteHTML(initial.current, "silent");
        editor.history.clear();
        editor.on("text-change", () =>
          callbacks.current.onChange(editor.getSemanticHTML()),
        );
        quill.current = editor;
        setReady(true);
      })
      .catch(() => {
        if (!cancelled)
          setError("The editor could not load. Reload the page to try again.");
      });
    return () => {
      alive.current = false;
      cancelled = true;
      quill.current?.disable();
      quill.current = null;
      container.replaceChildren();
    };
  }, []);

  useEffect(() => {
    quill.current?.enable(!disabled && !uploading);
  }, [disabled, uploading, ready]);

  return (
    <div className="blog-editor">
      {!ready && !error && (
        <p className="p-4 text-slate-600" role="status">
          Loading editor…
        </p>
      )}
      <div ref={host} />
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        aria-label="Upload an article image"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file || !quill.current) return;
          const editor = quill.current;
          const index =
            selection.current?.index ?? Math.max(0, editor.getLength() - 1);
          setError("");
          setUploading(true);
          callbacks.current.onUploadChange(true);
          try {
            const url = await uploadBlogImage(file);
            if (!alive.current) return;
            editor.insertEmbed(index, "image", url, "api");
            editor.setSelection(index + 1, 0, "silent");
            editor.history.cutoff();
          } catch (error) {
            if (alive.current)
              setError(
                error instanceof Error ? error.message : "Image upload failed",
              );
          } finally {
            if (alive.current) {
              setUploading(false);
              callbacks.current.onUploadChange(false);
            }
          }
        }}
      />
      {uploading && (
        <p className="p-3 text-slate-700" role="status">
          Uploading image…
        </p>
      )}
      {error && (
        <p className="p-3 text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
