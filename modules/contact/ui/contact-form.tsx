"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import {
  FaArrowLeft as ArrowLeft,
  FaArrowRight as ArrowRight,
  FaCheck as Check,
  FaPaperPlane as Send,
} from "react-icons/fa6";
import { AnimatePresence, motion } from "motion/react";
import { useQueryState } from "nuqs";
import { useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input, Textarea } from "@/shared/ui/input";
import { postContactMessage } from "../api/contact.client";
import { contactSchema, type ContactInput } from "../domain/contact.schema";
import { ChoiceGroup, type Choice } from "./choice-group";
import { Field } from "./field";

const steps = ["About you", "Your interest", "Your question"];
const fieldsByStep = [["name", "email", "organisation"], ["service", "domain"], ["message"]] as const;

type Props = { services: Choice[]; domains: Choice[] };

/** A three-step enquiry. `?service=` and `?domain=` preselect choices. */
export function ContactForm({ services, domains }: Props) {
  const [step, setStep] = useState(0);
  const [serviceParam] = useQueryState("service");
  const [domainParam] = useQueryState("domain");
  const {
    register,
    handleSubmit,
    reset,
    trigger,
    control,
    setValue,
    formState: { errors },
  } = useForm<ContactInput>({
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
  const [service, domain] = useWatch({ control, name: ["service", "domain"] });
  const send = useMutation({
    mutationFn: postContactMessage,
    onSuccess: () => {
      toast.success("Message sent. Thank you.");
      reset();
      setStep(0);
    },
    onError: (error) => toast.error(error.message),
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (step < steps.length - 1) {
      if (await trigger([...fieldsByStep[step]])) setStep(step + 1);
      return;
    }
    await handleSubmit((values) => send.mutate(values))();
  };
  const a11y = (name: "name" | "email" | "organisation" | "message") => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <form noValidate onSubmit={submit} className="space-y-8">
      <ol className="grid grid-cols-3 gap-3">
        {steps.map((title, index) => (
          <li key={title} aria-current={index === step ? "step" : undefined}>
            <span className="block h-1 rounded-full bg-border">
              <motion.span
                className="block h-full origin-left rounded-full bg-accent"
                initial={false}
                animate={{ scaleX: index <= step ? 1 : 0 }}
              />
            </span>
            <span
              className={cn("mt-2 flex items-center gap-2 label", index !== step && "text-muted-foreground")}
            >
              {index < step && <Check className="size-3 text-accent" />}
              {title}
            </span>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="min-h-72 space-y-5"
        >
          {step === 0 && (
            <>
              <Field id="name" label="Name" error={errors.name?.message}>
                <Input autoComplete="name" {...a11y("name")} />
              </Field>
              <Field id="email" label="Email" error={errors.email?.message}>
                <Input type="email" autoComplete="email" {...a11y("email")} />
              </Field>
              <Field
                id="organisation"
                label="Organisation or university (optional)"
                error={errors.organisation?.message}
              >
                <Input autoComplete="organization" {...a11y("organisation")} />
              </Field>
            </>
          )}
          {step === 1 && (
            <>
              <ChoiceGroup
                legend="What would help you?"
                choices={services}
                value={service}
                onChange={(v) => setValue("service", v)}
              />
              <ChoiceGroup
                legend="Which field?"
                choices={domains}
                value={domain}
                onChange={(v) => setValue("domain", v)}
              />
            </>
          )}
          {step === 2 && (
            <Field
              id="message"
              label="Describe your question, data and timeline"
              error={errors.message?.message}
            >
              <Textarea data-lenis-prevent className="min-h-56" {...a11y("message")} />
            </Field>
          )}
        </motion.div>
      </AnimatePresence>
      <input {...register("website")} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex justify-between">
        <Button
          type="button"
          variant="ghost"
          onClick={() => setStep(step - 1)}
          className={cn(step === 0 && "invisible")}
        >
          <ArrowLeft /> Back
        </Button>
        {step < steps.length - 1 ? (
          <Button type="submit">
            Continue <ArrowRight />
          </Button>
        ) : (
          <Button type="submit" disabled={send.isPending}>
            {send.isPending ? "Sending…" : "Send enquiry"} <Send />
          </Button>
        )}
      </div>
    </form>
  );
}
