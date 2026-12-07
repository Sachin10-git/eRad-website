# eRad Solutions — Frontend

Public marketing website: Home, About, Services, Why Choose Us, Testimonials,
Contact (wired to the backend API), Privacy Policy, and a custom 404.

## Stack
- React 18 + Vite
- **vite-react-ssg** — pre-renders every route to static HTML at build time, so
  search engine crawlers see real content without running a Node SSR server.
  `npm run dev` runs a normal SPA; `npm run build` produces static files in `dist/`.
- React Router v6 (routes defined once in `src/routes.jsx`, shared between the
  dev SPA and the SSG build)
- Design tokens in `src/styles/tokens.css` — change the palette, type, spacing
  or radius scale there; every page consumes the same variables, nothing is
  hardcoded per-page.
- Content (services, testimonials, why-choose-us, contact details) lives in
  `src/data/content.js` — this is the single file to edit for copy changes.

## Setup
```bash
npm install
cp .env.example .env   # set VITE_API_URL to the backend's URL
npm run dev             # local development (SPA mode)
npm run build            # static-generate all pages into dist/
npm run preview          # serve the built dist/ locally to sanity-check it
```

## SEO
Each page sets its own `<title>`, meta description, canonical URL and Open
Graph tags via the `<Seo>` component (`src/components/Seo.jsx`), which uses
`vite-react-ssg`'s built-in `<Head>`. This was verified against the actual
build output — every route's generated HTML file has a distinct, correct
`<title>`/description, not a shared default.

`public/sitemap.xml` has placeholder `REPLACE_WITH_DOMAIN` entries — update
these once the domain is finalized, before deploying.

## Deployment (static hosting — Vercel / Netlify / Cloudflare Pages)
1. Build command: `npm run build`. Output directory: `dist/`.
2. Set `VITE_API_URL` as a build-time environment variable to the deployed
   backend's URL.
3. Configure the host's custom 404 page to serve `dist/404.html` for unmatched
   routes (Netlify: `404.html` is picked up automatically if present at the
   publish root, which it is here; Vercel/Cloudflare Pages: check their
   static-404 docs, as the exact config differs).
4. Update `public/sitemap.xml` with the real domain before going live.

## Known dependency issue (flagged, not silently shipped)
`npm audit` reports high/moderate severity advisories in `react-router` /
`react-router-dom` (open redirect via `<Link>`/`useNavigate`, a ReDoS in route
matching). **No patched 6.x release exists** — the fix lives only in React
Router v7, and `vite-react-ssg@0.9.3`'s peer dependency pins
`react-router-dom` to `^6.14.1`, so it can't be bumped without breaking SSG.

Risk assessment for this site: every `<Link>`/`useNavigate` call here targets
a hardcoded internal path (nav menu, buttons) — there is no user-controlled
redirect target anywhere in the app, which is the vector these advisories
describe. Exploitability on this specific site is low, but this should be
revisited if the React Router / vite-react-ssg ecosystem ships a compatible
fix, or if the project later migrates to React Router v7's native SSG (which
`vite-react-ssg`'s own maintainers now recommend for new projects).

## Accessibility & responsiveness
- Visible keyboard focus via `:focus-visible` outlines (tokens.css / global.css)
- `prefers-reduced-motion` respected (global.css disables animation/transition)
- Honeypot field in the contact form is visually hidden but not `display:none`,
  and excluded from the tab order (`tabIndex={-1}`) and autofill
- Layouts tested down to mobile breakpoints (nav collapses to a menu toggle,
  grids stack to a single column)

## What's verified vs. not yet
Verified by actually running `npm install` + `npm run build` + inspecting the
generated HTML in `dist/`: the build succeeds, all 8 routes pre-render, and
each has distinct, correct SEO tags.

Not yet verified (needs real credentials, which I don't have): the contact
form's actual round-trip to the live backend, email delivery via Resend, and
production behavior behind a real domain/CORS config. Test this end-to-end
once both repos are deployed with real environment variables.
