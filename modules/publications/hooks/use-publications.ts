"use client";

import { createResourceHooks } from "@/shared/api/resource-hooks";
import { publicationApi } from "../api/publication.api";

export const { useList: usePublications, useItem: usePublication } = createResourceHooks(
  "publications",
  publicationApi,
);
