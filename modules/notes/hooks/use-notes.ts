"use client";

import { createResourceHooks } from "@/shared/api/resource-hooks";
import { noteApi } from "../api/note.api";

export const { useList: useNotes, useItem: useNote } = createResourceHooks("notes", noteApi);
