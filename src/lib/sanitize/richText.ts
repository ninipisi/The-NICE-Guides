import DOMPurify from "isomorphic-dompurify";

const ALLOWED_TAGS = ["p", "strong", "em", "u", "ul", "ol", "li", "a", "br"];
const ALLOWED_ATTR = ["href"];

DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName !== "A") return;
  const href = node.getAttribute("href") ?? "";
  const isSafe = /^https?:\/\//i.test(href);
  if (!isSafe) {
    node.removeAttribute("href");
    return;
  }
  node.setAttribute("rel", "noopener noreferrer ugc");
  node.setAttribute("target", "_blank");
});

/**
 * Sanitizes rich-text HTML coming from the guestbook editor down to a small
 * allowlist (bold/italic/underline/lists/links/line breaks). Everything
 * else - scripts, iframes, images, inline styles, event handlers, unknown
 * tags - is stripped. This runs on the server for every submission; the
 * client's own formatting restrictions are a UX convenience only, never
 * the security boundary.
 */
export function sanitizeRichTextHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  }).trim();
}

/** Strips all markup to measure/validate the actual message length. */
export function htmlToPlainText(html: string): string {
  return DOMPurify.sanitize(html, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim();
}
