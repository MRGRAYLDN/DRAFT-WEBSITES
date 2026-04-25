import Link from "next/link";
import { navLinks } from "@/data/navigation";
import { MapPin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-green text-brand-cream">
      {/* Top gold line */}
      <div className="h-0.5 bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">

          {/* Brand column */}
          <div>
            <div className="mb-4">
              <span className="font-display text-2xl text-brand-cream font-semibold">
                Montecani
              </span>
              <br />
              <span className="font-sans text-brand-gold-light text-xs tracking-[0.2em] uppercase">
                Italian Spinone
              </span>
            </div>
            <div className="flex items-start gap-2 text-brand-cream/60 font-sans text-sm mb-2">
              <MapPin size={14} className="mt-0.5 flex-shrink-0 text-brand-gold-light" />
              <span>Radstock, Somerset, England</span>
            </div>
            <div className="flex items-center gap-2 text-brand-cream/60 font-sans text-sm">
              <Mail size={14} className="flex-shrink-0 text-brand-gold-light" />
              <Link href="/contact" className="hover:text-brand-cream transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-[11px] tracking-[0.25em] uppercase text-brand-gold-light font-semibold mb-5">
              Quick Links
            </h4>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block font-sans text-sm text-brand-cream/65 hover:text-brand-cream transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* About blurb */}
          <div>
            <h4 className="font-sans text-[11px] tracking-[0.25em] uppercase text-brand-gold-light font-semibold mb-5">
              About Montecani
            </h4>
            <p className="font-body text-brand-cream/55 text-sm leading-relaxed">
              A family-run Italian Spinone kennel based in Radstock, Somerset.
              Breeding, showing and celebrating this wonderful breed since 1990.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-brand-gold/30" />
              <PawIcon />
              <span className="h-px flex-1 bg-brand-gold/30" />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-brand-cream/35 text-xs">
            &copy; {year} Montecani Italian Spinone. All rights reserved.
          </p>
          <p className="font-sans text-brand-cream/25 text-xs">
            Radstock · Somerset · England
          </p>
        </div>
      </div>
    </footer>
  );
}

function PawIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 80 80" className="fill-brand-gold opacity-40" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="52" rx="14" ry="12" />
      <ellipse cx="22" cy="36" rx="7" ry="6" />
      <ellipse cx="33" cy="28" rx="7" ry="6" />
      <ellipse cx="47" cy="28" rx="7" ry="6" />
      <ellipse cx="58" cy="36" rx="7" ry="6" />
    </svg>
  );
}
