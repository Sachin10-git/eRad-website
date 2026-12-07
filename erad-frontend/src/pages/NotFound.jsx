import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

export default function NotFound() {
  return (
    <>
      <Seo path="/404" title="Page Not Found" description="The page you're looking for doesn't exist." />
      <section className="section not-found">
        <div className="container">
          <span className="eyebrow">404</span>
          <h1>This page isn't part of the report.</h1>
          <p>The page you're looking for doesn't exist or may have moved.</p>
          <Link to="/" className="btn btn-primary">Back to home</Link>
        </div>
      </section>
      <style>{`
        .not-found { text-align: left; padding: var(--space-9) 0; }
        .not-found h1 { font-size: var(--fs-2xl); margin: var(--space-2) 0 var(--space-3); }
        .not-found p { margin-bottom: var(--space-6); }
      `}</style>
    </>
  );
}
