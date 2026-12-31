"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string };

/** The second-level headings inside an element, and the one being read. */
export function useActiveHeading(target: string) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>(`#${target} h2[id]`)];
    const read = () => {
      const passed = nodes.filter((node) => node.getBoundingClientRect().top < window.innerHeight * 0.4);
      setActive((passed.at(-1) ?? nodes[0])?.id ?? "");
    };
    const frame = requestAnimationFrame(() => {
      setHeadings(nodes.map((node) => ({ id: node.id, text: node.textContent ?? "" })));
      read();
    });
    window.addEventListener("scroll", read, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", read);
    };
  }, [target]);

  return { headings, active };
}
