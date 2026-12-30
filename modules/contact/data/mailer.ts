import "server-only";
import { Resend } from "resend";
import { env } from "@/shared/config/env";

export type Mail = { subject: string; text: string; replyTo: string };

export interface Mailer {
  send(mail: Mail): Promise<void>;
}

/** Returns null until all contact settings are present. */
export function createMailer(): Mailer | null {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = env;
  if (!RESEND_API_KEY || !to || !from) return null;
  const resend = new Resend(RESEND_API_KEY);
  return {
    async send(mail) {
      const { error } = await resend.emails.send({ from, to, ...mail });
      if (error) throw new Error(error.message);
    },
  };
}
