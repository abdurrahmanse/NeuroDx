"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryState } from "nuqs";
import type { SubmitEvent } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "../domain/contact.schema";
import type { Choice } from "../ui/choice-group";
import { useContactDraft } from "../store/draft.store";
import { useDraftSync } from "./use-draft-sync";
import { useSendMessage } from "./use-send-message";

export const contactSteps = [
  { title: "About you", icon: "user", fields: ["name", "email", "organisation"] },
  { title: "Your interest", icon: "star", fields: ["service", "domain"] },
  { title: "Your question", icon: "message", fields: ["message"] },
] as const;

/** Step, validation and sending. `?service=` and `?domain=` preselect choices. */
export function useContactForm(services: Choice[], domains: Choice[]) {
  const savedStep = useContactDraft((draft) => draft.step);
  const setStep = useContactDraft((draft) => draft.setStep);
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
  useDraftSync(form);
  const send = useSendMessage(() => {
    form.reset();
    useContactDraft.getState().clear();
  });
  // The step comes from browser storage, so it may be out of range.
  const step = contactSteps[savedStep] ? savedStep : 0;
  const isLast = step === contactSteps.length - 1;

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isLast) {
      if (await form.trigger([...contactSteps[step]!.fields])) setStep(step + 1);
      return;
    }
    await form.handleSubmit((values) => send.mutate(values))();
  };

  return { form, step, isLast, isSending: send.isPending, submit, back: () => setStep(step - 1) };
}
