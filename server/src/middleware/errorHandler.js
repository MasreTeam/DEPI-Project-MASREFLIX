import { config } from '../config.js';

export function notFound(req, res) {
  res.status(404).json({ error: { message: 'Not found.' } });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const status = Number(error.status) || 500;
  if (status >= 500) console.error(error);

  const message =
    status >= 500 && config.isProd ? 'Something went wrong.' : error.message || 'Something went wrong.';

  return res.status(status).json({ error: { message } });
}
