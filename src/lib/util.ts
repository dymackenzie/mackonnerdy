/** Get the filename from a path, e.g. /media/journey/IMG_2448.JPG -> IMG_2448.JPG */
export function extractFileName(path: string): string {
  return path.split("/").pop() ?? path;
}

/**
 * Given a Cloudinary *video* delivery URL, derive a still poster image from the
 * first frame (so the hero shows a clean frame before/while the video loads).
 * Returns undefined for non-Cloudinary URLs (caller can fall back to its own poster).
 *
 * e.g. https://res.cloudinary.com/demo/video/upload/v123/clip.mp4
 *   -> https://res.cloudinary.com/demo/video/upload/so_0/v123/clip.jpg
 */
export function cloudinaryVideoPoster(src?: string): string | undefined {
  if (!src || !src.includes("res.cloudinary.com") || !src.includes("/video/upload/")) {
    return undefined;
  }
  return src
    .replace("/video/upload/", "/video/upload/so_0/")
    .replace(/\.(mp4|webm|mov|m3u8)(\?.*)?$/i, ".jpg$2");
}

/**
 * Lighter Cloudinary video for the hero: auto quality, 1600px wide, no audio track
 * (it plays muted). Cuts the current clip from ~57 MB to ~12 MB. Other URLs pass through.
 */
export function cloudinaryVideoSmall(src?: string): string | undefined {
  if (!src || !src.includes("res.cloudinary.com") || !src.includes("/video/upload/")) {
    return src;
  }
  return src.replace("/video/upload/", "/video/upload/q_auto,w_1600,ac_none/");
}

/**
 * Pull the 11-char video ID out of a YouTube URL (watch?v=, youtu.be/, /embed/,
 * /shorts/). Returns undefined for non-YouTube URLs.
 */
export function youtubeId(url?: string): string | undefined {
  if (!url) return undefined;
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  return m?.[1];
}

/**
 * Derive a thumbnail image URL from a YouTube link. Uses hqdefault, which always
 * exists for a valid video (unlike maxresdefault). Returns undefined if the URL
 * isn't a recognizable YouTube link.
 */
export function youtubeThumbnail(url?: string): string | undefined {
  const id = youtubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : undefined;
}

/**
 * Pull the shortcode out of an Instagram post/reel/tv URL (/p/, /reel/, /tv/).
 * Returns undefined for non-Instagram URLs. Instagram blocks thumbnail
 * hotlinking (needs an oEmbed access token), so we draw a branded thumb instead
 * of fetching the real frame — see <InstagramThumb>.
 */
export function instagramShortcode(url?: string): string | undefined {
  if (!url) return undefined;
  const m = url.match(/instagram\.com\/(?:p|reel|tv)\/([\w-]+)/);
  return m?.[1];
}
