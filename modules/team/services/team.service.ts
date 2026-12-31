import "server-only";
import { cacheLife } from "next/cache";
import { memberRepository } from "../data/member.repository";

export async function getMembers() {
  "use cache";
  cacheLife("hours");
  return memberRepository.findAll();
}
