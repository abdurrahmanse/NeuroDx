import { useWatch, type UseFormReturn } from "react-hook-form";
import { Input, Textarea } from "@/shared/ui/input";
import type { ContactInput } from "../domain/contact.schema";
import { ChoiceGroup, type Choice } from "./choice-group";
import { Field } from "./field";

type Props = { step: number; form: UseFormReturn<ContactInput>; services: Choice[]; domains: Choice[] };

export function StepFields({ step, form, services, domains }: Props) {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = form;
  const [service, domain] = useWatch({ control, name: ["service", "domain"] });
  const a11y = (name: "name" | "email" | "organisation" | "message") => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  if (step === 1) {
    return (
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
    );
  }
  if (step === 2) {
    return (
      <Field
        id="message"
        icon="message"
        label="Describe your question, data and timeline"
        error={errors.message?.message}
      >
        <Textarea data-lenis-prevent className="min-h-56" {...a11y("message")} />
      </Field>
    );
  }
  return (
    <>
      <Field id="name" icon="user" label="Name" error={errors.name?.message}>
        <Input autoComplete="name" {...a11y("name")} />
      </Field>
      <Field id="email" icon="at" label="Email" error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...a11y("email")} />
      </Field>
      <Field
        id="organisation"
        icon="building"
        label="Organisation or university (optional)"
        error={errors.organisation?.message}
      >
        <Input autoComplete="organization" {...a11y("organisation")} />
      </Field>
    </>
  );
}
