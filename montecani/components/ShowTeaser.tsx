"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Images, ArrowRight } from "lucide-react";

// ─────────────────────────────────────────────────────────────
// SHOW TEASER BG: Replace with your show/gallery photography
// ─────────────────────────────────────────────────────────────
const SHOW_BG =
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1600&q=80";

const highlights = [
  "Three decades of Kennel Club shows",
  "Multiple champions across the years",
  "Italian imports and international connections",
  "Hall of Fame spanning Montecani's full history",
];

export default function ShowTeaser() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${SHOW_BG}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-brand-green/85" />
      <div className="absolute inset-0 paw-texture opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-brand-gold-light" />
              <span className="font-sans text-brand-gold-light text-xs tracking-[0.3em] uppercase">Show &amp; History</span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl text-brand-cream font-semibold leading-tight mb-6">
              A Legacy of{" "}
              <span className="italic text-brand-gold-light">Achievement</span>
            </h2>

            <p className="font-body text-brand-cream/80 text-lg leading-relaxed mb-8">
              From the first show ring appearances in the early 1990s to decades
              of Montecani champions and memories, the Montecani show story is
              one of passion, dedication and pride in the Italian Spinone.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-3 font-sans text-brand-cream/75 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold-light flex-shrink-0" />
                  {h}
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/show-team"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-gold text-brand-green font-sans font-semibold text-sm rounded-full hover:bg-brand-gold-light transition-colors duration-300 shadow-lg"
              >
                <Trophy size={16} />
                View Show Team
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-brand-cream/50 text-brand-cream font-sans font-semibold text-sm rounded-full hover:bg-white/10 hover:border-brand-cream transition-all duration-300"
              >
                <Images size={16} />
                View Gallery
              </Link>
            </div>
          </motion.div>

          {/* Right: stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-5"
          >
            {[
              { num: "1990", label: "Kennel Affix Granted" },
              { num: "35+", label: "Years of the Breed" },
              { num: "IT CH", label: "Italian Champion Dogs" },
              { num: "∞", label: "Memories & Milestones" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors duration-300"
              >
                <div className="font-display text-3xl md:text-4xl text-brand-gold-light font-semibold mb-2">
                  {stat.num}
                </div>
                <div className="font-sans text-brand-cream/70 text-xs tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
