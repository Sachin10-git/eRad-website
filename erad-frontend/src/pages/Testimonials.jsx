import Seo from '../components/Seo.jsx';
import { testimonials } from '../data/content.js';

export default function Testimonials() {
  return (
    <>
      <Seo
        path="/testimonials"
        title="Testimonials"
        description="What diagnostic centres and hospitals say about working with eRad Solutions' teleradiology reporting team."
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow">What Our Clients Say</span>
          <h1>Trusted by diagnostic centres across India.</h1>

          <div className="quote-list">
            {testimonials.map((t) => (
              <blockquote key={t.attribution}>
                “{t.quote}”
                <cite>— {t.attribution}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        h1 { font-size: var(--fs-2xl); max-width: 600px; margin: var(--space-2) 0 var(--space-7); }
        .quote-list { display: flex; flex-direction: column; gap: var(--space-7); }
        blockquote { font-family: var(--font-display); font-size: var(--fs-lg); line-height: 1.5; color: var(--color-navy); max-width: 680px; margin: 0; font-style: italic; }
        cite { display: block; margin-top: 16px; font-style: normal; font-size: 14px; color: var(--color-muted); }
      `}</style>
    </>
  );
}
