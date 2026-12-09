import { z } from 'zod';

export const ALLOWED_APPLICANT_ROLES = [
  'Patient',
  'Hospital Representative',
  'Other',
] as const;

export const ALLOWED_ASSISTANCE_TYPES = [
  'Cashless Claim Assistance',
  'Reimbursement Claim Assistance',
  'Rejected Claim Resolution',
  'Short Settlement Resolution',
  'Grievance & Escalation Assistance',
  'Legal Support & Services',
  'Hospital Partnership',
  'General Claim Enquiry',
] as const;

export const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_DOCUMENT_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Full name cannot exceed 120 characters.'),
  mobileNumber: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s()-]{7,20}$/,
      'Please enter a valid mobile or phone number (7 to 20 digits).'
    ),
  emailAddress: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email address cannot exceed 160 characters.'),
  applicantRole: z.enum(ALLOWED_APPLICANT_ROLES, {
    errorMap: () => ({ message: 'Please select who you are.' }),
  }),
  assistanceType: z
    .string()
    .trim()
    .min(2, 'Please select the type of assistance required.')
    .max(120),
  insuranceCompany: z
    .string()
    .trim()
    .max(150, 'Insurance company name cannot exceed 150 characters.')
    .optional()
    .default(''),
  hospitalName: z
    .string()
    .trim()
    .max(150, 'Hospital name cannot exceed 150 characters.')
    .optional()
    .default(''),
  claimStatus: z
    .string()
    .trim()
    .max(120, 'Claim status cannot exceed 120 characters.')
    .optional()
    .default(''),
  description: z
    .string()
    .trim()
    .min(10, 'Please provide a brief description (at least 10 characters).')
    .max(3000, 'Description cannot exceed 3000 characters.'),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: 'Please confirm your consent to the Privacy Policy and Terms & Conditions.',
    }),
  }),
});

export type ValidatedEnquiry = z.infer<typeof enquirySchema>;

export interface UploadedFilePayload {
  originalName: string;
  mimeType: string;
  size: number;
  buffer: Buffer;
}

export function sanitizeFilename(filename: string): string {
  const base = filename.split(/[/\\]/).pop() ?? 'document';
  const cleaned = base
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_')
    .slice(0, 80);
  return cleaned || 'document';
}

export function detectMagicMime(buffer: Buffer): string | null {
  if (buffer.length < 4) return null;

  // PDF: %PDF
  if (
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46
  ) {
    return 'application/pdf';
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'image/png';
  }

  // WEBP: RIFF....WEBP
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }

  return null;
}

export function validateUploadedFile(
  file: UploadedFilePayload
): { valid: true; detectedMime: string; safeName: string } | { valid: false; error: string } {
  if (file.size === 0) {
    return { valid: false, error: 'Uploaded file is empty.' };
  }
  if (file.size > MAX_DOCUMENT_BYTES) {
    return {
      valid: false,
      error: 'Uploaded document exceeds the maximum allowed size of 5 MB.',
    };
  }
  const detectedMime = detectMagicMime(file.buffer);
  if (
    !detectedMime ||
    !ALLOWED_DOCUMENT_MIME_TYPES.includes(
      detectedMime as (typeof ALLOWED_DOCUMENT_MIME_TYPES)[number]
    )
  ) {
    return {
      valid: false,
      error: 'Unsupported file format. Please upload a valid PDF, JPG, PNG, or WEBP document.',
    };
  }
  return {
    valid: true,
    detectedMime,
    safeName: sanitizeFilename(file.originalName),
  };
}
