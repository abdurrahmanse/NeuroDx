import "server-only";
import { cacheLife } from "next/cache";
import { proposalRepository } from "../data/proposal.repository";

export async function getProposals() {
  "use cache";
  cacheLife("hours");
  return proposalRepository.findAll();
}
