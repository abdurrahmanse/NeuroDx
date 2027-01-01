/** In reading order: who we are, what we do, how we do it, what came of it. */
export const navigation = [
  { href: "/about", icon: "info", label: "About" },
  { href: "/team", icon: "users", label: "Team" },
  { href: "/services", icon: "handshake", label: "Services" },
  { href: "/research", icon: "map", label: "Research" },
  { href: "/process", icon: "repeat", label: "Process" },
  { href: "/publications", icon: "literature", label: "Publications" },
  { href: "/notes", icon: "note", label: "Notes" },
] as const;

export const contactLink = { href: "/contact", icon: "mail", label: "Contact" } as const;

const homeLink = { href: "/", icon: "home", label: "Home" } as const;

const pages = [...navigation, contactLink];
const page = (href: (typeof pages)[number]["href"]) => pages.find((link) => link.href === href)!;

/** Small screens: the bottom bar, in thumb order. The middle one is raised. */
export const dockLinks = [homeLink, page("/services"), page("/research"), page("/publications")];

/** Everything the bottom bar has no room for. */
export const moreLinks = pages.filter((link) => !dockLinks.some((docked) => docked.href === link.href));

export const footerLinks = [...navigation, { href: "/privacy", icon: "lock", label: "Privacy" }, contactLink];
