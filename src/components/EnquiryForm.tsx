import { useEffect, useState, useRef, type FormEvent, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Loader2,
  Lock,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/site';

const ROLE_OPTIONS = ['Patient', 'Hospital Representative', 'Other'] as const;

const ASSISTANCE_OPTIONS = [
  'Cashless Claim Assistance',
  'Reimbursement Claim Assistance',
  'Rejected Claim Resolution',
  'Short Settlement Resolution',
  'Grievance & Escalation Assistance',
  'Legal Support & Services',
  'Hospital Partnership',
  'General Claim Enquiry',
] as const;

const CLAIM_STATUS_OPTIONS = [
  'Pre-Admission / Planning Treatment',
  'Currently Admitted (Pre-Auth / Follow-up)',
  'Awaiting Final Discharge Approval',
  'Discharged — Reimbursement Filing',
  'Claim Rejected / Repudiated',
  'Short Settlement / Partial Deduction',
  'Escalation / Ombudsman Stage',
  'Hospital TPA / Partnership Enquiry',
] as const;

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

interface EnquiryFormProps {
  defaultRole?: (typeof ROLE_OPTIONS)[number];
  defaultAssistanceType?: string;
  selectedAssistanceType?: string;
  selectionTimestamp?: number;
  heading?: string;
  subheading?: string;
}

interface SubmissionSuccess {
  referenceCode: string;
  message: string;
}

export function EnquiryForm({
  defaultRole = 'Patient',
  defaultAssistanceType = 'Cashless Claim Assistance',
  selectedAssistanceType,
  selectionTimestamp,
  heading = 'Request Claim Assistance',
  subheading = 'Share your enquiry details below. Our team will review your case and reach out to coordinate your claim.',
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [applicantRole, setApplicantRole] =
    useState<(typeof ROLE_OPTIONS)[number]>(defaultRole);
  const [assistanceType, setAssistanceType] = useState(defaultAssistanceType);
  const [insuranceCompany, setInsuranceCompany] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [claimStatus, setClaimStatus] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successResult, setSuccessResult] = useState<SubmissionSuccess | null>(
    null
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedAssistanceType) {
      setAssistanceType(selectedAssistanceType);
      setSuccessResult(null);
    }
  }, [selectedAssistanceType, selectionTimestamp]);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Panel Hospital, I need help with ${assistanceType}.`
  );

  function validateClientFields(): Record<string, string> {
    const errors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[+]?[\d\s()-]{7,20}$/.test(mobileNumber.trim())) {
      errors.mobileNumber =
        'Please enter a valid mobile or phone number (7 to 20 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress.trim())) {
      errors.emailAddress = 'Please enter a valid email address.';
    }
    if (!assistanceType.trim()) {
      errors.assistanceType = 'Please select the type of assistance required.';
    }
    if (description.trim().length < 10) {
      errors.description =
        'Please provide a brief description (at least 10 characters).';
    }
    if (selectedFile) {
      if (selectedFile.size > MAX_FILE_BYTES) {
        errors.document = 'Document size must not exceed 5 MB.';
      } else if (!ALLOWED_MIME_TYPES.has(selectedFile.type)) {
        errors.document = 'Allowed formats: PDF, JPG, PNG, or WEBP only.';
      }
    }
    if (!privacyConsent) {
      errors.privacyConsent =
        'Please confirm your consent to the Privacy Policy and Terms & Conditions.';
    }

    return errors;
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.document;
      return next;
    });

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFieldErrors((prev) => ({
        ...prev,
        document: 'Document size must not exceed 5 MB.',
      }));
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setFieldErrors((prev) => ({
        ...prev,
        document: 'Allowed formats: PDF, JPG, PNG, or WEBP only.',
      }));
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setSelectedFile(file);
  }

  function clearSelectedFile() {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClientFields();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('mobileNumber', mobileNumber.trim());
      formData.append('emailAddress', emailAddress.trim());
      formData.append('applicantRole', applicantRole);
      formData.append('assistanceType', assistanceType);
      formData.append('insuranceCompany', insuranceCompany.trim());
      formData.append('hospitalName', hospitalName.trim());
      formData.append('claimStatus', claimStatus);
      formData.append('description', description.trim());
      formData.append('privacyConsent', String(privacyConsent));
      if (selectedFile) {
        formData.append('document', selectedFile);
      }

      const response = await fetch('/api/enquiry', {
        method: 'POST',
        body: formData,
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceCode?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok || !data.referenceCode) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data.message ||
            'Unable to submit your enquiry right now. Please check your details and try again.'
        );
        return;
      }

      setSuccessResult({
        referenceCode: data.referenceCode,
        message:
          data.message ||
          'Your enquiry has been received. Our coordination team will contact you shortly.',
      });

      // Reset form fields after confirmed submission
      setFullName('');
      setMobileNumber('');
      setEmailAddress('');
      setInsuranceCompany('');
      setHospitalName('');
      setClaimStatus('');
      setDescription('');
      setPrivacyConsent(false);
      clearSelectedFile();
    } catch {
      setSubmitError(
        'Network error while submitting your enquiry. Please verify your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputBaseClass =
    'mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20';

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-8 lg:p-10">
      <div className="border-b border-slate-100 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Confidential Enquiry Intake</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-bold text-navy-900">
          {heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {subheading}
        </p>
      </div>

      {successResult ? (
        <div
          className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/70 p-6"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-teal-700"
              aria-hidden="true"
            />
            <div className="space-y-3">
              <div>
                <h4 className="font-display text-lg font-bold text-navy-900">
                  Enquiry Submitted Successfully
                </h4>
                <p className="mt-1 text-sm text-slate-700">
                  Reference Number:{' '}
                  <span className="font-mono font-bold text-navy-900">
                    {successResult.referenceCode}
                  </span>
                </p>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                {successResult.message}
              </p>
              <button
                type="button"
                onClick={() => setSuccessResult(null)}
                className="inline-flex items-center rounded-xl border border-teal-300 bg-white px-4 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          {submitError && (
            <div
              className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              role="alert"
            >
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Submission Could Not Be Completed</p>
                <p className="mt-1 text-red-700">{submitError}</p>
              </div>
            </div>
          )}

          {/* Role selector */}
          <fieldset>
            <legend className="text-sm font-semibold text-navy-900">
              I am a <span className="text-red-600">*</span>
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {ROLE_OPTIONS.map((role) => {
                const selected = applicantRole === role;
                return (
                  <label
                    key={role}
                    className={`flex cursor-pointer items-center justify-center rounded-xl border px-3.5 py-2.5 text-center text-sm font-medium transition-all ${
                      selected
                        ? 'border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-600'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="applicantRole"
                      value={role}
                      checked={selected}
                      onChange={() => setApplicantRole(role)}
                      className="sr-only"
                    />
                    <span>{role}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-fullName"
                className="block text-sm font-semibold text-navy-900"
              >
                Full Name <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className={inputBaseClass}
                aria-invalid={Boolean(fieldErrors.fullName)}
              />
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-mobileNumber"
                className="block text-sm font-semibold text-navy-900"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-mobileNumber"
                name="mobileNumber"
                type="tel"
                autoComplete="tel"
                required
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className={inputBaseClass}
                aria-invalid={Boolean(fieldErrors.mobileNumber)}
              />
              {fieldErrors.mobileNumber && (
                <p className="mt-1 text-xs text-red-600">
                  {fieldErrors.mobileNumber}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-emailAddress"
                className="block text-sm font-semibold text-navy-900"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="enquiry-emailAddress"
                name="emailAddress"
                type="email"
                autoComplete="email"
                required
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder="you@example.com"
                className={inputBaseClass}
                aria-invalid={Boolean(fieldErrors.emailAddress)}
              />
              {fieldErrors.emailAddress && (
                <p className="mt-1 text-xs text-red-600">
                  {fieldErrors.emailAddress}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-assistanceType"
                className="block text-sm font-semibold text-navy-900"
              >
                Type of Assistance Required <span className="text-red-600">*</span>
              </label>
              <select
                id="enquiry-assistanceType"
                name="assistanceType"
                required
                value={assistanceType}
                onChange={(e) => setAssistanceType(e.target.value)}
                className={inputBaseClass}
                aria-invalid={Boolean(fieldErrors.assistanceType)}
              >
                {ASSISTANCE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {fieldErrors.assistanceType && (
                <p className="mt-1 text-xs text-red-600">
                  {fieldErrors.assistanceType}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-insuranceCompany"
                className="block text-sm font-semibold text-navy-900"
              >
                Insurance Company
              </label>
              <input
                id="enquiry-insuranceCompany"
                name="insuranceCompany"
                type="text"
                value={insuranceCompany}
                onChange={(e) => setInsuranceCompany(e.target.value)}
                placeholder="Insurer or TPA name (optional)"
                className={inputBaseClass}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-hospitalName"
                className="block text-sm font-semibold text-navy-900"
              >
                Hospital Name
              </label>
              <input
                id="enquiry-hospitalName"
                name="hospitalName"
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                placeholder="Hospital name and city (optional)"
                className={inputBaseClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-claimStatus"
              className="block text-sm font-semibold text-navy-900"
            >
              Claim Status
            </label>
            <select
              id="enquiry-claimStatus"
              name="claimStatus"
              value={claimStatus}
              onChange={(e) => setClaimStatus(e.target.value)}
              className={inputBaseClass}
            >
              <option value="">Select current stage (optional)</option>
              {CLAIM_STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enquiry-description"
              className="block text-sm font-semibold text-navy-900"
            >
              Brief Description <span className="text-red-600">*</span>
            </label>
            <textarea
              id="enquiry-description"
              name="description"
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe your claim situation, hospital admission status, query received, or hospital coordination requirement."
              className={inputBaseClass}
              aria-invalid={Boolean(fieldErrors.description)}
            />
            {fieldErrors.description && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.description}</p>
            )}
          </div>

          {/* Optional Document Upload */}
          <div>
            <label
              htmlFor="enquiry-document"
              className="block text-sm font-semibold text-navy-900"
            >
              Optional Document Upload
            </label>
            <p className="mt-1 text-xs text-slate-500">
              Accepted formats: PDF, JPG, PNG, or WEBP (max 5 MB). Uploaded files
              are stored privately and are never made publicly accessible.
            </p>

            <div className="mt-2">
              {selectedFile ? (
                <div className="flex items-center justify-between rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-3 text-sm">
                  <div className="min-w-0 truncate font-medium text-navy-900">
                    {selectedFile.name}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      ({(selectedFile.size / 1024).toFixed(0)} KB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={clearSelectedFile}
                    aria-label="Remove selected document"
                    className="ml-3 rounded-lg p-1 text-slate-500 hover:bg-white hover:text-red-600"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="enquiry-document"
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 px-4 py-4 text-sm font-medium text-slate-700 transition-colors hover:border-teal-500 hover:bg-teal-50/40"
                >
                  <FileUp className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Attach policy schedule, pre-auth, or insurer letter</span>
                </label>
              )}

              <input
                ref={fileInputRef}
                id="enquiry-document"
                name="document"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>
            {fieldErrors.document && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.document}</p>
            )}
          </div>

          {/* Privacy Consent */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                id="enquiry-privacyConsent"
                name="privacyConsent"
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                aria-invalid={Boolean(fieldErrors.privacyConsent)}
              />
              <span className="text-xs leading-relaxed text-slate-600">
                I consent to Panel Hospital reviewing my submitted details and
                optional document strictly for claim coordination and enquiry
                follow-up, in accordance with the{' '}
                <Link
                  to="/privacy-policy"
                  className="font-semibold text-teal-700 underline hover:text-teal-800"
                >
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link
                  to="/terms-and-conditions"
                  className="font-semibold text-teal-700 underline hover:text-teal-800"
                >
                  Terms &amp; Conditions
                </Link>
                . I understand that Panel Hospital is an independent assistance
                platform and does not approve or guarantee insurance claims.{' '}
                <span className="text-red-600">*</span>
              </span>
            </label>
            {fieldErrors.privacyConsent && (
              <p className="mt-2 text-xs text-red-600">
                {fieldErrors.privacyConsent}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 text-teal-400" aria-hidden="true" />
                  <span>Request Claim Assistance</span>
                </>
              )}
            </button>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-600 bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-100"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
