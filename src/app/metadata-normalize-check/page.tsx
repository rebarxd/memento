import { searchAniList } from "@/lib/metadata/anilist/queries";
import { normalizeAniListMedia } from "@/lib/metadata/anilist/normalize";

export const instant = false;

export default async function MetadataNormalizeCheckPage() {
  const [animeResults, mangaResults] = await Promise.all([
    searchAniList("Frieren", "ANIME"),
    searchAniList("To Be an Actor", "MANGA"),
  ]);

  const normalizedAnime = animeResults.map(normalizeAniListMedia);
  const normalizedManga = mangaResults.map(normalizeAniListMedia);

  return (
    <main className="space-y-8 p-8">
      <h1 className="text-2xl font-bold">
        Metadata Normalization Check
      </h1>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Anime</h2>
        <pre className="overflow-auto rounded-lg bg-neutral-900 p-4 text-sm">
          {JSON.stringify(normalizedAnime, null, 2)}
        </pre>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Manga / Manhwa</h2>
        <pre className="overflow-auto rounded-lg bg-neutral-900 p-4 text-sm">
          {JSON.stringify(normalizedManga, null, 2)}
        </pre>
      </section>
    </main>
  );
}