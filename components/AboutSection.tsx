'use client';

import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import aboutHeritageImg from '@/src/assets/images/about_heritage_journey_1797061430838.jpg';
import { BUSINESS_INFO } from '@/lib/business';

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-16 py-24 sm:py-28 bg-white text-[#182230]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Narrative Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-[#8C6D32] tracking-wide mb-3">
                About {BUSINESS_INFO.name}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] text-balance leading-[1.14]">
                Travel Made Simple
              </h2>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                Discover convenient and comfortable travel solutions with{' '}
                <span className="font-semibold text-[#101B2D]">{BUSINESS_INFO.name}</span>. Based in
                Janakpuri, New Delhi, we focus on making every journey calm, reliable, and
                straightforward—from your first inquiry to arriving smoothly at your destination.
              </p>

              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Whether coordinating a local ride across New Delhi or planning an outstation trip,
                our desk keeps communication direct, scheduling dependable, and passenger comfort at
                the forefront.
              </p>
            </div>

            {/* Minimal hairline-separated factual details */}
            <dl className="mt-12 divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="text-sm font-medium text-slate-500">Travel Agency</dt>
                <dd className="text-sm font-semibold text-[#101B2D]">
                  {BUSINESS_INFO.name} · {BUSINESS_INFO.hindiName}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="text-sm font-medium text-slate-500">Address</dt>
                <dd className="text-sm font-medium text-[#182230] sm:text-right">
                  {BUSINESS_INFO.address}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="text-sm font-medium text-slate-500">Verified Standing</dt>
                <dd className="text-sm font-semibold text-[#101B2D] tabular-nums flex items-center gap-2">
                  <span>
                    {BUSINESS_INFO.googleReviewsCount} Google Reviews · Open until{' '}
                    {BUSINESS_INFO.closingTime}
                  </span>
                  <a
                    href={BUSINESS_INFO.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Sehgal Tour & Travels on Google Maps"
                    className="inline-flex items-center text-[#8C6D32] hover:text-[#101B2D] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Media Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="group relative w-full min-h-[340px] sm:min-h-[420px] lg:min-h-full rounded-xl overflow-hidden bg-gradient-to-br from-[#101B2D] to-[#1D3152]">
              <Image
                src={aboutHeritageImg}
                alt="Historic sandstone palace reflected in calm water at golden hour in North India"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center lg:h-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <p className="text-xs sm:text-sm font-medium text-slate-100">
                  Janakpuri, New Delhi
                </p>
                <span className="text-xs text-[#D6B779] tabular-nums whitespace-nowrap">
                  {BUSINESS_INFO.googlePlusCode}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
