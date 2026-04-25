"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { dogs, type DogTag } from "@/data/dogs";
import { ArrowRight } from "lucide-react";

const TAG_STYLES: Record<DogTag, string> = {
  "Foundation Dog": "bg-brand-brown/20 text-brand-brown border-brand-brown/30",
  "Import":         "bg-brand-green-mid/20 text-brand-green-mid border-brand-green-mid/30",
  "Show Line":      "bg-brand-gold/20 text-brand-gold border-brand-gold/30",
  "Memory":         "bg-purple-700/15 text-purple-700 border-purple-700/20",
  "Champion":       "bg-amber-600/20 text-amber-700 border-amber-600/30",
};

export default function DogGallery() {
  return (
    <section className="bg-brand-cream-dark py-20 md:py-28">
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
              The Dogs
            </span>
            <span className="h-px w-12 bg-brand-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-brand-green font-semibold mb-4">
            Featured Dogs &amp;{" "}
            <span className="italic text-brand-brown">Foundations</span>
          </h2>
          <p className="font-body text-brand-green/70 text-lg max-w-2xl mx-auto">
            The dogs who shaped Montecani — from the very first encounters to
            champions, imports and beloved companions.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dogs.map((dog, i) => (
            <motion.div
              key={dog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-400 border border-brand-beige/50"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dog.image}
                  alt={dog.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Tag */}
                {dog.tag && (
                  <div className="absolute top-3 left-3">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold border tracking-wide ${
                        TAG_STYLES[dog.tag]
                      } bg-white/90 backdrop-blur-sm`}
                    >
                      {dog.tag}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-display text-sm text-brand-green font-semibold leading-snug mb-1.5">
                  {dog.name}
                </h3>
                <p className="font-sans text-brand-green/65 text-xs leading-relaxed">
                  {dog.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/our-dogs"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-green text-brand-cream font-sans font-medium text-sm rounded-full hover:bg-brand-green-mid transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            View All Our Dogs
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
