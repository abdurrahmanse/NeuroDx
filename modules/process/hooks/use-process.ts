"use client";

import { createResourceHooks } from "@/shared/api/resource-hooks";
import { stageApi } from "../api/stage.api";

export const { useList: useStages, useItem: useStage } = createResourceHooks("stages", stageApi);
