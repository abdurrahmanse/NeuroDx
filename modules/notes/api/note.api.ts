import { createResourceApi } from "@/shared/api/resource-api";
import { noteSchema, type Note } from "../domain/note.schema";

export const noteApi = createResourceApi<Note>("notes", noteSchema);
