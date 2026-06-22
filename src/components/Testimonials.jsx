import React from 'react';
import { testimonials } from '../data/siteData';
import { Star } from './icons';

function Testimonials() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Opinie</p>
          <h2 className="section-title mx-auto">Zaufanie budowane smakiem i spokojną obsługą.</h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="premium-card p-6">
              <div className="flex gap-1 text-gold" aria-label="Ocena 5 na 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-5 text-base leading-8 text-chocolate/80">„{testimonial.quote}”</blockquote>
              <div className="mt-6 border-t border-cocoa/10 pt-5">
                <p className="font-serif text-xl font-bold text-cocoa">{testimonial.name}</p>
                <p className="mt-1 text-sm text-chocolate/60">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
