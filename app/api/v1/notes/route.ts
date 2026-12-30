import { getNotes } from "@/modules/notes/server";
import { ok } from "@/shared/http/response";

export async function GET() {
  return ok(await getNotes());
}
