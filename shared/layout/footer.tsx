import { cacheLife } from "next/cache";
import Link from "next/link";
import { aboutContent } from "@/content/home";
import { contactLink, navigation } from "@/content/navigation";
import { siteConfig } from "@/content/site";
import { Container } from "@/shared/ui/container";
import { SocialLinks } from "@/shared/ui/social-links";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  return (
    <footer className="mt-auto py-16">
      <Container className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="space-y-5">
          <p className="max-w-md display text-3xl">{siteConfig.description}</p>
          <SocialLinks links={siteConfig.links} />
        </div>
        <ul className="grid grid-cols-2 content-start gap-x-6">
          {[...navigation, contactLink].map((item) => (
            <li key={item.href} className="border-b">
              <Link href={item.href} className="block py-3 label text-muted-foreground hover:text-accent">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="label text-muted-foreground md:col-span-2">
          © {year} {siteConfig.name} · {aboutContent.disclaimer}
        </p>
      </Container>
    </footer>
  );
}
