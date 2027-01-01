import media from "@/content/media.json";

export type MediaKey = keyof typeof media;

/** Looks up a licensed site image by key. */
export function getMedia(key: string) {
  // The key comes from content, so it may not exist.
  const item = (media as Partial<typeof media>)[key as MediaKey];
  if (!item) throw new Error(`Unknown media key: ${key}`);
  return item;
}
