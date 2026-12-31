export const instant = false;

import { classifyAniListMedia } from "@/lib/metadata/anilist/classification";
import { searchAniList } from "@/lib/metadata/anilist/queries";

export default async function AniListCheckPage() {
  const [animeResults, mangaResults] = await Promise.all([
    searchAniList("Frieren", "ANIME"),
    searchAniList("Be the actor", "MANGA"),
  ]);

  return (
    <main className="min-h-screen bg-[#111111] p-8 text-[#F1EDE5]">
      <h1 className="mb-2 text-2xl font-semibold">
        AniList API Check
      </h1>

      <p className="mb-8 text-[#A49D93]">
        Successfully connected to AniList API.
      </p>

      <section className="mb-10">
        <h2 className="mb-4 text-xl">Anime Results: {animeResults.length}</h2>

        <div className="space-y-4">
          {animeResults.map((media) => (
            <article
              key={media.id}
              className="flex gap-4 rounded-lg bg-[#1B1B1B] p-4"
            >
              {media.coverImage.large && (
                <img
                  src={media.coverImage.large}
                  alt={media.title.romaji ?? "Anime cover"}
                  className="w-24 rounded object-cover"
                />
              )}

              <div>
                <h3 className="font-semibold">
                  {media.title.english ?? media.title.romaji}
                </h3>
                <p className="text-sm text-[#A49D93]">
                  {media.format} · {media.startDate.year ?? "Unknown year"}
                </p>
                <p className="mt-2 text-sm text-[#A49D93]">
                  Category: {classifyAniListMedia(media)}
                </p>
                <p className="text-sm text-[#A49D93]">
                  Country: {media.countryOfOrigin ?? "Unknown"}
                </p>
                <p className="mt-2 text-sm">
                  {media.genres.join(", ")}
                </p>
                <p className="mt-2 text-sm text-[#A49D93]">
                  AniList ID: {media.id}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl">Manga Results: {mangaResults.length}</h2>

        <div className="space-y-4">
          {mangaResults.map((media) => (
            <article
              key={media.id}
              className="flex gap-4 rounded-lg bg-[#1B1B1B] p-4"
            >
              {media.coverImage.large && (
                <img
                  src={media.coverImage.large}
                  alt={media.title.romaji ?? "Manga cover"}
                  className="w-24 rounded object-cover"
                />
              )}

              <div>
                <h3 className="font-semibold">
                  {media.title.english ?? media.title.romaji}
                </h3>
                <p className="text-sm text-[#A49D93]">
                  {media.format} · {media.startDate.year ?? "Unknown year"}
                </p>
                <p className="mt-2 text-sm text-[#A49D93]">
                  Category: {classifyAniListMedia(media)}
                </p>
                <p className="text-sm text-[#A49D93]">
                  Country: {media.countryOfOrigin ?? "Unknown"}
                </p>
                <p className="mt-2 text-sm">
                  {media.genres.join(", ")}
                </p>
                <p className="mt-2 text-sm text-[#A49D93]">
                  AniList ID: {media.id}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
