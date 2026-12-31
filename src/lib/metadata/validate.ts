import type { ExternalMediaMetadata } from "./types";

export function isValidExternalMediaMetadata(
  media: ExternalMediaMetadata
): boolean {
  // External ID tidak boleh kosong.
  if (!media.externalId.trim()) {
    return false;
  }

  // Title tidak boleh kosong.
  if (!media.title.trim()) {
    return false;
  }

  // External source harus dikenali.
  if (
    media.externalSource !== "anilist" &&
    media.externalSource !== "tmdb"
  ) {
    return false;
  }

  // Cover URL boleh null, tetapi jika ada harus valid.
  if (media.coverUrl !== null) {
    try {
      const url = new URL(media.coverUrl);

      if (url.protocol !== "https:" && url.protocol !== "http:") {
        return false;
      }
    } catch {
      return false;
    }
  }

  // Release year boleh null, tetapi jika ada harus berupa tahun valid.
  if (
    media.releaseYear !== null &&
    (!Number.isInteger(media.releaseYear) ||
      media.releaseYear < 1800 ||
      media.releaseYear > 2100)
  ) {
    return false;
  }

  // Genres harus berupa array string yang tidak kosong.
  if (
    !Array.isArray(media.genres) ||
    media.genres.some(
      (genre) => typeof genre !== "string" || !genre.trim()
    )
  ) {
    return false;
  }

  return true;
}