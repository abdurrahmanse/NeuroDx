import { getMembers } from "@/modules/team/server";
import { ok } from "@/shared/http/response";

export async function GET() {
  return ok(await getMembers());
}
