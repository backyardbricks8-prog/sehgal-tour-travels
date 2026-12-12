'use client';

import Image from 'next/image';
import { ArrowUpRight, Phone, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import chauffeurImg from '@/src/assets/images/service_chauffeur_arrival_1797061431187.jpg';
import himalayanImg from '@/src/assets/images/service_himalayan_route_1797061431118.jpg';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/business';

export type ServiceOption =
  | 'Ride Booking'
  | 'Custom Journey Planning'
  | 'Outstation & Regional Travel'
  | 'General Inquiry';

interface ServicesSectionProps {
  onSelectService?: (service: ServiceOption) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleBookService = (service: ServiceOption) => {
    if (onSelectService) {
      onSelectService(service);
    }
  };

  return (
    <section id="services" className="scroll-mt-16 py-24 sm:py-28 bg-[#F8FAFC] text-[#182230]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Minimal Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8C6D32] tracking-wide mb-3">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] text-balance leading-[1.14]">
              Explore Our Travel Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Tailored ride bookings and calm journey coordination from New Delhi—handled with clear
            communication and dependable attention.
          </p>
        </div>

        {/* Asymmetric 12-Column Luxury Minimal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. Ride & Cab Bookings */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-7 bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-slate-300"
          >
            <div className="relative h-60 sm:h-72 w-full bg-[#101B2D] overflow-hidden">
              <Image
                src={chauffeurImg}
                alt="Executive travel sedan parked under warm portico lighting in New Delhi"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-7 sm:p-9 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D]">
                  01. Ride &amp; Cab Bookings
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Dependable ride arrangements coordinated around your schedule and pickup point in
                  Janakpuri and across New Delhi, focused on comfort and reliability from pickup to
                  arrival.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-500">
                  Local City Rides · Scheduled Pickups
                </span>
                <button
                  type="button"
                  onClick={() => handleBookService('Ride Booking')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101B2D] hover:text-[#8C6D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B779] rounded-sm"
                >
                  <span>Book Your Ride</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8C6D32]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* 02. Custom Journey Planning (Midnight Navy Card) */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#101B2D] text-white rounded-xl p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium text-[#D6B779] tracking-wide mb-3">
                Tailored Coordination
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                02. Custom Journey Planning
              </h3>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Every traveller’s schedule is unique. Share your dates, pickup requirements, and
                stops—our travel desk helps organize a calm, stress-free journey around your plans.
              </p>

              <ul className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#D6B779] font-semibold" aria-hidden="true">
                    —
                  </span>
                  <span>Single-point coordination from inquiry to arrival</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#D6B779] font-semibold" aria-hidden="true">
                    —
                  </span>
                  <span>Flexible scheduling for family or business travel</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#D6B779] font-semibold" aria-hidden="true">
                    —
                  </span>
                  <span>Clear communication without automated delays</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-400">Personal Route Assistance</span>
              <button
                type="button"
                onClick={() => handleBookService('Custom Journey Planning')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#101B2D] bg-[#D6B779] hover:bg-[#E2C994] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Plan Your Journey</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.article>

          {/* 03. Direct Travel Desk Support */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white border border-slate-200/90 rounded-xl p-7 sm:p-9 flex flex-col justify-between transition-colors duration-200 hover:border-slate-300"
          >
            <div>
              <p className="text-xs font-medium text-[#8C6D32] tracking-wide mb-3">
                Open until {BUSINESS_INFO.closingTime}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D]">
                03. Direct Travel Desk Support
              </h3>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Speak directly with our Janakpuri office—no complicated portals or automated menus.
                Confirm pickups, check timings, or coordinate travel updates via phone or WhatsApp.
              </p>

              <div className="mt-8 pt-6 border-t border-slate-100 space-y-2 text-sm">
                <p className="text-slate-500">Direct Telephone</p>
                <a
                  href={`tel:${BUSINESS_INFO.phoneHref}`}
                  className="inline-flex items-center gap-2 text-lg font-bold text-[#101B2D] hover:text-[#8C6D32] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#8C6D32]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello Sehgal Tour & Travels, I would like to book a ride or plan a journey.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#101B2D] hover:bg-[#1A2B47] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B779]"
              >
                <MessageCircle className="w-4 h-4 text-[#D6B779]" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-[#101B2D] border border-slate-300 hover:border-[#101B2D] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Call Desk</span>
              </a>
            </div>
          </motion.article>

          {/* 04. Outstation & Regional Travel */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-7 bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-slate-300"
          >
            <div className="relative h-60 sm:h-72 w-full bg-[#101B2D] overflow-hidden">
              <Image
                src={himalayanImg}
                alt="Winding scenic highway through green Himalayan hills and snow-dusted mountain ridges"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-7 sm:p-9 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D]">
                  04. Outstation &amp; Regional Travel
                </h3>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Travelling beyond New Delhi? We arrange comfortable highway and destination journeys
                  for family trips, heritage visits, and regional travel—planned so you can relax
                  every mile of the way.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-500">
                  Highway &amp; Destination Journeys
                </span>
                <button
                  type="button"
                  onClick={() => handleBookService('Outstation & Regional Travel')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101B2D] hover:text-[#8C6D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B779] rounded-sm"
                >
                  <span>Inquire About a Trip</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8C6D32]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
