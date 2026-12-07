import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { services, whyChooseUs } from '../data/content.js';

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        title="MD-Qualified Teleradiology Reporting"
        description="eRad Solutions delivers 24/7 PACS-integrated teleradiology reporting for hospitals, diagnostic centres and clinics across India."
      />

      <section className="section hero">
        <div className="container hero-grid">
          <div>
            <h1>Radiology reports your physicians can act on — day or night.</h1>
            <p className="lede">
              A Bangalore-based, MCA-registered teleradiology partner delivering MD-reported
              X-Ray, CT and MRI interpretations through a secure, PACS-integrated workflow —
              with no software or platform charges.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn btn-primary">Request a demo</Link>
              <Link to="/services" className="btn btn-secondary">View services</Link>
            </div>
          </div>
          <div className="report-card" aria-hidden="true">
            <div className="rc-head"><span>SERVICE SNAPSHOT</span><span>eRad</span></div>
            <div className="rc-row"><span>Coverage</span><b>24/7, incl. STAT</b></div>
            <div className="rc-row"><span>Modalities</span><b>X-Ray · CT · MRI</b></div>
            <div className="rc-row"><span>Reporting team</span><b>MD-qualified</b></div>
            <div className="rc-row"><span>Platform cost</span><b>Included — no charge</b></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">What we offer</span>
          <h2 className="section-title">An end-to-end reporting portfolio.</h2>
          <div className="svc-list">
            {services.map((s, i) => (
              <div className="svc-row" key={s.id}>
                <div className="svc-num">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Why choose us</span>
          <h2 className="section-title">Built for dependability, not just delivery.</h2>
          <div className="why-grid">
            {whyChooseUs.slice(0, 4).map((item) => (
              <div className="why-cell" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .hero-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 48px; align-items: end; }
        .hero h1 { font-size: var(--fs-3xl); line-height: 1.18; max-width: 560px; }
        .lede { margin-top: 18px; font-size: var(--fs-md); max-width: 480px; }
        .hero-ctas { display: flex; gap: 12px; margin-top: 28px; flex-wrap: wrap; }

        .report-card { border: 1px solid var(--color-line); background: var(--color-panel); padding: 22px 24px; font-size: 13px; color: var(--color-muted); }
        .rc-head { display: flex; justify-content: space-between; font-size: 11px; letter-spacing: .3px; color: var(--color-teal); border-bottom: 1px solid var(--color-line); padding-bottom: 10px; margin-bottom: 14px; }
        .rc-row { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px dashed var(--color-line); }
        .rc-row:last-child { border-bottom: none; }
        .rc-row b { color: var(--color-ink); font-weight: 500; }

        .section-title { font-size: var(--fs-xl); margin: var(--space-2) 0 var(--space-6); max-width: 620px; }

        .svc-list { display: flex; flex-direction: column; }
        .svc-row { display: grid; grid-template-columns: 48px 1fr; gap: 20px; padding: 22px 0; border-top: 1px solid var(--color-line); }
        .svc-row:last-child { border-bottom: 1px solid var(--color-line); }
        .svc-num { font-family: var(--font-display); font-size: 20px; color: var(--color-teal); }
        .svc-row h3 { font-size: 17px; margin-bottom: 6px; }
        .svc-row p { font-size: 14.5px; }

        .why-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: var(--color-line); border: 1px solid var(--color-line); }
        .why-cell { background: var(--color-panel); padding: 22px; }
        .why-cell h3 { font-size: 15.5px; margin-bottom: 6px; }
        .why-cell p { font-size: 13.5px; }

        @media (max-width: 720px) {
          .hero-grid { grid-template-columns: 1fr; }
          .hero h1 { font-size: var(--fs-2xl); }
          .why-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
