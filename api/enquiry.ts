import type { IncomingMessage, ServerResponse } from 'node:http';
import { applyCorsHeaders } from './_lib/cors.js';
import { isSmtpConfigured, sendEnquiryNotificationEmail } from './_lib/mailer.js';
import { parseEnquiryRequest, PayloadError } from './_lib/parseMultipart.js';
import { checkRateLimit } from './_lib/rateLimit.js';
import {
  generateReferenceCode,
  isSupabaseConfigured,
  saveEnquiryToSupabase,
} from './_lib/storage.js';
import { enquirySchema, validateUploadedFile } from './_lib/validation.js';

function sendJson(res: ServerResponse, statusCode: number, body: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.end(JSON.stringify(body));
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress ?? 'unknown';
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  const originAllowed = applyCorsHeaders(req, res);
  if (!originAllowed) {
    sendJson(res, 403, {
      ok: false,
      code: 'CORS_FORBIDDEN',
      message: 'Origin is not permitted.',
    });
    return;
  }

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    sendJson(res, 405, {
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Only POST requests are accepted.',
    });
    return;
  }

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSeconds));
    sendJson(res, 429, {
      ok: false,
      code: 'RATE_LIMITED',
      message:
        'Too many enquiry requests from this connection. Please wait a few minutes and try again.',
    });
    return;
  }

  try {
    const { fields, file } = await parseEnquiryRequest(req);

    const parsed = enquirySchema.safeParse({
      fullName: fields.fullName ?? '',
      mobileNumber: fields.mobileNumber ?? '',
      emailAddress: fields.emailAddress ?? '',
      applicantRole: fields.applicantRole ?? '',
      assistanceType: fields.assistanceType ?? '',
      insuranceCompany: fields.insuranceCompany ?? '',
      hospitalName: fields.hospitalName ?? '',
      claimStatus: fields.claimStatus ?? '',
      description: fields.description ?? '',
      privacyConsent: fields.privacyConsent === 'true',
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      sendJson(res, 400, {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please correct the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    let validatedFile: {
      buffer: Buffer;
      detectedMime: string;
      safeName: string;
      size: number;
    } | null = null;

    if (file) {
      const fileResult = validateUploadedFile(file);
      if (!fileResult.valid) {
        sendJson(res, 400, {
          ok: false,
          code: 'INVALID_FILE',
          message: fileResult.error,
          fieldErrors: { document: fileResult.error },
        });
        return;
      }
      validatedFile = {
        buffer: file.buffer,
        detectedMime: fileResult.detectedMime,
        safeName: fileResult.safeName,
        size: file.size,
      };
    }

    const supabaseReady = isSupabaseConfigured();
    const smtpReady = isSmtpConfigured();

    // Never pretend an enquiry was saved or registered if neither DB nor SMTP is configured.
    if (!supabaseReady && !smtpReady) {
      sendJson(res, 503, {
        ok: false,
        code: 'SERVICE_UNCONFIGURED',
        message:
          'Online enquiry delivery is not yet configured on this server (Supabase storage or SMTP credentials must be set). Please contact the administrator or use an official contact channel once configured.',
      });
      return;
    }

    let referenceCode = generateReferenceCode();
    let documentStoragePath: string | null = null;

    if (supabaseReady) {
      const stored = await saveEnquiryToSupabase(parsed.data, validatedFile);
      referenceCode = stored.referenceCode;
      documentStoragePath = stored.documentStoragePath;
    }

    if (smtpReady) {
      await sendEnquiryNotificationEmail({
        referenceCode,
        enquiry: parsed.data,
        documentStoragePath,
        attachedFile: validatedFile,
      });
    }

    sendJson(res, 201, {
      ok: true,
      referenceCode,
      message:
        'Your enquiry has been received securely. Our coordination team will review the shared details and reach out to you. Please note that claim approval and payable amounts remain solely with your insurer.',
      persistedToDatabase: supabaseReady,
      emailNotificationSent: smtpReady,
    });
  } catch (error) {
    if (error instanceof PayloadError) {
      sendJson(res, error.statusCode, {
        ok: false,
        code: 'PAYLOAD_ERROR',
        message: error.message,
      });
      return;
    }

    console.error('Enquiry submission error:', error);
    sendJson(res, 500, {
      ok: false,
      code: 'INTERNAL_ERROR',
      message:
        'We could not complete your enquiry submission due to a server error. Please try again shortly.',
    });
  }
}
