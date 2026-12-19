import assert from "node:assert/strict";
import test from "node:test";

import {
  getApiResponse,
  parseStoredBlogDraft,
  type StoredBlogDraft,
} from "./adminBlogForm";
import { sanitizeContentHtml } from "./cmsBlogs";

test("getApiResponse preserves JSON API errors", async () => {
  const response = new Response(JSON.stringify({ error: "R2 is not configured." }), {
    status: 500,
    headers: { "Content-Type": "application/json" },
  });

  assert.deepEqual(await getApiResponse(response, "Upload failed."), {
    error: "R2 is not configured.",
  });
});

test("getApiResponse turns a plain 413 response into a useful upload error", async () => {
  const response = new Response("Request Entity Too Large", { status: 413 });

  assert.deepEqual(await getApiResponse(
    response,
    "Upload failed.",
    "The image is too large to upload. Choose a smaller image and try again.",
  ), {
    error: "The image is too large to upload. Choose a smaller image and try again.",
  });
});

test("parseStoredBlogDraft restores form fields and heading HTML", () => {
  const draft: StoredBlogDraft = {
    version: 1,
    sourceUpdatedAt: "2026-08-13T01:00:00.000Z",
    title: "Restored title",
    slug: "restored-title",
    slugEdited: true,
    excerpt: "Restored excerpt",
    category: "Repairs",
    coverImage: "/api/blog-assets/asset-id",
    status: "draft",
    contentHtml: "<h1>Restored heading</h1><p><strong>Formatted</strong> copy</p>",
  };

  assert.deepEqual(
    parseStoredBlogDraft(JSON.stringify(draft), draft.sourceUpdatedAt),
    draft,
  );
});

test("parseStoredBlogDraft ignores stale edits from an older server version", () => {
  const draft: StoredBlogDraft = {
    version: 1,
    sourceUpdatedAt: "2026-08-12T01:00:00.000Z",
    title: "Stale title",
    slug: "stale-title",
    slugEdited: true,
    excerpt: "Stale excerpt",
    category: "Repairs",
    coverImage: "/api/blog-assets/asset-id",
    status: "draft",
    contentHtml: "<p>Stale content</p>",
  };

  assert.equal(
    parseStoredBlogDraft(JSON.stringify(draft), "2026-08-13T01:00:00.000Z"),
    null,
  );
});

test("blog sanitization keeps supported heading formatting", () => {
  assert.equal(
    sanitizeContentHtml("<h2>Section</h2><h3>Sub-section</h3><h4>Small heading</h4>"),
    "<h2>Section</h2><h3>Sub-section</h3><h4>Small heading</h4>",
  );
});

test("blog sanitization turns an h1 in the post body into an h2", () => {
  // The post title is the page's only h1.
  assert.equal(
    sanitizeContentHtml("<h1>Main heading</h1><h4>Small heading</h4>"),
    "<h2>Main heading</h2><h4>Small heading</h4>",
  );
});

test("blog sanitization keeps tables and tidies the editor's cell markup", () => {
  assert.equal(
    sanitizeContentHtml(
      '<table style="min-width: 50px;"><colgroup><col style="min-width: 25px;"><col></colgroup><tbody>' +
        '<tr><th colspan="1" rowspan="1"><p>Crack</p></th><th colspan="1" rowspan="1"><p>What to do</p></th></tr>' +
        '<tr><td colspan="2" rowspan="1"><p><strong>Hairline</strong></p></td></tr>' +
        "</tbody></table>",
    ),
    "<table><tbody><tr><th>Crack</th><th>What to do</th></tr>" +
      '<tr><td colspan="2"><strong>Hairline</strong></td></tr></tbody></table>',
  );
});

test("blog sanitization keeps separate paragraphs inside a table cell", () => {
  const html = "<table><tbody><tr><td><p>One</p><p>Two</p></td></tr></tbody></table>";

  assert.equal(sanitizeContentHtml(html), html);
});
