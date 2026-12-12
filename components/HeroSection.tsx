'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Phone, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import heroLuxuryImg from '@/src/assets/images/hero_luxury_travel_1797061430568.jpg';
import { BUSINESS_INFO } from '@/lib/business';

interface HeroSectionProps {
  onPlanJourneyClick?: () => void;
}

export default function HeroSection({ onPlanJourneyClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  const handlePlanClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onPlanJourneyClick) {
      e.preventDefault();
      onPlanJourneyClick();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-between bg-[#101B2D] text-white overflow-hidden pt-14 md:pt-16"
    >
      {/* Background Photography with subtle scroll parallax & cinematic dark gradient scrim */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: backgroundY, scale: backgroundScale, willChange: 'transform' }
        }
        className="absolute -top-12 -bottom-6 inset-x-0 bg-gradient-to-br from-[#101B2D] via-[#15243D] to-[#1D3152]"
      >
        <Image
          src={heroLuxuryImg}
          alt="Luxury sedan travelling along a scenic highway at twilight"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101B2D]/95 via-[#101B2D]/78 to-[#101B2D]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101B2D] via-transparent to-[#101B2D]/45"
        />
      </motion.div>

      {/* Main Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl">
          {/* Quiet unboxed metadata kicker */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#D6B779] tracking-wide mb-5"
          >
            <span>{BUSINESS_INFO.hindiName}</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="text-slate-200">{BUSINESS_INFO.shortAddress}</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="text-slate-200">Open until {BUSINESS_INFO.closingTime}</span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold tracking-tight text-white text-balance leading-[1.06]"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)' }}
          >
            Every Journey Deserves a Better Experience.
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl"
          >
            Travel beyond destinations. Experience comfort, convenience and reliability.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              onClick={handlePlanClick}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#101B2D] bg-[#D6B779] hover:bg-[#E2C994] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Plan Your Journey</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phoneHref}`}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/18 border border-[#D6B779]/40 rounded-lg backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B779]"
            >
              <Phone className="w-4 h-4 text-[#D6B779]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Minimal Bottom Verified Info Anchor Strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#101B2D]/85 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#D6B779]">Office Location</p>
              <p className="text-sm font-medium text-white">Pocket-14, Janakpuri, New Delhi</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#D6B779]">Direct Travel Desk</p>
              <a
                href={`tel:${BUSINESS_INFO.phoneHref}`}
                className="inline-block text-sm font-medium text-white hover:text-[#D6B779] transition-colors tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#D6B779]">Availability</p>
              <p className="text-sm font-medium text-white tabular-nums">
                Open until {BUSINESS_INFO.closingTime}
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#D6B779]">Verified Reviews</p>
              <p className="text-sm font-medium text-white tabular-nums">
                {BUSINESS_INFO.googleReviewsCount} Google Reviews
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
