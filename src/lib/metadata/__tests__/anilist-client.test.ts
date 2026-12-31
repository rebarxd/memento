
import { afterEach, describe, expect, it, vi } from "vitest";
import { anilistRequest } from "../anilist/client";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("anilistRequest", () => {
  it("returns data when the request succeeds", async () => {
    const mockData = { Page: { media: [] } };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ data: mockData }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
      )
    );

    await expect(anilistRequest("query Test { Page { media { id } }" ))
      .resolves.toEqual(mockData);
  });

  it("throws an error when the API returns an HTTP error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Server error", { status: 500 })
      )
    );

    await expect(anilistRequest("query Test"))
      .rejects.toThrow("AniList API error: 500");
  });

  it("throws an error when the network request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network unavailable"))
    );

    await expect(anilistRequest("query Test"))
      .rejects.toThrow("AniList network request failed.");
  });

  it("throws a timeout error when the request times out", async () => {
    const timeoutError = new Error("Request timed out");
    timeoutError.name = "TimeoutError";

    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(timeoutError)
    );

    await expect(anilistRequest("query Test"))
      .rejects.toThrow("AniList request timed out after 10 seconds.");
  });

  it("throws a GraphQL error when the response contains errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            errors: [{ message: "Invalid GraphQL query" }],
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }
        )
      )
    );

    await expect(anilistRequest("query Test"))
      .rejects.toThrow("Invalid GraphQL query");
  });

  it("throws an error when the response contains no data", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({}), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
      )
    );

    await expect(anilistRequest("query Test"))
      .rejects.toThrow("AniList returned no data.");
  });

  it("sends an abort signal with a 10-second timeout", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ data: { Page: { media: [] } } }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
        })
    );

    vi.stubGlobal("fetch", fetchMock);

    await anilistRequest("query Test");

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

    await expect(anilistRequest("query Test"))
        .rejects.toThrow("AniList returned an invalid JSON response.");
    });
});
