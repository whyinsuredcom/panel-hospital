import nodemailer from 'nodemailer';
import type { ValidatedEnquiry } from './validation.js';

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      process.env.ENQUIRY_TO_EMAIL?.trim()
  );
}

export async function sendEnquiryNotificationEmail(params: {
  referenceCode: string;
  enquiry: ValidatedEnquiry;
  documentStoragePath: string | null;
  attachedFile: {
    buffer: Buffer;
    detectedMime: string;
    safeName: string;
  } | null;
}): Promise<void> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
  const fromEmail = process.env.SMTP_FROM?.trim() || user;
  const port = Number(process.env.SMTP_PORT || '587');
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  if (!host || !user || !pass || !toEmail || !fromEmail) {
    throw new Error('SMTP credentials are not configured.');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const { referenceCode, enquiry, documentStoragePath, attachedFile } = params;

  const lines = [
    `Reference Code: ${referenceCode}`,
    `Applicant Role: ${enquiry.applicantRole}`,
    `Full Name: ${enquiry.fullName}`,
    `Mobile Number: ${enquiry.mobileNumber}`,
    `Email Address: ${enquiry.emailAddress}`,
    `Type of Assistance: ${enquiry.assistanceType}`,
    `Insurance Company: ${enquiry.insuranceCompany || 'Not specified'}`,
    `Hospital Name: ${enquiry.hospitalName || 'Not specified'}`,
    `Claim Status: ${enquiry.claimStatus || 'Not specified'}`,
    `Privacy Consent Confirmed: ${enquiry.privacyConsent ? 'Yes' : 'No'}`,
    `Document Storage Path (Private): ${
      documentStoragePath ??
      (attachedFile ? `Attached directly (${attachedFile.safeName})` : 'None')
    }`,
    '',
    'Brief Description:',
    enquiry.description,
  ];

  // Only attach buffer directly if no private Supabase storage path exists
  const attachments =
    !documentStoragePath && attachedFile
      ? [
          {
            filename: attachedFile.safeName,
            content: attachedFile.buffer,
            contentType: attachedFile.detectedMime,
          },
        ]
      : undefined;

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: enquiry.emailAddress,
    subject: `[Panel Hospital Enquiry] ${referenceCode} — ${enquiry.assistanceType}`,
    text: lines.join('\n'),
    attachments,
  });
}
