import React from 'react';
import { categories } from '../data/siteData';
import { ArrowUpRight } from './icons';

function Categories() {
  return (
    <section className="section-padding bg-porcelain">
      <div className="container-wide">
        <p className="eyebrow">Kategorie</p>
        <h2 className="section-title">Zamówienia dopasowane do formatu spotkania.</h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article key={category.title} className="group overflow-hidden rounded-lg bg-cocoa text-white shadow-soft">
              <div className="aspect-[5/4] overflow-hidden">
                <img src={category.image} alt={category.title} className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-2xl font-bold">{category.title}</h3>
                  <ArrowUpRight size={19} className="text-gold" />
                </div>
                <p className="mt-3 text-sm leading-6 text-white/75">{category.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
