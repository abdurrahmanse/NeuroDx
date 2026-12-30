import media from "@/content/media.json";

export type MediaKey = keyof typeof media;

/** Looks up a licensed site image by key. */
export function getMedia(key: string) {
  const item = media[key as MediaKey];
  if (!item) throw new Error(`Unknown media key: ${key}`);
  return item;
}
