import { isDemoLink } from "../domain/demo-links";
import { IconBadge } from "@/shared/ui/icon-badge";
import type { IconType } from "react-icons";
import { FaGithub, FaGlobe, FaGoogleScholar, FaLinkedin, FaOrcid, FaResearchgate } from "react-icons/fa6";
import { ArrowUpRight } from "@/shared/ui/arrows";
import type { Member } from "../domain/member.schema";

const platforms: { key: keyof Member["links"]; label: string; about: string; icon: IconType }[] = [
  { key: "scholar", label: "Google Scholar", about: "Papers and citations", icon: FaGoogleScholar },
  { key: "orcid", label: "ORCID", about: "Researcher identifier", icon: FaOrcid },
  { key: "researchgate", label: "ResearchGate", about: "Research profile", icon: FaResearchgate },
  { key: "github", label: "GitHub", about: "Code and experiments", icon: FaGithub },
  { key: "linkedin", label: "LinkedIn", about: "Professional profile", icon: FaLinkedin },
  { key: "website", label: "Website", about: "Personal site", icon: FaGlobe },
];

/** Every research platform. Ones without an address yet are shown but not clickable. */
export function ProfileLinks({ links }: { links: Member["links"] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {platforms.map(({ key, label, about, icon: Icon }) => {
        const href = links[key];
        const body = (
          <>
            <IconBadge tone="soft" className="size-12 rounded-xl">
              <Icon aria-hidden className="size-6" />
            </IconBadge>
            <span className="min-w-0 flex-1">
              <span className="block display">{label}</span>
              <span className="block text-sm text-muted-foreground">
                {href ? (isDemoLink(href) ? "Demo link · to be updated" : about) : "Not added yet"}
              </span>
            </span>
          </>
        );
        return (
          <li key={key}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link fx-sheen relative flex items-center gap-4 overflow-hidden rounded-2xl bg-card p-4 surface transition hover:-translate-y-1"
              >
                {body}
                <ArrowUpRight className="size-4 text-muted-foreground group-hover/link:text-accent" />
              </a>
            ) : (
              <div className="flex items-center gap-4 rounded-2xl bg-muted p-4 opacity-60">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
