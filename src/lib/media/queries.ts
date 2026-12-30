
import { createClient } from "@/lib/supabase/server";
import type { MediaEntry, MediaType } from "./types";

/**
 * Mengambil seluruh koleksi media.
 * Data diurutkan berdasarkan waktu penambahan terbaru.
 */
export async function getMediaEntries(): Promise<MediaEntry[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("media_entries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch media entries: ${error.message}`);
  }

  return (data ?? []) as MediaEntry[];
}

/**
 * Mengambil koleksi berdasarkan jenis media.
 */
export async function getMediaEntriesByType(
  mediaType: MediaType
): Promise<MediaEntry[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("media_entries")
    .select("*")
    .eq("media_type", mediaType)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch ${mediaType}: ${error.message}`);
  }

  return (data ?? []) as MediaEntry[];
}

/**
 * Mengambil satu media berdasarkan ID.
 */
export async function getMediaEntryById(
  id: string
): Promise<MediaEntry | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("media_entries")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch media entry: ${error.message}`);
  }

  return data as MediaEntry | null;
}
