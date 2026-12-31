import "server-only";
import { AppError } from "@/shared/server/errors";
import { createMailer } from "../data/mailer";
import type { ContactInput } from "../domain/contact.schema";
import { isRateLimited } from "./rate-limit";

export async function submitContactMessage(input: ContactInput, clientKey: string) {
  if (isRateLimited(clientKey)) {
    throw new AppError("rate_limited", "Too many messages. Please try again later.", 429);
  }
  const mailer = createMailer();
  if (!mailer) throw new AppError("not_configured", "The contact form is not set up yet.", 503);

  const { name, email, message, organisation, service, domain } = input;
  const details = Object.entries({ Organisation: organisation, Service: service, Domain: domain })
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  try {
    await mailer.send({
      replyTo: email,
      subject: `Website message from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `${details}\n\n${message}\n\n— ${name} <${email}>`,
    });
  } catch (error) {
    console.error(error);
    throw new AppError("send_failed", "Your message could not be sent.", 502);
  }
}
