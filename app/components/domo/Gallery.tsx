'use client';

import React from 'react';

// Placeholders de imágenes que puedes cambiar luego en tus constantes si lo deseas
const images = [
  "https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542314831-c53cd3816002?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop"
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-light text-emerald-900 mb-6">Galería del Domo</h2>
        <p className="text-lg text-stone-600">Un vistazo a tu próximo refugio en el bosque.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {images.map((src, idx) => (
          <div key={idx} className="relative aspect-video overflow-hidden rounded-2xl group">
            <img 
              src={src} 
              alt={`Vista del domo ${idx + 1}`} 
              className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-emerald-900/10 group-hover:bg-transparent transition-colors duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}