import Image from "next/image";
import { cn } from "@/shared/lib/cn";
import type { Member } from "../domain/member.schema";

type Props = { member: Member; sizes: string; className?: string; preload?: boolean };

/** The one way a portrait is framed. */
export function MemberPhoto({ member, sizes, className, preload }: Props) {
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden bg-muted", className)}>
      <Image
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover object-top transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}
