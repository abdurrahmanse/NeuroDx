import { afterEach, describe, expect, it, vi } from "vitest";
import { createMailer } from "@/modules/contact/data/mailer";

const env = vi.hoisted((): Record<string, string | undefined> => ({}));
vi.mock("server-only", () => ({}));
vi.mock("@/shared/config/env", () => ({ env }));

const settings = {
  BREVO_API_KEY: "key",
  CONTACT_TO_EMAIL: "team@example.com",
  CONTACT_FROM_EMAIL: "site@example.com",
};
const mail = { subject: "Hello", text: "Body", replyTo: "visitor@example.com" };

afterEach(() => {
  vi.unstubAllGlobals();
  for (const key of Object.keys(env)) delete env[key];
});

describe("createMailer", () => {
  it("is off until every setting is present", () => {
    Object.assign(env, settings, { CONTACT_FROM_EMAIL: undefined });
    expect(createMailer()).toBeNull();
  });

  it("posts the message to Brevo, replying to the visitor", async () => {
    Object.assign(env, settings);
    const request = vi.fn().mockResolvedValue(new Response("{}", { status: 201 }));
    vi.stubGlobal("fetch", request);
    await createMailer()!.send(mail);
    const [url, init] = request.mock.calls[0]!;
    expect(url).toBe("https://api.brevo.com/v3/smtp/email");
    expect(init.headers["api-key"]).toBe("key");
    expect(JSON.parse(init.body)).toMatchObject({
      sender: { email: "site@example.com" },
      to: [{ email: "team@example.com" }],
      replyTo: { email: "visitor@example.com" },
      subject: "Hello",
      textContent: "Body",
    });
  });

  it("fails when Brevo refuses", async () => {
    Object.assign(env, settings);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("unauthorized", { status: 401 })));
    await expect(createMailer()!.send(mail)).rejects.toThrow("401");
  });
});
