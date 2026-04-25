"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="bg-brand-cream py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative element */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-16 bg-brand-gold" />
            <PawIcon />
            <span className="h-px w-16 bg-brand-gold" />
          </div>

          <h2 className="font-display text-4xl md:text-5xl text-brand-green font-semibold mb-5">
            Interested in{" "}
            <span className="italic text-brand-brown">Montecani?</span>
          </h2>

          <p className="font-body text-brand-green/75 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Whether you are looking to learn more about the breed, view our dogs,
            ask about litters or reconnect with Montecani history, please do get
            in touch. We love hearing from fellow Italian Spinone enthusiasts.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-9 py-4 bg-brand-green text-brand-cream font-sans font-semibold text-base rounded-full hover:bg-brand-green-mid transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Mail size={18} />
            Contact Us
          </Link>

          {/* Location note */}
          <p className="mt-8 font-sans text-brand-green/40 text-sm tracking-wide">
            Montecani Italian Spinone · Radstock, Somerset, England
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function PawIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 80 80" className="fill-brand-gold opacity-70" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="52" rx="14" ry="12" />
      <ellipse cx="22" cy="36" rx="7" ry="6" />
      <ellipse cx="33" cy="28" rx="7" ry="6" />
      <ellipse cx="47" cy="28" rx="7" ry="6" />
      <ellipse cx="58" cy="36" rx="7" ry="6" />
    </svg>
  );
}
