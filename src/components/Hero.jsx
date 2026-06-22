import React from 'react';
import { heroAccentImage, heroImage } from '../data/siteData';
import { ArrowRight, MapPin, Sparkles } from './icons';

function Hero() {
  return (
    <section id="start" className="relative overflow-hidden bg-cream pt-24 sm:pt-28">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent" aria-hidden="true" />
      <div className="container-wide relative grid min-h-[calc(100vh-5rem)] items-center gap-12 px-5 pb-24 sm:px-8 sm:pb-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
        <div className="max-w-3xl">
          <p className="eyebrow">Rzemieślnicza cukiernia w Warszawie</p>
          <h1 className="mt-5 font-serif text-5xl font-bold leading-[0.95] text-cocoa sm:text-6xl lg:text-7xl">
            Torty i desery, które smakują tak dobrze, jak wyglądają.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-chocolate/80">
            Słodka Pracownia tworzy torty, makaroniki i desery na zamówienie dla rodzin, par młodych i firm.
            Pracujemy ręcznie, z dobrych składników, bez pośpiechu i bez przypadkowych dekoracji.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#zamowienie" className="primary-button">
              Zapytaj o termin <ArrowRight size={18} />
            </a>
            <a href="#menu" className="secondary-button">
              Zobacz menu
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ['4.9/5', 'średnia opinii'],
              ['48 h', 'na małe zamówienia'],
              ['100%', 'ręczne wykonanie'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-cocoa/10 bg-white/75 p-4 shadow-card">
                <strong className="block font-serif text-3xl font-bold text-cocoa">{value}</strong>
                <span className="mt-1 block text-xs font-bold uppercase tracking-[0.16em] text-chocolate/60">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -right-4 top-12 hidden w-40 rounded-lg border border-white/70 bg-white/85 p-3 shadow-soft backdrop-blur sm:block lg:-right-8">
            <img src={heroAccentImage} alt="Makaroniki premium" className="aspect-square rounded-md object-cover" />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-rose">Boxy prezentowe</p>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-white/70 shadow-soft">
            <img src={heroImage} alt="Tort premium z kremem i owocami" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-8 left-4 right-4 rounded-lg border border-white/70 bg-white/90 p-5 shadow-soft backdrop-blur sm:left-8 sm:right-auto sm:w-80">
            <div className="flex items-start gap-3">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-rose">
                <Sparkles size={18} />
              </span>
              <div>
                <p className="font-serif text-2xl font-bold text-cocoa">Smak dopasowany do okazji</p>
                <p className="mt-1 text-sm leading-6 text-chocolate/75">
                  Degustacje tortów weselnych, projekty dekoracji i odbiór w centrum Warszawy.
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-chocolate/75">
              <MapPin size={17} className="text-gold" /> ul. Mokotowska 24, Warszawa
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
