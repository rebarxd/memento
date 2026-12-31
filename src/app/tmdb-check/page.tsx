import {
  searchTMDBMovies,
  searchTMDBTVSeries,
} from "@/lib/metadata/tmdb/queries";

import {
  normalizeTMDBMovie,
  normalizeTMDBTVSeries,
} from "@/lib/metadata/tmdb/normalize";

export const instant = false;

export default async function TMDBCheckPage() {
  const [movieResults, seriesResults] = await Promise.all([
    searchTMDBMovies("Inception"),
    searchTMDBTVSeries("Breaking Bad"),
  ]);

  const normalizedMovies = movieResults.map(normalizeTMDBMovie);
  const normalizedSeries = seriesResults.map(normalizeTMDBTVSeries);

  return (
    <main className="space-y-8 p-8">
      <h1 className="text-2xl font-bold">
        TMDB Metadata Normalization Check
      </h1>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Movies</h2>

        <pre className="overflow-auto rounded-lg bg-neutral-900 p-4 text-sm">
          {JSON.stringify(normalizedMovies, null, 2)}
        </pre>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">TV Series</h2>

        <pre className="overflow-auto rounded-lg bg-neutral-900 p-4 text-sm">
          {JSON.stringify(normalizedSeries, null, 2)}
        </pre>
      </section>
    </main>
  );
}