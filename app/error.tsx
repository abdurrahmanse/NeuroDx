"use client";

import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Icon } from "@/shared/ui/icon";

type Props = { error: Error & { digest?: string }; retry: () => void };

/** A failed experiment, written up like a run log. */
export default function ErrorPage({ error, retry }: Props) {
  const log = [
    { icon: "check", text: "Request received", ok: true },
    { icon: "check", text: "Page assembled", ok: true },
    { icon: "flask", text: "Run failed before it finished", ok: false },
  ];
  return (
    <Container className="max-w-2xl space-y-8 py-16 text-center sm:py-24">
      <span className="mx-auto flex size-24 -rotate-12 items-center justify-center rounded-3xl bg-accent-fill text-accent-foreground surface-lift motion-safe:animate-bounce">
        <Icon name="flask" className="size-11" />
      </span>
      <h1 className="text-4xl display sm:text-6xl">
        This run <span className="gradient-text">failed</span>
      </h1>
      <ul className="space-y-2 rounded-2xl bg-card p-4 text-left surface">
        {log.map((line) => (
          <li key={line.text} className="flex items-center gap-3 rounded-lg bg-muted px-4 py-3 text-sm">
            <Icon
              name={line.icon}
              className={line.ok ? "size-4 text-muted-foreground" : "size-4 text-accent"}
            />
            {line.text}
          </li>
        ))}
        {error.digest && (
          <li className="px-4 pt-2 text-xs text-muted-foreground">Reference: {error.digest}</li>
        )}
      </ul>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => retry()}>
          <Icon name="repeat" /> Run again
        </Button>
        <Button asChild variant="outline">
          <Link href="/">
            <Icon name="home" /> Back home
          </Link>
        </Button>
      </div>
    </Container>
  );
}
