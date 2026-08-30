import { describe, expect, it } from "vitest";
import { sanitizeRichTextHtml, htmlToPlainText } from "@/lib/sanitize/richText";

describe("sanitizeRichTextHtml", () => {
  it("keeps allowlisted formatting", () => {
    const input =
      "<p><strong>Bold</strong> and <em>italic</em> and <u>underline</u></p><ul><li>Item</li></ul>";
    expect(sanitizeRichTextHtml(input)).toBe(input);
  });

  it("strips script tags entirely", () => {
    const input = "<p>Hello</p><script>alert('xss')</script>";
    const output = sanitizeRichTextHtml(input);
    expect(output).not.toContain("<script");
    expect(output).not.toContain("alert");
  });

  it("strips disallowed tags like img and iframe", () => {
    const input = '<p>Text</p><img src="x" onerror="alert(1)"><iframe src="evil.example"></iframe>';
    const output = sanitizeRichTextHtml(input);
    expect(output).not.toContain("<img");
    expect(output).not.toContain("<iframe");
    expect(output).not.toContain("onerror");
  });

  it("removes javascript: links but keeps the text", () => {
    const input = '<p><a href="javascript:alert(1)">click me</a></p>';
    const output = sanitizeRichTextHtml(input);
    expect(output).not.toContain("javascript:");
    expect(output).toContain("click me");
  });

  it("adds safe rel/target to http(s) links", () => {
    const input = '<p><a href="https://example.com">link</a></p>';
    const output = sanitizeRichTextHtml(input);
    expect(output).toContain('rel="noopener noreferrer ugc"');
    expect(output).toContain('target="_blank"');
  });

  it("strips inline event handler attributes", () => {
    const input = '<p onclick="alert(1)">Text</p>';
    const output = sanitizeRichTextHtml(input);
    expect(output).not.toContain("onclick");
  });
});

describe("htmlToPlainText", () => {
  it("removes all markup", () => {
    expect(htmlToPlainText("<p><strong>Hello</strong> world</p>")).toBe("Hello world");
  });

  it("returns an empty string for empty/whitespace-only markup", () => {
    expect(htmlToPlainText("<p></p>")).toBe("");
  });
});
