'use client';

import { useState, useCallback } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ServicesSection, { type ServiceOption } from './ServicesSection';
import WhyChooseUsSection from './WhyChooseUsSection';
import ContactSection, { type SubmittedData } from './ContactSection';
import Footer from './Footer';
import FloatingActions from './FloatingActions';

export default function LandingPageClient() {
  const [selectedService, setSelectedService] = useState<ServiceOption>('Ride Booking');
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  const scrollToContact = useCallback((service?: ServiceOption) => {
    if (service) {
      setSelectedService(service);
    }
    setSubmitted(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#182230]">
      <Navbar onBookClick={() => scrollToContact('Ride Booking')} />
      <main className="flex-1">
        <HeroSection onPlanJourneyClick={() => scrollToContact('Custom Journey Planning')} />
        <AboutSection />
        <ServicesSection onSelectService={(service) => scrollToContact(service)} />
        <WhyChooseUsSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          submitted={submitted}
          onSubmittedChange={setSubmitted}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
