"use client";

import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { ContactInput } from "../domain/contact.schema";
import { useContactDraft } from "../store/draft.store";

/** Restores a saved draft into the form, then keeps the draft up to date. */
export function useDraftSync(form: UseFormReturn<ContactInput>) {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    void Promise.resolve(useContactDraft.persist.rehydrate()).then(() => {
      if (gone) return;
      const { values } = useContactDraft.getState();
      // A `?service=` or `?domain=` link wins over what was chosen earlier.
      const current = form.getValues();
      form.reset(
        {
          ...current,
          ...values,
          service: current.service || values.service,
          domain: current.domain || values.domain,
        },
        { keepDefaultValues: true },
      );
      stop = form.subscribe({
        formState: { values: true },
        callback: ({ values }) => {
          // The honeypot field is never kept.
          const rest = { ...values };
          delete rest.website;
          useContactDraft.getState().setValues(rest);
        },
      });
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, [form]);
}
