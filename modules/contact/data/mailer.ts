import "server-only";
import { siteConfig } from "@/content/site";
import { env } from "@/shared/config/env";

export type Mail = { subject: string; text: string; replyTo: string };

export interface Mailer {
  send(mail: Mail): Promise<void>;
}

const endpoint = "https://api.brevo.com/v3/smtp/email";

/** Sends through Brevo. Returns null until all contact settings are present. */
export function createMailer(): Mailer | null {
  const { BREVO_API_KEY: apiKey, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = env;
  if (!apiKey || !to || !from) return null;
  return {
    async send({ subject, text, replyTo }) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          sender: { name: siteConfig.name, email: from },
          to: [{ email: to }],
          replyTo: { email: replyTo },
          subject,
          textContent: text,
        }),
        // A provider that hangs must not leave the visitor waiting.
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`Brevo ${response.status}: ${await response.text()}`);
    },
  };
}
