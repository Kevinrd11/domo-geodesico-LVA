'use client';

import { DOMO_DATA } from '@/lib/constants/domo';
import Navbar from '@/app/components/domo/Navbar';
import Hero from '@/app/components/domo/Hero';
import Gallery from '@/app/components/domo/Gallery';
import FloatingWhatsApp from '@/app/components/domo/FloatingWhatsApp';
import { MapPin, CheckCircle2, ChevronDown } from 'lucide-react';

export default function DomoPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-emerald-200">
      <Navbar />
      <Hero />

      {/* Sección: Experiencia y Características */}
      <section id="experiencia" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light text-emerald-900 mb-6">La Experiencia</h2>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Despierta con el sonido de los ríos y aves exóticas. Nuestro domo está diseñado para ofrecerte el máximo confort sin desconectarte de la naturaleza virgen de Costa Rica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {DOMO_DATA.features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-xl font-medium text-emerald-800 mb-3">{feature.title}</h3>
              <p className="text-stone-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Gallery />

      {/* Sección: Actividades con fondo esmeralda */}
      <section className="py-24 px-6 bg-emerald-900 text-stone-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-light text-amber-500 mb-12 text-center">Aventuras Cercanas</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {DOMO_DATA.activities.map((activity, idx) => (
              <div key={idx} className="flex items-center space-x-3 group cursor-default">
                <CheckCircle2 className="text-amber-500 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-stone-300 group-hover:text-white transition-colors">{activity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección: Tarifas y FAQ */}
      <section id="tarifas" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light text-emerald-900 mb-4">Reserva tu Noche</h2>
          <p className="text-2xl font-medium text-amber-600">
            {DOMO_DATA.pricing.basePrice} <span className="text-base text-stone-500 font-normal">{DOMO_DATA.pricing.currency} / {DOMO_DATA.pricing.per}</span>
          </p>
          <div className="mt-8">
             <a 
              href={`https://wa.me/${DOMO_DATA.contact.whatsappNumber}?text=${encodeURIComponent(DOMO_DATA.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-emerald-900 hover:bg-emerald-800 text-stone-50 px-10 py-4 rounded-full text-lg font-medium transition-all duration-300"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-light text-emerald-900 mb-8 text-center">Preguntas Frecuentes</h3>
          {DOMO_DATA.faqs.map((faq, idx) => (
            <details key={idx} className="group bg-white rounded-xl border border-stone-200 overflow-hidden [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-emerald-900 font-medium">
                {faq.question}
                <ChevronDown className="transition-transform group-open:-rotate-180 text-amber-600" size={20} />
              </summary>
              <div className="px-6 pb-6 text-stone-600">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Footer minimalista */}
      <footer className="bg-stone-950 text-stone-400 py-12 px-6 text-center">
        <div className="flex justify-center items-center space-x-2 mb-6">
          <MapPin size={20} className="text-amber-600" />
          <span>{DOMO_DATA.contact.location}</span>
        </div>
        <p>© {new Date().getFullYear()} La Vieja Adventures. Todos los derechos reservados.</p>
      </footer>

      <FloatingWhatsApp />
    </main>
  );
}