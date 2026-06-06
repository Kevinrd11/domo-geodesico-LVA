'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { DOMO_DATA } from '@/lib/constants/domo';

export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${DOMO_DATA.contact.whatsappNumber}?text=${encodeURIComponent(DOMO_DATA.contact.whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-40 flex items-center justify-center"
      title="Contactar por WhatsApp"
    >
      <MessageCircle size={24} fill="currentColor" />
    </a>
  );
}
