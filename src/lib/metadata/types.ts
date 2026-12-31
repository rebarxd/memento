import type { MediaType } from "@/lib/media/types";

export type MetadataSource = "anilist" | "tmdb";

export type ExternalMediaMetadata = {
  externalId: string;
  externalSource: MetadataSource;

  title: string;
  alternativeTitle: string | null;

  // Kategori internal Memento, bukan kategori dari API.
  mediaType: MediaType | null;

  synopsis: string | null;
  coverUrl: string | null;
  releaseYear: number | null;
  genres: string[];
};