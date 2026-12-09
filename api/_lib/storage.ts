import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import type { ValidatedEnquiry } from './validation.js';

export interface StoredEnquiryResult {
  referenceCode: string;
  documentStoragePath: string | null;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

export function generateReferenceCode(): string {
  const year = new Date().getUTCFullYear();
  const suffix = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `PH-${year}-${suffix}`;
}

export async function saveEnquiryToSupabase(
  enquiry: ValidatedEnquiry,
  fileInfo: {
    buffer: Buffer;
    detectedMime: string;
    safeName: string;
    size: number;
  } | null
): Promise<StoredEnquiryResult> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const bucketName = process.env.SUPABASE_STORAGE_BUCKET?.trim() || 'claim-documents';

  if (!supabaseUrl || !serviceKey) {
    throw new Error('Supabase credentials are not configured.');
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const referenceCode = generateReferenceCode();
  let documentStoragePath: string | null = null;

  if (fileInfo) {
    const now = new Date();
    const yyyy = now.getUTCFullYear();
    const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
    const objectPath = `enquiries/${yyyy}/${mm}/${referenceCode}-${randomUUID().slice(0, 8)}-${fileInfo.safeName}`;

    const { error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(objectPath, fileInfo.buffer, {
        contentType: fileInfo.detectedMime,
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Document storage failed: ${uploadError.message}`);
    }

    documentStoragePath = objectPath;
  }

  const { error: insertError } = await supabase.from('enquiries').insert({
    reference_code: referenceCode,
    full_name: enquiry.fullName,
    mobile_number: enquiry.mobileNumber,
    email_address: enquiry.emailAddress,
    applicant_role: enquiry.applicantRole,
    assistance_type: enquiry.assistanceType,
    insurance_company: enquiry.insuranceCompany || null,
    hospital_name: enquiry.hospitalName || null,
    claim_status: enquiry.claimStatus || null,
    description: enquiry.description,
    document_storage_path: documentStoragePath,
    document_original_name: fileInfo?.safeName ?? null,
    document_mime_type: fileInfo?.detectedMime ?? null,
    document_size_bytes: fileInfo?.size ?? null,
    privacy_consent: enquiry.privacyConsent,
    status: 'received',
  });

  if (insertError) {
    if (documentStoragePath) {
      await supabase.storage.from(bucketName).remove([documentStoragePath]);
    }
    throw new Error(`Enquiry database save failed: ${insertError.message}`);
  }

  return { referenceCode, documentStoragePath };
}
