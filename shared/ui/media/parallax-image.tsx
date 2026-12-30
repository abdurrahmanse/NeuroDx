"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { getMedia } from "@/shared/lib/media";
import { cn } from "@/shared/lib/cn";

type Props = { image: string; className?: string; preload?: boolean; sizes?: string };

/** A photograph that drifts slower than the page. Fills its parent box. */
export function ParallaxImage({ image, className, preload, sizes = "100vw" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { src, alt } = getMedia(image);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div className="absolute inset-x-0 -inset-y-[10%]" style={reduced ? undefined : { y }}>
        <Image src={src} alt={alt} fill preload={preload} sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
  );
}
