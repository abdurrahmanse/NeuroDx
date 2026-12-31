import type { IconName } from "@/shared/ui/icon";
import type { Member } from "./member.schema";

export const backgroundIcons: Record<Member["background"][number]["kind"], IconName> = {
  education: "education",
  venture: "commerce",
  research: "flask",
};
