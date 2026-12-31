import { create } from "zustand";

type Menu = { open: boolean; setOpen: (open: boolean) => void; close: () => void };

/** Whether the small-screen menu is showing. Any component can close it. */
export const useMenu = create<Menu>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
  close: () => set({ open: false }),
}));
