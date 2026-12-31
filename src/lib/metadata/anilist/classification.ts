import type { AniListMedia } from "./types";

export type AniListCategory =
  | "anime"
  | "manga"
  | "manhwa"
  | "manhua"
  | "unknown";

export function classifyAniListMedia(
  media: AniListMedia
): AniListCategory {
  if (media.type === "ANIME") {
    return "anime";
  }

  if (media.type === "MANGA") {
    switch (media.countryOfOrigin) {
      case "JP":
        return "manga";

      case "KR":
        return "manhwa";

      case "CN":
        return "manhua";

      default:
        return "unknown";
    }
  }

  return "unknown";
}