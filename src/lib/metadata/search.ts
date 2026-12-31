import type { MediaType } from "@/lib/media/types";
import type { ExternalMediaMetadata } from "./types";

import { searchAniList } from "./anilist/queries";
import { normalizeAniListMedia } from "./anilist/normalize";

import {
  searchTMDBMovies,
  searchTMDBTVSeries,
} from "./tmdb/queries";

import {
  normalizeTMDBMovie,
  normalizeTMDBTVSeries,
} from "./tmdb/normalize";

/**
 * Mencari metadata media dari provider yang sesuai.
 * Semua hasil dikembalikan dalam format standar Memento.
 */
export async function searchMediaMetadata(
  query: string,
  mediaType: MediaType
): Promise<ExternalMediaMetadata[]> {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return [];
  }

  switch (mediaType) {
    case "anime": {
      const results = await searchAniList(normalizedQuery, "ANIME");

      return results.map(normalizeAniListMedia);
    }

    case "manga":
    case "manhwa":
    case "manhua": {
      const results = await searchAniList(normalizedQuery, "MANGA");

      return results
        .map(normalizeAniListMedia)
        .filter((media) => media.mediaType === mediaType || media.mediaType === null);
    }

    case "movie": {
      const results = await searchTMDBMovies(normalizedQuery);

      return results.map(normalizeTMDBMovie);
    }

    case "series": {
      const results = await searchTMDBTVSeries(normalizedQuery);

      return results.map(normalizeTMDBTVSeries);
    }

    default: {
      const exhaustiveCheck: never = mediaType;
      throw new Error(`Unsupported media type: ${exhaustiveCheck}`);
    }
  }
}