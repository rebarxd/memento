
import { createClient } from "@/lib/supabase/server";

export const instant = false;
export default async function SupabaseServerCheckPage() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("media_entries")
    .select("id", { count: "exact", head: true });

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-md space-y-6 rounded-xl border border-border bg-card p-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Memento / Diagnostics
          </p>

          <h1 className="font-heading text-3xl">
            Server Connection
          </h1>

          <p className="text-sm text-muted-foreground">
            Testing Supabase connection from a Next.js Server Component.
          </p>
        </div>

        {error ? (
          <div className="rounded-md border border-red-800 bg-red-950/30 p-4 text-sm text-red-400">
            Connection failed: {error.message}
          </div>
        ) : (
          <div className="rounded-md border border-green-800 bg-green-950/30 p-4 text-sm text-green-400">
            Server connection successful!
            <br />
            Total media entries: {count ?? 0}
          </div>
        )}
      </div>
    </main>
  );
}
