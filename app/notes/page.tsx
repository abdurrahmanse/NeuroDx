import { pages } from "@/content/pages";
import { NoteList } from "@/modules/notes";
import { getNotes } from "@/modules/notes/server";
import { pageMetadata } from "@/shared/lib/seo";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const metadata = pageMetadata("Notes", pages.notes.description, "/notes");

export default async function NotesPage() {
  return (
    <>
      <PageHero {...pages.notes} />
      <Section eyebrow="Reading" title="From our notebook">
        <NoteList notes={await getNotes()} />
      </Section>
    </>
  );
}
