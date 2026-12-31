/** Every failed request reaches the UI as this one type. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly code = "unknown",
    readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ErrorBody = { error?: { code?: string; message?: string } };

export function toApiError(status: number | undefined, body: unknown) {
  const error = (body as ErrorBody | undefined)?.error;
  if (error?.message) return new ApiError(error.message, error.code, status);
  if (status === undefined) return new ApiError("Network problem. Please try again.", "network");
  return new ApiError("The request could not be completed.", "http", status);
}
