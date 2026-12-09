import { describe, expect, it } from 'vitest';
import { Readable } from 'node:stream';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  detectMagicMime,
  enquirySchema,
  sanitizeFilename,
  validateUploadedFile,
  MAX_DOCUMENT_BYTES,
} from '../api/_lib/validation.js';
import enquiryHandler from '../api/enquiry.js';
import healthHandler from '../api/health.js';

function createMockReqRes(options: {
  method: string;
  headers?: Record<string, string>;
  body?: string;
}) {
  const req = Readable.from(options.body ? [Buffer.from(options.body)] : []) as unknown as IncomingMessage;
  req.method = options.method;
  req.headers = options.headers ?? {};
  (req as unknown as { socket: { remoteAddress: string } }).socket = {
    remoteAddress: '127.0.0.1',
  };

  let statusCode = 200;
  const responseHeaders: Record<string, string> = {};
  const chunks: Buffer[] = [];

  const res = {
    set statusCode(code: number) {
      statusCode = code;
    },
    get statusCode() {
      return statusCode;
    },
    setHeader(name: string, value: string) {
      responseHeaders[name.toLowerCase()] = value;
    },
    end(chunk?: string | Buffer) {
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
    },
  } as unknown as ServerResponse;

  return {
    req,
    res,
    getResult: () => ({
      statusCode,
      headers: responseHeaders,
      body: Buffer.concat(chunks).toString('utf8'),
    }),
  };
}

describe('Enquiry validation and security helpers', () => {
  it('accepts valid patient enquiry payload', () => {
    const result = enquirySchema.safeParse({
      fullName: 'Aarav Sharma',
      mobileNumber: '+91 9876543210',
      emailAddress: 'aarav@example.com',
      applicantRole: 'Patient',
      assistanceType: 'Cashless Claim Assistance',
      insuranceCompany: 'Sample Health Insurance',
      hospitalName: 'City Care Hospital',
      claimStatus: 'Currently Admitted (Pre-Auth / Follow-up)',
      description: 'Need help coordinating initial pre-authorization query with TPA.',
      privacyConsent: true,
    });

    expect(result.success).toBe(true);
  });

  it('rejects enquiry without privacy consent or invalid fields', () => {
    const result = enquirySchema.safeParse({
      fullName: 'A',
      mobileNumber: '123',
      emailAddress: 'not-an-email',
      applicantRole: 'InvalidRole',
      assistanceType: '',
      description: 'short',
      privacyConsent: false,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((i) => i.path[0]);
      expect(paths).toContain('fullName');
      expect(paths).toContain('mobileNumber');
      expect(paths).toContain('emailAddress');
      expect(paths).toContain('applicantRole');
      expect(paths).toContain('description');
      expect(paths).toContain('privacyConsent');
    }
  });

  it('sanitizes filenames against path traversal and special characters', () => {
    expect(sanitizeFilename('../../etc/passwd')).toBe('passwd');
    expect(sanitizeFilename('policy copy (2026)!.pdf')).toBe(
      'policy_copy_2026_.pdf'
    );
  });

  it('detects allowed file magic bytes and rejects disguised files', () => {
    const pdfBuffer = Buffer.from('%PDF-1.7 sample');
    const pngBuffer = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const exeBuffer = Buffer.from('MZ\x90\x00fake-executable');

    expect(detectMagicMime(pdfBuffer)).toBe('application/pdf');
    expect(detectMagicMime(pngBuffer)).toBe('image/png');
    expect(detectMagicMime(exeBuffer)).toBeNull();

    const invalidCheck = validateUploadedFile({
      originalName: 'fake.pdf',
      mimeType: 'application/pdf',
      size: exeBuffer.length,
      buffer: exeBuffer,
    });
    expect(invalidCheck.valid).toBe(false);

    const oversizedCheck = validateUploadedFile({
      originalName: 'big.pdf',
      mimeType: 'application/pdf',
      size: MAX_DOCUMENT_BYTES + 1,
      buffer: pdfBuffer,
    });
    expect(oversizedCheck.valid).toBe(false);
  });
});

describe('API handlers', () => {
  it('returns health status without exposing secrets', async () => {
    const { req, res, getResult } = createMockReqRes({ method: 'GET' });
    await healthHandler(req, res);
    const result = getResult();
    expect(result.statusCode).toBe(200);
    const parsed = JSON.parse(result.body);
    expect(parsed.ok).toBe(true);
    expect(parsed.service).toBe('panel-hospital-api');
    expect(typeof parsed.capabilities.enquirySubmissionEnabled).toBe('boolean');
  });

  it('rejects non-POST methods on /api/enquiry', async () => {
    const { req, res, getResult } = createMockReqRes({ method: 'GET' });
    await enquiryHandler(req, res);
    expect(getResult().statusCode).toBe(405);
  });

  it('returns 400 validation errors for invalid JSON enquiry', async () => {
    const { req, res, getResult } = createMockReqRes({
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ fullName: 'X', privacyConsent: false }),
    });
    await enquiryHandler(req, res);
    const result = getResult();
    expect(result.statusCode).toBe(400);
    const parsed = JSON.parse(result.body);
    expect(parsed.ok).toBe(false);
    expect(parsed.code).toBe('VALIDATION_ERROR');
  });

  it('returns honest 503 when neither Supabase nor SMTP is configured', async () => {
    const prevUrl = process.env.SUPABASE_URL;
    const prevKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const prevHost = process.env.SMTP_HOST;
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.SMTP_HOST;

    const { req, res, getResult } = createMockReqRes({
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Priya Verma',
        mobileNumber: '+91 9811122233',
        emailAddress: 'priya@example.com',
        applicantRole: 'Patient',
        assistanceType: 'Reimbursement Claim Assistance',
        description: 'Need help organizing discharge summary and itemized hospital bills.',
        privacyConsent: true,
      }),
    });

    await enquiryHandler(req, res);
    const result = getResult();
    expect(result.statusCode).toBe(503);
    const parsed = JSON.parse(result.body);
    expect(parsed.ok).toBe(false);
    expect(parsed.code).toBe('SERVICE_UNCONFIGURED');

    if (prevUrl) process.env.SUPABASE_URL = prevUrl;
    if (prevKey) process.env.SUPABASE_SERVICE_ROLE_KEY = prevKey;
    if (prevHost) process.env.SMTP_HOST = prevHost;
  });
});
