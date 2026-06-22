import React from 'react';
import { galleryImages } from '../data/siteData';

function Gallery() {
  return (
    <section id="galeria" className="section-padding bg-porcelain">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Galeria</p>
            <h2 className="section-title">Realizacje, które dobrze wyglądają na stole i na zdjęciach.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-chocolate/75">
            Jasne kadry, miękkie kremy i dopracowane detale. Zdjęcia możesz później wymienić na własną sesję produktową.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[210px] gap-4 sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <figure
              key={image.alt}
              className={`overflow-hidden rounded-lg border border-white/70 shadow-soft ${index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''} ${index === 3 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <img src={image.src} alt={image.alt} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
