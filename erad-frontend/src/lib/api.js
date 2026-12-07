// Base URL comes from an env var so the same build can point at different
// backend environments without a code change.
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function submitContactForm(payload) {
  const res = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // Surface field-level errors from Zod when present, otherwise a generic message.
    const error = new Error(data.error || 'Submission failed. Please try again.');
    error.details = data.details;
    error.status = res.status;
    throw error;
  }

  return data;
}
