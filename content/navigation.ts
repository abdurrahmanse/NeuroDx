/** In reading order: who we are, what we do, how we do it, what came of it. */
export const navigation = [
  { href: "/about", icon: "info", label: "About" },
  { href: "/team", icon: "users", label: "Team" },
  { href: "/services", icon: "handshake", label: "Services" },
  { href: "/research", icon: "map", label: "Research" },
  { href: "/process", icon: "repeat", label: "Process" },
  { href: "/publications", icon: "literature", label: "Publications" },
] as const;

export const contactLink = { href: "/contact", icon: "mail", label: "Contact" } as const;

export const footerLinks = [
  ...navigation,
  { href: "/notes", icon: "note", label: "Notes" },
  { href: "/privacy", icon: "lock", label: "Privacy" },
  contactLink,
];
