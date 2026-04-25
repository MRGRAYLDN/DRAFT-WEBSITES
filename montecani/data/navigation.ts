// data/navigation.ts
// ─────────────────────────────────────────────
// Edit the label or href here to change the top navigation.
// ─────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home",             href: "/" },
  { label: "About Montecani", href: "/about" },
  { label: "Our Dogs",        href: "/our-dogs" },
  { label: "Litters",         href: "/litters" },
  { label: "Show Team",       href: "/show-team" },
  { label: "Gallery",         href: "/gallery" },
  { label: "Contact",         href: "/contact" },
];
