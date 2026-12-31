import { cn } from "@/shared/lib/cn";
import { Icon, type IconName } from "./icon";

type Props = { icon: IconName; as?: "h2" | "h3"; className?: string; children: React.ReactNode };

/** A heading led by its icon. */
export function IconHeading({ icon, as: Tag = "h2", className, children }: Props) {
  return (
    <Tag className={cn("flex items-center gap-2.5 display", className)}>
      <Icon name={icon} className="size-5 shrink-0 text-accent" />
      {children}
    </Tag>
  );
}
