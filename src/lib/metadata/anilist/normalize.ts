import type { ExternalMediaMetadata } from "../types";
import type { AniListMedia } from "./types";
import { classifyAniListMedia } from "./classification";
import { cleanSynopsis } from "../clean-synopsis";

export function normalizeAniListMedia(
  media: AniListMedia
): ExternalMediaMetadata {
  const title =
    media.title.english ??
    media.title.romaji ??
    media.title.native ??
    "Untitled";

  const alternativeTitle =
    [
      media.title.romaji,
      media.title.native,
      media.title.english,
    ].find((candidate) => candidate && candidate !== title) ?? null;

  const category = classifyAniListMedia(media);

  return {
    externalId: String(media.id),
    externalSource: "anilist",

    title,
    alternativeTitle,

    mediaType: category === "unknown" ? null : category,

    synopsis: cleanSynopsis(media.description),
    coverUrl:
      media.coverImage.extraLarge ??
      media.coverImage.large,

    releaseYear: media.startDate.year,
    genres: media.genres,
  };
}