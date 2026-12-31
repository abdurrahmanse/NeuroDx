import "server-only";
import { faqs } from "@/content/services";
import { createRepository } from "@/shared/api/repository";
import { env } from "@/shared/config/env";
import { faqApi } from "../api/faq.api";
import { faqSchema } from "../domain/faq.schema";

export const faqRepository = createRepository({
  source: env.NEXT_PUBLIC_DATA_SOURCE,
  local: async () => faqSchema.array().parse(faqs),
  api: faqApi,
});
