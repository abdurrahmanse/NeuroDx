"use client";

import { Icon } from "@/shared/ui/icon";
import { FaArrowUpRightFromSquare as ArrowUpRight, FaCopy as Copy } from "react-icons/fa6";
import { toast } from "sonner";
import { Button } from "@/shared/ui/button";
import { TagList } from "@/shared/ui/tag-list";
import type { Publication } from "../domain/publication.schema";

export function PublicationItem({ publication }: { publication: Publication }) {
  const { title, authors, venue, year, url, topics, bibtex } = publication;
  const copy = () =>
    navigator.clipboard.writeText(bibtex).then(
      () => toast.success("BibTeX copied"),
      () => toast.error("Could not copy"),
    );
  return (
    <article className="grid gap-4 py-8 md:grid-cols-[6rem_1fr_auto]">
      <p className="font-mono text-sm text-muted-foreground">{year ?? "n.d."}</p>
      <div className="space-y-2">
        <h2 className="text-lg font-medium">{title}</h2>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="users" className="size-3.5 text-accent" />
          {authors.join(", ")}
        </p>
        {venue && <p className="text-sm">{venue}</p>}
        <TagList tags={topics} />
      </div>
      <div className="flex items-start gap-2">
        <Button variant="outline" size="sm" onClick={() => void copy()}>
          <Copy /> BibTeX
        </Button>
        {url && (
          <Button asChild variant="outline" size="sm">
            <a href={url} target="_blank" rel="noopener noreferrer">
              Read <ArrowUpRight />
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}
