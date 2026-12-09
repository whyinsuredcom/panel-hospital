-- =============================================================================
-- PANEL HOSPITAL - SUPABASE POSTGRESQL & PRIVATE STORAGE SCHEMA
-- Run this SQL in your Supabase SQL Editor before deploying to production.
-- =============================================================================

create extension if not exists "pgcrypto";

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  full_name text not null,
  mobile_number text not null,
  email_address text not null,
  applicant_role text not null check (applicant_role in ('Patient', 'Hospital Representative', 'Other')),
  assistance_type text not null,
  insurance_company text,
  hospital_name text,
  claim_status text,
  description text not null,
  document_storage_path text,
  document_original_name text,
  document_mime_type text,
  document_size_bytes integer,
  privacy_consent boolean not null default false,
  status text not null default 'received',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security and block all anonymous/public access.
-- Only the server-side service role key can insert/read enquiries.
alter table public.enquiries enable row level security;

revoke all on public.enquiries from anon, authenticated;

-- Create a PRIVATE storage bucket for claim documents (not publicly accessible)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'claim-documents',
  'claim-documents',
  false,
  5242880,
  array[
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp'
  ]
)
on conflict (id) do update
set public = false,
    file_size_limit = 5242880,
    allowed_mime_types = array[
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/webp'
    ];
