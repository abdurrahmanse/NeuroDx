import media from "@/content/media.json";

export type MediaKey = keyof typeof media;

/** Every image with its source and licence, for the credits. */
export const listMedia = () => Object.entries(media).map(([key, item]) => ({ key, ...item }));

/** Looks up a licensed site image by key. */
export function getMedia(key: string) {
  const item = media[key as MediaKey];
  if (!item) throw new Error(`Unknown media key: ${key}`);
  return item;
}
