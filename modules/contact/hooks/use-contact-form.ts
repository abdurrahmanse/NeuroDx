"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryState } from "nuqs";
import { useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "../domain/contact.schema";
import type { Choice } from "../ui/choice-group";
import { useSendMessage } from "./use-send-message";

export const contactSteps = [
  { title: "About you", icon: "user", fields: ["name", "email", "organisation"] },
  { title: "Your interest", icon: "star", fields: ["service", "domain"] },
  { title: "Your question", icon: "message", fields: ["message"] },
] as const;

/** Step, validation and sending. `?service=` and `?domain=` preselect choices. */
export function useContactForm(services: Choice[], domains: Choice[]) {
  const [step, setStep] = useState(0);
  const [serviceParam] = useQueryState("service");
  const [domainParam] = useQueryState("domain");
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      organisation: "",
      message: "",
      website: "",
      service: services.find((s) => s.value === serviceParam)?.value ?? "",
      domain: domains.find((d) => d.value === domainParam)?.value ?? "",
    },
  });
  const send = useSendMessage(() => {
    form.reset();
    setStep(0);
  });
  const isLast = step === contactSteps.length - 1;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isLast) {
      if (await form.trigger([...contactSteps[step].fields])) setStep(step + 1);
      return;
    }
    await form.handleSubmit((values) => send.mutate(values))();
  };

  return { form, step, isLast, isSending: send.isPending, submit, back: () => setStep(step - 1) };
}
