import { searchMediaMetadata } from "@/lib/metadata/search";
import type { MediaType } from "@/lib/media/types";

export const instant = false;

const testCases: {
  query: string;
  mediaType: MediaType;
}[] = [
  { query: "Frieren", mediaType: "anime" },
  { query: "Berserk", mediaType: "manga" },
  { query: "To Be an Actor", mediaType: "manhwa" },
  { query: "Inception", mediaType: "movie" },
  { query: "Breaking Bad", mediaType: "series" },
];

export default async function UnifiedSearchCheckPage() {
  const results = await Promise.all(
    testCases.map(async ({ query, mediaType }) => ({
      query,
      mediaType,
      results: await searchMediaMetadata(query, mediaType),
    }))
  );

  return (
    <main className="space-y-8 p-8">
      <h1 className="text-2xl font-bold">
        Unified Metadata Search Check
      </h1>

      {results.map((test) => (
        <section key={test.mediaType} className="space-y-3">
          <h2 className="text-xl font-semibold">
            {test.query} ({test.mediaType})
          </h2>

          <p>Results: {test.results.length}</p>

          <pre className="overflow-auto rounded-lg bg-neutral-900 p-4 text-sm">
            {JSON.stringify(test.results, null, 2)}
          </pre>
        </section>
      ))}
    </main>
  );
}