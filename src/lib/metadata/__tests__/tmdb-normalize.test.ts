import { describe, expect, it } from "vitest";

import {
  normalizeTMDBMovie,
  normalizeTMDBTVSeries,
} from "../tmdb/normalize";

import type { TMDBMovie, TMDBTVSeries } from "../tmdb/types";

function createMovie(
  overrides: Partial<TMDBMovie> = {}
): TMDBMovie {
  return {
    id: 550,
    title: "Fight Club",
    original_title: "Fight Club",
    overview: "An office worker forms an underground fight club.",
    poster_path: "/fight-club.jpg",
    release_date: "1999-10-15",
    genre_ids: [18, 53],
    original_language: "en",
    popularity: 50,
    vote_average: 8.4,
    vote_count: 1000,
    ...overrides,
  };
}

function createTVSeries(
  overrides: Partial<TMDBTVSeries> = {}
): TMDBTVSeries {
  return {
    id: 1396,
    name: "Breaking Bad",
    original_name: "Breaking Bad",
    overview: "A chemistry teacher turns to manufacturing drugs.",
    poster_path: "/breaking-bad.jpg",
    first_air_date: "2008-01-20",
    genre_ids: [18, 80],
    original_language: "en",
    popularity: 80,
    vote_average: 9.5,
    vote_count: 2000,
    ...overrides,
  };
}

describe("normalizeTMDBMovie", () => {
  it("normalizes valid movie metadata correctly", () => {
    const result = normalizeTMDBMovie(createMovie());

    expect(result).toEqual({
      externalId: "550",
      externalSource: "tmdb",
      title: "Fight Club",
      alternativeTitle: null,
      mediaType: "movie",
      synopsis: "An office worker forms an underground fight club.",
      coverUrl: "https://image.tmdb.org/t/p/w500/fight-club.jpg",
      releaseYear: 1999,
      genres: ["Drama", "Thriller"],
    });
  });

  it("uses original title as alternative title when different", () => {
    const result = normalizeTMDBMovie(
      createMovie({
        title: "The Intouchables",
        original_title: "Intouchables",
      })
    );

    expect(result.title).toBe("The Intouchables");
    expect(result.alternativeTitle).toBe("Intouchables");
  });

  it("returns null alternative title when both titles are identical", () => {
    const result = normalizeTMDBMovie(
      createMovie({
        title: "Inception",
        original_title: "Inception",
      })
    );

    expect(result.alternativeTitle).toBeNull();
  });

  it("returns null cover URL when poster is unavailable", () => {
    const result = normalizeTMDBMovie(
      createMovie({ poster_path: null })
    );

    expect(result.coverUrl).toBeNull();
  });

  it("returns null release year when release date is invalid", () => {
    const result = normalizeTMDBMovie(
      createMovie({ release_date: "invalid-date" })
    );

    expect(result.releaseYear).toBeNull();
  });

  it("ignores unknown movie genre IDs", () => {
    const result = normalizeTMDBMovie(
      createMovie({ genre_ids: [18, 999999, 28] })
    );

    expect(result.genres).toEqual(["Drama", "Action"]);
  });
});

describe("normalizeTMDBTVSeries", () => {
  it("normalizes valid TV series metadata correctly", () => {
    const result = normalizeTMDBTVSeries(createTVSeries());

    expect(result).toEqual({
      externalId: "1396",
      externalSource: "tmdb",
      title: "Breaking Bad",
      alternativeTitle: null,
      mediaType: "series",
      synopsis: "A chemistry teacher turns to manufacturing drugs.",
      coverUrl: "https://image.tmdb.org/t/p/w500/breaking-bad.jpg",
      releaseYear: 2008,
      genres: ["Drama", "Crime"],
    });
  });

  it("uses original name as alternative title when different", () => {
    const result = normalizeTMDBTVSeries(
      createTVSeries({
        name: "Money Heist",
        original_name: "La casa de papel",
      })
    );

    expect(result.title).toBe("Money Heist");
    expect(result.alternativeTitle).toBe("La casa de papel");
  });

  it("returns null alternative title when both names are identical", () => {
    const result = normalizeTMDBTVSeries(
      createTVSeries({
        name: "Dark",
        original_name: "Dark",
      })
    );

    expect(result.alternativeTitle).toBeNull();
  });

  it("returns null cover URL when poster is unavailable", () => {
    const result = normalizeTMDBTVSeries(
      createTVSeries({ poster_path: null })
    );

    expect(result.coverUrl).toBeNull();
  });

  it("returns null release year when first air date is invalid", () => {
    const result = normalizeTMDBTVSeries(
      createTVSeries({ first_air_date: "" })
    );

    expect(result.releaseYear).toBeNull();
  });

  it("ignores unknown TV genre IDs", () => {
    const result = normalizeTMDBTVSeries(
      createTVSeries({ genre_ids: [18, 999999, 10759] })
    );

    expect(result.genres).toEqual([
      "Drama",
      "Action & Adventure",
    ]);
  });
});