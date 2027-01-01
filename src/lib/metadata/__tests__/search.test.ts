
import { beforeEach, describe, expect, it, vi } from "vitest";

import { searchMediaMetadata } from "../search";

import { searchAniList } from "../anilist/queries";
import { normalizeAniListMedia } from "../anilist/normalize";

import {
  searchTMDBMovies,
  searchTMDBTVSeries,
} from "../tmdb/queries";

import {
  normalizeTMDBMovie,
  normalizeTMDBTVSeries,
} from "../tmdb/normalize";

import type { ExternalMediaMetadata } from "../types";
import type { AniListMedia } from "../anilist/types";
import type { TMDBMovie, TMDBTVSeries } from "../tmdb/types";

// Mock external providers and normalizers.
vi.mock("../anilist/queries", () => ({
  searchAniList: vi.fn(),
}));

vi.mock("../anilist/normalize", () => ({
  normalizeAniListMedia: vi.fn(),
}));

vi.mock("../tmdb/queries", () => ({
  searchTMDBMovies: vi.fn(),
  searchTMDBTVSeries: vi.fn(),
}));

vi.mock("../tmdb/normalize", () => ({
  normalizeTMDBMovie: vi.fn(),
  normalizeTMDBTVSeries: vi.fn(),
}));

// Sample normalized metadata.
const createMetadata = (
  overrides: Partial<ExternalMediaMetadata> = {}
): ExternalMediaMetadata => ({
  externalId: "12345",
  externalSource: "anilist",
  title: "Sample Media",
  alternativeTitle: null,
  mediaType: "anime",
  synopsis: "Sample synopsis.",
  coverUrl: "https://example.com/cover.jpg",
  releaseYear: 2023,
  genres: ["Drama", "Fantasy"],
  ...overrides,
});

describe("searchMediaMetadata", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("returns an empty array for an empty query", async () => {
    const results = await searchMediaMetadata("   ", "anime");

    expect(results).toEqual([]);
    expect(searchAniList).not.toHaveBeenCalled();
    expect(searchTMDBMovies).not.toHaveBeenCalled();
    expect(searchTMDBTVSeries).not.toHaveBeenCalled();
  });

  it("searches anime through AniList", async () => {
    vi.mocked(searchAniList).mockResolvedValue([
      { id: 1 } as AniListMedia,
    ]);

    vi.mocked(normalizeAniListMedia).mockReturnValue(
      createMetadata({ mediaType: "anime" })
    );

    const results = await searchMediaMetadata("Frieren", "anime");

    expect(searchAniList).toHaveBeenCalledWith("Frieren", "ANIME");
    expect(normalizeAniListMedia).toHaveBeenCalledTimes(1);
    expect(results).toHaveLength(1);
    expect(results[0].mediaType).toBe("anime");
  });

  it("includes matching and unknown categories for manga searches", async () => {
    vi.mocked(searchAniList).mockResolvedValue([
      { id: 1 } as AniListMedia,
      { id: 2 } as AniListMedia,
      { id: 3 } as AniListMedia,
    ]);

    const normalizedById: Record<number, ExternalMediaMetadata> = {
      1: createMetadata({ mediaType: "manhwa" }),
      2: createMetadata({ mediaType: "manga" }),
      3: createMetadata({ mediaType: null }),
    };

    vi.mocked(normalizeAniListMedia).mockImplementation(
      (media) => normalizedById[media.id]
    );

    const results = await searchMediaMetadata("Example", "manhwa");

    expect(searchAniList).toHaveBeenCalledWith("Example", "MANGA");
    expect(results).toHaveLength(2);
    expect(results.map((media) => media.mediaType)).toEqual([
      "manhwa",
      null,
    ]);
  });

  it("searches movies through TMDB", async () => {
    vi.mocked(searchTMDBMovies).mockResolvedValue([
      { id: 1 } as TMDBMovie,
    ]);

    vi.mocked(normalizeTMDBMovie).mockReturnValue(
      createMetadata({
        externalSource: "tmdb",
        mediaType: "movie",
      })
    );

    const results = await searchMediaMetadata("Inception", "movie");

    expect(searchTMDBMovies).toHaveBeenCalledWith("Inception");
    expect(normalizeTMDBMovie).toHaveBeenCalledTimes(1);
    expect(results).toHaveLength(1);
    expect(results[0].mediaType).toBe("movie");
  });

  it("searches TV series through TMDB", async () => {
    vi.mocked(searchTMDBTVSeries).mockResolvedValue([
      { id: 1 } as TMDBTVSeries,
    ]);

    vi.mocked(normalizeTMDBTVSeries).mockReturnValue(
      createMetadata({
        externalSource: "tmdb",
        mediaType: "series",
      })
    );

    const results = await searchMediaMetadata("Breaking Bad", "series");

    expect(searchTMDBTVSeries).toHaveBeenCalledWith("Breaking Bad");
    expect(normalizeTMDBTVSeries).toHaveBeenCalledTimes(1);
    expect(results).toHaveLength(1);
    expect(results[0].mediaType).toBe("series");
  });

  it("filters invalid metadata results", async () => {
    vi.mocked(searchTMDBMovies).mockResolvedValue([
      { id: 1 } as TMDBMovie,
    ]);

    vi.mocked(normalizeTMDBMovie).mockReturnValue(
      createMetadata({
        externalSource: "tmdb",
        mediaType: "movie",
        title: "   ",
      })
    );

    const results = await searchMediaMetadata("Inception", "movie");

    expect(results).toEqual([]);
  });

  it("trims the query before sending it to the provider", async () => {
    vi.mocked(searchAniList).mockResolvedValue([]);

    const results = await searchMediaMetadata("  Frieren  ", "anime");

    expect(results).toEqual([]);
    expect(searchAniList).toHaveBeenCalledWith("Frieren", "ANIME");
  });

  it("searches manga through AniList", async () => {
    vi.mocked(searchAniList).mockResolvedValue([]);

    await searchMediaMetadata("Example", "manga");

    expect(searchAniList).toHaveBeenCalledWith("Example", "MANGA");
  });

  it("searches manhua through AniList", async () => {
    vi.mocked(searchAniList).mockResolvedValue([]);

    await searchMediaMetadata("Example", "manhua");

    expect(searchAniList).toHaveBeenCalledWith("Example", "MANGA");
  });

  it("filters results with categories that do not match the requested category", async () => {
    vi.mocked(searchAniList).mockResolvedValue([
      { id: 1 } as AniListMedia,
      { id: 2 } as AniListMedia,
      { id: 3 } as AniListMedia,
    ]);

    const normalizedById: Record<number, ExternalMediaMetadata> = {
      1: createMetadata({ mediaType: "manga" }),
      2: createMetadata({ mediaType: "manhwa" }),
      3: createMetadata({ mediaType: null }),
    };

    vi.mocked(normalizeAniListMedia).mockImplementation(
      (media) => normalizedById[media.id]
    );

    const results = await searchMediaMetadata("Example", "manga");

    expect(results.map((media) => media.mediaType)).toEqual([
      "manga",
      null,
    ]);
  });

  it("propagates AniList provider errors", async () => {
    vi.mocked(searchAniList).mockRejectedValue(
      new Error("AniList unavailable")
    );

    await expect(
      searchMediaMetadata("Frieren", "anime")
    ).rejects.toThrow("AniList unavailable");
  });

  it("propagates TMDB provider errors", async () => {
    vi.mocked(searchTMDBMovies).mockRejectedValue(
      new Error("TMDB unavailable")
    );

    await expect(
      searchMediaMetadata("Inception", "movie")
    ).rejects.toThrow("TMDB unavailable");
  });
});

