import { Resend } from 'resend';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;

// Best-effort in-memory rate limit per warm serverless instance.
// For strict distributed limits in production, pair with Vercel WAF or Upstash Redis.
const ipBuckets = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value) {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = (ipBuckets.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (bucket.length >= RATE_LIMIT_MAX) {
    ipBuckets.set(ip, bucket);
    return true;
  }
  bucket.push(now);
  ipBuckets.set(ip, bucket);
  return false;
}

function parseBody(req) {
  if (!req.body) return null;
  if (typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return null;
}

function validateInput(payload) {
  const errors = {};
  const name = stripHeaderBreaks(payload?.name ?? '');
  const email = stripHeaderBreaks(payload?.email ?? '');
  const subject = stripHeaderBreaks(payload?.subject ?? '');
  const message = String(payload?.message ?? '').trim();
  const website = String(payload?.website ?? '').trim(); // honeypot

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your full name (2–100 characters).';
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 2 || subject.length > 150) {
    errors.subject = 'Please enter a subject (2–150 characters).';
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message = 'Please enter a message (10–4000 characters).';
  }

  return { errors, data: { name, email, subject, message, website } };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  const payload = parseBody(req);
  if (!payload) {
    return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
  }

  const { errors, data } = validateInput(payload);

  // Silent honeypot success for bots (no email sent)
  if (data.website.length > 0) {
    return res.status(200).json({ ok: true });
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'Please check the highlighted form fields.',
      fieldErrors: errors,
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !receiverEmail || !fromEmail) {
    return res.status(503).json({
      ok: false,
      error: 'Email service is not configured yet on the server.',
    });
  }

  const resend = new Resend(apiKey);
  const timestamp = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />');

  // Resend test mode (no custom domain):
  // - Send ONLY to CONTACT_RECEIVER_EMAIL (your Resend account email).
  // - Set visitor's submitted email as replyTo.
  // - Do NOT attempt automatic visitor confirmation emails.
  try {
    const notification = await resend.emails.send({
      from: fromEmail,
      to: [receiverEmail],
      replyTo: data.email,
      subject: `[Portfolio Contact] ${data.subject}`,
      text: [
        'New contact form submission',
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Subject: ${data.subject}`,
        `Submitted: ${timestamp} IST`,
        '',
        'Message:',
        data.message,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; max-width: 600px; margin: 0 auto; line-height: 1.6;">
          <h2 style="margin-bottom: 16px; border-bottom: 2px solid #06b6d4; padding-bottom: 8px;">New Portfolio Message</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 6px 0; font-weight: 600; width: 110px;">Name:</td><td style="padding: 6px 0;">${safeName}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: 600;">Email:</td><td style="padding: 6px 0;"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
            <tr><td style="padding: 6px 0; font-weight: 600;">Subject:</td><td style="padding: 6px 0;">${safeSubject}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: 600;">Submitted:</td><td style="padding: 6px 0;">${escapeHtml(timestamp)} IST</td></tr>
          </table>
          <div style="background: #f4f4f5; border-left: 3px solid #06b6d4; padding: 14px 16px; border-radius: 6px;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    if (notification?.error || !notification?.data?.id) {
      const reason =
        notification?.error?.message ||
        'Email provider did not confirm delivery acceptance.';
      console.error('Resend notification rejected:', notification?.error || notification);
      return res.status(502).json({
        ok: false,
        error: `Unable to deliver your message: ${reason}`,
      });
    }

    return res.status(200).json({
      ok: true,
      id: notification.data.id,
      message: "Thank you! Your message has been sent. I'll reply directly to your email soon.",
    });
  } catch (err) {
    console.error('Contact notification failed:', err);
    return res.status(502).json({
      ok: false,
      error: 'Unable to send your message right now. Please try again or email directly.',
    });
  }
}
