import "katex/dist/katex.min.css";
import { notFound } from "next/navigation";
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
  const { default: Content } = await import(`@/content/notes/${note.slug}.mdx`);
  return (
    <article className="mx-auto w-full max-w-2xl px-5 py-16 sm:py-24">
      <NoteHeader note={note} />
      <div className="prose max-w-none">
        <Content />
      </div>
    </article>
  );
}
