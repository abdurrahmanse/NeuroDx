import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { studyVisuals } from "@/content/study-visuals";
import { getMedia } from "@/shared/lib/media";
import type { Proposal } from "./study-showcase";

const ease = [0.22, 1, 0.36, 1] as const;

/** The picture side: each new study wipes across the last. */
export function ShowcaseArt({ study, number }: { study: Proposal; number: number }) {
  const image = getMedia(studyVisuals[study.id].image);
  return (
    <div className="relative min-h-72 overflow-hidden bg-muted lg:min-h-[36rem]">
      <AnimatePresence initial={false}>
        <motion.div
          key={study.id}
          className="absolute inset-0"
          initial={{ clipPath: "polygon(100% 0, 100% 0, 130% 100%, 130% 100%)", scale: 1.15 }}
          animate={{ clipPath: "polygon(-30% 0, 100% 0, 130% 100%, 0% 100%)", scale: 1 }}
          exit={{ opacity: 0.99 }}
          transition={{ duration: 0.9, ease }}
        >
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-linear-to-t from-accent/80 via-accent/10 to-transparent" />
        </motion.div>
      </AnimatePresence>
      <span className="absolute top-5 left-5 rounded-full px-4 py-2 label glass">Not yet published</span>
      <span aria-hidden className="absolute bottom-2 left-6 text-[9rem] display leading-none text-white/90">
        0{number}
      </span>
    </div>
  );
}
