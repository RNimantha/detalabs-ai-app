// End-to-end blog checks against a local Supabase stand-in. Never uses live credentials.
const assert = require("node:assert/strict");
const http = require("node:http");
const { spawn } = require("node:child_process");
const { randomUUID } = require("node:crypto");
const { chromium } = require("@playwright/test");
const path = require("node:path");
const { once } = require("node:events");
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=",
  "base64",
);
const tables = {
  blog_blogs: [],
  blog_comments: [],
  blog_likes: [],
  blog_views: [],
  blog_admin_sessions: [
    {
      id: randomUUID(),
      session_token: "test-session",
      expires_at: "2099-01-01",
      admin_id: "test-admin",
      blog_admin_users: {
        id: "test-admin",
        name: "Test admin",
        email: "test@example.com",
      },
    },
  ],
};
let failSave = false;
const mock = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("content-type", "application/json");
  if (url.pathname.startsWith("/storage/v1/object/public/")) {
    res.setHeader("content-type", "image/png");
    res.end(png);
    return;
  }
  if (url.pathname.startsWith("/storage/v1/object/")) {
    for await (const chunk of req) {
    }
    res.end(JSON.stringify({ Key: url.pathname.slice(19) }));
    return;
  }
  const name = url.pathname.split("/").at(-1),
    table = tables[name];
  if (!table) {
    res.statusCode = 404;
    res.end("{}");
    return;
  }
  if (
    failSave &&
    name === "blog_blogs" &&
    ["POST", "PATCH"].includes(req.method)
  ) {
    res.statusCode = 503;
    res.end(JSON.stringify({ message: "Temporary test failure" }));
    return;
  }
  function matches(row) {
    for (const [key, filter] of url.searchParams) {
      if (["select", "order", "limit", "offset"].includes(key)) continue;
      const dot = filter.indexOf("."),
        op = filter.slice(0, dot),
        value = filter.slice(dot + 1);
      const actual = String(row[key]);
      if (
        (op === "eq" && actual !== value) ||
        (op === "neq" && actual === value) ||
        (op === "gt" && actual <= value) ||
        (op === "gte" && actual < value) ||
        (op === "lt" && actual >= value)
      )
        return false;
    }
    return true;
  }
  let rows = table.filter(matches);
  if (req.method === "POST" || req.method === "PATCH") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const payload = JSON.parse(Buffer.concat(chunks).toString());
    if (req.method === "POST") {
      const row = {
        id: randomUUID(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        viewed_at: new Date().toISOString(),
        ...payload,
      };
      if (
        table.some(
          (r) =>
            r.id === row.id ||
            (name === "blog_likes" &&
              r.blog_id === row.blog_id &&
              r.user_ip === row.user_ip),
        )
      ) {
        res.statusCode = 409;
        res.end(JSON.stringify({ code: "23505" }));
        return;
      }
      table.push(row);
      rows = [row];
      res.statusCode = 201;
    } else rows.forEach((row) => Object.assign(row, payload));
  } else if (req.method === "DELETE")
    tables[name] = table.filter((row) => !matches(row));
  if (url.searchParams.get("order")) {
    const [key, direction] = url.searchParams.get("order").split(".");
    rows.sort(
      (a, b) =>
        String(a[key]).localeCompare(String(b[key])) *
        (direction === "desc" ? -1 : 1),
    );
  }
  const count = rows.length;
  rows = rows.slice(0, Number(url.searchParams.get("limit")) || rows.length);
  const select = url.searchParams.get("select") || "*";
  if (select.includes("blog_blogs("))
    rows = rows.map((row) => ({
      ...row,
      blog_blogs:
        tables.blog_blogs.find((post) => post.id === row.blog_id) || null,
    }));
  else if (!select.includes("*") && !select.includes("("))
    rows = rows.map((row) =>
      Object.fromEntries(select.split(",").map((key) => [key, row[key]])),
    );
  res.setHeader("content-range", `0-${Math.max(0, count - 1)}/${count}`);
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  if (req.headers.accept?.includes("application/vnd.pgrst.object+json")) {
    if (rows.length !== 1) {
      res.statusCode = 406;
      res.end(
        JSON.stringify({
          code: "PGRST116",
          details: `The result contains ${rows.length} rows`,
          message: "Expected one row",
        }),
      );
      return;
    }
    res.end(JSON.stringify(rows[0]));
  } else res.end(JSON.stringify(rows));
});

(async () => {
  mock.listen(0, "127.0.0.1");
  await once(mock, "listening");
  const mockUrl = `http://127.0.0.1:${mock.address().port}`;
  const port = Number(process.env.BLOG_TEST_PORT || 3111),
    base = `http://127.0.0.1:${port}`;
  const server = spawn(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "dev", "--port", String(port)],
    {
      cwd: path.resolve(__dirname, ".."),
      env: {
        ...process.env,
        DETALABS_NEXT_DIST_DIR: ".next-preview",
        NEXT_PUBLIC_SUPABASE_URL: mockUrl,
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "mock-anon",
        SUPABASE_SERVICE_ROLE_KEY: "mock-service",
        GOOGLE_LEADS_WEBHOOK_SECRET: "",
      },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  let logs = "";
  server.stdout.on("data", (d) => {
    logs += d;
  });
  server.stderr.on("data", (d) => {
    logs += d;
  });
  let browser;
  try {
    for (let i = 0; i < 120; i++) {
      try {
        if ((await fetch(base + "/admin/uploader")).ok) break;
      } catch {}
      if (i === 119) throw new Error("Preview failed to start: " + logs);
      await new Promise((r) => setTimeout(r, 500));
    }
    browser = await chromium.launch({
      channel: process.env.BLOG_TEST_BROWSER || "chrome",
      headless: true,
    });
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1100 },
    });
    await context.addCookies([
      { name: "admin_session", value: "test-session", url: base },
    ]);
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("dialog", (d) => d.accept());
    await page.goto(base + "/admin/uploader");
    const editor = page.getByRole("textbox", {
      name: "Article content",
      exact: true,
    });
    await editor.waitFor();
    await page.getByLabel("Title *", { exact: true }).fill("Blog flow test");
    await page.getByLabel("Author *", { exact: true }).fill("Test writer");
    await page
      .getByLabel("Excerpt", { exact: true })
      .fill("An end-to-end test article.");
    await editor.fill("A first paragraph.");
    await editor.press("End");
    await editor.press("Enter");
    await page.locator(".ql-bold").click();
    await editor.pressSequentially("Bold text");
    await page.locator(".ql-bold").click();
    await page.waitForFunction(
      () =>
        document
          .querySelector(".blog-reader .blog-content strong")
          ?.textContent.replace(/\s/g, " ") === "Bold text",
    );
    // Selection survives an asynchronous image upload and the image persists in state.
    await editor.press("Home");
    const chooser = page.waitForEvent("filechooser");
    await page.locator(".ql-image").click();
    await (
      await chooser
    ).setFiles({ name: "inline.png", mimeType: "image/png", buffer: png });
    await page.waitForFunction(
      () => !!document.querySelector(".blog-reader .blog-content img"),
    );
    await page
      .getByRole("button", { name: "Upload image", exact: true })
      .click();
    await page
      .getByLabel("Upload featured image", { exact: true })
      .setInputFiles({
        name: "featured.png",
        mimeType: "image/png",
        buffer: png,
      });
    await page.waitForFunction(() =>
      document.querySelector("#image").value.includes("/storage/"),
    );
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    await page
      .getByText("Draft saved. It is not visible in public Insights.")
      .waitFor();
    assert.equal(tables.blog_blogs.length, 1);
    assert.equal(tables.blog_blogs[0].is_public, false);
    assert.match(
      tables.blog_blogs[0].content,
      /<strong>Bold(?:&nbsp;|\s)text<\/strong>/,
    );
    assert.match(tables.blog_blogs[0].content, /<img/);
    const slug = tables.blog_blogs[0].slug;
    assert.equal((await fetch(base + "/api/blog")).status, 200);
    assert.equal(
      (await (await fetch(base + "/api/blog")).json()).posts.length,
      0,
    );
    assert.equal((await fetch(base + "/blog/" + slug)).status, 404);
    console.log(
      "PASS: editor formatting, inline/featured uploads, save draft and draft privacy",
    );
    // Simulate failure and ensure neither writing nor visibility is discarded.
    await page.getByLabel("Title *", { exact: true }).fill("Updated title");
    failSave = true;
    const failedSave = page.waitForResponse(
      (r) =>
        r.request().method() === "PUT" && r.url().includes("/api/admin/blogs/"),
    );
    await page.getByRole("button", { name: "Save draft", exact: true }).click();
    assert.equal((await failedSave).status(), 500);
    await page
      .getByText(
        "The blog service could not complete this request. Please try again.",
        { exact: true },
      )
      .waitFor();
    assert.equal(
      await page.getByLabel("Title *", { exact: true }).inputValue(),
      "Updated title",
    );
    failSave = false;
    await page.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem("detalabs-blog-draft-v1") || "{}").form
          ?.title === "Updated title",
    );
    await page.reload();
    await page.getByRole("button", { name: "Restore writing" }).click();
    assert.equal(
      await page.getByLabel("Title *", { exact: true }).inputValue(),
      "Updated title",
    );
    await page
      .getByLabel("Visibility", { exact: true })
      .selectOption("published");
    await page
      .getByRole("button", { name: "Publish post", exact: true })
      .click();
    await page
      .getByText("Post published. It is now available in Insights.")
      .waitFor();
    assert.equal(tables.blog_blogs[0].slug, slug);
    assert.equal(tables.blog_blogs[0].is_public, true);
    console.log(
      "PASS: save failure recovery, browser draft restore, publishing and stable URL",
    );
    await page.goto(base + "/blog/" + slug);
    await page
      .getByRole("heading", { name: "Updated title", exact: true })
      .waitFor();
    await page
      .getByRole("button", { name: "Like this article", exact: true })
      .waitFor({ state: "visible" });
    await page.waitForFunction(
      () => !document.querySelector(".blog-engagement button")?.disabled,
    );
    await page
      .getByRole("button", { name: "Like this article", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Unlike this article", exact: true })
      .waitFor();
    await page.reload();
    await page
      .getByRole("button", { name: "Unlike this article", exact: true })
      .waitFor();
    assert.equal(tables.blog_views.length, 1);
    assert.equal(tables.blog_likes.length, 1);
    await page
      .getByRole("button", { name: "Unlike this article", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Like this article", exact: true })
      .waitFor();
    assert.equal(
      await page.locator("#comments details").getAttribute("open"),
      null,
    );
    await page.locator("#comments summary").click();
    await page.getByLabel("Name *", { exact: true }).fill("Reader");
    await page
      .getByLabel("Email *", { exact: true })
      .fill("reader@example.com");
    await page
      .getByLabel("Comment *", { exact: true })
      .fill("A moderated comment.");
    await page.getByRole("button", { name: "Submit for approval" }).click();
    await page
      .getByText("Thank you. Your comment will appear after approval.")
      .waitFor();
    assert.equal(tables.blog_comments[0].is_approved, false);
    const pendingComments = await (
      await fetch(base + "/api/blog/" + slug + "/comments")
    ).json();
    assert.equal(pendingComments.comments.length, 0);
    await page.goto(base + "/admin/comments");
    await page.getByRole("button", { name: "Approve comment" }).click();
    await page.getByText("Comment approved.", { exact: true }).waitFor();
    const comments = await (
      await fetch(base + "/api/blog/" + slug + "/comments")
    ).json();
    assert.equal(comments.comments.length, 1);
    assert.equal("author_email" in comments.comments[0], false);
    await page.getByLabel("Show comments").selectOption("approved");
    await page.getByRole("button", { name: "Hide comment" }).click();
    await page.getByText("Comment hidden from public Insights.").waitFor();
    console.log(
      "PASS: public article, persisted like/unlike, deduplicated views, comments, approval, hiding and email privacy",
    );
    await page.goto(base + "/admin/uploader");
    await editor.waitFor();
    await page
      .getByRole("button", { name: "Edit Updated title", exact: true })
      .click();
    await page.waitForFunction(() =>
      document
        .querySelector(".ql-editor")
        ?.textContent.replace(/\s/g, " ")
        .includes("Bold text"),
    );
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    await page.waitForFunction(() => scrollY === 0);
    assert.equal(await page.locator(".blog-admin > header h1").count(), 1);
    await page.screenshot({
      path: "/tmp/detalabs-blog-editor-mobile.png",
      fullPage: false,
    });
    await page
      .getByRole("button", { name: "Delete Updated title", exact: true })
      .click();
    await page.getByText("Post deleted.", { exact: true }).waitFor();
    assert.equal(tables.blog_blogs.length, 0);
    assert.equal(errors.length, 0, errors.join("\n"));
    console.log(
      "PASS: edit existing article, mobile layout, delete and no browser runtime errors",
    );
  } catch (error) {
    console.error(logs.slice(-3000));
    throw error;
  } finally {
    await browser?.close();
    server.kill("SIGTERM");
    mock.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
