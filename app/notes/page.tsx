import { contentMetadata, getContent } from "@/modules/content/server";
import { NoteShelf } from "@/modules/notes";
import { getNotes } from "@/modules/notes/server";
import { PageHero } from "@/shared/ui/sections/page-hero";
import { Section } from "@/shared/ui/sections/section";

export const generateMetadata = contentMetadata("notes", "/notes");

export default async function NotesPage() {
  const [{ notes: notesPage }, notes] = await Promise.all([getContent("pages"), getNotes()]);
  return (
    <>
      <PageHero {...notesPage} />
      <Section eyebrow="Reading" title="From our notebook">
        <NoteShelf notes={notes} />
      </Section>
    </>
  );
}
