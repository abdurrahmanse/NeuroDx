import Link from "next/link";
import { navigation } from "@/content/navigation";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Icon } from "@/shared/ui/icon";

export default function NotFound() {
  return (
    <Container className="space-y-8 py-24 text-center">
      <p aria-hidden className="gradient-text text-[9rem] display leading-none sm:text-[14rem]">
        404
      </p>
      <h1 className="text-3xl display">This page is not in our data</h1>
      <Button asChild>
        <Link href="/">
          <Icon name="home" /> Back home
        </Link>
      </Button>
      <ul className="flex flex-wrap justify-center gap-3">
        {navigation.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm surface-sm transition hover:-translate-y-1"
            >
              <Icon name={item.icon} className="size-3.5 text-accent" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
