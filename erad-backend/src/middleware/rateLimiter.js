import rateLimit from 'express-rate-limit';

// Keyed by IP by default. Trust proxy must be set correctly in app.js when
// deployed behind Render/Railway's load balancer, or every request appears
// to come from the same internal IP and this limiter becomes useless.
export const contactRateLimiter = rateLimit({
  windowMs: Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS) || 60 * 60 * 1000, // 1 hour
  max: Number(process.env.CONTACT_RATE_LIMIT_MAX) || 5,
  standardHeaders: true, // return rate limit info in RateLimit-* headers
  legacyHeaders: false,
  message: {
    error: 'Too many submissions from this address. Please try again later.',
  },
});
