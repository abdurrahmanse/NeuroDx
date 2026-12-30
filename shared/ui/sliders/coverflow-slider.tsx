"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { SliderControls } from "@/shared/ui/media/slider-controls";

/** A 3D wheel: each card turns and recedes continuously as you drag. */
export function CoverflowSlider({ slides }: { slides: { id: string; content: ReactNode }[] }) {
  const reduced = useReducedMotion();
  const plugins = reduced
    ? []
    : [Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })];
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: "center" }, plugins);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const shape = () => {
      const centre = viewportCentre(embla.rootNode());
      embla.slideNodes().forEach((slide) => {
        const box = slide.getBoundingClientRect();
        const offset = Math.max(-1.5, Math.min(1.5, (box.left + box.width / 2 - centre) / box.width));
        const card = slide.firstElementChild as HTMLElement;
        const depth = Math.abs(offset);
        card.style.transform = reduced
          ? ""
          : `perspective(1000px) rotateY(${offset * -24}deg) scale(${1 - depth * 0.12})`;
        card.style.opacity = String(1 - depth * 0.35);
      });
    };
    const select = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", select).on("scroll", shape).on("reInit", shape);
    shape();
    return () => {
      embla.off("select", select).off("scroll", shape).off("reInit", shape);
    };
  }, [embla, reduced]);

  return (
    <div className="space-y-6">
      <div ref={viewport} className="cursor-grab overflow-hidden active:cursor-grabbing">
        <ul className="flex py-8">
          {slides.map((slide) => (
            <li
              key={slide.id}
              className="min-w-0 shrink-0 grow-0 basis-[80%] px-2 sm:basis-1/2 lg:basis-[36%]"
            >
              <div className="h-full will-change-transform">{slide.content}</div>
            </li>
          ))}
        </ul>
      </div>
      <SliderControls
        index={selected}
        count={slides.length}
        previous={() => embla?.scrollPrev()}
        next={() => embla?.scrollNext()}
      />
    </div>
  );
}

function viewportCentre(node: HTMLElement) {
  const box = node.getBoundingClientRect();
  return box.left + box.width / 2;
}
