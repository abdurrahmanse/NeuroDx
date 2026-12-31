"use client";

import { createResourceHooks } from "@/shared/api/resource-hooks";
import { serviceApi } from "../api/service.api";

export const { useList: useServices, useItem: useService } = createResourceHooks("services", serviceApi);
