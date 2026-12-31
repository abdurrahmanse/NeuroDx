import type { Fact } from "@/shared/ui/sections/fact-list";

/** Puts live numbers into fact values written as `{name}`. */
export const fillFacts = (facts: Fact[], values: Record<string, string | number>): Fact[] =>
  facts.map((fact) => ({
    ...fact,
    value: fact.value.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match)),
  }));
