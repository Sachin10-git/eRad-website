import Seo from '../components/Seo.jsx';

export default function About() {
  return (
    <>
      <Seo
        path="/about"
        title="About Us"
        description="eRad Solutions is a Bangalore-based, MCA-registered teleradiology company delivering subspecialty-level reporting across India."
      />
      <section className="section">
        <div className="container about-content">
          <span className="eyebrow">About eRad Solutions</span>
          <h1>Clinical expertise, built into your workflow.</h1>
          <p>
            eRad Solutions Tele Radiology Services Pvt Ltd is a Bangalore-based, MCA-registered
            teleradiology company incorporated under the Indian Companies Act, 2013. We provide
            accurate, technology-driven radiology reporting services to hospitals, diagnostic
            centres and clinics across India — combining clinical expertise with seamless digital
            workflows to deliver reports that are reliable, timely and diagnostically sound.
          </p>
          <p>
            Our reporting team comprises MD-qualified radiologists trained at nationally and
            internationally accredited institutions, offering subspecialty-level interpretations
            across all major imaging modalities including X-Ray, CT Scan and MRI. Every report is
            generated through a secure, PACS-integrated system and delivered with structured
            turnaround commitments, including STAT services for time-critical cases.
          </p>

          <div className="mission-vision">
            <div>
              <h3>Our Mission</h3>
              <p>
                To enhance healthcare delivery by providing timely, precise and technology-enabled
                tele-radiology services that support better clinical decisions and improved patient
                outcomes.
              </p>
            </div>
            <div>
              <h3>Our Vision</h3>
              <p>
                To be a trusted leader in tele-radiology services across India and beyond — built on
                diagnostic excellence, clinical integrity and a commitment to continuous
                improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .about-content { max-width: 720px; }
        .about-content h1 { font-size: var(--fs-2xl); margin-bottom: var(--space-5); }
        .about-content p { font-size: var(--fs-md); margin-bottom: var(--space-5); }
        .mission-vision { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: var(--space-6); }
        .mission-vision h3 { font-size: 16px; margin-bottom: 8px; }
        .mission-vision p { font-size: 14.5px; }
        @media (max-width: 640px) { .mission-vision { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
