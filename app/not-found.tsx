import Link from "next/link";
import { navigation } from "@/content/navigation";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { LostPlot } from "@/shared/ui/creative/lost-plot";
import { Icon } from "@/shared/ui/icon";

export default function NotFound() {
  return (
    <Container className="grid items-center gap-10 py-16 text-center sm:py-24 lg:grid-cols-2 lg:text-left">
      <div className="space-y-6">
        <p aria-hidden className="gradient-text text-8xl display leading-none sm:text-[12rem]">
          404
        </p>
        <h1 className="text-3xl display sm:text-4xl">This page is an outlier</h1>
        <p className="text-lg text-muted-foreground">
          It does not fit anything we have. It may have moved, or the address has a typo.
        </p>
        <Button asChild>
          <Link href="/">
            <Icon name="home" /> Back home
          </Link>
        </Button>
      </div>
      <div className="space-y-6">
        <div className="rounded-2xl bg-card p-6 surface">
          <LostPlot label="Scatter plot with one point far from the trend line" />
        </div>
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
      </div>
    </Container>
  );
}
