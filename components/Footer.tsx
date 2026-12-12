import { Phone, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/business';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1220] text-slate-300 border-t border-white/10 pb-16 md:pb-0">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold text-white">{BUSINESS_INFO.name}</p>
            <p className="text-sm text-[#D6B779]">{BUSINESS_INFO.hindiName}</p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm pt-1">
              Travel beyond destinations. Experience comfort, convenience and reliability across
              New Delhi and beyond.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-white uppercase tracking-wider">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-[#D6B779] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D6B779] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D6B779] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D6B779] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-white uppercase tracking-wider">
              Contact Details
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6B779] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D6B779] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneHref}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-4 pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D6B779] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Developer Credit Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="tabular-nums">Open daily until {BUSINESS_INFO.closingTime}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <a
              href="https://www.instagram.com/falconmedia.india/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#D6B779] transition-colors"
            >
              Designed &amp; Developed by Falcon Media
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
