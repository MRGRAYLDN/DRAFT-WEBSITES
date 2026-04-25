"use client";

import { motion } from "framer-motion";
import { Heart, Smile, Users, Wheat, Scissors, Star } from "lucide-react";

const qualities = [
  {
    icon: Heart,
    title: "Gentle Temperament",
    description:
      "The Italian Spinone is famously calm, patient and affectionate — a breed that wears its heart on its sleeve.",
  },
  {
    icon: Smile,
    title: "Expressive Character",
    description:
      "Few breeds communicate as vividly with their eyes and expressions. A Spinone's face tells a thousand stories.",
  },
  {
    icon: Users,
    title: "Loyal Family Companion",
    description:
      "Devoted to family life, the Spinone bonds deeply with people of all ages and thrives on companionship.",
  },
  {
    icon: Wheat,
    title: "Strong Working Heritage",
    description:
      "One of the oldest gun dog breeds, the Spinone brings centuries of fieldwork, intelligence and versatility.",
  },
  {
    icon: Scissors,
    title: "Distinctive Coat & Appearance",
    description:
      "The rough, wiry coat, amber eyes and noble head make the Spinone unmistakeable in any company.",
  },
  {
    icon: Star,
    title: "Wonderful Show Presence",
    description:
      "Commanding in the ring and captivating at its best — the Italian Spinone draws admiring eyes wherever it goes.",
  },
];

export default function BreedQualities() {
  return (
    <section className="bg-brand-cream py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-12 bg-brand-gold" />
            <span className="font-sans text-brand-gold text-xs tracking-[0.3em] uppercase font-medium">
              The Breed
            </span>
            <span className="h-px w-12 bg-brand-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-brand-green font-semibold mb-4">
            Why We Love the{" "}
            <span className="italic text-brand-brown">Italian Spinone</span>
          </h2>
          <p className="font-body text-brand-green/70 text-lg max-w-xl mx-auto">
            A breed unlike any other — soulful, steadfast and spectacularly individual.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualities.map((q, i) => {
            const Icon = q.icon;
            return (
              <motion.div
                key={q.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-md border border-brand-beige/60 hover:border-brand-gold/30 transition-all duration-300"
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
                  <div className="absolute top-0 right-0 w-8 h-8 bg-brand-gold/10 rounded-bl-full" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-brand-green/10 flex items-center justify-center group-hover:bg-brand-green/15 transition-colors duration-300">
                    <Icon size={20} className="text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-brand-green font-semibold mb-2">
                      {q.title}
                    </h3>
                    <p className="font-sans text-brand-green/65 text-sm leading-relaxed">
                      {q.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
