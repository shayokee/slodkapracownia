import React from 'react';
import { bestsellers } from '../data/siteData';

function Bestsellers() {
  return (
    <section id="bestsellery" className="section-padding bg-cream">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Bestsellery</p>
            <h2 className="section-title">Najczęściej wybierane słodkości z naszej pracowni.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-chocolate/75">
            Każdy produkt przygotowujemy na zamówienie, dlatego smak, kolorystykę i dekorację można dopasować do okazji.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {bestsellers.map((item) => (
            <article key={item.name} className="premium-card group overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-rose">
                  {item.badge}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl font-bold leading-tight text-cocoa">{item.name}</h3>
                  <span className="shrink-0 rounded-full bg-blush px-3.5 py-1.5 text-sm font-bold text-cocoa">{item.price}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-chocolate/75">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Bestsellers;
