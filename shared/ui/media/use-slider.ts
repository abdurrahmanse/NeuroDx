"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/** Embla with a selected index and optional autoplay, shared by every slider. */
export function useSlider({ delay }: { delay?: number } = {}) {
  const reduced = useReducedMotion();
  const plugins =
    delay && !reduced ? [Autoplay({ delay, stopOnInteraction: false, stopOnMouseEnter: false })] : [];
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: "start" }, plugins);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const update = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", update).on("reInit", update);
    return () => {
      embla.off("select", update).off("reInit", update);
    };
  }, [embla]);

  return {
    viewport,
    selected,
    autoplay: plugins.length > 0,
    previous: () => embla?.scrollPrev(),
    next: () => embla?.scrollNext(),
    goTo: (index: number) => embla?.scrollTo(index),
  };
}
