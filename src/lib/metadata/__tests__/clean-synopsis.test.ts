
import { describe, expect, it } from "vitest";

import { cleanSynopsis } from "../clean-synopsis";

describe("cleanSynopsis", () => {
  it("returns null for null input", () => {
    expect(cleanSynopsis(null)).toBeNull();
  });

  it("returns null for empty input", () => {
    expect(cleanSynopsis("")).toBeNull();
  });

  it("returns null for whitespace-only input", () => {
    expect(cleanSynopsis("   \n\t  ")).toBeNull();
  });

  it("removes HTML tags while preserving text", () => {
    const synopsis =
      "<p>A <b>young hero</b> begins an <i>adventure</i>.</p>";

    expect(cleanSynopsis(synopsis)).toBe(
      "A young hero begins an adventure."
    );
  });

  it("converts br tags into newlines", () => {
    const synopsis = "First line<br>Second line<br/>Third line";

    expect(cleanSynopsis(synopsis)).toBe(
      "First line\nSecond line\nThird line"
    );
  });

  it("converts paragraph endings into newlines", () => {
    const synopsis = "<p>First paragraph.</p><p>Second paragraph.</p>";

    expect(cleanSynopsis(synopsis)).toBe(
      "First paragraph.\nSecond paragraph."
    );
  });

  it("decodes common HTML entities", () => {
    const synopsis =
      "Tom &amp; Jerry &quot;The Adventure&quot; &#39;Special&#39;";

    expect(cleanSynopsis(synopsis)).toBe(
      'Tom & Jerry "The Adventure" \'Special\''
    );
  });

  it("decodes less-than and greater-than entities", () => {
    const synopsis = "A &lt; B &amp;&amp; C &gt; D";

    expect(cleanSynopsis(synopsis)).toBe("A < B && C > D");
  });

  it("normalizes whitespace and excessive newlines", () => {
    const synopsis =
      "  First line   \n\n\n\nSecond line\t  ";

    expect(cleanSynopsis(synopsis)).toBe(
      "First line\n\nSecond line"
    );
  });
});
