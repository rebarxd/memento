
import { describe, it, expect } from "vitest";

import { isValidExternalMediaMetadata } from "../validate";
import type { ExternalMediaMetadata } from "../types";

// Data contoh yang valid sebagai dasar pengujian.
const validMetadata: ExternalMediaMetadata = {
  externalId: "12345",
  externalSource: "anilist",
  title: "Frieren: Beyond Journey's End",
  alternativeTitle: "Sousou no Frieren",
  mediaType: "anime",
  synopsis: "An adventure after the hero's journey.",
  coverUrl: "https://example.com/cover.jpg",
  releaseYear: 2023,
  genres: ["Adventure", "Drama", "Fantasy"],
};

describe("isValidExternalMediaMetadata", () => {
  it("accepts valid metadata", () => {
    expect(isValidExternalMediaMetadata(validMetadata)).toBe(true);
  });

  it("rejects an empty external ID", () => {
    const metadata = {
      ...validMetadata,
      externalId: "   ",
    };

    expect(isValidExternalMediaMetadata(metadata)).toBe(false);
  });

  it("rejects an empty title", () => {
    const metadata = {
      ...validMetadata,
      title: "   ",
    };

    expect(isValidExternalMediaMetadata(metadata)).toBe(false);
  });

  it("rejects an invalid cover URL protocol", () => {
    const metadata = {
      ...validMetadata,
      coverUrl: "javascript:alert(1)",
    };

    expect(isValidExternalMediaMetadata(metadata)).toBe(false);
  });

  it("rejects a release year outside the allowed range", () => {
    const metadata = {
      ...validMetadata,
      releaseYear: 1700,
    };

    expect(isValidExternalMediaMetadata(metadata)).toBe(false);
  });

  it("rejects genres containing empty strings", () => {
    const metadata = {
      ...validMetadata,
      genres: ["Adventure", "   "],
    };

    expect(isValidExternalMediaMetadata(metadata)).toBe(false);
  });

  it("accepts nullable synopsis, cover URL, and release year", () => {
    const metadata = {
      ...validMetadata,
      synopsis: null,
      coverUrl: null,
      releaseYear: null,
    };

    expect(isValidExternalMediaMetadata(metadata)).toBe(true);
  });
});
