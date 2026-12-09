export interface ServiceItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  summary: string;
  iconName:
    | 'ShieldCheck'
    | 'FileSpreadsheet'
    | 'FileWarning'
    | 'Scale'
    | 'MessageSquareWarning'
    | 'Gavel';
  heroSubtitle: string;
  whoNeedsThis: string[];
  whatWeAssistWith: string[];
  documentsHelpful: string[];
  processOverview: { title: string; detail: string }[];
  complianceNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'cashless',
    code: '01',
    slug: '/services/cashless-claim-assistance',
    title: 'Cashless Claim Assistance',
    summary:
      'Support with initial pre-authorization, policy understanding, hospital TPA coordination, insurer queries, and final discharge claim coordination.',
    iconName: 'ShieldCheck',
    heroSubtitle:
      'Structured coordination across patients, hospital TPA desks, and insurers from planned or emergency admission through final discharge authorization.',
    whoNeedsThis: [
      'Patients preparing for a planned hospitalization who want clarity on network hospital coverage and policy terms.',
      'Families navigating an unexpected emergency admission and initial pre-authorization filing.',
      'Patients whose initial cashless approval requires enhancement or pending insurer query responses.',
      'Families waiting on final bill verification and discharge authorization.',
    ],
    whatWeAssistWith: [
      'Understanding policy conditions, room rent caps, co-pay clauses, and waiting periods.',
      'Organizing initial pre-authorization paperwork with the hospital TPA desk.',
      'Consistent follow-up with the Insurance Company and Third-Party Administrator (TPA).',
      'Coordinating responses to medical or administrative queries raised by the insurer.',
      'Assisting with eligible pre-authorization enhancement follow-ups during extended care.',
      'Coordinating final discharge bills, summary records, and final settlement review.',
    ],
    documentsHelpful: [
      'Health insurance policy schedule and e-card / TPA ID card',
      'Treating doctor’s admission advice and initial clinical notes',
      'Diagnostic reports supporting the recommended hospitalization',
      'Patient identity and KYC documents required by the hospital desk',
      'Estimated hospital treatment cost / tariff sheet',
    ],
    processOverview: [
      {
        title: 'Policy & Hospital Review',
        detail:
          'Review network hospital status, policy terms, and sub-limits before or at admission.',
      },
      {
        title: 'Pre-Authorization Coordination',
        detail:
          'Assist with accurate pre-auth submission alongside the hospital TPA department.',
      },
      {
        title: 'Active Query & Enhancement Follow-up',
        detail:
          'Track insurer queries, coordinate missing medical records, and follow up on approvals.',
      },
      {
        title: 'Final Bill & Discharge Support',
        detail:
          'Coordinate final bill submission and follow up until the insurer issues final authorization.',
      },
    ],
    complianceNote:
      'Cashless approval, enhancement eligibility, and final payable amount are determined solely by the insurer/TPA based on policy terms and clinical documentation.',
  },
  {
    id: 'reimbursement',
    code: '02',
    slug: '/services/reimbursement-claim-assistance',
    title: 'Reimbursement Claim Assistance',
    summary:
      'Guidance on insurer checklists, organizing discharge summaries and itemized hospital bills, preparing claim packets, and tracking claim follow-ups.',
    iconName: 'FileSpreadsheet',
    heroSubtitle:
      'End-to-end documentation organization, checklist verification, and insurer follow-up when treatment occurs at a non-network hospital or without cashless approval.',
    whoNeedsThis: [
      'Patients treated at a non-network hospital who paid bills directly at discharge.',
      'Cases where cashless authorization was not availed or denied and a post-discharge reimbursement claim is being filed.',
      'Patients seeking help organizing pre-hospitalization and post-hospitalization expense claims.',
    ],
    whatWeAssistWith: [
      'Explaining insurer-specific reimbursement checklists and submission timelines.',
      'Auditing discharge summaries, itemized hospital bills, and pharmacy receipts for completeness.',
      'Coordinating with the treating hospital if signatures, seals, or breakup sheets are missing.',
      'Structuring claim forms and supporting clinical letters before submission.',
      'Tracking post-submission status and responding to insurer deficiency letters.',
    ],
    documentsHelpful: [
      'Completed and signed reimbursement claim form',
      'Original detailed discharge summary and indoor case papers (if requested)',
      'Original final consolidated hospital bill with detailed breakup and payment receipts',
      'Investigations, lab reports, imaging films/reports, and doctor prescriptions',
      'Cancelled cheque / bank account details of the proposer for insurer payout',
    ],
    processOverview: [
      {
        title: 'Checklist Assessment',
        detail:
          'Identify all mandatory bills, clinical notes, and policy forms required for your claim.',
      },
      {
        title: 'Hospital Record Alignment',
        detail:
          'Coordinate any missing hospital stamps, itemized breakups, or treating doctor clarifications.',
      },
      {
        title: 'Submission Preparation',
        detail:
          'Organize the file chronologically so reviewers can verify clinical necessity clearly.',
      },
      {
        title: 'Follow-up & Query Resolution',
        detail:
          'Monitor insurer review progress and assist with any deficiency queries raised.',
      },
    ],
    complianceNote:
      'Reimbursement admissibility, deductions, and turnaround timelines depend on policy terms and the insurer’s assessment.',
  },
  {
    id: 'rejected',
    code: '03',
    slug: '/services/rejected-claim-resolution',
    title: 'Rejected Claim Resolution',
    summary:
      'Reviewing denial reasons against policy wording, organizing clinical clarifications, and preparing factual representations or escalations.',
    iconName: 'FileWarning',
    heroSubtitle:
      'Careful review of denial letters, policy wording, and medical records to identify documentation gaps or factual grounds for structured representation.',
    whoNeedsThis: [
      'Policyholders whose cashless or reimbursement claim has been repudiated or rejected.',
      'Patients unsure why a specific policy exclusion or non-disclosure clause was cited.',
      'Families seeking structured medical/administrative clarifications from the treating doctor to support reconsideration.',
    ],
    whatWeAssistWith: [
      'Detailed review of the insurer’s rejection letter and cited policy clauses.',
      'Cross-checking clinical records, past treatment history, and admission timelines.',
      'Coordinating clarifying certificates or medical justifications from the treating physician/hospital where factually applicable.',
      'Drafting factual, well-documented reconsideration representations to the insurer.',
      'Guiding next-step escalation to the Grievance Redressal Officer if reconsideration is declined.',
    ],
    documentsHelpful: [
      'Official claim rejection / repudiation letter from the insurer or TPA',
      'Complete policy copy with terms, conditions, and inception/renewal history',
      'Discharge summary, admission notes, and diagnostic test reports',
      'Prior query letters and responses already submitted to the insurer',
    ],
    processOverview: [
      {
        title: 'Rejection Analysis',
        detail:
          'Examine the exact grounds cited in the rejection letter against your policy terms.',
      },
      {
        title: 'Evidence & Record Review',
        detail:
          'Identify missing records or clinical clarifications needed from the treating doctor.',
      },
      {
        title: 'Representation Drafting',
        detail:
          'Prepare a clear, factual representation supported by organized medical documentation.',
      },
      {
        title: 'Insurer Follow-up / Escalation',
        detail:
          'Track reconsideration review and guide formal grievance escalation if warranted.',
      },
    ],
    complianceNote:
      'Reconsideration outcomes vary by case facts, clinical records, and policy terms. Panel Hospital does not guarantee reversal of any claim rejection.',
  },
  {
    id: 'short-settlement',
    code: '04',
    slug: '/services/short-settlement-resolution',
    title: 'Short Settlement Resolution',
    summary:
      'Analyzing claim deduction sheets, sub-limit calculations, and itemized hospital records to identify valid grounds for reconsideration.',
    iconName: 'Scale',
    heroSubtitle:
      'Line-by-line review of claim settlement sheets and non-payable deductions to help identify calculation errors or undocumented justifications.',
    whoNeedsThis: [
      'Patients who received a substantially lower reimbursement or cashless approval than expected.',
      'Policyholders seeking clarity on proportionate deductions, room rent caps, or reasonable-and-customary deductions.',
      'Patients wishing to challenge unsupported deductions with hospital billing clarifications.',
    ],
    whatWeAssistWith: [
      'Decoding the insurer’s claim settlement / deduction sheet line by line.',
      'Comparing applied deductions against your specific policy schedule, riders, and sub-limits.',
      'Coordinating revised itemized billing or medical necessity certificates from the hospital.',
      'Preparing a structured representation for review of contested or miscalculated deductions.',
      'Escalating unresolved discrepancies through formal insurer grievance channels.',
    ],
    documentsHelpful: [
      'Claim settlement letter / deduction summary sheet from the insurer or TPA',
      'Original itemized final hospital bill and payment receipts',
      'Policy schedule showing sum insured, room category entitlement, and co-pay/sub-limits',
      'Treating doctor notes explaining consumables, implants, or specialized procedures',
    ],
    processOverview: [
      {
        title: 'Deduction Audit',
        detail:
          'Break down every deducted line item and map it to the insurer’s stated reason.',
      },
      {
        title: 'Policy Verification',
        detail:
          'Check whether room rent caps, proportionate deductions, or non-payable rules were applied accurately.',
      },
      {
        title: 'Supporting Clarification',
        detail:
          'Coordinate itemized hospital clarifications or clinical notes for contested items.',
      },
      {
        title: 'Reconsideration Request',
        detail:
          'Submit an organized breakdown requesting review of eligible unpaid amounts.',
      },
    ],
    complianceNote:
      'Payable amounts are governed by your insurance policy contract; any upward revision remains solely at the insurer’s discretion upon review.',
  },
  {
    id: 'grievance',
    code: '05',
    slug: '/services/grievance-escalation-assistance',
    title: 'Grievance & Escalation Assistance',
    summary:
      'Structured support for insurer grievance procedures, Grievance Redressal Officer communication, formal escalations, and Insurance Ombudsman complaint guidance.',
    iconName: 'MessageSquareWarning',
    heroSubtitle:
      'Structured escalation guidance through internal insurer grievance desks, Grievance Redressal Officers (GRO), and the Insurance Ombudsman complaint workflow.',
    whoNeedsThis: [
      'Policyholders facing prolonged claim delays beyond standard turnaround periods.',
      'Claimants whose initial reconsideration request went unanswered or was closed without clear reasons.',
      'Individuals preparing to escalate an unresolved claim dispute to the Insurance Ombudsman.',
    ],
    whatWeAssistWith: [
      'Structuring formal complaints for the insurer’s internal Grievance Redressal Officer (GRO).',
      'Tracking statutory waiting periods and preserving written communication trails.',
      'Assisting with organizing complaint chronologies and annexures for regulatory/Ombudsman portals.',
      'Providing procedural guidance on Insurance Ombudsman complaint filing requirements and timelines.',
    ],
    documentsHelpful: [
      'Complete chronological timeline of claim filing, queries, and insurer replies',
      'Copies of prior emails, complaint ticket numbers, and GRO submissions',
      'Policy document, rejection/settlement letters, and hospital medical records',
    ],
    processOverview: [
      {
        title: 'Escalation Readiness Check',
        detail:
          'Verify prior insurer correspondence and statutory timelines required before formal escalation.',
      },
      {
        title: 'GRO Representation',
        detail:
          'Prepare a clear, factual grievance submission addressed to the insurer’s Grievance Redressal Officer.',
      },
      {
        title: 'Record Consolidation',
        detail:
          'Compile indexed medical, billing, and communication annexures for escalation review.',
      },
      {
        title: 'Ombudsman Process Guidance',
        detail:
          'Guide you on filing requirements and documentation readiness for the Insurance Ombudsman process.',
      },
    ],
    complianceNote:
      'Panel Hospital assists with documentation and procedural guidance only; Grievance Officers and the Insurance Ombudsman operate independently under applicable rules.',
  },
  {
    id: 'legal',
    code: '06',
    slug: '/services/legal-support-services',
    title: 'Legal Support & Services',
    summary:
      'Facilitating access to independent, qualified legal professionals and organizing complete claim dossiers for eligible insurance disputes.',
    iconName: 'Gavel',
    heroSubtitle:
      'When administrative reviews and grievance escalations are exhausted, we help connect eligible claimants with independent, qualified legal professionals.',
    whoNeedsThis: [
      'Claimants with unresolved, high-value, or complex insurance disputes after formal grievance or Ombudsman stages.',
      'Policyholders seeking formal legal evaluation of disputed policy interpretations or claim repudiations.',
    ],
    whatWeAssistWith: [
      'Organizing complete claim chronologies, medical records, and insurer correspondence for legal review.',
      'Facilitating access to independent, qualified legal professionals experienced in insurance disputes.',
      'Coordinating supporting claim documentation requested by the reviewing legal counsel.',
    ],
    documentsHelpful: [
      'Policy schedule and complete policy wordings across renewal years',
      'All medical records, discharge summaries, and hospital bills',
      'Rejection/settlement letters, GRO responses, and Ombudsman order (if any)',
    ],
    processOverview: [
      {
        title: 'File & Chronology Compilation',
        detail:
          'Organize all claim, clinical, and grievance records into a structured case dossier.',
      },
      {
        title: 'Legal Referral Coordination',
        detail:
          'Facilitate introduction to independent, qualified legal professionals for case assessment.',
      },
      {
        title: 'Ongoing Documentation Support',
        detail:
          'Assist with retrieving or organizing supplementary hospital or billing records if needed.',
      },
    ],
    complianceNote:
      'Legal advice and representation are provided exclusively by independent, qualified legal professionals, subject to case eligibility and separate engagement terms. Panel Hospital is not a law firm.',
  },
];

export interface HospitalJourneyStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  iconName: 'Building2' | 'FileCheck2' | 'RefreshCw' | 'CheckCircle2';
}

export const HOSPITAL_JOURNEY_STEPS: HospitalJourneyStep[] = [
  {
    stepNumber: 'STEP 01',
    title: 'Choose the Right Hospital',
    subtitle: 'Pre-Admission Clarity',
    description:
      'Help patients understand their insurance network, policy conditions, room eligibility, and hospital options before admission.',
    services: [
      'Cashless network hospital verification',
      'Policy terms, sub-limits & co-pay review',
      'Planned & emergency admission readiness',
    ],
    iconName: 'Building2',
  },
  {
    stepNumber: 'STEP 02',
    title: 'Initial Pre-Approval',
    subtitle: 'Pre-Authorization Filing',
    description:
      'Structured documentation support at admission so initial cashless requests are complete and clearly communicated.',
    services: [
      'Insurance & policy document review',
      'Initial pre-authorization assistance',
      'Hospital TPA & insurer follow-up',
      'Assistance with insurer queries',
    ],
    iconName: 'FileCheck2',
  },
  {
    stepNumber: 'STEP 03',
    title: 'Claim Follow-up',
    subtitle: 'Active Treatment Coordination',
    description:
      'Consistent communication between hospital billing desks and insurers while treatment progresses.',
    services: [
      'Approval & enhancement follow-ups',
      'Missing document coordination',
      'Hospital-side record follow-ups',
      'Pending query & claim status tracking',
    ],
    iconName: 'RefreshCw',
  },
  {
    stepNumber: 'STEP 04',
    title: 'Final Settlement & Discharge',
    subtitle: 'Discharge Coordination',
    description:
      'Focused coordination at discharge so final bills, summaries, and insurer reviews conclude smoothly.',
    services: [
      'Final bill & summary coordination',
      'Final document verification support',
      'Hospital TPA & insurer follow-up',
      'Final authorization & discharge support',
    ],
    iconName: 'CheckCircle2',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Submit Enquiry',
    description:
      'Share your contact details, applicant role, and brief claim situation using our secure enquiry form.',
  },
  {
    step: '02',
    title: 'Document Review',
    description:
      'Provide relevant policy schedules, pre-auth forms, discharge summaries, or insurer letters for review.',
  },
  {
    step: '03',
    title: 'Case Understanding',
    description:
      'We evaluate applicable policy conditions, current claim status, and any pending insurer or TPA queries.',
  },
  {
    step: '04',
    title: 'Claim Assistance & Follow-up',
    description:
      'We organize documentation and coordinate communication across the patient, hospital TPA desk, and insurer.',
  },
  {
    step: '05',
    title: 'Final Insurer Decision',
    description:
      'We track follow-ups and escalations through to the insurance company’s final claim decision.',
  },
];

export const WHY_CHOOSE_BENEFITS = [
  {
    title: 'End-to-End Claim Assistance',
    description:
      'Structured support spanning pre-admission hospital clarity, initial pre-authorization, interim enhancements, and final discharge coordination.',
  },
  {
    title: 'Hospital and TPA Coordination',
    description:
      'We bridge communication between families, hospital billing teams, and TPA desks so medical and administrative queries are answered promptly.',
  },
  {
    title: 'Dedicated Claim Follow-ups',
    description:
      'Consistent tracking of pending documents, deficiency letters, and insurer status updates so enquiries do not stall silently.',
  },
  {
    title: 'Documentation Understanding',
    description:
      'Clear explanation of policy terms, sub-limits, itemized bills, and clinical records required by insurers during review.',
  },
  {
    title: 'Transparent Communication',
    description:
      'Honest updates at every stage with clear distinction between coordination support and the insurer’s independent decision-making authority.',
  },
  {
    title: 'Patient-Focused Support',
    description:
      'Designed to reduce paperwork stress on patients and caregivers during hospitalization, recovery, or post-discharge resolution.',
  },
];
