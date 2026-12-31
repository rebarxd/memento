
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tmdbRequest } from "../tmdb/client";

const originalToken = process.env.TMDB_API_READ_ACCESS_TOKEN;

beforeEach(() => {
  process.env.TMDB_API_READ_ACCESS_TOKEN = "test-token";
});

afterEach(() => {
  if (originalToken === undefined) {
    delete process.env.TMDB_API_READ_ACCESS_TOKEN;
  } else {
    process.env.TMDB_API_READ_ACCESS_TOKEN = originalToken;
  }

  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("tmdbRequest", () => {
  it("returns data when the request succeeds", async () => {
    const mockData = { results: [] };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(mockData), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
      )
    );

    await expect(tmdbRequest("/search/movie", { query: "Inception" }))
      .resolves.toEqual(mockData);
  });

  it("throws an error when the API token is missing", async () => {
    delete process.env.TMDB_API_READ_ACCESS_TOKEN;

    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(tmdbRequest("/search/movie"))
      .rejects.toThrow("TMDB API Read Access Token is missing.");

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("throws an error when the API returns an HTTP error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Server error", { status: 500 })
      )
    );

    await expect(tmdbRequest("/search/movie"))
      .rejects.toThrow("TMDB API error: 500");
  });

  it("throws an error when the network request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network unavailable"))
    );

    await expect(tmdbRequest("/search/movie"))
      .rejects.toThrow("TMDB network request failed.");
  });

  it("throws a timeout error when the request times out", async () => {
    const timeoutError = new Error("Request timed out");
    timeoutError.name = "TimeoutError";

    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(timeoutError)
    );

    await expect(tmdbRequest("/search/movie"))
      .rejects.toThrow("TMDB request timed out after 10 seconds.");
  });

  it("sends the authorization token in the request header", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ results: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    vi.stubGlobal("fetch", fetchMock);

    await tmdbRequest("/search/movie", { query: "Inception" });

    const requestOptions = fetchMock.mock.calls[0][1];

    expect(requestOptions.headers.Authorization).toBe("Bearer test-token");
  });

  it("encodes query parameters in the request URL", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ results: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    vi.stubGlobal("fetch", fetchMock);

    await tmdbRequest("/search/movie", {
      query: "Spider-Man: No Way Home",
      page: 1,
    });

    const requestUrl = fetchMock.mock.calls[0][0] as string;

    expect(requestUrl).toContain("query=Spider-Man%3A+No+Way+Home");
    expect(requestUrl).toContain("page=1");
  });

  it("sends an abort signal with a 10-second timeout", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ results: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
        })
    );

    vi.stubGlobal("fetch", fetchMock);

    await tmdbRequest("/search/movie");

    const requestOptions = fetchMock.mock.calls[0][1];

    expect(requestOptions.signal).toBeInstanceOf(AbortSignal);
    expect(requestOptions.signal.aborted).toBe(false);
    });

    it("throws a clear error when the response contains invalid JSON", async () => {
    vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue(
        new Response("not valid json", { status: 200 })
        )
    );

    await expect(tmdbRequest("/search/movie"))
        .rejects.toThrow("TMDB returned an invalid JSON response.");
    });
});
