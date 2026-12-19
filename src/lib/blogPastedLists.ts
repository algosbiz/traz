// Lists pasted into the blog editor from Word or Google Docs arrive as plain
// paragraphs that start with a typed bullet ("●", "•" ...) and a run of
// spaces, so they render with a gap after the bullet and no hanging indent.
// applyPastedBulletLists turns each run of those paragraphs back into a real
// <ul>, in the same <ul><li><p> shape the editor's own list button produces.

const BULLET_PARAGRAPH =
  /<p\b[^>]*>(?:\s|&nbsp;|\u00a0)*[\u25cf\u2022\u25aa\u25e6](?:\s|&nbsp;|\u00a0)*([\s\S]*?)<\/p>/;
const BULLET_PARAGRAPH_RUN = new RegExp(
  `(?:${BULLET_PARAGRAPH.source}\\s*)+`,
  "g",
);

export function applyPastedBulletLists(html: string): string {
  return html.replace(BULLET_PARAGRAPH_RUN, (run) => {
    const items = run.match(new RegExp(BULLET_PARAGRAPH.source, "g")) ?? [];
    const listItems = items.map((paragraph) => {
      const text = paragraph.match(BULLET_PARAGRAPH)?.[1] ?? "";
      return `<li><p>${text}</p></li>`;
    });
    return `<ul>${listItems.join("")}</ul>`;
  });
}
