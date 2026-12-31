import { notFound } from "next/navigation";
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

/** What every `[slug]` page needs: static params, metadata, the item and its neighbours. */
export function createDetailRoute<T>({ all, base, slug, title, description, icon }: Options<T>) {
  const find = async ({ params }: Props) => {
    const wanted = (await params).slug;
    const items = await all();
    const index = items.findIndex((item) => slug(item) === wanted);
    return { items, index, item: items[index] as T | undefined };
  };
  const link = (item: T) => ({ href: `${base}/${slug(item)}`, title: title(item), icon: icon(item) });

  return {
    generateStaticParams: async () => (await all()).map((item) => ({ slug: slug(item) })),
    generateMetadata: async (props: Props) => {
      const { item } = await find(props);
      return item ? pageMetadata(title(item), description(item), `${base}/${slug(item)}`) : {};
    },
    load: async (props: Props) => {
      const { item, items, index } = await find(props);
      if (!item) notFound();
      const [previous, next] = neighbours(items, index).map(link);
      return { item, items, index, previous, next };
    },
  };
}
