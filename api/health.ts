import type { IncomingMessage, ServerResponse } from 'node:http';
import { applyCorsHeaders } from './_lib/cors.js';
import { isSmtpConfigured } from './_lib/mailer.js';
import { isSupabaseConfigured } from './_lib/storage.js';

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  applyCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const databaseConfigured = isSupabaseConfigured();
  const emailConfigured = isSmtpConfigured();

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.end(
    JSON.stringify({
      ok: true,
      service: 'panel-hospital-api',
      capabilities: {
        enquirySubmissionEnabled: databaseConfigured || emailConfigured,
        databaseConfigured,
        emailConfigured,
        privateDocumentStorageEnabled: databaseConfigured || emailConfigured,
      },
    })
  );
}
