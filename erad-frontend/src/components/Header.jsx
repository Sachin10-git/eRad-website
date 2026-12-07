import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-bar">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          e<span>Rad</span> Solutions
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Request a demo
          </Link>
        </nav>

        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <style>{`
        .site-header {
          position: sticky; top: 0; z-index: 20;
          background: var(--color-bg);
          border-bottom: 1px solid var(--color-line);
        }
        .nav-bar { display: flex; align-items: center; justify-content: space-between; padding: 16px 28px; }
        .brand { font-family: var(--font-display); font-weight: 700; font-size: 19px; color: var(--color-navy); }
        .brand span { color: var(--color-teal); }
        .nav-links { display: flex; align-items: center; gap: 28px; }
        .nav-links a { font-size: 14.5px; color: var(--color-muted); }
        .nav-links a.active, .nav-links a:hover { color: var(--color-navy); }
        .nav-cta { margin-left: 8px; }
        .menu-toggle { display: none; background: none; border: none; color: var(--color-navy); cursor: pointer; }

        @media (max-width: 860px) {
          .nav-links {
            position: fixed; inset: 64px 0 auto 0;
            flex-direction: column; align-items: flex-start; gap: 0;
            background: var(--color-bg);
            border-bottom: 1px solid var(--color-line);
            transform: translateY(-8px);
            opacity: 0; pointer-events: none;
            transition: opacity 0.15s ease, transform 0.15s ease;
          }
          .nav-links.open { opacity: 1; pointer-events: auto; transform: translateY(0); }
          .nav-links a { width: 100%; padding: 14px 28px; border-bottom: 1px solid var(--color-line); }
          .nav-cta { margin: 14px 28px; }
          .menu-toggle { display: block; }
        }
      `}</style>
    </header>
  );
}
