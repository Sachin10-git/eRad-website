import { z } from 'zod';

// Server-side validation is the source of truth — the frontend's own validation
// is only a UX convenience and must never be trusted on its own.
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short').max(120),
  email: z.string().trim().email('Invalid email address').max(254),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[0-9+\-() ]*$/, 'Invalid phone number')
    .optional()
    .or(z.literal('')),
  organization: z.string().trim().max(200).optional().or(z.literal('')),
  serviceInterested: z
    .enum([
      'emergency-stat-reporting',
      'subspecialty-interpretation',
      'mammography-reporting',
      'second-opinion',
      'general-inquiry',
    ])
    .optional(),
  referralSource: z
    .enum(['search', 'referral', 'event', 'social', 'other'])
    .optional(),
  message: z.string().trim().min(10, 'Message is too short').max(5000),

  // Honeypot: a hidden field real users never fill in. Any non-empty value here
  // means the submission almost certainly came from a bot, so it's rejected
  // silently rather than flagged, to avoid tipping off the bot.
  website: z.string().max(0).optional().or(z.literal('')),
});

export function validateContact(payload) {
  return contactSchema.safeParse(payload);
}
