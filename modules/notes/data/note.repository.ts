import "server-only";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { noteApi } from "../api/note.api";
import matter from "gray-matter";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import readingTime from "reading-time";
import { noteSchema, type Note } from "../domain/note.schema";

const directory = () => path.join(process.cwd(), "content/notes");

const local: () => Promise<Note[]> = async () => {
  const files = (await readdir(directory())).filter((file) => file.endsWith(".mdx"));
  return Promise.all(
    files.map(async (file) => {
      const { data, content } = matter(await readFile(path.join(directory(), file), "utf8"));
      const slug = file.replace(/\.mdx$/, "");
      const outline = [...content.matchAll(/^## (.+)$/gm)].map((match) => match[1]!.trim());
      return noteSchema.parse({ ...data, slug, outline, readingTime: readingTime(content).text });
    }),
  );
};

export const noteRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local,
  api: noteApi,
});
