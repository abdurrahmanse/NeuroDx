import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { MotionProvider } from "./motion-provider";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <NuqsAdapter>
          <MotionProvider>{children}</MotionProvider>
        </NuqsAdapter>
      </QueryProvider>
      <Toaster
        position="bottom-right"
        offset={{ bottom: "calc(var(--dock-space) + 1.5rem)" }}
        mobileOffset={{ bottom: "calc(var(--dock-space) + 1rem)" }}
      />
    </ThemeProvider>
  );
}
