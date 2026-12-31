import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/shared/ui/arrows";
import { Icon } from "@/shared/ui/icon";
import { Container } from "@/shared/ui/container";

type Entry = { href: string; title: string; icon: string };

/** Walk to the neighbouring page. */
export function Pager({ previous, next }: { previous: Entry; next: Entry }) {
  return (
    <nav aria-label="Previous and next" className="">
      <Container className="grid gap-4 py-10 sm:grid-cols-2">
        {[previous, next].map((entry, index) => (
          <Link
            key={entry.href}
            href={entry.href}
            className="group fx-sheen relative flex items-center gap-4 overflow-hidden rounded-2xl bg-card p-6 surface transition hover:-translate-y-1"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Icon name={entry.icon} className="size-5" />
            </span>
            <span className="flex-1">
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                {index === 0 ? <ArrowLeft /> : <ArrowRight />}
                {index === 0 ? "Previous" : "Next"}
              </span>
              <span className="text-lg display">{entry.title}</span>
            </span>
          </Link>
        ))}
      </Container>
    </nav>
  );
}
