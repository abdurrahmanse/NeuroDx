import type { ReactNode } from "react";
import { Container } from "@/shared/ui/container";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Glow } from "@/shared/ui/sections/glow";
import { TagList } from "@/shared/ui/tag-list";
import type { Note } from "../domain/note.schema";
import { NoteCover } from "./note-cover";
import { NoteMeta } from "./note-meta";

export function NoteHero({ note, trail }: { note: Note; trail: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden">
      <Glow />
      <Container className="grid grid-cols-1 items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.5fr_1fr]">
        <Reveal className="space-y-6">
          {trail}
          <h1 className="text-4xl display sm:text-6xl">{note.title}</h1>
          <p className="max-w-xl text-lg text-muted-foreground">{note.summary}</p>
          <NoteMeta note={note} />
          <TagList tags={note.tags} />
        </Reveal>
        <NoteCover note={note} />
      </Container>
    </header>
  );
}
