import { afterEach, describe, expect, it, vi } from "vitest";
import { submitContactMessage } from "@/modules/contact/services/contact.service";
import { AppError } from "@/shared/server/errors";
import { routeHandler } from "@/shared/server/route-handler";

const send = vi.fn();
const createMailer = vi.fn();
// `server-only` refuses to load outside Next; the mailer is replaced so nothing is sent.
vi.mock("server-only", () => ({}));
vi.mock("@/modules/contact/data/mailer", () => ({ createMailer: () => createMailer() }));

const message = { name: "Test\r\nPerson", email: "test@example.com", message: "A long enough message." };

afterEach(() => {
  vi.resetAllMocks();
  vi.restoreAllMocks();
});

describe("submitContactMessage", () => {
  it("says so when email is not set up", async () => {
    createMailer.mockReturnValue(null);
    await expect(submitContactMessage(message, "unset")).rejects.toMatchObject({ status: 503 });
  });

  it("keeps line breaks out of the subject and replies to the sender", async () => {
    createMailer.mockReturnValue({ send });
    await submitContactMessage(message, "sender");
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({ replyTo: message.email, subject: "Website message from Test Person" }),
    );
  });

  it("hides why sending failed", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockRejectedValue(new Error("secret provider detail"));
    createMailer.mockReturnValue({ send });
    await expect(submitContactMessage(message, "failing")).rejects.toMatchObject({
      status: 502,
      message: "Your message could not be sent.",
    });
  });

  it("refuses a sender who writes too often", async () => {
    createMailer.mockReturnValue({ send });
    for (let i = 0; i < 5; i++) await submitContactMessage(message, "eager");
    await expect(submitContactMessage(message, "eager")).rejects.toMatchObject({ status: 429 });
  });
});

describe("routeHandler", () => {
  const respond = async (error: Error) => {
    const response = await routeHandler(async () => Promise.reject(error))(new Request("http://test"));
    return { status: response.status, body: await response.json() };
  };

  it("passes on an expected error", async () => {
    await expect(respond(new AppError("invalid_input", "Check the form."))).resolves.toEqual({
      status: 400,
      body: { error: { code: "invalid_input", message: "Check the form." } },
    });
  });

  it("does not leak an unexpected one", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(respond(new Error("database password"))).resolves.toEqual({
      status: 500,
      body: { error: { code: "internal_error", message: "Something went wrong." } },
    });
  });
});
