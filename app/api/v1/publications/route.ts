import { getPublications } from "@/modules/publications/server";
import { ok } from "@/shared/http/response";

export async function GET() {
  return ok(await getPublications());
}
