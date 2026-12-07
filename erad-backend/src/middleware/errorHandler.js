// Centralized error handler. Routes/controllers should call next(err) rather
// than sending their own 500 responses, so every unhandled failure passes
// through here and gets a consistent, non-leaky response.
export function errorHandler(err, req, res, _next) {
  console.error(`[${new Date().toISOString()}] Unhandled error:`, err);

  // Never leak stack traces or internal error messages to the client.
  const status = err.status || 500;
  const message =
    status === 500 ? 'Something went wrong. Please try again later.' : err.message;

  res.status(status).json({ error: message });
}

export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Not found' });
}
