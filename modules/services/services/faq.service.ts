import "server-only";
import { cacheLife } from "next/cache";
import { faqRepository } from "../data/faq.repository";

export async function getFaqs() {
  "use cache";
  cacheLife("hours");
  return faqRepository.findAll();
}
