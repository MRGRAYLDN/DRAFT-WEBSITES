"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/data/navigation";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-brand-green/98 backdrop-blur-sm shadow-lg"
          : "bg-brand-green/90 backdrop-blur-sm"
      }`}
    >
      {/* Top accent line */}
      <div className="h-0.5 bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo / wordmark */}
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-display text-brand-cream text-lg md:text-xl font-semibold tracking-wide group-hover:text-brand-gold-light transition-colors duration-300">
              Montecani
            </span>
            <span className="font-sans text-brand-beige text-[10px] md:text-xs tracking-[0.2em] uppercase opacity-80">
              Italian Spinone · Somerset
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 font-sans text-sm tracking-wide transition-colors duration-200 rounded-sm group ${
                    active
                      ? "text-brand-gold-light"
                      : "text-brand-cream/85 hover:text-brand-cream"
                  }`}
                >
                  {link.label}
                  {/* Active underline */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-0.5 bg-brand-gold-light rounded-full transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="md:hidden p-2 rounded-md text-brand-cream hover:text-brand-gold-light hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-brand-green border-t border-white/10"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => {
                const active = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`block px-4 py-3 rounded-lg font-sans text-base tracking-wide transition-all duration-200 ${
                        active
                          ? "bg-white/15 text-brand-gold-light font-medium"
                          : "text-brand-cream/85 hover:bg-white/10 hover:text-brand-cream"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <div className="px-8 pb-6 pt-2 border-t border-white/10">
              <p className="font-sans text-xs text-brand-beige/60 tracking-widest uppercase">
                Radstock · Somerset · England
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
