import { motion } from "motion/react";
import { FaCheck } from "react-icons/fa6";
import { cn } from "@/shared/lib/cn";
import { Icon } from "@/shared/ui/icon";
import { contactSteps } from "../hooks/use-contact-form";

export function StepIndicator({ step }: { step: number }) {
  return (
    <ol className="grid grid-cols-3 gap-3">
      {contactSteps.map((item, index) => (
        <li key={item.title} aria-current={index === step ? "step" : undefined}>
          <span className="block h-1 rounded-full bg-border">
            <motion.span
              className="block h-full origin-left rounded-full bg-accent"
              initial={false}
              animate={{ scaleX: index <= step ? 1 : 0 }}
            />
          </span>
          <span
            className={cn("mt-2 flex items-center gap-2 label", index !== step && "text-muted-foreground")}
          >
            {index < step ? (
              <FaCheck className="size-3 text-accent" />
            ) : (
              <Icon name={item.icon} className="size-3.5 text-accent" />
            )}
            {item.title}
          </span>
        </li>
      ))}
    </ol>
  );
}
