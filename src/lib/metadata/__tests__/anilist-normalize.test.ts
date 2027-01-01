
import { describe, expect, it } from "vitest";
import { normalizeAniListMedia } from "../anilist/normalize";
import type { AniListMedia } from "../anilist/types";

const mockAniListMedia: AniListMedia = {
  id: 21,
  idMal: 20,
  type: "ANIME",
  countryOfOrigin: "JP",
  format: "TV",
  title: {
    romaji: "Shingeki no Kyojin",
    english: "Attack on Titan",
    native: "進撃の巨人",
  },
  synonyms: ["AOT"],
  description: "A story about humanity fighting against Titans.",
  coverImage: {
    extraLarge: "https://example.com/cover-large.jpg",
    large: "https://example.com/cover.jpg",
  },
  startDate: {
    year: 2013,
    month: 4,
    day: 7,
  },
  genres: ["Action", "Drama"],
  averageScore: 85,
  episodes: 25,
  chapters: null,
  volumes: null,
  status: "FINISHED",
  siteUrl: "https://anilist.co/anime/21",
};

describe("normalizeAniListMedia", () => {
  it("normalizes valid AniList metadata", () => {
    const result = normalizeAniListMedia(mockAniListMedia);

    expect(result).toMatchObject({
      externalId: "21",
      externalSource: "anilist",
      title: "Attack on Titan",
      alternativeTitle: "Shingeki no Kyojin",
      mediaType: "anime",
      synopsis: "A story about humanity fighting against Titans.",
      coverUrl: "https://example.com/cover-large.jpg",
      releaseYear: 2013,
      genres: ["Action", "Drama"],
    });
  });

  it("uses romaji when English title is unavailable", () => {
    const media = {
      ...mockAniListMedia,
      title: {
        ...mockAniListMedia.title,
        english: null,
      },
    };

    const result = normalizeAniListMedia(media);

    expect(result.title).toBe("Shingeki no Kyojin");
    expect(result.alternativeTitle).toBe("進撃の巨人");
  });

  it("uses native title when English and romaji are unavailable", () => {
    const media = {
      ...mockAniListMedia,
      title: {
        english: null,
        romaji: null,
        native: "進撃の巨人",
      },
    };

    const result = normalizeAniListMedia(media);

    expect(result.title).toBe("進撃の巨人");
    expect(result.alternativeTitle).toBeNull();
  });

  it("uses Untitled when all title fields are unavailable", () => {
    const media = {
      ...mockAniListMedia,
      title: {
        english: null,
        romaji: null,
        native: null,
      },
    };

    const result = normalizeAniListMedia(media);

    expect(result.title).toBe("Untitled");
    expect(result.alternativeTitle).toBeNull();
  });

  it("falls back to the regular cover when extraLarge is unavailable", () => {
    const media = {
      ...mockAniListMedia,
      coverImage: {
        extraLarge: null,
        large: "https://example.com/cover.jpg",
      },
    };

    const result = normalizeAniListMedia(media);

    expect(result.coverUrl).toBe("https://example.com/cover.jpg");
  });

  it("returns null cover when both cover sizes are unavailable", () => {
    const media = {
      ...mockAniListMedia,
      coverImage: {
        extraLarge: null,
        large: null,
      },
    };

    const result = normalizeAniListMedia(media);

    expect(result.coverUrl).toBeNull();
  });

  it("returns null release year when AniList has no year", () => {
    const media = {
      ...mockAniListMedia,
      startDate: {
        ...mockAniListMedia.startDate,
        year: null,
      },
    };

    const result = normalizeAniListMedia(media);

    expect(result.releaseYear).toBeNull();
  });

  it("cleans HTML from the synopsis", () => {
    const media = {
      ...mockAniListMedia,
      description: "<b>Humanity</b> fights against Titans.",
    };

    const result = normalizeAniListMedia(media);

    expect(result.synopsis).toBe("Humanity fights against Titans.");
  });
});
