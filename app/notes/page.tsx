import { pages } from "@/content/pages";
import { NoteList } from "@/modules/notes";
import { getNotes } from "@/modules/notes/server";
import { PageHeader } from "@/shared/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { Section } from "@/shared/ui/section";

export const metadata = pageMetadata("Notes", pages.notes.description, "/notes");

export default async function NotesPage() {
  return (
    <>
      <PageHeader {...pages.notes} />
      <Section eyebrow="Reading" title="From our notebook">
        <NoteList notes={await getNotes()} />
      </Section>
    </>
  );
}
