import { NextRequest, NextResponse } from 'next/server';

interface BookingNotifyPayload {
  id: string;
  type: 'package' | 'consultation';
  clientName: string;
  clientEmail: string;
  company: string;
  itemName: string;
  scheduledDate: string;
  scheduledTime: string;
  timezone: string;
  amount: string;
  notes?: string;
  meetLink?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as BookingNotifyPayload;
    if (!body?.id || !body?.clientEmail || !body?.itemName) {
      return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
    }

    const dispatched: string[] = [];

    // 1. Optional n8n / Custom Automation Webhook
    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'booking.created', ...body, timestamp: new Date().toISOString() }),
      }).catch((err) => console.warn('[bookings/notify] Webhook failed:', err));
      dispatched.push('webhook');
    }

    // 2. Optional Telegram Instant Alert
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChatId) {
      const text = [
        `🔔 *New ${body.type === 'package' ? 'Package' : 'Consultation'} Booking*`,
        `• ID: \`${body.id}\``,
        `• Item: ${body.itemName} (${body.amount})`,
        `• Client: ${body.clientName} (${body.company})`,
        `• Email: ${body.clientEmail}`,
        `• Schedule: ${body.scheduledDate} @ ${body.scheduledTime} (${body.timezone})`,
        body.notes ? `• Notes: ${body.notes}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: tgChatId, text, parse_mode: 'Markdown' }),
      }).catch((err) => console.warn('[bookings/notify] Telegram failed:', err));
      dispatched.push('telegram');
    }

    // 3. Optional Resend Confirmation Email (Client + Admin)
    const resendKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL || 'islamsamydev@gmail.com';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Islam Samy <onboarding@resend.dev>';
    if (resendKey) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [body.clientEmail, adminEmail],
          subject: `Booking Confirmed (${body.id}) — ${body.itemName}`,
          html: `
            <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;">
              <h2>Booking Confirmed — ${body.id}</h2>
              <p>Hi ${body.clientName},</p>
              <p>Your <strong>${body.itemName}</strong> reservation has been recorded.</p>
              <ul>
                <li><strong>Date:</strong> ${body.scheduledDate}</li>
                <li><strong>Time:</strong> ${body.scheduledTime} (${body.timezone})</li>
                <li><strong>Company:</strong> ${body.company}</li>
                <li><strong>Estimated Fee:</strong> ${body.amount}</li>
                ${body.meetLink ? `<li><strong>Meeting Link:</strong> <a href="${body.meetLink}">${body.meetLink}</a></li>` : ''}
              </ul>
              <p>We look forward to speaking with you.</p>
              <p>— Islam Samy</p>
            </div>
          `,
        }),
      }).catch((err) => console.warn('[bookings/notify] Resend failed:', err));
      dispatched.push('email');
    }

    return NextResponse.json({ success: true, dispatched });
  } catch (err: any) {
    console.error('[API /bookings/notify] Error:', err);
    return NextResponse.json({ error: err?.message || 'Notification failed' }, { status: 500 });
  }
}
