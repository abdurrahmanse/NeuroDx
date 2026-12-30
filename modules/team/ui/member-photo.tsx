import Image from "next/image";
import { cn } from "@/shared/lib/cn";
import type { Member } from "../domain/member.schema";

type Props = { member: Member; sizes: string; className?: string; preload?: boolean };

/** The one way a portrait is framed: a quiet plate that comes into colour on hover. */
export function MemberPhoto({ member, sizes, className, preload }: Props) {
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden border bg-muted", className)}>
      <Image
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover object-top grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
      />
    </div>
  );
}
