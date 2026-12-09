export const SITE_CONFIG = {
  name: 'PANEL HOSPITAL',
  tagline:
    'From Hospital Admission to Final Claim Settlement — We Stand Beside You at Every Step.',
  shortDescription:
    'An independent Health Insurance Claim Assistance and Management platform helping patients, families, and hospitals coordinate the health insurance claim journey from admission to discharge.',
  disclaimer:
    'Panel Hospital assists with documentation, communication, coordination, follow-ups and escalation. We are not an insurance company, and we do not claim IRDAI registration or regulatory authorization. The insurance company retains sole authority to approve, reject, and determine the payable claim amount. Claim approval is never guaranteed.',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() || '',
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)
      ?.replace(/[^\d]/g, '')
      .trim() || '',
  contactEmail:
    (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
  contactPhone:
    (import.meta.env.VITE_CONTACT_PHONE as string | undefined)?.trim() || '',
} as const;

export function buildWhatsAppUrl(prefillMessage?: string): string | null {
  if (!SITE_CONFIG.whatsappNumber) return null;
  const text = encodeURIComponent(
    prefillMessage ||
      'Hello Panel Hospital, I would like to enquire about health insurance claim assistance.'
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
