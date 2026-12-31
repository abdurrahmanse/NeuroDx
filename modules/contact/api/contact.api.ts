import { z } from "zod";
import { endpoints } from "@/shared/api/endpoints";
import { request } from "@/shared/api/request";
import type { ContactInput } from "../domain/contact.schema";

const resultSchema = z.object({ sent: z.boolean() });

export const contactApi = {
  send: (input: ContactInput) =>
    request(resultSchema, { method: "post", url: endpoints.contact, data: input }),
};
