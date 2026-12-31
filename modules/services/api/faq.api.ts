import { createResourceApi } from "@/shared/api/resource-api";
import { faqSchema } from "../domain/faq.schema";

export const faqApi = createResourceApi("faqs", faqSchema);
