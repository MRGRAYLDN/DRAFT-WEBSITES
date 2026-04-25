"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { litterCards } from "@/data/updates";
import { ArrowRight } from "lucide-react";

export default function LitterUpdates() {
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
              Litters
            </span>
            <span className="h-px w-12 bg-brand-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-brand-green font-semibold mb-4">
            Montecani{" "}
            <span className="italic text-brand-brown">Puppies</span>
          </h2>
          <p className="font-body text-brand-green/70 text-lg max-w-xl mx-auto">
            Follow the latest arrivals, find out about forthcoming litters, or
            browse the history of Montecani pups.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {litterCards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-400 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl text-brand-green font-semibold mb-3">
                  {card.title}
                </h3>
                <p className="font-sans text-brand-green/65 text-sm leading-relaxed mb-5 flex-1">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-2 text-brand-green font-sans font-semibold text-sm group/link"
                >
                  <span className="border-b border-brand-gold group-hover/link:border-brand-green transition-colors">
                    Find Out More
                  </span>
                  <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
