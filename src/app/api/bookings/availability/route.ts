import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

/**
 * Public, PII-free endpoint returning only booked (date, time) pairs
 * for confirmed/pending reservations so /book can prevent double-booking.
 */
export async function GET() {
  try {
    const { data, error } = await (supabaseAdmin.from('reservations') as any)
      .select('scheduled_date, scheduled_time, status')
      .in('status', ['confirmed', 'pending']);

    if (error) {
      console.warn('[API /bookings/availability] Query error:', error.message);
      return NextResponse.json({ booked: [] });
    }

    const booked = (data || [])
      .filter((r: any) => r.scheduled_date && r.scheduled_time && r.scheduled_time !== 'To be scheduled')
      .map((r: any) => ({
        date: String(r.scheduled_date),
        time: String(r.scheduled_time),
      }));

    return NextResponse.json({ booked });
  } catch (err: any) {
    console.error('[API /bookings/availability] Error:', err);
    return NextResponse.json({ booked: [] });
  }
}
