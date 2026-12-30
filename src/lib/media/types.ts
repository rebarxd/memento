
export type MediaType =
  | "anime"
  | "manga"
  | "manhwa"
  | "manhua"
  | "movie"
  | "series";

export type MediaStatus =
  | "plan_to_watch"
  | "plan_to_read"
  | "watching"
  | "reading"
  | "completed"
  | "on_hold"
  | "dropped";

export type ReviewStatus = "draft" | "published";

export type SuggestionStatus =
  | "pending"
  | "reviewed"
  | "added"
  | "rejected";

// Status yang valid berdasarkan jenis media.
export const MEDIA_STATUSES: Record<MediaType, MediaStatus[]> = {
  anime: [
    "plan_to_watch",
    "watching",
    "completed",
    "on_hold",
    "dropped",
  ],
  manga: [
    "plan_to_watch",
    "plan_to_read",
    "reading",
    "completed",
    "on_hold",
    "dropped",
  ],
  manhwa: [
    "plan_to_watch",
    "plan_to_read",
    "reading",
    "completed",
    "on_hold",
    "dropped",
  ],
  manhua: [
    "plan_to_watch",
    "plan_to_read",
    "reading",
    "completed",
    "on_hold",
    "dropped",
  ],
  movie: [
    "plan_to_watch",
    "watching",
    "completed",
    "on_hold",
    "dropped",
  ],
  series: [
    "plan_to_watch",
    "watching",
    "completed",
    "on_hold",
    "dropped",
  ],
};


import type { Database } from "@/lib/supabase/database.types";

type Tables = Database["public"]["Tables"];

export type MediaEntry = Omit<
  Tables["media_entries"]["Row"],
  "media_type" | "status"
> & {
  media_type: MediaType;
  status: MediaStatus;
};

export type Review = Omit<
  Tables["reviews"]["Row"],
  "status"
> & {
  status: ReviewStatus;
};

export type MediaSuggestion = Omit<
  Tables["media_suggestions"]["Row"],
  "media_type" | "status"
> & {
  media_type: MediaType;
  status: SuggestionStatus;
};

export type Genre = Tables["genres"]["Row"];

export type MediaGenre = Tables["media_genres"]["Row"];

export type ActivityLog = Tables["activity_logs"]["Row"];
