
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../tmdb/client", () => ({
  tmdbRequest: vi.fn(),
}));

import { tmdbRequest } from "../tmdb/client";
import {
  searchTMDBMovies,
  searchTMDBTVSeries,
} from "../tmdb/queries";

const mockedTMDBRequest = vi.mocked(tmdbRequest);

describe("TMDB query response validation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("throws when results is missing", async () => {
    mockedTMDBRequest.mockResolvedValueOnce({} as never);

    await expect(
      searchTMDBMovies("Inception")
    ).rejects.toThrow(
        "TMDB returned an invalid results list."
    );
  });

  it("throws when results is null", async () => {
    mockedTMDBRequest.mockResolvedValueOnce({
      results: null,
    } as never);

    await expect(
      searchTMDBMovies("Inception")
    ).rejects.toThrow(
        "TMDB returned an invalid results list."
    );
  });

  it("throws when results is not an array", async () => {
    mockedTMDBRequest.mockResolvedValueOnce({
      results: "invalid",
    } as never);

    await expect(
      searchTMDBMovies("Inception")
    ).rejects.toThrow(
        "TMDB returned an invalid results list."
    );
  });

  it("does not call API for an empty movie query", async () => {
    await expect(
      searchTMDBMovies("   ")
    ).resolves.toEqual([]);

    expect(mockedTMDBRequest).not.toHaveBeenCalled();
  });

  it("does not call API for an empty TV query", async () => {
    await expect(
      searchTMDBTVSeries("   ")
    ).resolves.toEqual([]);

    expect(mockedTMDBRequest).not.toHaveBeenCalled();
  });
});
