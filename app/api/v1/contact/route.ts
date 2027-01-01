import { contactSchema } from "@/modules/contact";
import { submitContactMessage } from "@/modules/contact/server";
import { AppError } from "@/shared/server/errors";
import { ok } from "@/shared/server/response";
import { routeHandler } from "@/shared/server/route-handler";

export const POST = routeHandler(async (request) => {
  // Another site cannot send this type without asking first, which is never granted.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    throw new AppError("invalid_input", "Please send the form as JSON.", 415);
  }

  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) throw new AppError("invalid_input", "Please check the form fields.");

  const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  await submitContactMessage(parsed.data, client);
  return ok({ sent: true });
});
