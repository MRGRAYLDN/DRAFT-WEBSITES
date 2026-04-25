"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// ─────────────────────────────────────────────────────────────
// WELCOME IMAGE: Replace with your preferred central dog photo.
// ─────────────────────────────────────────────────────────────
const WELCOME_IMAGE =
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80";

export default function Welcome() {
  return (
    <section className="bg-brand-cream py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-brand-gold" />
              <span className="font-sans text-brand-gold text-xs tracking-[0.25em] uppercase font-medium">
                Welcome
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl text-brand-green font-semibold leading-tight mb-6">
              Welcome to{" "}
              <span className="italic text-brand-brown">Montecani</span>
            </h2>

            <div className="space-y-4 font-body text-brand-green/80 text-lg leading-relaxed">
              <p>
                Montecani is a family-run kennel dedicated entirely to the
                Italian Spinone — one of the oldest and most beloved of all the
                Italian gun dog breeds. Based in the beautiful Somerset
                countryside, we have spent decades nurturing a deep love for
                this breed.
              </p>
              <p>
                Our dogs are bred for character, health, and quality — faithful
                to the true nature of the Italian Spinone. We are proud of our
                show achievements and equally proud of the wonderful companion
                dogs our breeding lines have produced over the years.
              </p>
              <p>
                Whether you are a first-time Spinone enthusiast or a long-time
                admirer of the breed, we hope you enjoy exploring Montecani.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-brand-beige" />
              <PawIcon />
              <div className="h-px flex-1 bg-brand-beige" />
            </div>
          </motion.div>

          {/* Image card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative border offset */}
            <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border-2 border-brand-gold/30" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
              <Image
                src={WELCOME_IMAGE}
                alt="Italian Spinone at Montecani"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-green/80 to-transparent p-6">
                <p className="font-display text-brand-cream text-lg italic">
                  &ldquo;Unique, expressive, beautiful and full of character.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PawIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 80 80" className="text-brand-gold fill-current opacity-60" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="52" rx="14" ry="12" />
      <ellipse cx="22" cy="36" rx="7" ry="6" />
      <ellipse cx="33" cy="28" rx="7" ry="6" />
      <ellipse cx="47" cy="28" rx="7" ry="6" />
      <ellipse cx="58" cy="36" rx="7" ry="6" />
    </svg>
  );
}
