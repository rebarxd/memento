export const instant = false;

import { getMediaEntries } from "@/lib/media/queries";

export default async function MediaDataCheckPage() {
  const mediaEntries = await getMediaEntries();

  return (
    <main className="min-h-screen bg-[#111111] p-8 text-[#F1EDE5]">
      <h1 className="mb-4 text-2xl font-semibold">
        Media Data Layer Check
      </h1>

      <p className="mb-6 text-[#A49D93]">
        Successfully fetched {mediaEntries.length} media entries.
      </p>

      {mediaEntries.length === 0 ? (
        <p className="text-[#B49A79]">
          Database is connected, but no media entries exist yet.
        </p>
      ) : (
        <ul className="space-y-3">
          {mediaEntries.map((media) => (
            <li key={media.id} className="rounded-lg bg-[#1B1B1B] p-4">
              <p className="font-medium">{media.title}</p>
              <p className="text-sm text-[#A49D93]">
                {media.media_type} · {media.status}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}