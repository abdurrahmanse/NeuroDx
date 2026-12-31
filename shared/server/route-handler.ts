import "server-only";
import { AppError } from "./errors";
import { fail } from "./response";

/** Turns thrown errors into consistent responses, without leaking internals. */
export function routeHandler(handler: (request: Request) => Promise<Response>) {
  return async (request: Request) => {
    try {
      return await handler(request);
    } catch (error) {
      if (error instanceof AppError) return fail(error.code, error.message, error.status);
      console.error(error);
      return fail("internal_error", "Something went wrong.", 500);
    }
  };
}
