import Link from "next/link";
import { contactLink } from "@/content/navigation";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { ScrollProgress } from "@/shared/ui/motion/scroll-progress";
import { CommandMenu, type CommandEntry } from "./command-menu/command-menu";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function Header({ commandEntries }: { commandEntries: CommandEntry[] }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks className="flex items-center gap-1 text-sm" />
        </nav>
        <div className="flex items-center gap-1">
          <CommandMenu entries={commandEntries} />
          <ThemeToggle />
          <Button asChild size="sm" className="ml-2 hidden md:inline-flex">
            <Link href={contactLink.href}>{contactLink.label}</Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
      <ScrollProgress />
    </header>
  );
}
