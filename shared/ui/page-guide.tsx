import Link from "next/link";
import { ArrowRight } from "./arrows";
import { Icon } from "./icon";

type Props = { find: string; use: string; next: { label: string; href: string } };

const cell = "flex items-center gap-4 rounded-2xl bg-card p-4 surface";

/** Three answers a visitor wants at once: what is here, what for, and where to go. */
export function PageGuide({ find, use, next }: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {[
        { icon: "search", label: "Here you find", text: find },
        { icon: "target", label: "Use it to", text: use },
      ].map((item) => (
        <p key={item.label} className={cell}>
          <Icon name={item.icon} className="size-6 shrink-0 text-accent" />
          <span>
            <span className="block label text-accent">{item.label}</span>
            <span className="text-sm">{item.text}</span>
          </span>
        </p>
      ))}
      <Link href={next.href} className={`group fx-bloom transition hover:-translate-y-1 ${cell}`}>
        <Icon name="route" className="size-6 shrink-0 text-accent" />
        <span className="flex-1">
          <span className="block label text-accent">Next</span>
          <span className="text-sm">{next.label}</span>
        </span>
        <ArrowRight className="size-4 text-accent transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
