"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

// ─────────────────────────────────────────────────────────────
// HERO IMAGE: Replace the CSS background-image URL below with
// your real Italian Spinone photography.
// ─────────────────────────────────────────────────────────────
const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1800&q=85";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url("${HERO_IMAGE_URL}")`,
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
      }}
    >
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-green/70 via-brand-green/50 to-brand-green/80" />

      {/* Paw texture overlay */}
      <div className="absolute inset-0 paw-texture opacity-30" />

      {/* Decorative top vignette */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-brand-green/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <span className="h-px w-16 bg-brand-gold-light" />
          <span className="font-sans text-brand-gold-light text-xs tracking-[0.3em] uppercase">
            Est. 1990
          </span>
          <span className="h-px w-16 bg-brand-gold-light" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-brand-cream font-semibold leading-[1.1] mb-4"
        >
          Montecani
          <br />
          <span className="italic text-brand-gold-light">Italian Spinone</span>
        </motion.h1>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="font-sans text-brand-beige text-sm tracking-[0.2em] uppercase mb-6"
        >
          Radstock · Somerset · England
        </motion.p>

        {/* Strapline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-body text-brand-cream/90 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          A family-run Italian Spinone kennel with a proud history of breeding,
          showing and celebrating this wonderful breed.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/our-dogs"
            className="px-8 py-3.5 bg-brand-gold text-brand-green font-sans font-semibold text-sm tracking-wide rounded-full hover:bg-brand-gold-light transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            View Our Dogs
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3.5 bg-transparent border-2 border-brand-cream/70 text-brand-cream font-sans font-semibold text-sm tracking-wide rounded-full hover:bg-white/10 hover:border-brand-cream transition-all duration-300"
          >
            Contact Montecani
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-cream/60"
      >
        <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>

      {/* Bottom wave transition */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-14"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,60 C360,20 1080,20 1440,60 L1440,60 L0,60 Z"
            fill="#F5EFE0"
          />
        </svg>
      </div>
    </section>
  );
}
