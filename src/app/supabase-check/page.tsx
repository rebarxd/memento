
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SupabaseCheckPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function testConnection() {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("media_entries")
        .select("id")
        .limit(1);

      if (error) {
        throw error;
      }

      setResult(
        `Connection successful! Query returned ${data.length} row(s).`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-md space-y-6 rounded-xl border border-border bg-card p-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Memento / Diagnostics
          </p>

          <h1 className="font-heading text-3xl">
            Supabase Connection
          </h1>

          <p className="text-sm text-muted-foreground">
            Test the connection between Next.js and Supabase.
          </p>
        </div>

        <button
          onClick={testConnection}
          disabled={loading}
          className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test Connection"}
        </button>

        {result && (
          <div className="rounded-md border border-green-800 bg-green-950/30 p-4 text-sm text-green-400">
            {result}
          </div>
        )}

        {error && (
          <div className="rounded-md border border-red-800 bg-red-950/30 p-4 text-sm text-red-400">
            Connection failed: {error}
          </div>
        )}
      </div>
    </main>
  );
}
