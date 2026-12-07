import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { services } from '../data/content.js';

export default function Services() {
  return (
    <>
      <Seo
        path="/services"
        title="Services"
        description="24/7 emergency and STAT reporting, subspecialty interpretations, mammography reporting, and on-demand second opinions."
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow">Our Services</span>
          <h1>An end-to-end portfolio of tele-radiology solutions.</h1>
          <p className="intro">
            Routine reporting, emergency services and subspecialty interpretations — all delivered
            with defined turnaround times and consistent quality standards.
          </p>

          <div className="svc-grid">
            {services.map((s, i) => (
              <div className="svc-card" key={s.id}>
                <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
              </div>
            ))}
          </div>

          <div className="svc-extra">
            <h3>Quality &amp; Compliance</h3>
            <p>
              Peer review programs and structured quality assurance protocols keep diagnostic
              standards consistent across every report, aligned with clinical best practices.
            </p>
          </div>

          <Link to="/contact" className="btn btn-primary">Discuss your requirements</Link>
        </div>
      </section>

      <style>{`
        h1 { font-size: var(--fs-2xl); max-width: 620px; margin-top: var(--space-2); }
        .intro { font-size: var(--fs-md); max-width: 560px; margin: var(--space-4) 0 var(--space-7); }
        .svc-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: var(--color-line); border: 1px solid var(--color-line); margin-bottom: var(--space-7); }
        .svc-card { background: var(--color-panel); padding: var(--space-5); }
        .svc-num { font-family: var(--font-display); color: var(--color-teal); font-size: 18px; }
        .svc-card h2 { font-size: 17px; margin: 8px 0 8px; }
        .svc-card p { font-size: 14px; }
        .svc-extra { border-top: 1px solid var(--color-line); padding-top: var(--space-5); margin-bottom: var(--space-6); max-width: 620px; }
        .svc-extra h3 { font-size: 16px; margin-bottom: 8px; }
        .svc-extra p { font-size: 14px; }
        @media (max-width: 640px) { .svc-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
