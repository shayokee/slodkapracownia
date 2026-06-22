import React from 'react';
import { CalendarCheck, Palette, Truck } from './icons';

const steps = [
  { icon: CalendarCheck, title: 'Termin i liczba porcji', text: 'Podaj datę odbioru, liczbę osób i charakter wydarzenia.' },
  { icon: Palette, title: 'Smak i styl', text: 'Dobierzemy krem, przełożenie, kolorystykę oraz dekoracje.' },
  { icon: Truck, title: 'Odbiór lub dowóz', text: 'Przygotujemy tort do bezpiecznego transportu po Warszawie.' },
];

function CustomCakes() {
  return (
    <section className="section-padding bg-cocoa text-white">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Torty na zamówienie</p>
          <h2 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Tort, który pasuje do miejsca, osób i atmosfery przyjęcia.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
            Tworzymy torty urodzinowe, komunijne, weselne i firmowe. Możesz przyjść z inspiracją albo zaufać nam przy projekcie
            od pierwszego szkicu po ostatni detal dekoracji.
          </p>
          <a href="#zamowienie" className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-bold text-cocoa transition hover:-translate-y-0.5 hover:bg-blush">
            Wypełnij formularz
          </a>
        </div>

        <div className="grid gap-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="rounded-lg border border-white/12 bg-white/[0.07] p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-cocoa">
                  <Icon size={21} />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">Krok {index + 1}</span>
                  <h3 className="mt-1 font-serif text-2xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">{text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomCakes;
