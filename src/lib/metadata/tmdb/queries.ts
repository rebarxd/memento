import { tmdbRequest } from "./client";
import type {
  TMDBMovie,
  TMDBTVSeries,
  TMDBSearchResponse,
} from "./types";

/**
 * Mencari film berdasarkan judul.
 */
export async function searchTMDBMovies(
  search: string
): Promise<TMDBMovie[]> {
  const normalizedSearch = search.trim();

  if (!normalizedSearch) {
    return [];
  }

  const data = await tmdbRequest<TMDBSearchResponse<TMDBMovie>>(
    "/search/movie",
    {
      query: normalizedSearch,
      include_adult: false,
      language: "en-US",
      page: 1,
    }
  );
  
  if (!data || typeof data !== "object") {
    throw new Error(
      "TMDB returned an invalid response structure."
    );
  }

  if (!Array.isArray(data.results)) {
    throw new Error(
      "TMDB returned an invalid results list."
    );
  
  }
  return data.results;
}

/**
 * Mencari serial TV berdasarkan judul.
 */
export async function searchTMDBTVSeries(
  search: string
): Promise<TMDBTVSeries[]> {
  const normalizedSearch = search.trim();

  if (!normalizedSearch) {
    return [];
  }

  const data = await tmdbRequest<TMDBSearchResponse<TMDBTVSeries>>(
    "/search/tv",
    {
      query: normalizedSearch,
      include_adult: false,
      language: "en-US",
      page: 1,
    }
  );

  if (!data || typeof data !== "object") {
    throw new Error(
      "TMDB returned an invalid response structure."
    );
  }

  if (!Array.isArray(data.results)) {
    throw new Error(
      "TMDB returned an invalid results list."
    );
  }

  return data.results;
}