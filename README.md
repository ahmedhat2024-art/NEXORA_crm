# NEXORA CRM — PWA Starter

This is an initial responsive Next.js 14 PWA scaffold for NEXORA CRM.

## Important status
- Includes an Arabic RTL login screen mockup and PWA manifest.
- Supabase environment variable placeholders are provided in `.env.example`.
- Authentication, database CRUD, file storage, role-specific permissions, secure public share links, and production security tests are NOT implemented yet.
- Do not enter real client data or deploy for company use until these features are implemented and tested.
- Never put a Supabase `sb_secret_` key in browser code. Use only the publishable key in the frontend, with tested RLS policies.

## Run locally
1. Install Node.js 20 or later.
2. Copy `.env.example` to `.env.local` and fill the project URL and publishable key.
3. Run `npm install` then `npm run dev`.

A hosted HTTPS deployment is required before installing it as a PWA on Android.
