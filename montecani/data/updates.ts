// data/updates.ts
// ─────────────────────────────────────────────
// Edit litter card content here.
// ─────────────────────────────────────────────

export interface LitterCard {
  id: string;
  title: string;
  description: string;
  href: string;
  /** Replace with real image path when available */
  image: string;
}

export const litterCards: LitterCard[] = [
  {
    id: "latest",
    title: "Latest Litter",
    description:
      "Our most recent Montecani litter — meet the newest arrivals and follow their early weeks.",
    href: "/litters",
    image: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=600&q=80",
  },
  {
    id: "forthcoming",
    title: "Forthcoming Litters",
    description:
      "Planning is underway for future litters. Get in touch early if you are interested in a Montecani puppy.",
    href: "/litters",
    image: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=600&q=80",
  },
  {
    id: "pups",
    title: "Montecani Pups",
    description:
      "Browse photos and updates from previous litters — a window into the Montecani family over the years.",
    href: "/litters",
    image: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=600&q=80",
  },
];
