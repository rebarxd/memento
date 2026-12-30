
import { createClient } from "@/lib/supabase/server";
import type { MediaEntry, MediaType, MediaStatus } from "./types";

export type CreateMediaInput = {
  title: string;
  media_type: MediaType;
  status: MediaStatus;
  alternative_title?: string | null;
  synopsis?: string | null;
  cover_url?: string | null;
  release_year?: number | null;
  external_source?: string | null;
  external_id?: string | null;
};

export type UpdateMediaInput = Partial<CreateMediaInput>;

/**
 * Menambahkan media baru.
 */
export async function createMediaEntry(
  input: CreateMediaInput
): Promise<MediaEntry> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("media_entries")
    .insert(input)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create media entry: ${error.message}`);
  }

  return data as MediaEntry;
}

/**
 * Memperbarui informasi media.
 */
export async function updateMediaEntry(
  id: string,
  input: UpdateMediaInput
): Promise<MediaEntry> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("media_entries")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update media entry: ${error.message}`);
  }

  return data as MediaEntry;
}

/**
 * Menghapus media berdasarkan ID.
 */
export async function deleteMediaEntry(id: string): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase
    .from("media_entries")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to delete media entry: ${error.message}`);
  }
}
