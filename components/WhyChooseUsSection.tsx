'use client';

import { CalendarCheck, HeartHandshake, Armchair, MessageSquareMore } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const PILLARS = [
  {
    number: '01',
    title: 'Convenient Booking',
    description:
      'Reserve your ride or share your travel dates in minutes via telephone, WhatsApp, or our simple inquiry desk.',
    icon: CalendarCheck,
  },
  {
    number: '02',
    title: 'Customer-Focused Service',
    description:
      'Every trip is coordinated around your schedule, pickup preferences, and peace of mind from start to finish.',
    icon: HeartHandshake,
  },
  {
    number: '03',
    title: 'Comfortable Travel Experience',
    description:
      'Designed around calm, stress-free journeys so families, professionals, and individual travellers arrive refreshed.',
    icon: Armchair,
  },
  {
    number: '04',
    title: 'Easy Communication',
    description:
      'Speak directly with our Janakpuri travel desk until 11:00 PM for clear updates, timings, and trip coordination.',
    icon: MessageSquareMore,
  },
] as const;

export default function WhyChooseUsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-24 sm:py-28 bg-[#101B2D] text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Minimal Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-sm font-semibold text-[#D6B779] tracking-wide mb-3">
              Our Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance leading-[1.14]">
              Why Travel With Us?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            Four clear principles that define every ride and journey arranged by Sehgal Tour &amp;
            Travels.
          </p>
        </div>

        {/* 4-Column Minimal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px bg-white/10 border-b border-white/10">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#101B2D] py-8 sm:p-7 lg:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-sm font-semibold text-[#D6B779] tabular-nums">
                      {pillar.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#D6B779]/85" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
