import Seo from '../components/Seo.jsx';
import { company } from '../data/content.js';

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        path="/privacy-policy"
        title="Privacy Policy"
        description="How eRad Solutions collects, uses and protects information submitted through this website."
      />
      <section className="section policy">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p className="updated">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

          <h2>Information we collect</h2>
          <p>
            When you submit our contact form, we collect your name, email address, and optionally
            your phone number, organization, the service you're interested in, and your message.
            We do not collect any information beyond what you choose to provide.
          </p>

          <h2>How we use this information</h2>
          <p>
            Submitted information is used solely to respond to your inquiry and to understand how
            visitors found this website. We do not sell, rent, or share your information with
            third parties for marketing purposes.
          </p>

          <h2>Data storage and security</h2>
          <p>
            Submissions are stored in a secured database and transmitted over an encrypted (HTTPS)
            connection. Access is limited to {company.shortName} staff who need it to respond to
            inquiries.
          </p>

          <h2>Your rights</h2>
          <p>
            You may request that we delete your submitted information at any time by contacting us
            at <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. Any changes will be reflected on this
            page with an updated revision date.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy can be sent to <a href={`mailto:${company.email}`}>{company.email}</a>{' '}
            or to {company.address}.
          </p>
        </div>
      </section>
      <style>{`
        .policy .container { max-width: 680px; }
        .policy h1 { font-size: var(--fs-2xl); margin-bottom: var(--space-2); }
        .updated { font-size: 13px; margin-bottom: var(--space-6); }
        .policy h2 { font-size: 16.5px; margin: var(--space-6) 0 var(--space-2); }
        .policy p { font-size: 14.5px; }
        .policy a { color: var(--color-teal); text-decoration: underline; }
      `}</style>
    </>
  );
}
