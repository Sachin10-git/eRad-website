import Seo from '../components/Seo.jsx';
import { whyChooseUs } from '../data/content.js';

export default function WhyChooseUs() {
  return (
    <>
      <Seo
        path="/why-choose-us"
        title="Why Choose Us"
        description="MD-qualified radiologists, advanced PACS technology, 24/7 coverage, and full regulatory compliance — why hospitals choose eRad Solutions."
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow">Why Choose Us</span>
          <h1>Built for dependability, not just delivery.</h1>

          <div className="why-list">
            {whyChooseUs.map((item, i) => (
              <div className="why-row" key={item.title}>
                <div className="why-num">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        h1 { font-size: var(--fs-2xl); max-width: 600px; margin: var(--space-2) 0 var(--space-7); }
        .why-list { display: flex; flex-direction: column; }
        .why-row { display: grid; grid-template-columns: 48px 1fr; gap: 20px; padding: 22px 0; border-top: 1px solid var(--color-line); }
        .why-row:last-child { border-bottom: 1px solid var(--color-line); }
        .why-num { font-family: var(--font-display); color: var(--color-teal); font-size: 18px; }
        .why-row h3 { font-size: 16.5px; margin-bottom: 6px; }
        .why-row p { font-size: 14.5px; }
      `}</style>
    </>
  );
}
