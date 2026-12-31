import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { ContactInput } from "../domain/contact.schema";

type Draft = {
  step: number;
  values: Partial<ContactInput>;
  setStep: (step: number) => void;
  setValues: (values: Partial<ContactInput>) => void;
  clear: () => void;
};

/**
 * An unsent enquiry, so leaving the page does not lose it. It stays in this
 * browser tab only (session storage) and is cleared once the message is sent.
 */
export const useContactDraft = create<Draft>()(
  persist(
    (set) => ({
      step: 0,
      values: {},
      setStep: (step) => set({ step }),
      setValues: (values) => set({ values }),
      clear: () => set({ step: 0, values: {} }),
    }),
    {
      name: "neurodx:contact-draft",
      storage: createJSONStorage(() => sessionStorage),
      // Restored after mounting, so the server and first browser render agree.
      skipHydration: true,
    },
  ),
);
