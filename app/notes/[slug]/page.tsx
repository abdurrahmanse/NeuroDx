import "katex/dist/katex.min.css";
import { notFound } from "next/navigation";
import { Pager } from "@/shared/ui/creative/pager";
import { NoteHeader } from "@/modules/notes";
import { getNote, getNotes } from "@/modules/notes/server";
import { pageMetadata } from "@/shared/lib/seo";

export async function generateStaticParams() {
  return (await getNotes()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">) {
  const note = await getNote((await params).slug);
  return note ? pageMetadata(note.title, note.summary, `/notes/${note.slug}`) : {};
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const note = await getNote((await params).slug);
  if (!note) notFound();
  const notes = await getNotes();
  const index = notes.findIndex((n) => n.slug === note.slug);
  const neighbour = (step: number) => {
    const other = notes[(index + step + notes.length) % notes.length];
    return { href: `/notes/${other.slug}`, title: other.title, icon: "note" };
  };
  const { default: Content } = await import(`@/content/notes/${note.slug}.mdx`);
  return (
    <>
      <article className="mx-auto w-full max-w-2xl px-5 py-16 sm:py-24">
        <NoteHeader note={note} />
        <div className="prose max-w-none rounded-2xl bg-card p-6 surface sm:p-10">
          <Content />
        </div>
      </article>
      <Pager previous={neighbour(-1)} next={neighbour(1)} />
    </>
  );
}
