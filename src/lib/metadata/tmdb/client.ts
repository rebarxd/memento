
const TMDB_API_URL = "https://api.themoviedb.org/3";
const API_TIMEOUT_MS = 10_000;

export async function tmdbRequest<T>(
  endpoint: string,
  params: Record<string, string | number | boolean> = {}
): Promise<T> {
  const token = process.env.TMDB_API_READ_ACCESS_TOKEN;

  if (!token) {
    throw new Error("TMDB API Read Access Token is missing.");
  }

  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    searchParams.set(key, String(value));
  });

  const queryString = searchParams.toString();

  const url = queryString
    ? `${TMDB_API_URL}${endpoint}?${queryString}`
    : `${TMDB_API_URL}${endpoint}`;

  let response: Response;

  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
      next: {
        revalidate: 3600,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new Error("TMDB request timed out after 10 seconds.");
    }

    throw new Error("TMDB network request failed.");
  }

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status}`);
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new Error("TMDB returned an invalid JSON response.");
  }
}
