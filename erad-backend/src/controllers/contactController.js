import { pool } from '../config/db.js';
import { validateContact } from '../validators/contactValidator.js';
import { sendContactNotification } from '../services/emailService.js';

export async function submitContact(req, res, next) {
  try {
    const parsed = validateContact(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: 'Invalid submission',
        details: parsed.error.flatten().fieldErrors,
      });
    }

    const { website, ...data } = parsed.data;

    // Honeypot tripped — respond as if successful (so the bot doesn't adapt)
    // but do nothing further.
    if (website) {
      return res.status(201).json({ message: 'Thank you — we will be in touch shortly.' });
    }

    const insertQuery = `
      INSERT INTO contact_submissions
        (name, email, phone, organization, service_interested, referral_source, message)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, created_at
    `;
    // Parameterized query — values are never concatenated into the SQL string.
    const values = [
      data.name,
      data.email,
      data.phone || null,
      data.organization || null,
      data.serviceInterested || null,
      data.referralSource || null,
      data.message,
    ];

    const result = await pool.query(insertQuery, values);

    // The DB write is the record of truth; if the notification email fails,
    // the submission is not lost — log it for manual follow-up instead of
    // failing the user's request.
    try {
      await sendContactNotification(data);
    } catch (emailErr) {
      console.error('Contact saved but notification email failed:', emailErr);
    }

    return res.status(201).json({
      message: 'Thank you — we will be in touch shortly.',
      id: result.rows[0].id,
    });
  } catch (err) {
    next(err);
  }
}
