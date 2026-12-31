import type { Metadata } from "next";

/** Title, description, canonical address and share card for one page. */
export const pageMetadata = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  // Naming openGraph here replaces the root's, so the share image is repeated.
  openGraph: { title, description, url: path, images: ["/opengraph-image"] },
});
