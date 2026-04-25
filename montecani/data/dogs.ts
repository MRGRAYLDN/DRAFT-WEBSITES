// data/dogs.ts
// ─────────────────────────────────────────────
// Replace `image` with a real path (e.g. "/images/dogs/pinot.jpg") or an
// absolute URL when you have your own photography.
// ─────────────────────────────────────────────

export type DogTag =
  | "Foundation Dog"
  | "Import"
  | "Show Line"
  | "Memory"
  | "Champion";

export interface Dog {
  id: string;
  name: string;
  caption: string;
  tag?: DogTag;
  /** Replace with "/images/dogs/filename.jpg" when you have real photos */
  image: string;
}

export const dogs: Dog[] = [
  {
    id: "pinot",
    name: "Gaesten Pinot Rosa Del Montecani",
    caption: "One of the earliest foundation dogs that shaped the Montecani line.",
    tag: "Foundation Dog",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
  },
  {
    id: "armando",
    name: "Armando Nannina",
    caption: "A beloved dog whose character defined the early years of Montecani.",
    tag: "Foundation Dog",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
  },
  {
    id: "sirmione",
    name: "Stowlodge Sirmione at Tribart",
    caption: "The very first Italian Spinone encountered — the spark that started everything.",
    tag: "Memory",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
  },
  {
    id: "elda",
    name: "Elda Di Bussolengo",
    caption: "An Italian import who brought new lines and character to Montecani.",
    tag: "Import",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
  },
  {
    id: "lucania",
    name: "Lucania Isola of Tribart",
    caption: "A proud member of the early Tribart connection and show line.",
    tag: "Show Line",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
  },
  {
    id: "dira",
    name: "Dira Del Benaco",
    caption: "Part of the Italian heritage woven into the Montecani story.",
    tag: "Import",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
  },
  {
    id: "mia",
    name: "IT CH Mia Del Rodano",
    caption: "Italian Champion and a shining example of Montecani's show achievements.",
    tag: "Champion",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
  },
];
