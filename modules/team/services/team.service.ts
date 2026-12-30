import "server-only";
import { cacheLife } from "next/cache";
import { memberRepository } from "../data/member.repository";

export async function getMembers() {
  "use cache";
  cacheLife("hours");
  return memberRepository.findAll();
}

export async function getMember(slug: string) {
  return (await getMembers()).find((member) => member.slug === slug);
}
