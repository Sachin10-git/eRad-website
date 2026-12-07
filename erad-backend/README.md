# eRad Solutions — Backend API

Node.js + Express API handling the public website's contact form: validation,
rate limiting, persistence to PostgreSQL, and email notification via Resend.

## Stack
- Node.js 20+, Express
- PostgreSQL (`pg`), raw parameterized SQL (no ORM — single table, no need for one yet)
- Zod for request validation
- Resend for transactional email
- Helmet, CORS, express-rate-limit for the security baseline

## Setup
```bash
npm install
cp .env.example .env   # fill in DATABASE_URL, RESEND_API_KEY, ALLOWED_ORIGINS
npm run migrate        # creates contact_submissions table
npm run dev
```

## Endpoints
| Method | Path           | Description                         |
|--------|----------------|--------------------------------------|
| GET    | `/api/health`  | Liveness check                       |
| POST   | `/api/contact` | Submit a contact form (rate-limited) |

### POST /api/contact — request body
```json
{
  "name": "Dr. Jane Doe",
  "email": "jane@hospital.com",
  "phone": "+91 9876543210",
  "organization": "City Hospital",
  "serviceInterested": "emergency-stat-reporting",
  "referralSource": "search",
  "message": "We'd like to discuss onboarding our radiology reporting."
}
```
`website` must stay empty — it's a hidden honeypot field for bot filtering, not
a real field to show the user.

## Security notes
- All input is validated server-side with Zod; frontend validation is UX only.
- Contact endpoint is rate-limited (default: 5 requests/IP/hour, configurable via env).
- SQL is fully parameterized — no string concatenation into queries.
- Email content is HTML-escaped before interpolation (submissions are untrusted input).
- CORS is locked to `ALLOWED_ORIGINS`; set this to the deployed frontend's exact origin.
- No auth/session system exists yet — none is needed until a staff-facing
  portal is added, at which point CSRF protection and session security become in scope.

## Deployment (assumed target: Render/Railway)
1. Provision PostgreSQL on Neon or Supabase, run `npm run migrate` against it once.
2. Set all `.env.example` variables in the hosting platform's environment config.
3. Deploy this repo as a standard Node web service (`npm install && npm start`).
4. Point `ALLOWED_ORIGINS` at the deployed frontend's production URL.
