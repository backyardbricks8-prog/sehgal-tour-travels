'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/business';

export default function FloatingActions() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Sehgal Tour & Travels, I would like to book a ride or plan a journey.'
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Sehgal Tour & Travels"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-[#101B2D] text-white border border-[#D6B779]/55 hover:border-[#D6B779] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B779]"
      >
        <MessageCircle className="w-4 h-4 text-[#D6B779]" aria-hidden="true" />
        <span className="text-sm font-semibold">WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Call & WhatsApp Bar (48px height, keeps aggregate sticky <= 15%) */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-[#101B2D] border-t border-white/15 grid grid-cols-2"
      >
        <a
          href={`tel:${BUSINESS_INFO.phoneHref}`}
          className="flex items-center justify-center gap-2 bg-[#D6B779] text-[#101B2D] text-sm font-semibold active:bg-[#C7A664] transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#101B2D] text-white text-sm font-semibold active:bg-[#192944] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#D6B779]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
