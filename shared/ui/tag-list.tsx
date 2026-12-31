import { Icon } from "@/shared/ui/icon";
import { cn } from "@/shared/lib/cn";
import { Badge } from "./badge";

export function TagList({ tags, className }: { tags: readonly string[]; className?: string }) {
  if (tags.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((tag) => (
        <li key={tag}>
          <Badge className="items-center gap-1.5">
            <Icon name="tag" className="size-3 text-accent" />
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
