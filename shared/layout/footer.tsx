import { Icon } from "@/shared/ui/icon";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { footerLinks } from "@/content/navigation";
import { siteConfig } from "@/content/site";
import { Container } from "@/shared/ui/container";
import { SocialLinks } from "@/shared/ui/social-links";
import { Logo } from "./logo";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  return (
    <footer className="mt-auto">
      <span aria-hidden className="block h-px bg-linear-to-r from-transparent via-accent/40 to-transparent" />
      <Container className="space-y-6 py-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Logo />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 fx-link text-sm text-muted-foreground hover:text-accent"
                  >
                    <Icon name={link.icon} className="size-3.5 text-accent" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks links={siteConfig.links} />
        </div>
        <p className="text-xs text-muted-foreground">
          © {year} {siteConfig.name}. {siteConfig.disclaimer}
        </p>
      </Container>
    </footer>
  );
}
