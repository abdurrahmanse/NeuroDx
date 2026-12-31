import "server-only";
import { cacheLife } from "next/cache";
import { noteRepository } from "../data/note.repository";

export async function getNotes() {
  "use cache";
  cacheLife("hours");
  return (await noteRepository.findAll()).sort((a, b) => b.date.localeCompare(a.date));
}
