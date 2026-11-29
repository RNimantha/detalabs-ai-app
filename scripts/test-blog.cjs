// Blog regression tests use an isolated module loader and mock database. No live writes.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
function fixture({
  respond = () => ({ data: null, error: null }),
  authenticated = true,
  runtimeOnly = false,
} = {}) {
  const calls = [],
    cache = new Map();
  const db = {
    from(table) {
      const query = { table, actions: [] };
      const builder = new Proxy(
        {},
        {
          get(_, action) {
            if (action === "then")
              return (resolve, reject) =>
                Promise.resolve(respond(query)).then(resolve, reject);
            return (...args) => {
              query.actions.push([action, ...args]);
              if (!calls.includes(query)) calls.push(query);
              return builder;
            };
          },
        },
      );
      return builder;
    },
  };
  function load(relative) {
    const filename = path.resolve(__dirname, "..", relative);
    if (cache.has(filename)) return cache.get(filename).exports;
    const module = { exports: {} };
    cache.set(filename, module);
    const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText;
    vm.runInNewContext(
      code,
      {
        module,
        exports: module.exports,
        console: { error() {} },
        URL,
        Date,
        Intl,
        TextEncoder,
        TextDecoder,
        crypto,
        File,
        Buffer,
        process: {
          env: runtimeOnly
            ? {
                SUPABASE_URL: "https://runtime.invalid",
                SUPABASE_ANON_KEY: "runtime-anon",
                SUPABASE_SERVICE_ROLE_KEY: "runtime-service",
              }
            : {
                NEXT_PUBLIC_SUPABASE_URL: "https://mock.invalid",
                NEXT_PUBLIC_SUPABASE_ANON_KEY: "mock",
                SUPABASE_SERVICE_ROLE_KEY: "mock",
              },
        },
        require(name) {
          if (name === "@/supabase/server")
            return { supabase: db, supabaseAdmin: db };
          if (name === "@/lib/admin-auth")
            return {
              validateAdminSession: async () =>
                authenticated ? { id: "admin" } : null,
            };
          return name.startsWith("@/")
            ? load(name.slice(2) + ".ts")
            : require(name);
        },
      },
      { filename },
    );
    return module.exports;
  }
  return { load, calls };
}
const valid = {
  title: "A useful post",
  content: "<p>Real content</p>",
  author: "Writer",
  date: "2026-11-29",
};
const context = {
  params: Promise.resolve({
    id: "550e8400-e29b-41d4-a716-446655440000",
    slug: "a-post",
  }),
};
function request(url, body, method = "POST") {
  const { NextRequest } = require("next/server");
  return new NextRequest("http://localhost" + url, {
    method,
    headers: {
      cookie: "admin_session=mock",
      "content-type": "application/json",
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}

test("rich content keeps lists, formatting and safe images but strips active HTML", () => {
  const { sanitizeBlogHtml } = fixture().load("lib/blog-content.ts");
  const html = sanitizeBlogHtml(
    '<h2>Heading</h2><ol><li>One</li></ol><p class="ql-align-center" style="text-align:center;position:fixed">Hi <strong>there</strong></p><img src="https://example.com/a.png" onerror="alert(1)"><script>alert(1)</script><a href="javascript:alert(1)">bad</a><iframe src="https://example.com"></iframe>',
  );
  assert.match(html, /<ol><li>One<\/li><\/ol>/);
  assert.match(html, /ql-align-center/);
  assert.match(html, /<strong>there<\/strong>/);
  assert.match(html, /src="https:\/\/example.com\/a.png"/);
  assert.doesNotMatch(html, /onerror|script|iframe|position/);
});
test("empty editor markup and invalid inputs cannot be published", () => {
  const { blogInputSchema } = fixture().load("lib/blog-validation.ts");
  for (const content of [
    "",
    "<p><br></p>",
    "<p>&nbsp;</p>",
    "<script>bad()</script>",
  ])
    assert.equal(
      blogInputSchema.safeParse({ ...valid, content }).success,
      false,
    );
  for (const date of ["2026-02-30", "invalid", ""])
    assert.equal(blogInputSchema.safeParse({ ...valid, date }).success, false);
  for (const image of [
    "javascript:alert(1)",
    "//evil.test/a.png",
    "data:image/svg+xml,test",
  ])
    assert.equal(blogInputSchema.safeParse({ ...valid, image }).success, false);
  assert.equal(blogInputSchema.parse(valid).is_public, false);
  assert.equal(
    blogInputSchema.partial().parse({ title: "Changed" }).is_public,
    undefined,
  );
  assert.equal(
    blogInputSchema.strict().safeParse({ ...valid, slug: "injected" }).success,
    false,
  );
});
test("comments are trimmed, bounded and require a valid email", () => {
  const schema = fixture().load(
    "lib/blog-comment-validation.ts",
  ).commentInputSchema;
  assert.equal(
    schema.safeParse({
      author_name: " ",
      author_email: "x@y.com",
      content: "Hi",
    }).success,
    false,
  );
  assert.equal(
    schema.safeParse({ author_name: "A", author_email: "bad", content: "Hi" })
      .success,
    false,
  );
  assert.equal(
    schema.safeParse({
      author_name: "A",
      author_email: "x@y.com",
      content: "x".repeat(5001),
    }).success,
    false,
  );
  assert.equal(
    schema.parse({
      author_name: " A ",
      author_email: "x@y.com",
      content: " Hi ",
    }).content,
    "Hi",
  );
});
test("updating a title preserves the published URL and defaults do not unpublish", async () => {
  const f = fixture({
    respond: () => ({ data: { ...valid, slug: "original-url" }, error: null }),
  });
  await f.load("lib/blog-db.ts").updateBlog("id", { title: "A new title" });
  const update = f.calls[0].actions.find(([action]) => action === "update")[1];
  assert.equal(update.title, "A new title");
  assert.equal("slug" in update, false);
  assert.equal("is_public" in update, false);
});
test("slugs support non-Latin titles and always have a fallback", () => {
  const { generateSlug } = fixture().load("lib/blog-db.ts");
  assert.equal(generateSlug("  Hello, World!  "), "hello-world");
  assert.equal(generateSlug("සිංහල ලිපිය").length > 0, true);
  assert.equal(generateSlug("!!!"), "post");
});
test("database failures are surfaced instead of returned as empty blogs", async () => {
  const f = fixture({
    respond: () => ({ data: null, error: { message: "offline" } }),
  });
  await assert.rejects(
    f.load("lib/blog-db.ts").getPublicBlogs(),
    /Unable to load/,
  );
  await assert.rejects(
    f.load("lib/blog-db.ts").getAllBlogs(),
    /Unable to load/,
  );
});
test("post API rejects empty content and ignores no validation errors", async () => {
  const f = fixture();
  const api = f.load("app/api/admin/blogs/route.ts");
  const response = await api.POST(
    request("/api/admin/blogs", { ...valid, content: "<p><br></p>" }),
  );
  assert.equal(response.status, 400);
  assert.equal(f.calls.length, 0);
});
test("post creation sanitizes content and defaults to a draft", async () => {
  const f = fixture({
    respond: (q) => ({
      data: q.actions.some((a) => a[0] === "insert") ? { id: "new" } : null,
      error: null,
    }),
  });
  const response = await f.load("app/api/admin/blogs/route.ts").POST(
    request("/api/admin/blogs", {
      ...valid,
      content: '<p onclick="bad()">Safe</p>',
    }),
  );
  assert.equal(response.status, 201);
  const row = f.calls
    .flatMap((q) => q.actions)
    .find((a) => a[0] === "insert")[1];
  assert.equal(row.content, "<p>Safe</p>");
  assert.equal(row.is_public, false);
});
test("unauthenticated writes are rejected before touching the database", async () => {
  const f = fixture({ authenticated: false });
  const response = await f
    .load("app/api/admin/blogs/route.ts")
    .POST(request("/api/admin/blogs", valid));
  assert.equal(response.status, 401);
  assert.equal(f.calls.length, 0);
});
test("public comments select only safe fields and never expose email", async () => {
  const f = fixture({
    respond: (q) => ({
      data: q.table === "blog_blogs" ? { id: "post" } : [],
      error: null,
    }),
  });
  const response = await f
    .load("app/api/blog/[slug]/comments/route.ts")
    .GET(request("/api/blog/a-post/comments", undefined, "GET"), context);
  assert.equal(response.status, 200);
  const select = f.calls
    .find((q) => q.table === "blog_comments")
    .actions.find((a) => a[0] === "select")[1];
  assert.equal(select.includes("author_email"), false);
  assert.equal(select.includes("*"), false);
});
test("comment submission forces moderation and does not echo personal data", async () => {
  const f = fixture({
    respond: (q) => ({
      data: q.table === "blog_blogs" ? { id: "post" } : null,
      error: null,
    }),
  });
  const response = await f.load("app/api/blog/[slug]/comments/route.ts").POST(
    request("/api/blog/a-post/comments", {
      author_name: "Reader",
      author_email: "private@example.com",
      content: "Hello",
      is_approved: true,
    }),
    context,
  );
  assert.equal(response.status, 201);
  assert.doesNotMatch(
    JSON.stringify(await response.json()),
    /private@example.com/,
  );
  const insert = f.calls
    .find((q) => q.table === "blog_comments")
    .actions.find((a) => a[0] === "insert")[1];
  assert.equal(insert.is_approved, false);
});
test("moderation delete failures do not report success", async () => {
  const f = fixture({
    respond: () => ({ data: null, error: { message: "offline" } }),
  });
  const response = await f
    .load("app/api/admin/comments/[id]/route.ts")
    .DELETE(request("/api/admin/comments/id", undefined, "DELETE"), context);
  assert.equal(response.status, 500);
});
test("duplicate view requests use the same primary key, different visitors do not", () => {
  const { viewRecordId } = fixture().load("lib/blog-interactions.ts");
  const now = new Date("2026-11-29T10:00:00Z");
  assert.equal(
    viewRecordId("post", "reader", now),
    viewRecordId("post", "reader", now),
  );
  assert.notEqual(
    viewRecordId("post", "reader", now),
    viewRecordId("post", "other", now),
  );
});
test("view deduplication returns actual counts without incrementing cached counters", async () => {
  const f = fixture({
    respond: (q) => ({
      data:
        q.table === "blog_blogs"
          ? { id: "post" }
          : q.actions.some((a) => a[0] === "gte")
            ? [{ id: "already-viewed" }]
            : null,
      count: 4,
      error: null,
    }),
  });
  const response = await f
    .load("app/api/blog/[slug]/view/route.ts")
    .POST(request("/api/blog/a-post/view"), context);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).views, 4);
  assert.equal(
    f.calls.some((q) =>
      q.actions.some((a) => ["insert", "update"].includes(a[0])),
    ),
    false,
  );
});

test("concurrent posts with the same title retry a URL collision", async () => {
  let inserts = 0;
  const f = fixture({
    respond: (q) => {
      if (!q.actions.some((a) => a[0] === "insert"))
        return { data: null, error: null };
      inserts++;
      return inserts === 1
        ? { data: null, error: { code: "23505" } }
        : { data: { id: "created" }, error: null };
    },
  });
  await f.load("lib/blog-db.ts").createBlog(valid);
  const rows = f.calls
    .flatMap((q) => q.actions)
    .filter((a) => a[0] === "insert")
    .map((a) => a[1]);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].slug, "a-useful-post");
  assert.notEqual(rows[0].slug, rows[1].slug);
});

test("image upload rejects SVG, missing files and disguised content", async () => {
  for (const file of [
    new File(["<svg/>"], "bad.svg", { type: "image/svg+xml" }),
    new File(["not an image"], "bad.png", { type: "image/png" }),
    "not-a-file",
  ]) {
    const f = fixture();
    const body = new FormData();
    body.append("file", file);
    const { NextRequest } = require("next/server");
    const req = new NextRequest("http://localhost/api/admin/upload-image", {
      method: "POST",
      headers: { cookie: "admin_session=mock" },
      body,
    });
    const response = await f
      .load("app/api/admin/upload-image/route.ts")
      .POST(req);
    assert.equal(response.status, 400);
    assert.equal(f.calls.length, 0);
  }
});

test("runtime-only Cloudflare bindings configure blog access without build-time public values", () => {
  const f = fixture({ runtimeOnly: true });
  const config = f.load("lib/supabase-config.ts");
  assert.equal(config.hasSupabaseConfig(), true);
  assert.equal(config.hasSupabaseConfig(true), true);
  assert.equal(config.getSupabaseConfig().url, "https://runtime.invalid");
  assert.doesNotThrow(() =>
    f.load("lib/blog-api.ts").requireBlogConfiguration(true),
  );
});
