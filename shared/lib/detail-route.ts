import { siteConfig } from "@/content/site";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { neighbours } from "./neighbours";
import { pageMetadata } from "./seo";

type Props = { params: Promise<{ slug: string }> };

type Options<T> = {
  /** The collection, in the order previous and next should follow. */
  all: () => Promise<readonly T[]>;
  base: `/${string}`;
  slug: (item: T) => string;
  title: (item: T) => string;
  description: (item: T) => string;
  icon: (item: T) => string;
};

/** A one-line summary is too short for a search result, so say whose page it is. */
const describe = (text: string) =>
  text.length < 70 ? `${text} Part of the work of the ${siteConfig.name} research team.` : text;

/** What every `[slug]` page needs: static params, metadata and the page, handed the item and its neighbours. */
export function createDetailRoute<T>({ all, base, slug, title, description, icon }: Options<T>) {
  const find = async ({ params }: Props) => {
    const wanted = (await params).slug;
    const items = await all();
    const index = items.findIndex((item) => slug(item) === wanted);
    return { items, index, item: items[index] as T | undefined };
  };
  const link = (item: T) => ({ href: `${base}/${slug(item)}`, title: title(item), icon: icon(item) });

  const load = async (props: Props) => {
    const { item, items, index } = await find(props);
    if (!item) notFound();
    const [before, after] = neighbours(items, index);
    return { item, items, index, previous: link(before), next: link(after) };
  };

  return {
    generateStaticParams: async () => (await all()).map((item) => ({ slug: slug(item) })),
    generateMetadata: async (props: Props) => {
      const { item } = await find(props);
      return item ? pageMetadata(title(item), describe(description(item)), `${base}/${slug(item)}`) : {};
    },
    load,
    /**
     * The page itself. `params` is read here and nowhere else. A page using this
     * also exports `instant = false`: every address is built ahead of time, and
     * the whole content belongs in the HTML, not behind a loading placeholder.
     */
    page: (view: (data: Awaited<ReturnType<typeof load>>) => ReactNode | Promise<ReactNode>) =>
      async function DetailPage(props: Props) {
        return view(await load(props));
      },
  };
}
