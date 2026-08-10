import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  try {
    const today = new Date();
    const targetDate = new Date();
    targetDate.setDate(today.getDate() + 3);

    const targetDateStr = targetDate.toISOString().split('T')[0];

    const { data: subscriptions, error } = await supabase
      .from('subscriptions')
      .select('*, profiles(email)')
      .eq('renewal_date', targetDateStr);

    if (error) throw error;

    const emailPromises = subscriptions.map(async (sub) => {
      const userEmail = sub.profiles?.email;
      if (!userEmail) return;

      return resend.emails.send({
        from: 'SubTracker <notifications@resend.dev>',
        to: [userEmail],
        subject: `تنبيه: تجديد اشتراك ${sub.name} قريبًا!`,
        html: `
          <div style="font-family: sans-serif; direction: rtl; text-align: right; padding: 20px;">
            <h2>تذكير باشتراكك الشهرى 🔔</h2>
            <p>اشتراكك في <strong>${sub.name}</strong> سيتم تجديده يوم <strong>${sub.renewal_date}</strong>.</p>
            <p>التكلفة: <strong>$${sub.price}</strong></p>
          </div>
        `,
      });
    });

    await Promise.all(emailPromises);

    return NextResponse.json({ success: true, count: subscriptions.length });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}