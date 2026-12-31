import { createDetailRoute } from "@/shared/lib/detail-route";
import "katex/dist/katex.min.css";
import { Pager } from "@/shared/ui/creative/pager";
import { NoteHeader } from "@/modules/notes";
import { getNotes } from "@/modules/notes/server";

const route = createDetailRoute({
  all: getNotes,
  base: "/notes",
  slug: (note) => note.slug,
  title: (note) => note.title,
  description: (note) => note.summary,
  icon: () => "note",
});

export const { generateStaticParams, generateMetadata } = route;

export default async function NotePage(props: PageProps<"/notes/[slug]">) {
  const { item: note, previous, next } = await route.load(props);
  const { default: Content } = await import(`@/content/notes/${note.slug}.mdx`);
  return (
    <>
      <article className="mx-auto w-full max-w-2xl px-5 py-16 sm:py-24">
        <NoteHeader note={note} />
        <div className="prose max-w-none rounded-2xl bg-card p-6 surface sm:p-10">
          <Content />
        </div>
      </article>
      <Pager previous={previous} next={next} />
    </>
  );
}
