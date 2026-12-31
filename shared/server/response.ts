/** Every API response is either `{ data }` or `{ error: { code, message } }`. */
export const ok = <T>(data: T, status = 200) => Response.json({ data }, { status });

export const fail = (code: string, message: string, status: number) =>
  Response.json({ error: { code, message } }, { status });
