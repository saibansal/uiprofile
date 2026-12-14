import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || 'saibansal87@gmail.com';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailText({ name, email, phone, subject, message, submittedAt }) {
  return [
    'New Portfolio Contact Inquiry',
    '==============================',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Subject: ${subject || 'Portfolio Inquiry'}`,
    `Submitted At: ${submittedAt}`,
    '',
    'Message:',
    message,
  ].join('\n');
}

function buildEmailHtml({ name, email, phone, subject, message, submittedAt }) {
  return `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #18181b; max-width: 600px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #4f46e5, #0ea5e9); color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New Portfolio Contact Inquiry</h2>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">Sent from your portfolio contact form</p>
      </div>
      <div style="padding: 22px 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #52525b; width: 110px;"><strong>Name:</strong></td>
            <td style="padding: 8px 0; color: #09090b;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #52525b;"><strong>Email:</strong></td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #4f46e5;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #52525b;"><strong>Phone:</strong></td>
            <td style="padding: 8px 0; color: #09090b;">${escapeHtml(phone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #52525b;"><strong>Subject:</strong></td>
            <td style="padding: 8px 0; color: #09090b;">${escapeHtml(subject || 'Portfolio Inquiry')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #52525b;"><strong>Submitted:</strong></td>
            <td style="padding: 8px 0; color: #71717a; font-size: 12px;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>
        <div style="margin-top: 16px; padding: 14px 16px; background: #f4f4f5; border-radius: 8px;">
          <div style="font-size: 12px; font-weight: bold; color: #52525b; text-transform: uppercase; margin-bottom: 6px;">Message</div>
          <div style="white-space: pre-wrap; font-size: 14px; line-height: 1.55; color: #09090b;">${escapeHtml(message)}</div>
        </div>
      </div>
    </div>
  `;
}

function saveLocalBackup(entry) {
  if (process.env.VERCEL) return;
  try {
    const dbPath = path.join(process.cwd(), 'messages.json');
    let messages = [];
    if (fs.existsSync(dbPath)) {
      const fileData = fs.readFileSync(dbPath, 'utf8');
      try {
        messages = JSON.parse(fileData);
      } catch {
        messages = [];
      }
    }
    messages.push(entry);
    fs.writeFileSync(dbPath, JSON.stringify(messages, null, 2));
  } catch (err) {
    console.warn('Local message backup skipped:', err.message);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (body._gotcha) {
      return NextResponse.json({ success: true });
    }

    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in your name, email, and message.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toISOString();
    const emailSubject = subject
      ? `[Portfolio] ${subject} — ${name}`
      : `[Portfolio] New Inquiry from ${name}`;

    const payload = { name, email, phone, subject, message, submittedAt };
    saveLocalBackup({ id: Date.now().toString(), ...payload });

    // 1) Gmail / SMTP via Nodemailer (recommended for direct delivery to saibansal87@gmail.com)
    const rawSmtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '';
    const smtpPass = rawSmtpPass.replace(/\s+/g, '');
    if (smtpPass) {
      const smtpUser = process.env.SMTP_USER || RECIPIENT_EMAIL;
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) === 465 : true,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${name} (Portfolio)" <${smtpUser}>`,
        to: RECIPIENT_EMAIL,
        replyTo: email,
        subject: emailSubject,
        text: buildEmailText(payload),
        html: buildEmailHtml(payload),
      });

      return NextResponse.json({
        success: true,
        provider: 'smtp',
        message: 'Message sent successfully.',
      });
    }

    // 2) Resend API (if RESEND_API_KEY is configured)
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: emailSubject,
          html: buildEmailHtml(payload),
          text: buildEmailText(payload),
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error('Resend API failed:', errText);
        return NextResponse.json(
          { error: 'Resend failed to deliver message.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        provider: 'resend',
        message: 'Message sent successfully.',
      });
    }

    // 3) Web3Forms API (if WEB3FORMS_ACCESS_KEY is configured)
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email,
          phone: phone || 'Not provided',
          subject: emailSubject,
          message,
          replyto: email,
        }),
      });

      const w3Data = await w3Res.json().catch(() => ({}));
      if (w3Res.ok && w3Data.success) {
        return NextResponse.json({
          success: true,
          provider: 'web3forms',
          message: 'Message sent successfully.',
        });
      }
      return NextResponse.json(
        { error: w3Data.message || 'Web3Forms failed to deliver message.' },
        { status: 502 }
      );
    }

    // 4) Zero-config FormSubmit relay fallback (fast 6s timeout)
    const origin = request.headers.get('origin') || 'https://uivishal.vercel.app';
    const referer = request.headers.get('referer') || `${origin}/`;
    try {
      const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        signal: AbortSignal.timeout(6000),
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: origin,
          Referer: referer,
        },
        body: JSON.stringify({
          name,
          email,
          phone: phone || 'Not provided',
          subject: subject || 'Portfolio Inquiry',
          message,
          _subject: emailSubject,
          _replyto: email,
          _template: 'table',
        }),
      });

      const fsData = await formSubmitRes.json().catch(() => ({}));
      if (formSubmitRes.ok && (fsData.success === true || fsData.success === 'true')) {
        return NextResponse.json({
          success: true,
          provider: 'formsubmit',
          message: 'Message sent successfully.',
        });
      }

      if (fsData.message) {
        return NextResponse.json(
          { error: fsData.message, fallbackClient: true },
          { status: 502 }
        );
      }
    } catch (relayErr) {
      console.warn('FormSubmit server relay failed:', relayErr.message);
    }

    return NextResponse.json(
      {
        error: 'Email service is not configured on the server yet (add SMTP_PASS in Vercel Environment Variables).',
        fallbackClient: true,
        needsConfig: true,
      },
      { status: 502 }
    );
  } catch (error) {
    console.error('Contact submission error:', error);
    return NextResponse.json(
      { error: 'Failed to send message.', fallbackClient: true },
      { status: 500 }
    );
  }
}
