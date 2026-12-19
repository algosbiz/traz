import assert from "node:assert/strict";
import test from "node:test";

import { applyPastedBulletLists } from "./blogPastedLists";

test("turns a run of pasted bullet paragraphs into one list", () => {
  const html =
    "<p>Options:</p>" +
    "<p>\u25cf \u00a0 \u00a0 <strong>Brick:</strong> Classic</p>" +
    "<p>\u25cf&nbsp;&nbsp;<strong>Stucco:</strong> Modern</p>" +
    "<p>After the list.</p>";

  assert.equal(
    applyPastedBulletLists(html),
    "<p>Options:</p>" +
      "<ul><li><p><strong>Brick:</strong> Classic</p></li>" +
      "<li><p><strong>Stucco:</strong> Modern</p></li></ul>" +
      "<p>After the list.</p>",
  );
});

test("keeps separate runs as separate lists", () => {
  const html = "<p>\u2022 One</p><p>Between</p><p>\u2022 Two</p>";

  assert.equal(
    applyPastedBulletLists(html),
    "<ul><li><p>One</p></li></ul><p>Between</p><ul><li><p>Two</p></li></ul>",
  );
});

test("leaves real lists and bullets inside a sentence alone", () => {
  const html = "<ul><li><p>Real item</p></li></ul><p>Price \u2022 quality</p>";

  assert.equal(applyPastedBulletLists(html), html);
});
