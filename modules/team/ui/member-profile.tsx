import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "@/shared/ui/arrows";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Icon, type IconName } from "@/shared/ui/icon";
import { Reveal } from "@/shared/ui/motion/reveal";
import { Panel } from "@/shared/ui/panel";
import type { Member } from "../domain/member.schema";
import { MemberPhoto } from "./member-photo";
import { ProfileLinks } from "./profile-links";

const kinds: Record<Member["background"][number]["kind"], IconName> = {
  education: "education",
  venture: "commerce",
  research: "flask",
};

const focusIcons: IconName[] = ["data", "lightbulb", "modelling", "map"];

/** A one-page CV: who, what they study or do, and what they research. */
export function MemberProfile({ member, publications }: { member: Member; publications: ReactNode }) {
  const [main] = member.background;
  const facts: { icon: IconName; label: string; value: string }[] = [
    { icon: "users", label: "Position", value: `${member.role}, NeuroDx` },
    { icon: kinds[main.kind], label: main.kind === "venture" ? "Work" : "Study", value: main.title },
    { icon: "map", label: "Based in", value: member.location },
    { icon: "handshake", label: "Open to", value: "Research collaboration" },
  ];
  return (
    <Container className="space-y-6 py-14 sm:py-20">
      <Link
        href="/team"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All members
      </Link>
      <Panel className="group grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <MemberPhoto member={member} preload sizes="(min-width: 768px) 40vw, 100vw" />
        <div className="space-y-5 self-center p-7 sm:p-12">
          <Badge className="bg-accent-soft text-accent">{member.role}</Badge>
          <h1 className="text-4xl display sm:text-5xl">{member.name}</h1>
          <p className="text-xl text-accent">{member.headline}</p>
          <p className="max-w-xl text-lg text-muted-foreground">{member.bio}</p>
          <Button asChild>
            <Link href="/contact">
              Work with the team <ArrowRight />
            </Link>
          </Button>
        </div>
      </Panel>
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts
          .filter((fact) => fact.value)
          .map((fact) => (
            <Panel key={fact.label} className="p-5">
              <Icon name={fact.icon} className="size-5 text-accent" />
              <dt className="mt-3 text-xs text-muted-foreground">{fact.label}</dt>
              <dd className="text-lg display">{fact.value}</dd>
            </Panel>
          ))}
      </dl>
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <Panel className="p-7 sm:p-9">
          <h2 className="mb-7 flex items-center gap-2.5 text-2xl display">
            <Icon name="education" className="size-5 shrink-0 text-accent" />
            Background
          </h2>
          <ol className="relative space-y-7 before:absolute before:inset-y-3 before:left-6 before:w-0.5 before:bg-border">
            {member.background.map((entry, index) => (
              <li key={entry.title} className="relative flex gap-5">
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-fill text-accent-foreground">
                  <Icon name={kinds[entry.kind]} className="size-5" />
                </span>
                <Reveal delay={index * 0.1}>
                  <h3 className="text-lg display">{entry.title}</h3>
                  <p className="flex items-center gap-2 text-sm">
                    <Icon name="building" className="size-3 text-accent" />
                    {entry.place}
                  </p>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon name="calendar" className="size-3" />
                    {entry.note}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel className="p-7 sm:p-9">
          <h2 className="mb-7 flex items-center gap-2.5 text-2xl display">
            <Icon name="target" className="size-5 shrink-0 text-accent" />
            Research focus
          </h2>
          <ul className="grid grid-cols-2 gap-3">
            {member.interests.map((interest, index) => (
              <li
                key={interest}
                className="flex flex-col gap-3 rounded-2xl bg-muted p-4 text-sm transition-transform hover:-translate-y-1"
              >
                <Icon name={focusIcons[index % focusIcons.length]} className="size-6 text-accent" />
                {interest}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <section className="space-y-5 pt-6">
        <h2 className="flex items-center gap-2.5 text-2xl display">
          <Icon name="link" className="size-5 shrink-0 text-accent" />
          Research profiles and links
        </h2>
        <ProfileLinks links={member.links} />
      </section>
      <Panel className="p-7 sm:p-9">
        <h2 className="flex items-center gap-2.5 text-2xl display">
          <Icon name="literature" className="size-5 shrink-0 text-accent" />
          Publications
        </h2>
        {publications}
      </Panel>
    </Container>
  );
}
