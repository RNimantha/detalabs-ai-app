import sanitizeHtml from "sanitize-html";

/** Shared by the editor preview, write validation and public rendering. */
export function sanitizeBlogHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p",
      "br",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "strike",
      "ul",
      "ol",
      "li",
      "blockquote",
      "pre",
      "code",
      "a",
      "img",
      "span",
      "div",
      "sub",
      "sup",
      "hr",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height"],
      "*": ["class", "style"],
    },
    allowedClasses: {
      "*": [
        "ql-align-center",
        "ql-align-right",
        "ql-align-justify",
        "ql-direction-rtl",
        "ql-size-small",
        "ql-size-large",
        "ql-size-huge",
        "ql-font-serif",
        "ql-font-monospace",
        ...Array.from({ length: 8 }, (_, i) => `ql-indent-${i + 1}`),
      ],
    },
    allowedStyles: {
      "*": {
        color: [
          /^#[0-9a-f]{3,8}$/i,
          /^rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/i,
        ],
        "background-color": [
          /^#[0-9a-f]{3,8}$/i,
          /^rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/i,
        ],
        "text-align": [/^(left|right|center|justify)$/],
      },
    },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowedSchemesByTag: { img: ["https", "http"] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => ({
        tagName,
        attribs: { ...attribs, rel: "noopener noreferrer" },
      }),
    },
  });
}

export function blogText(html: string): string {
  return sanitizeHtml(html.replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, " "), {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function hasBlogContent(html: string): boolean {
  return (
    blogText(html).length > 0 ||
    /<img\b[^>]*\bsrc=/i.test(sanitizeBlogHtml(html))
  );
}

export function isBlogImageUrl(value: string): boolean {
  if (/^\/(?!\/)[^\s\\]*$/.test(value)) return true;
  try {
    const url = new URL(value);
    return (
      ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}
