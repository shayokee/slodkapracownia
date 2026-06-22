import React from 'react';
import { navLinks } from '../data/siteData';

function Footer() {
  return (
    <footer className="bg-cocoa px-5 py-10 text-white sm:px-8 lg:px-12">
      <div className="container-wide flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#start" className="font-serif text-3xl font-bold">
            Słodka Pracownia
          </a>
          <p className="mt-2 text-sm text-white/60">Ręcznie robione torty, ciasta i desery premium w Warszawie.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-white/70 transition hover:text-gold">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="container-wide mt-8 border-t border-white/10 pt-6 text-sm text-white/50">
        © 2026 Słodka Pracownia. Rzemieślnicza cukiernia premium w Warszawie.
      </div>
    </footer>
  );
}

export default Footer;
