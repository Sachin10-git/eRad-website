import { Link } from 'react-router-dom';
import { company } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{company.shortName}</p>
          <p className="footer-muted">{company.address}</p>
        </div>
        <div className="footer-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
      <p className="footer-copy container">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </p>

      <style>{`
        .site-footer { border-top: 1px solid var(--color-line); padding-top: 32px; margin-top: 48px; }
        .footer-grid { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 24px; padding-bottom: 20px; }
        .footer-brand { font-family: var(--font-display); color: var(--color-navy); font-size: 16px; margin-bottom: 6px; }
        .footer-muted { font-size: 13px; max-width: 320px; }
        .footer-links { display: flex; flex-direction: column; gap: 8px; align-items: flex-end; font-size: 13.5px; }
        .footer-links a:hover { color: var(--color-teal); }
        .footer-copy { font-size: 12.5px; color: var(--color-muted); padding-bottom: 28px; }
        @media (max-width: 600px) { .footer-links { align-items: flex-start; } }
      `}</style>
    </footer>
  );
}
