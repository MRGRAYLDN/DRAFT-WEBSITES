"use client";

import { motion } from "framer-motion";

const timelineItems = [
  {
    year: "1985",
    heading: "A Breed Like No Other",
    body: "My first encounter with an Italian Spinone came through my Aunt, Pat Bastin of Tribart, who had just acquired Stowlodge Sirmione of Tribart. The breed was unlike anything I had seen before — unique, expressive, beautiful and full of character. That moment changed everything.",
  },
  {
    year: "Late 1980s",
    heading: "Building the Foundations",
    body: "Over the years that followed, a deep affection for the Spinone grew. I visited Italian imports, spent time with experienced Spinone owners, attended shows across the country, and began carefully laying the groundwork for what would become Montecani. Dogs such as Gaesten Pinot Rosa Del Montecani and Armando Nannina became woven into the early story of the kennel.",
  },
  {
    year: "1990",
    heading: "The Montecani Affix",
    body: "The Kennel Club granted the Montecani affix in 1990. From that moment, the kennel had an identity — a name rooted in love for the breed, responsible breeding, show quality and the preservation of the true Italian Spinone character. Three decades of dedication followed.",
  },
  {
    year: "Today",
    heading: "A Living Legacy",
    body: "Montecani continues to be built around everything that inspired it from the beginning — companionship, character, quality and an enduring pride in this extraordinary breed. Every dog at Montecani carries forward a story that began with one remarkable encounter in 1985.",
  },
];

export default function HeritageStory() {
  return (
    <section className="bg-brand-green relative py-20 md:py-28 overflow-hidden">
      {/* Subtle paw texture */}
      <div className="absolute inset-0 paw-texture opacity-20" />

      {/* Decorative botanical-style corner */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-brand-cream">
          <path d="M100,10 Q140,60 100,100 Q60,60 100,10Z M20,100 Q70,60 100,100 Q70,140 20,100Z M180,100 Q130,60 100,100 Q130,140 180,100Z M100,190 Q140,140 100,100 Q60,140 100,190Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-12 bg-brand-gold-light" />
            <span className="font-sans text-brand-gold-light text-xs tracking-[0.3em] uppercase">Our Story</span>
            <span className="h-px w-12 bg-brand-gold-light" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-brand-cream font-semibold">
            A Heritage Built on{" "}
            <span className="italic text-brand-gold-light">Passion</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-brand-gold/30 -translate-x-1/2" />

          <div className="space-y-12">
            {timelineItems.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className={`relative grid md:grid-cols-2 gap-6 md:gap-0 items-center ${
                    isLeft ? "" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Year bubble — centred on the line */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center z-10">
                    <div className="w-14 h-14 rounded-full bg-brand-gold flex items-center justify-center shadow-lg">
                      <span className="font-sans text-brand-green text-[10px] font-bold text-center leading-tight px-1">
                        {item.year}
                      </span>
                    </div>
                  </div>

                  {/* Card — alternates left / right */}
                  <div className={`md:col-span-1 ${isLeft ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors duration-300">
                      {/* Mobile year pill */}
                      <span className="md:hidden inline-block mb-2 px-3 py-1 bg-brand-gold rounded-full font-sans text-brand-green text-xs font-bold">
                        {item.year}
                      </span>
                      <h3 className="font-display text-xl text-brand-gold-light font-medium mb-3">
                        {item.heading}
                      </h3>
                      <p className="font-body text-brand-cream/80 leading-relaxed text-sm md:text-base">
                        {item.body}
                      </p>
                    </div>
                  </div>

                  {/* Empty column for alternating layout */}
                  <div className="hidden md:block md:col-span-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
