"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { DOMO_DATA } from '@/lib/constants/domo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Detectar scroll para el efecto sticky
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-emerald-950/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo / Título */}
        <div className="text-2xl font-light text-stone-50 tracking-widest">
          LA VIEJA <span className="font-semibold text-amber-500">ADVENTURES</span>
        </div>

        {/* Menú Desktop */}
        <div className="hidden md:flex space-x-8 text-stone-100 font-medium">
          <a href="#experiencia" className="hover:text-amber-500 transition-colors">Experiencia</a>
          <a href="#galeria" className="hover:text-amber-500 transition-colors">Galería</a>
          <a href="#tarifas" className="hover:text-amber-500 transition-colors">Tarifas</a>
          <a 
            href={`https://wa.me/${DOMO_DATA.contact.whatsappNumber}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-amber-600 hover:bg-amber-500 px-5 py-2 rounded-full transition-colors text-white"
          >
            Reservar
          </a>
        </div>

        {/* Botón Menú Móvil */}
        <button className="md:hidden text-stone-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menú Móvil Desplegable */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-emerald-950 border-t border-emerald-800 flex flex-col px-6 py-4 space-y-4 shadow-xl">
          <a href="#experiencia" onClick={() => setMobileMenuOpen(false)} className="text-stone-100 hover:text-amber-500">Experiencia</a>
          <a href="#galeria" onClick={() => setMobileMenuOpen(false)} className="text-stone-100 hover:text-amber-500">Galería</a>
          <a href="#tarifas" onClick={() => setMobileMenuOpen(false)} className="text-stone-100 hover:text-amber-500">Tarifas</a>
        </div>
      )}
    </nav>
  );
}