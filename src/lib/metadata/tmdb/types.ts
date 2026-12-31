export type TMDBMediaType = "movie" | "tv";

export type TMDBGenre = {
  id: number;
  name: string;
};

export type TMDBMovie = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  genre_ids: number[];
  original_language: string;
  popularity: number;
  vote_average: number;
  vote_count: number;
};

export type TMDBTVSeries = {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  original_language: string;
  popularity: number;
  vote_average: number;
  vote_count: number;
};

export type TMDBSearchResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};