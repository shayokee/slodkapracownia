import React from 'react';
import { aboutImages } from '../data/siteData';
import { HeartHandshake, Leaf, Timer } from './icons';

const values = [
  { icon: Leaf, title: 'Składniki z charakterem', text: 'Masło, śmietanka, owoce sezonowe, belgijska czekolada i orzechy od sprawdzonych dostawców.' },
  { icon: HeartHandshake, title: 'Proces bez nerwów', text: 'Doradzamy smaki, wielkość i odbiór, żeby zamówienie było proste od pierwszej wiadomości.' },
  { icon: Timer, title: 'Świeżość na konkretną godzinę', text: 'Pieczemy partiami, planujemy terminy i przygotowujemy torty do bezpiecznego transportu.' },
];

function About() {
  return (
    <section id="o-nas" className="section-padding bg-porcelain">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          <img src={aboutImages[0]} alt="Ręczna praca w cukierni" className="h-full min-h-80 rounded-lg border border-white/70 object-cover shadow-soft" />
          <img src={aboutImages[1]} alt="Tartaletki i małe desery" className="mt-12 h-full min-h-80 rounded-lg border border-white/70 object-cover shadow-soft" />
        </div>

        <div>
          <p className="eyebrow">O pracowni</p>
          <h2 className="section-title">Polska cukiernia z rzemieślniczym sercem i nowoczesnym spokojem.</h2>
          <p className="section-lead">
            W Słodkiej Pracowni łączymy klasyczne polskie wypieki z estetyką współczesnych przyjęć.
            Obsługujemy rodzinne uroczystości, wesela, zamówienia firmowe oraz kawiarnie, które potrzebują jakości bez przypadkowości.
          </p>
          <div className="mt-8 grid gap-4">
            {values.map(({ icon: Icon, title, text }) => (
              <article key={title} className="flex gap-4 rounded-lg border border-cocoa/10 bg-cream/80 p-5 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-rose">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-cocoa">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-chocolate/75">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
