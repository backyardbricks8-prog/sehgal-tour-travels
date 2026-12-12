import { NextRequest, NextResponse } from 'next/server';

interface InquiryPayload {
  name?: string;
  phone?: string;
  service?: string;
  pickup?: string;
  destination?: string;
  travelDate?: string;
  notes?: string;
}

const VALID_SERVICES = new Set([
  'Ride Booking',
  'Custom Journey Planning',
  'Outstation & Regional Travel',
  'General Inquiry',
]);

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;
    const name = (body.name?.trim() ?? '').slice(0, 120);
    const phone = (body.phone?.trim() ?? '').slice(0, 24);
    const rawService = body.service?.trim() ?? 'Ride Booking';
    const service = VALID_SERVICES.has(rawService) ? rawService : 'General Inquiry';
    const pickup = (body.pickup?.trim() ?? '').slice(0, 160);
    const destination = (body.destination?.trim() ?? '').slice(0, 160);
    const travelDate = (body.travelDate?.trim() ?? '').slice(0, 32);
    const notes = (body.notes?.trim() ?? '').slice(0, 1000);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your full name.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid 10-digit phone number.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    if (destination.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your destination or route.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const referenceId = `STT-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt: new Date().toISOString(),
        summary: {
          name,
          phone,
          service,
          pickup: pickup || 'Janakpuri / New Delhi',
          destination,
          travelDate: travelDate || 'Flexible',
          notes,
        },
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your inquiry right now. Please call +91 98913 72222.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
