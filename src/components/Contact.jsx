import React from 'react';
import { contact } from '../data/siteData';
import { Clock, Mail, MapPin, Phone } from './icons';

function Contact() {
  return (
    <section id="kontakt" className="section-padding bg-cream">
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow">Kontakt</p>
            <h2 className="section-title">Odwiedź naszą pracownię na Mokotowskiej.</h2>
            <p className="section-lead">
              Przyjmujemy zamówienia online, telefonicznie oraz na miejscu. Po odbiór tortów najlepiej przyjść w ustalonym przedziale
              godzinowym.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="premium-card p-6">
              <MapPin className="text-rose" size={24} />
              <h3 className="mt-4 font-serif text-2xl font-bold text-cocoa">Adres</h3>
              <p className="mt-2 text-sm leading-6 text-chocolate/75">{contact.address}</p>
            </article>
            <article className="premium-card p-6">
              <Phone className="text-rose" size={24} />
              <h3 className="mt-4 font-serif text-2xl font-bold text-cocoa">Telefon</h3>
              <a href={`tel:${contact.phone.replaceAll(' ', '')}`} className="mt-2 block text-sm font-bold text-chocolate/80 hover:text-rose">
                {contact.phone}
              </a>
            </article>
            <article className="premium-card p-6">
              <Mail className="text-rose" size={24} />
              <h3 className="mt-4 font-serif text-2xl font-bold text-cocoa">Email</h3>
              <a href={`mailto:${contact.email}`} className="mt-2 block break-words text-sm font-bold text-chocolate/80 hover:text-rose">
                {contact.email}
              </a>
            </article>
            <article className="premium-card p-6">
              <Clock className="text-rose" size={24} />
              <h3 className="mt-4 font-serif text-2xl font-bold text-cocoa">Godziny</h3>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-chocolate/75">
                {contact.hours.map((hour) => (
                  <li key={hour}>{hour}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        <div className="mt-8 grid gap-6 rounded-lg bg-cocoa p-6 text-white md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-serif text-2xl font-bold">Obserwuj świeże realizacje</p>
            <p className="mt-2 text-sm leading-6 text-white/70">Nowe torty, sezonowe smaki i krótkie terminy publikujemy w mediach społecznościowych.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {contact.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:border-gold hover:text-gold"
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
