import "server-only";
import matter from "gray-matter";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import readingTime from "reading-time";
import { noteSchema, type Note } from "../domain/note.schema";

export interface NoteRepository {
  findAll(): Promise<Note[]>;
}

const directory = () => path.join(process.cwd(), "content/notes");

const mdxRepository: NoteRepository = {
  findAll: async () => {
    const files = (await readdir(directory())).filter((file) => file.endsWith(".mdx"));
    return Promise.all(
      files.map(async (file) => {
        const { data, content } = matter(await readFile(path.join(directory(), file), "utf8"));
        const slug = file.replace(/\.mdx$/, "");
        return noteSchema.parse({ ...data, slug, readingTime: readingTime(content).text });
      }),
    );
  },
};

export const noteRepository: NoteRepository = mdxRepository;
