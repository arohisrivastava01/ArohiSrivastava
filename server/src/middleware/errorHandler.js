export function notFoundHandler(_req, res) {
  res.status(404).json({ error: 'API route not found.' });
}

export function errorHandler(error, _req, res, _next) {
  const status = error.status || 500;
  const message = status === 500 ? 'An unexpected server error occurred.' : error.message;
  console.error(error);
  res.status(status).json({ error: message });
}
