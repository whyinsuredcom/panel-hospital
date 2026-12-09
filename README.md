# Panel Hospital — Health Insurance Claim Assistance Platform

Independent Health Insurance Claim Assistance and Management platform helping patients, families, and hospitals coordinate the complete health insurance claim journey — from hospital admission and initial pre-approval to final settlement coordination and discharge.

> **Important Compliance Note:** Panel Hospital assists with documentation, communication, coordination, follow-ups, and escalation. It is not an insurance company, does not claim IRDAI registration without verified documentation, and never guarantees claim approval. The insurer retains sole authority to approve, reject, and determine payable claim amounts.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, Lucide React
- **API / Backend:** Vercel Serverless Functions (`api/enquiry.ts`, `api/health.ts`) + standalone Express wrapper (`server/index.ts`) + Vite dev API middleware
- **Validation & File Security:** Zod schema validation, Busboy multipart streaming with 5 MB limit, magic-byte MIME verification (`PDF`, `JPG`, `PNG`, `WEBP`)
- **Persistent Storage & Uploads:** Supabase PostgreSQL (`public.enquiries` with RLS enabled) + private Supabase Storage bucket (`claim-documents`) outside Vercel's temporary filesystem
- **Notifications:** Nodemailer SMTP notifications when SMTP credentials are configured

---

## Website Structure (Multi-Page Architecture)

- `/` — **Homepage**
  - Premium Hero Section (*"Your Claim Journey, Our Responsibility."*)
  - Hospital Admission to Final Claim Settlement 4-step visual timeline (*Choose the Right Hospital*, *Initial Pre-Approval*, *Claim Follow-up*, *Final Settlement & Discharge*)
  - All Six Services linking to their respective detail pages
  - How It Works (5-step process)
  - Why Choose Panel Hospital
  - Final CTA (*"Don't Navigate Your Insurance Claim Alone."*) & Claim Assistance Enquiry Form
- **Six Individual Service Pages** (each with workflow, checklist, compliance notice, and direct enquiry intake):
  - `/services/cashless-claim-assistance`
  - `/services/reimbursement-claim-assistance`
  - `/services/rejected-claim-resolution`
  - `/services/short-settlement-resolution`
  - `/services/grievance-escalation-assistance`
  - `/services/legal-support-services`
- **Legal Pages**:
  - `/privacy-policy`
  - `/terms-and-conditions`

---

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and set your credentials:
   ```bash
   cp .env.example .env
   ```
   - Configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (and/or SMTP credentials) so `/api/enquiry` can persist enquiries and handle private document uploads.
   - Optionally set `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, and `VITE_CONTACT_PHONE` to display verified official contact channels.

3. **Run development server**
   ```bash
   npm run dev
   ```
   The Vite dev server automatically serves `/api/health` and `/api/enquiry` locally.
   You can also run the standalone Express server:
   ```bash
   npm run dev:api
   ```

4. **Run tests & production build**
   ```bash
   npm run lint
   npm test
   npm run build
   ```

---

## Supabase Setup (Database & Private Document Bucket)

1. Open your Supabase project's **SQL Editor**.
2. Execute the contents of [`supabase/schema.sql`](./supabase/schema.sql).
   This creates:
   - `public.enquiries` table with Row Level Security (`RLS`) enabled and all anonymous/authenticated client access revoked.
   - Private storage bucket `claim-documents` (`public = false`, 5 MB file limit, restricted to PDF/JPG/PNG/WEBP).
3. Copy your **Project URL** (`SUPABASE_URL`) and **Service Role Key** (`SUPABASE_SERVICE_ROLE_KEY`) into your `.env` / Vercel environment variables. Never expose `SUPABASE_SERVICE_ROLE_KEY` to client-side `VITE_*` variables.

---

## Vercel Deployment Guide

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the project in **Vercel**.
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - `vercel.json` is already configured with:
     - `/api/*` serverless routing
     - SPA fallback rewrite to `/index.html`
     - Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Cache-Control: no-store` on API routes)
3. Add **Environment Variables** in Vercel Project Settings:
   - `ALLOWED_ORIGINS` (e.g., `https://your-domain.com,https://your-project.vercel.app`)
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_STORAGE_BUCKET=claim-documents`
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ENQUIRY_TO_EMAIL` (for email notifications)
   - `VITE_SITE_URL` (your production HTTPS domain)
   - Optional verified public channels: `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`
4. Deploy. Verify `/api/health` returns `200 OK` with expected capability flags and test submitting an enquiry through `/contact`.
