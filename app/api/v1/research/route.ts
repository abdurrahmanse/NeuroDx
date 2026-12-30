import { getAreas } from "@/modules/research/server";
import { ok } from "@/shared/http/response";

export async function GET() {
  return ok(await getAreas());
}
