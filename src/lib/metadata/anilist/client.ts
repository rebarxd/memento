
const ANILIST_API_URL = "https://graphql.anilist.co";

type AniListResponse<T> = {
  data?: T;
  errors?: {
    message: string;
  }[];
};

export async function anilistRequest<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  const response = await fetch(ANILIST_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error(`AniList API error: ${response.status}`);
  }

  const result: AniListResponse<T> = await response.json();

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  if (!result.data) {
    throw new Error("AniList returned no data.");
  }

  return result.data;
}
