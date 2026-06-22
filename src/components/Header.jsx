import React, { useState } from 'react';
import { navLinks } from '../data/siteData';
import { Menu, X } from './icons';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cocoa/10 bg-cream/90 backdrop-blur-xl">
      <nav className="container-wide flex h-[4.5rem] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12" aria-label="Główna nawigacja">
        <a href="#start" className="group flex items-center gap-3" onClick={closeMenu}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa font-serif text-xl font-bold text-white shadow-glow sm:h-11 sm:w-11">
            S
          </span>
          <span>
            <span className="block font-serif text-xl font-bold leading-5 text-cocoa">Słodka Pracownia</span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-gold">Warszawa</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-chocolate/80 transition hover:text-rose">
              {link.label}
            </a>
          ))}
        </div>

        <a href="#zamowienie" className="primary-button hidden lg:inline-flex">
          Zamów wycenę
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/15 bg-white text-cocoa shadow-card lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Zamknij menu' : 'Otwórz menu'}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-cocoa/10 bg-cream px-5 py-5 shadow-soft lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-3 text-sm font-bold text-cocoa transition hover:bg-white"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a href="#zamowienie" className="primary-button mt-2" onClick={closeMenu}>
              Zamów wycenę
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
