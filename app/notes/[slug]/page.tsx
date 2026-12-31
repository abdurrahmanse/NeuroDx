import { createDetailRoute } from "@/shared/lib/detail-route";
import "katex/dist/katex.min.css";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { Pager } from "@/shared/ui/creative/pager";
import { NoteHero, NoteToc } from "@/modules/notes";
import { getNotes } from "@/modules/notes/server";

const route = createDetailRoute({
  all: getNotes,
  base: "/notes",
  slug: (note) => note.slug,
  title: (note) => note.title,
  description: (note) => note.summary,
  icon: (note) => note.icon,
});

export const { generateStaticParams, generateMetadata } = route;
// Prerendered in full; see `route.page`.
export const instant = false;

export default route.page(async ({ item: note, previous, next }) => {
  const { default: Content } = await import(`@/content/notes/${note.slug}.mdx`);
  return (
    <>
      <NoteHero
        note={note}
        trail={<Breadcrumbs trail={[{ label: "Notes", href: "/notes" }]} current={note.title} />}
      />
      <Container className="grid grid-cols-1 items-start gap-8 py-10 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24">
          <NoteToc target="note-body" />
        </aside>
        <article
          id="note-body"
          className="prose-steps prose max-w-none rounded-3xl bg-card p-6 surface sm:p-10"
        >
          <Content />
        </article>
      </Container>
      <Pager previous={previous} next={next} />
    </>
  );
});
