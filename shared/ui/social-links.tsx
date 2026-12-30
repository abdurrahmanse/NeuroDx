import { FaEnvelope, FaGithub, FaGoogleScholar, FaLinkedin } from "react-icons/fa6";

const icons = {
  github: { icon: FaGithub, label: "GitHub" },
  scholar: { icon: FaGoogleScholar, label: "Google Scholar" },
  linkedin: { icon: FaLinkedin, label: "LinkedIn" },
  email: { icon: FaEnvelope, label: "Email" },
};

export function SocialLinks({ links }: { links: Partial<Record<keyof typeof icons, string>> }) {
  const entries = (Object.keys(icons) as (keyof typeof icons)[]).filter((key) => links[key]);
  return (
    <ul className="flex gap-4">
      {entries.map((key) => {
        const { icon: Icon, label } = icons[key];
        const href = key === "email" ? `mailto:${links[key]}` : links[key];
        return (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
