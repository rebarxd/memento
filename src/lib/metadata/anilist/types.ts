
export type AniListMediaFormat =
  | "TV"
  | "TV_SHORT"
  | "MOVIE"
  | "SPECIAL"
  | "OVA"
  | "ONA"
  | "MUSIC"
  | "MANGA"
  | "NOVEL"
  | "ONE_SHOT";

export type AniListMedia = {
  id: number;
  idMal: number | null;
  type: "ANIME" | "MANGA";
  countryOfOrigin: string | null;
  format: AniListMediaFormat | null;
  title: {
    romaji: string | null;
    english: string | null;
    native: string | null;
  };
  synonyms: string[];
  description: string | null;
  coverImage: {
    extraLarge: string | null;
    large: string | null;
  };
  startDate: {
    year: number | null;
    month: number | null;
    day: number | null;
  };
  genres: string[];
  averageScore: number | null;
  episodes: number | null;
  chapters: number | null;
  volumes: number | null;
  status: string | null;
  siteUrl: string;
};

export type AniListSearchResponse = {
  Page: {
    media: AniListMedia[];
  };
};

