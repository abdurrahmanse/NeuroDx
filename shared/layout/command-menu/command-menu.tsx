"use client";

import { Command } from "cmdk";
import { FaMagnifyingGlass as Search } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { contactLink, navigation } from "@/content/navigation";
import { Button } from "@/shared/ui/button";
import { useCommandStore } from "./command-store";

export type CommandEntry = { href: string; label: string; group: string };

const pageEntries: CommandEntry[] = [...navigation, contactLink].map((item) => ({ ...item, group: "Pages" }));

export function CommandMenu({ entries }: { entries: CommandEntry[] }) {
  const { open, setOpen } = useCommandStore();
  const router = useRouter();
  const all = [...pageEntries, ...entries];
  const groups = [...new Set(all.map((entry) => entry.group))];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen(!useCommandStore.getState().open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Search (Ctrl or Command K)"
        onClick={() => setOpen(true)}
      >
        <Search />
      </Button>
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Search the site"
        overlayClassName="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm"
        contentClassName="fixed top-[15vh] left-1/2 z-50 w-[min(92vw,34rem)] -translate-x-1/2 overflow-hidden bg-card shadow-2xl"
      >
        <Command.Input
          placeholder="Search pages, people, research…"
          className="w-full bg-transparent px-5 py-4 text-sm outline-none"
        />
        <Command.List data-lenis-prevent className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="p-4 text-sm text-muted-foreground">No results.</Command.Empty>
          {groups.map((group) => (
            <Command.Group
              key={group}
              heading={group}
              className="text-xs text-muted-foreground [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2"
            >
              {all
                .filter((entry) => entry.group === group)
                .map((entry) => (
                  <Command.Item
                    key={entry.href}
                    onSelect={() => go(entry.href)}
                    className="cursor-pointer px-3 py-2 text-sm text-foreground data-[selected=true]:bg-muted"
                  >
                    {entry.label}
                  </Command.Item>
                ))}
            </Command.Group>
          ))}
        </Command.List>
      </Command.Dialog>
    </>
  );
}
