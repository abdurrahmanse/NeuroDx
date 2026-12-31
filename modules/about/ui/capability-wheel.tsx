import { motion } from "motion/react";
import type { Service } from "@/modules/services";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";

/** A point on the ring, in percent of the square. */
const at = (index: number, count: number) => {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return { x: 50 + Math.cos(angle) * 41, y: 50 + Math.sin(angle) * 41 };
};

type Props = { services: Service[]; active: number; onSelect: (index: number) => void };

/** The services around one hub; choosing one lights its spoke. */
export function CapabilityWheel({ services, active, onSelect }: Props) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg">
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <circle
          cx="50"
          cy="50"
          r="41"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.25"
          strokeDasharray="1 2"
        />
        {services.map((item, index) => (
          <motion.line
            key={item.id}
            x1="50"
            y1="50"
            x2={at(index, services.length).x}
            y2={at(index, services.length).y}
            stroke="var(--accent)"
            strokeWidth={index === active ? 1.2 : 0.3}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          />
        ))}
      </svg>
      <span className="absolute top-1/2 left-1/2 flex size-28 -translate-1/2 items-center justify-center rounded-full bg-primary text-center text-lg display text-primary-foreground surface-lift">
        NeuroDx
      </span>
      {services.map((item, index) => (
        <button
          key={item.id}
          type="button"
          aria-label={item.title}
          aria-pressed={index === active}
          onClick={() => onSelect(index)}
          onPointerEnter={() => onSelect(index)}
          style={{ left: `${at(index, services.length).x}%`, top: `${at(index, services.length).y}%` }}
          className={cn(
            "absolute flex size-14 -translate-1/2 items-center justify-center rounded-full surface-lift transition duration-300 sm:size-16",
            index === active ? "scale-125 bg-accent-fill text-accent-foreground" : "bg-card text-accent",
          )}
        >
          <Icon name={item.id} className="size-6" />
        </button>
      ))}
    </div>
  );
}
