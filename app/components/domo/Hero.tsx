'use client';

import React from 'react';
import { DOMO_DATA } from '@/lib/constants/domo';

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with dark overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${DOMO_DATA.hero.backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-emerald-950/60" /> {/* Capa verde oscuro semitransparente */}

      {/* Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl font-light text-stone-50 tracking-wider mb-4 animate-fade-in-up">
          {DOMO_DATA.hero.title}
        </h1>
        <p className="text-lg md:text-2xl text-stone-200 font-light mb-10 max-w-2xl mx-auto">
          {DOMO_DATA.hero.subtitle}
        </p>
        <a 
          href={`https://wa.me/${DOMO_DATA.contact.whatsappNumber}?text=${encodeURIComponent(DOMO_DATA.contact.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-amber-600 hover:bg-amber-500 text-stone-50 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-900/20"
        >
          {DOMO_DATA.hero.ctaText}
        </a>
      </div>
    </div>
  );
}