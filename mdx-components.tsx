import type { MDXComponents } from "mdx/types";
import Link from "next/link";

const components: MDXComponents = {
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    ),
  // A task-list box has no label of its own.
  input: (props) => <input aria-label={props.checked ? "Done" : "To do"} {...props} />,
  // A wide formula scrolls sideways, so the keyboard must be able to reach it.
  span: (props) => <span tabIndex={props.className === "katex-display" ? 0 : undefined} {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
