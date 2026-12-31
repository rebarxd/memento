/**
 * Membersihkan HTML dari synopsis metadata eksternal.
 * Mengubah elemen pemisah menjadi newline dan menghapus tag lainnya.
 */
export function cleanSynopsis(
  synopsis: string | null
): string | null {
  if (!synopsis) {
    return null;
  }

  const cleaned = synopsis
    // Ubah elemen pemisah menjadi newline.
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6])\s*>/gi, "\n")
    // Hapus seluruh tag HTML.
    .replace(/<[^>]*>/g, "")
    // Decode beberapa HTML entities umum.
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    // Rapikan whitespace.
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return cleaned || null;
}