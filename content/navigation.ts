export const navigation = [
  { href: "/research", icon: "map", label: "Research" },
  { href: "/services", icon: "handshake", label: "Services" },
  { href: "/process", icon: "repeat", label: "Process" },
  { href: "/publications", icon: "literature", label: "Publications" },
  { href: "/team", icon: "users", label: "Team" },
] as const;

export const contactLink = { href: "/contact", icon: "mail", label: "Contact" } as const;

export const footerLinks = [
  ...navigation,
  { href: "/notes", icon: "note", label: "Notes" },
  { href: "/about", icon: "info", label: "About" },
  { href: "/privacy", icon: "lock", label: "Privacy" },
  contactLink,
];
