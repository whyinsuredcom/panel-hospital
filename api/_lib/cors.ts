import type { IncomingMessage, ServerResponse } from 'node:http';

function getAllowedOrigins(): string[] {
  const raw = process.env.ALLOWED_ORIGINS ?? '';
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export function applyCorsHeaders(
  req: IncomingMessage,
  res: ServerResponse
): boolean {
  const origin = req.headers.origin;
  const allowedOrigins = getAllowedOrigins();

  res.setHeader('Vary', 'Origin');

  if (origin) {
    const host = req.headers.host;
    const isSameHost =
      host !== undefined &&
      (origin === `https://${host}` || origin === `http://${host}`);

    if (isSameHost || allowedOrigins.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Max-Age', '86400');
    } else if (allowedOrigins.length > 0) {
      return false;
    }
  }

  return true;
}
