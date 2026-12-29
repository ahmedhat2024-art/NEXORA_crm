# Real Estate CRM — PWA starter

This is the first **front-end foundation prototype** for the real-estate CRM.

## Included
- Responsive desktop and mobile layout
- Arabic RTL interface with an English UI toggle
- Dashboard, properties, leads, deals, tasks and reports navigation
- Installable PWA manifest and service-worker shell
- Demo property and lead records only

## Not connected yet
- Supabase database / authentication
- Real user roles and row-level permissions
- Real property/lead create-edit-save forms
- File uploads and media storage
- Client-facing public share pages / catalogs
- Push notifications
- Production hosting, domain, backups and monitoring

Do not enter real customer or company data into this prototype.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000

For PWA installation, use HTTPS in a deployed environment (localhost is accepted for local development). On Android Chrome, use the browser menu and choose **Install app** or **Add to Home screen**. On iPhone Safari, use **Share → Add to Home Screen**.

## Next engineering steps
1. Configure Supabase URL and anon key in environment variables.
2. Apply and review `real_estate_crm_v1_schema.sql` in a Supabase project.
3. Implement authentication and company membership provisioning.
4. Implement role-specific RLS policies and secure storage policies.
5. Replace demo arrays with database queries and validated forms.
6. Build secure share-link and catalog pages.
7. Test PWA install, responsive layouts, offline fallback, file upload and access controls.
8. Package an Android app later, after the hosted PWA is stable (e.g. with Capacitor and native plugins if required).

Never put a Supabase service-role key in browser code. Public share tokens must be random, stored hashed, and validated server-side.


## Supabase connection scaffold (added)
- Install `@supabase/supabase-js` (already listed in package.json).
- Copy `.env.example` to `.env.local`.
- Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- The app displays a setup screen until those values exist.
- A basic email/password login screen is available at `/login`.
- User accounts are created by the system owner in Supabase Auth; public self-registration is intentionally not enabled.
- This is only the authentication UI/client scaffold. Database CRUD, server-side session enforcement, granular role permissions and storage policies remain to be implemented and security-tested.
