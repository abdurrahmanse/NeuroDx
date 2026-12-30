import "server-only";
import { teamMembers } from "@/content/team";
import { memberSchema, type Member } from "../domain/member.schema";

/** Data-source contract. To use a backend, write another implementation and export it below. */
export interface MemberRepository {
  findAll(): Promise<Member[]>;
}

const staticRepository: MemberRepository = {
  findAll: async () => memberSchema.array().parse(teamMembers),
};

export const memberRepository: MemberRepository = staticRepository;
