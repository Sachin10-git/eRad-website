import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { submitContactForm } from '../lib/api.js';
import { company, serviceOptions, referralOptions } from '../data/content.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  organization: '',
  serviceInterested: '',
  referralSource: '',
  message: '',
  website: '', // honeypot — never shown to real users
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setFieldErrors({});
    setErrorMessage('');

    try {
      await submitContactForm(form);
      setStatus('success');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      if (err.details) {
        const flat = Object.fromEntries(
          Object.entries(err.details).map(([k, v]) => [k, v?.[0]])
        );
        setFieldErrors(flat);
        setErrorMessage('Please correct the highlighted fields.');
      } else {
        setErrorMessage(err.message || 'Something went wrong. Please try again.');
      }
    }
  }

  return (
    <>
      <Seo
        path="/contact"
        title="Contact Us"
        description="Get in touch with eRad Solutions to integrate teleradiology reporting into your hospital or diagnostic centre's workflow."
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Get In Touch</span>
            <h1>Let's integrate eRad into your workflow.</h1>
            <p className="intro">
              Standalone diagnostic centre or multi-speciality hospital — reach out to discuss
              reporting coverage, turnaround requirements, or a second opinion.
            </p>

            <div className="contact-details">
              <div><span>Email</span>{company.email}</div>
              <div><span>Phone</span>{company.phones.join(' · ')}</div>
              <div><span>Address</span>{company.address}</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {status === 'success' && (
              <div className="status-banner success" role="status">
                Thank you — we will be in touch shortly.
              </div>
            )}
            {status === 'error' && (
              <div className="status-banner error" role="alert">
                {errorMessage}
              </div>
            )}

            <div className="field">
              <label htmlFor="name">Name *</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} required />
              {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
              {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
              {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
            </div>

            <div className="field">
              <label htmlFor="organization">Organization</label>
              <input id="organization" name="organization" value={form.organization} onChange={handleChange} />
            </div>

            <div className="field">
              <label htmlFor="serviceInterested">Service interested in</label>
              <select id="serviceInterested" name="serviceInterested" value={form.serviceInterested} onChange={handleChange}>
                <option value="">Select one</option>
                {serviceOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="referralSource">How did you hear about us?</label>
              <select id="referralSource" name="referralSource" value={form.referralSource} onChange={handleChange}>
                <option value="">Select one</option>
                {referralOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" value={form.message} onChange={handleChange} required />
              {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
              <span className="field-hint">Minimum 10 characters.</span>
            </div>

            {/* Honeypot — hidden from real users, left in the tab order so screen readers
                skip it via aria-hidden, and excluded from autofill. */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        </div>
      </section>

      <style>{`
        h1 { font-size: var(--fs-2xl); margin: var(--space-2) 0 var(--space-4); }
        .intro { font-size: var(--fs-md); margin-bottom: var(--space-6); max-width: 420px; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 56px; align-items: start; }
        .contact-details div { padding: 10px 0; border-top: 1px solid var(--color-line); font-size: 14.5px; }
        .contact-details div:last-child { border-bottom: 1px solid var(--color-line); }
        .contact-details span { color: var(--color-teal); display: block; font-size: 12px; letter-spacing: .2px; margin-bottom: 2px; }
        @media (max-width: 820px) { .contact-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
