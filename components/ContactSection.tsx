'use client';

import { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/lib/business';
import type { ServiceOption } from './ServicesSection';

export interface FormState {
  name: string;
  phone: string;
  pickup: string;
  destination: string;
  travelDate: string;
  notes: string;
}

export interface SubmittedData {
  referenceId: string;
  service: ServiceOption;
  summary: FormState;
}

interface ContactSectionProps {
  selectedService: ServiceOption;
  onServiceChange: (service: ServiceOption) => void;
  submitted: SubmittedData | null;
  onSubmittedChange: (data: SubmittedData | null) => void;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  'Ride Booking',
  'Custom Journey Planning',
  'Outstation & Regional Travel',
  'General Inquiry',
];

export default function ContactSection({
  selectedService,
  onServiceChange,
  submitted,
  onSubmittedChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    pickup: '',
    destination: '',
    travelDate: '',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'service') {
      onServiceChange(value as ServiceOption);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const digits = form.phone.replace(/\D/g, '');
    if (form.name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setErrorMsg('Please enter a valid phone number (at least 10 digits).');
      return;
    }
    if (form.destination.trim().length < 2) {
      setErrorMsg('Please specify your destination or travel route.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, service: selectedService }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not submit inquiry. Please call or message us directly.');
        return;
      }
      onSubmittedChange({
        referenceId: data.referenceId,
        service: selectedService,
        summary: { ...form },
      });
      setForm({
        name: '',
        phone: '',
        pickup: '',
        destination: '',
        travelDate: '',
        notes: '',
      });
    } catch {
      setErrorMsg('Network issue while sending your inquiry. Please call +91 98913 72222.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildSubmittedWhatsAppLink = (data: SubmittedData) => {
    const msg = [
      `Hello Sehgal Tour & Travels (Ref: ${data.referenceId})`,
      `Name: ${data.summary.name}`,
      `Phone: ${data.summary.phone}`,
      `Service: ${data.service}`,
      `Pickup: ${data.summary.pickup || 'Janakpuri / New Delhi'}`,
      `Destination: ${data.summary.destination}`,
      `Preferred Date: ${data.summary.travelDate || 'Flexible'}`,
      data.summary.notes ? `Notes: ${data.summary.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return buildWhatsAppUrl(msg);
  };

  return (
    <section id="contact" className="scroll-mt-16 py-24 sm:py-28 bg-white text-[#182230]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#8C6D32] tracking-wide mb-3">
            Contact &amp; Booking Desk
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101B2D] text-balance leading-[1.14]">
            Let&apos;s Plan Your Next Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Call us directly, message on WhatsApp, visit our Janakpuri office, or submit your trip
            details below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details, Click-to-Call, WhatsApp, Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#101B2D] text-white rounded-xl p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#D6B779]">Direct Telephone</p>
                <a
                  href={`tel:${BUSINESS_INFO.phoneHref}`}
                  className="mt-1.5 inline-flex items-center gap-2.5 font-display text-2xl font-bold text-white hover:text-[#D6B779] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#D6B779]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#101B2D] bg-[#D6B779] hover:bg-[#E2C994] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white border border-white/25 hover:border-[#D6B779] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B779]"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6B779]" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              <dl className="pt-5 border-t border-white/10 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D6B779] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-slate-400">Office Address</dt>
                    <dd className="text-slate-100 leading-relaxed mt-0.5">
                      {BUSINESS_INFO.address}
                    </dd>
                    <dd className="text-xs text-slate-400 mt-1 tabular-nums">
                      Google Plus Code: {BUSINESS_INFO.googlePlusCode}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D6B779] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-slate-400">Hours &amp; Reviews</dt>
                    <dd className="text-slate-100 mt-0.5 tabular-nums">
                      Open daily until {BUSINESS_INFO.closingTime}
                    </dd>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS_INFO.googleMapsSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6B779] hover:underline tabular-nums"
                      >
                        <span>View {BUSINESS_INFO.googleReviewsCount} Google Reviews</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Embedded Google Maps + Directions CTA */}
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-[#F8FAFC]">
              <div className="aspect-[16/10] w-full bg-slate-200 relative">
                <iframe
                  title="Sehgal Tour & Travels Location Map — Janakpuri, New Delhi"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-4 bg-white border-t border-slate-200">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#101B2D] truncate">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{BUSINESS_INFO.googlePlusCode}</p>
                </div>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#101B2D] border border-slate-300 hover:border-[#101B2D] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B779]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Validated Journey Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-7 sm:p-9 lg:p-10">
            {submitted ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#101B2D]">
                      Journey Inquiry Received
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Reference ID:{' '}
                      <span className="font-semibold text-[#101B2D] tabular-nums">
                        {submitted.referenceId}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  Thank you, <span className="font-semibold">{submitted.summary.name}</span>. Your
                  details have been recorded. For the fastest confirmation—especially for same-day
                  pickups—you can also send these details directly to our WhatsApp desk or call{' '}
                  <a
                    href={`tel:${BUSINESS_INFO.phoneHref}`}
                    className="font-semibold text-[#101B2D] underline decoration-[#D6B779] underline-offset-4 tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>

                <dl className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100 text-sm">
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Service</dt>
                    <dd className="font-medium text-[#101B2D] text-right">{submitted.service}</dd>
                  </div>
                  <div className="px-4 py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Destination</dt>
                    <dd className="font-medium text-[#101B2D] text-right">
                      {submitted.summary.destination}
                    </dd>
                  </div>
                  {submitted.summary.travelDate && (
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Preferred Date</dt>
                      <dd className="font-medium text-[#101B2D] tabular-nums text-right">
                        {submitted.summary.travelDate}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildSubmittedWhatsAppLink(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#101B2D] bg-[#D6B779] hover:bg-[#E2C994] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSubmittedChange(null)}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#101B2D] bg-white border border-slate-300 hover:border-[#101B2D] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-slate-200">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B2D]">
                    Request a Booking or Callback
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Share your route and contact number, and we will follow up promptly.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#101B2D] mb-1.5"
                    >
                      Full Name <span className="text-[#8C6D32]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      autoComplete="name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#182230] placeholder:text-slate-400 focus:outline-none focus:border-[#101B2D] focus:ring-2 focus:ring-[#D6B779]/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#101B2D] mb-1.5"
                    >
                      Phone Number <span className="text-[#8C6D32]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      autoComplete="tel"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#182230] placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-[#101B2D] focus:ring-2 focus:ring-[#D6B779]/35"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#101B2D] mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={selectedService}
                      onChange={handleChange}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#182230] focus:outline-none focus:border-[#101B2D] focus:ring-2 focus:ring-[#D6B779]/35"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-sm font-medium text-[#101B2D] mb-1.5"
                    >
                      Preferred Travel Date
                    </label>
                    <input
                      id="contact-date"
                      name="travelDate"
                      type="date"
                      value={form.travelDate}
                      onChange={handleChange}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#182230] tabular-nums focus:outline-none focus:border-[#101B2D] focus:ring-2 focus:ring-[#D6B779]/35"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-pickup"
                      className="block text-sm font-medium text-[#101B2D] mb-1.5"
                    >
                      Pickup Location
                    </label>
                    <input
                      id="contact-pickup"
                      name="pickup"
                      type="text"
                      value={form.pickup}
                      onChange={handleChange}
                      placeholder="e.g., Janakpuri, New Delhi"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#182230] placeholder:text-slate-400 focus:outline-none focus:border-[#101B2D] focus:ring-2 focus:ring-[#D6B779]/35"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-destination"
                      className="block text-sm font-medium text-[#101B2D] mb-1.5"
                    >
                      Destination <span className="text-[#8C6D32]">*</span>
                    </label>
                    <input
                      id="contact-destination"
                      name="destination"
                      type="text"
                      required
                      value={form.destination}
                      onChange={handleChange}
                      placeholder="Where are you travelling?"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#182230] placeholder:text-slate-400 focus:outline-none focus:border-[#101B2D] focus:ring-2 focus:ring-[#D6B779]/35"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-medium text-[#101B2D] mb-1.5"
                  >
                    Additional Trip Details
                  </label>
                  <textarea
                    id="contact-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Share pickup timing, number of passengers, or any specific preferences..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#182230] placeholder:text-slate-400 focus:outline-none focus:border-[#101B2D] focus:ring-2 focus:ring-[#D6B779]/35"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#101B2D] bg-[#D6B779] hover:bg-[#E2C994] disabled:opacity-70 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101B2D]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Journey Request</span>
                      </>
                    )}
                  </button>

                  <p className="text-xs text-slate-500">
                    Or call{' '}
                    <a
                      href={`tel:${BUSINESS_INFO.phoneHref}`}
                      className="font-semibold text-[#101B2D] hover:text-[#8C6D32] tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>{' '}
                    until {BUSINESS_INFO.closingTime}.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
