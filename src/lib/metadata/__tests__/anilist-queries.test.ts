
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../anilist/client", () => ({
  anilistRequest: vi.fn(),
}));

import { anilistRequest } from "../anilist/client";
import { searchAniList } from "../anilist/queries";

const mockedAniListRequest = vi.mocked(anilistRequest);

describe("searchAniList response validation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("throws when Page is missing", async () => {
    mockedAniListRequest.mockResolvedValueOnce({} as never);

    await expect(
      searchAniList("Naruto", "ANIME")
    ).rejects.toThrow(
      "AniList returned an invalid response structure."
    );
  });

  it("throws when media is missing", async () => {
    mockedAniListRequest.mockResolvedValueOnce({
      Page: {},
    } as never);

    await expect(
      searchAniList("Naruto", "ANIME")
    ).rejects.toThrow(
      "AniList returned an invalid media list."
    );
  });

  it("throws when media is not an array", async () => {
    mockedAniListRequest.mockResolvedValueOnce({
      Page: {
        media: "invalid",
      },
    } as never);

    await expect(
      searchAniList("Naruto", "ANIME")
    ).rejects.toThrow(
      "AniList returned an invalid media list."
    );
  });

  it("does not call API for an empty query", async () => {
    await expect(
      searchAniList("   ", "ANIME")
    ).resolves.toEqual([]);

    expect(mockedAniListRequest).not.toHaveBeenCalled();
  });
});
