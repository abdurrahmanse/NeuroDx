"use client";

import { AnimatePresence, motion } from "motion/react";
import { FaArrowLeft, FaArrowRight, FaPaperPlane } from "react-icons/fa6";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { useContactForm } from "../hooks/use-contact-form";
import type { Choice } from "./choice-group";
import { StepFields } from "./step-fields";
import { StepIndicator } from "./step-indicator";

type Props = { services: Choice[]; domains: Choice[] };

/** A three-step enquiry. */
export function ContactForm({ services, domains }: Props) {
  const { form, step, isLast, isSending, submit, back } = useContactForm(services, domains);

  return (
    <form noValidate onSubmit={(event) => void submit(event)} className="space-y-8">
      <StepIndicator step={step} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="min-h-72 space-y-5"
        >
          <StepFields step={step} form={form} services={services} domains={domains} />
        </motion.div>
      </AnimatePresence>
      <input {...form.register("website")} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex justify-between">
        <Button type="button" variant="ghost" onClick={back} className={cn(step === 0 && "invisible")}>
          <FaArrowLeft /> Back
        </Button>
        {isLast ? (
          <Button type="submit" disabled={isSending}>
            {isSending ? "Sending…" : "Send enquiry"} <FaPaperPlane />
          </Button>
        ) : (
          <Button type="submit">
            Continue <FaArrowRight />
          </Button>
        )}
      </div>
    </form>
  );
}
