"use client";

import { createResourceHooks } from "@/shared/api/resource-hooks";
import { areaApi } from "../api/research-area.api";

export const { useList: useAreas, useItem: useArea } = createResourceHooks("research", areaApi);
