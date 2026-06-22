import React from 'react';
import { menuItems } from '../data/siteData';

function MenuCatalog() {
  return (
    <section id="menu" className="section-padding bg-cream">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Menu</p>
          <h2 className="section-title mx-auto">Menu z cenami orientacyjnymi.</h2>
          <p className="section-lead mx-auto">
            Ceny zależą od wielkości, dekoracji, sezonowych owoców i terminu. Dokładną wycenę potwierdzamy po krótkiej rozmowie.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {menuItems.map((item) => (
            <article key={item.name} className="rounded-lg border border-cocoa/10 bg-white/85 p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-soft">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-2xl font-bold text-cocoa">{item.name}</h3>
                    <span className="rounded-full bg-linen px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-chocolate/65">{item.tag}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-chocolate/70">{item.detail}</p>
                </div>
                <p className="min-w-fit rounded-full bg-blush/80 px-4 py-2 text-sm font-bold text-cocoa sm:text-right">{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MenuCatalog;
