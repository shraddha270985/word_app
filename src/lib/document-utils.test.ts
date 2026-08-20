import { describe, expect, it } from "vitest";
import { escapeHtml, textToHtml } from "./document-utils";

describe("document import helpers", () => {
  it("escapes markup before placing text in the editor", () => {
    expect(escapeHtml("<script>alert(1)</script>")).toBe("&lt;script&gt;alert(1)&lt;/script&gt;");
  });

  it("preserves lines and blank paragraphs", () => {
    expect(textToHtml("First line\n\nSecond line")).toBe("<p>First line</p><p><br /></p><p>Second line</p>");
  });
});
