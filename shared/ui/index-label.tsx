import { roman } from "@/shared/lib/roman";

/** Classical ordinal used by stages and questions. */
export function IndexLabel({ index }: { index: number }) {
  return <span className="font-serif text-xl text-accent italic">{roman(index)}.</span>;
}
