import { Resend } from 'resend';
import 'dotenv/config';

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Sends the internal notification email to eRad's team when a new
 * contact submission arrives. Escapes all user-supplied values before
 * interpolating into HTML, since this content originates from an
 * untrusted public form.
 */
export async function sendContactNotification(submission) {
  const safe = escapeAll(submission);

  const html = `
    <h2>New website inquiry</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      <tr><td><strong>Name</strong></td><td>${safe.name}</td></tr>
      <tr><td><strong>Email</strong></td><td>${safe.email}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${safe.phone || '—'}</td></tr>
      <tr><td><strong>Organization</strong></td><td>${safe.organization || '—'}</td></tr>
      <tr><td><strong>Service interested in</strong></td><td>${safe.serviceInterested || '—'}</td></tr>
      <tr><td><strong>How they heard about us</strong></td><td>${safe.referralSource || '—'}</td></tr>
      <tr><td><strong>Message</strong></td><td>${safe.message}</td></tr>
    </table>
  `;

  const { error } = await resend.emails.send({
    from: process.env.NOTIFY_EMAIL_FROM,
    to: process.env.NOTIFY_EMAIL_TO,
    reply_to: submission.email,
    subject: `New inquiry from ${submission.name}`,
    html,
  });

  if (error) {
    // Email failure should not be silently swallowed — the caller decides
    // whether a failed notification should fail the whole request.
    throw new Error(`Resend send failed: ${error.message || error}`);
  }
}

function escapeHtml(value) {
  if (typeof value !== 'string') return value;
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeAll(obj) {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, escapeHtml(v)])
  );
}
