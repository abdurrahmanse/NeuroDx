import type { IconName } from "@/shared/ui/icon";

const eyebrows: Record<string, IconName> = {
  About: "info",
  Activities: "list",
  "Also available": "grid",
  Contact: "mail",
  Details: "file",
  Enquiry: "message",
  Explore: "compass",
  Handover: "gift",
  "How it works": "route",
  "Keep exploring": "compass",
  Library: "library",
  Members: "users",
  Mission: "target",
  Models: "map",
  Notes: "note",
  Overview: "search",
  Privacy: "lock",
  Process: "repeat",
  Publications: "literature",
  Questions: "question",
  "Who we are": "compass",
  "Our purpose": "target",
  "Working with us": "handshake",
  Reading: "literature",
  Research: "map",
  "Research areas": "map",
  Result: "check",
  Service: "handshake",
  Services: "handshake",
  Stages: "layers",
  "Stages involved": "layers",
  Team: "users",
  "What we offer": "handshake",
};

/** A matching icon for every small section heading. */
export const eyebrowIcon = (eyebrow: string): IconName =>
  eyebrows[eyebrow] ?? (eyebrow.startsWith("Stage") ? "layers" : "lightbulb");
