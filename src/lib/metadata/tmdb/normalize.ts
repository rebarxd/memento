import type { ExternalMediaMetadata } from "../types";
import type { TMDBMovie, TMDBTVSeries } from "./types";
import { cleanSynopsis } from "../clean-synopsis";

// TMDB Movie genre IDs.
const MOVIE_GENRES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

// TMDB TV genre IDs.
const TV_GENRES: Record<number, string> = {
  10759: "Action & Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  10762: "Kids",
  9648: "Mystery",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
  37: "Western",
};

const TMDB_IMAGE_URL = "https://image.tmdb.org/t/p/w500";

function getReleaseYear(date: string): number | null {
  const year = Number(date.slice(0, 4));

  return /^\d{4}$/.test(date.slice(0, 4)) ? year : null;
}

function getAlternativeTitle(
  originalTitle: string,
  title: string
): string | null {
  return originalTitle && originalTitle !== title
    ? originalTitle
    : null;
}

/**
 * Mengubah metadata TMDB Movie menjadi format Memento.
 */
export function normalizeTMDBMovie(
  movie: TMDBMovie
): ExternalMediaMetadata {
  return {
    externalId: String(movie.id),
    externalSource: "tmdb",

    title: movie.title,
    alternativeTitle: getAlternativeTitle(
      movie.original_title,
      movie.title
    ),

    mediaType: "movie",

    synopsis: cleanSynopsis(movie.overview),
    coverUrl: movie.poster_path
      ? `${TMDB_IMAGE_URL}${movie.poster_path}`
      : null,

    releaseYear: getReleaseYear(movie.release_date),
    genres: movie.genre_ids
      .map((id) => MOVIE_GENRES[id])
      .filter((genre): genre is string => Boolean(genre)),
  };
}

/**
 * Mengubah metadata TMDB TV Series menjadi format Memento.
 */
export function normalizeTMDBTVSeries(
  series: TMDBTVSeries
): ExternalMediaMetadata {
  return {
    externalId: String(series.id),
    externalSource: "tmdb",

    title: series.name,
    alternativeTitle: getAlternativeTitle(
      series.original_name,
      series.name
    ),

    mediaType: "series",

    synopsis: cleanSynopsis(series.overview),
    coverUrl: series.poster_path
      ? `${TMDB_IMAGE_URL}${series.poster_path}`
      : null,

    releaseYear: getReleaseYear(series.first_air_date),
    genres: series.genre_ids
      .map((id) => TV_GENRES[id])
      .filter((genre): genre is string => Boolean(genre)),
  };
}