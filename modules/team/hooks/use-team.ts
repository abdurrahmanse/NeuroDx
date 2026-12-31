"use client";

import { createResourceHooks } from "@/shared/api/resource-hooks";
import { memberApi } from "../api/member.api";

export const { useList: useMembers, useItem: useMember } = createResourceHooks("team", memberApi);
