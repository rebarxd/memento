
import { anilistRequest } from "./client";
import type {
  AniListSearchResponse,
  AniListMedia,
} from "./types";

const SEARCH_MEDIA_QUERY = `
  query SearchMedia($search: String!, $type: MediaType!) {
    Page(page: 1, perPage: 10) {
      media(search: $search, type: $type, sort: SEARCH_MATCH) {
        id
        idMal
        type
        format
        countryOfOrigin
        title {
          romaji
          english
          native
        }
        synonyms
        description(asHtml: false)
        coverImage {
          extraLarge
          large
        }
        startDate {
          year
          month
          day
        }
        genres
        averageScore
        episodes
        chapters
        volumes
        status
        siteUrl
      }
    }
  }
`;

export async function searchAniList(
  search: string,
  type: "ANIME" | "MANGA"
): Promise<AniListMedia[]> {
  const normalizedSearch = search.trim();

  if (!normalizedSearch) {
    return [];
  }

  const data = await anilistRequest<AniListSearchResponse>(
    SEARCH_MEDIA_QUERY,
    {
      search: normalizedSearch,
      type,
    }
  );
  
  if (!data || typeof data !== "object" || !("Page" in data)) {
    throw new Error(
      "AniList returned an invalid response structure."
    );
  }

  if (!data.Page || !Array.isArray(data.Page.media)) {
    throw new Error(
      "AniList returned an invalid media list."
    );
  }

  const relevantResults = filterRelevantResults(
    data.Page.media,
    normalizedSearch
  );

  return filterByFormat(relevantResults, type);
}


function normalizeTitle(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function matchesTitle(title: string, search: string): boolean {
  const normalizedTitle = normalizeTitle(title);
  const normalizedSearch = normalizeTitle(search);

  return (
    normalizedTitle === normalizedSearch ||
    ` ${normalizedTitle} `.includes(` ${normalizedSearch} `)
  );
}

function filterRelevantResults(
  results: AniListMedia[],
  search: string
): AniListMedia[] {
  return results.filter((media) => {
    const mainTitles = [
      media.title.romaji,
      media.title.english,
      media.title.native,
    ];

    const synonymTitles = media.synonyms;

    const matchesMainTitle = mainTitles.some(
      (title) => title && matchesTitle(title, search)
    );

    const matchesSynonym = synonymTitles.some(
      (title) => matchesTitle(title, search)
    );

    return matchesMainTitle || matchesSynonym;
  });
}

function filterByFormat(
  results: AniListMedia[],
  type: "ANIME" | "MANGA"
): AniListMedia[] {
  const allowedFormats =
    type === "ANIME"
      ? ["TV", "TV_SHORT", "MOVIE", "SPECIAL", "OVA", "ONA"]
      : ["MANGA", "ONE_SHOT"];

  return results.filter(
    (media) =>
      media.format !== null &&
      allowedFormats.includes(media.format)
  );
}