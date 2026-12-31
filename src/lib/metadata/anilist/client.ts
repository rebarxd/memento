
const ANILIST_API_URL = "https://graphql.anilist.co";
const API_TIMEOUT_MS = 10_000;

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
  let response: Response;

  try {
    response = await fetch(ANILIST_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
      next: {
        revalidate: 3600,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new Error("AniList request timed out after 10 seconds.");
    }

    throw new Error("AniList network request failed.");
  }

  if (!response.ok) {
    throw new Error(`AniList API error: ${response.status}`);
  }

  let result: AniListResponse<T>;

  try {
    result = await response.json();
  } catch {
    throw new Error("AniList returned an invalid JSON response.");
  }

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  if (!result.data) {
    throw new Error("AniList returned no data.");
  }

  return result.data;
}
