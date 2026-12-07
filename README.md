# Chandra Mohan – AI Portfolio

A Next.js portfolio with categorized projects, tech-stack tags, scrolling skills, a green experience timeline, education, achievements, certificates, and social links. Includes a password-protected admin route to add, edit, delete and upload project thumbnails.

## Tech stack

Next.js 15, TypeScript, Tailwind CSS, Neon Postgres (`@neondatabase/serverless`), Vercel Blob, signed HTTP-only session cookie (`jose`). No Prisma, no Auth.js, no separate API server.

## Start locally

1. Run `npm install`
2. Copy `.env.example` to `.env.local`.
3. Set a **new** `ADMIN_PASSWORD`, `SESSION_SECRET` (minimum 32 characters), `DATABASE_URL`, and `BLOB_READ_WRITE_TOKEN`. Never commit `.env.local`.
4. Run the SQL in `database.sql` using the Neon SQL Editor.
5. Run `npm run dev`, then visit `http://localhost:3000` and `http://localhost:3000/admin`.

**Quick preview:** Without `DATABASE_URL`, the public page shows three sample projects; admin CRUD will not persist. When DATABASE_URL is configured but the table is empty, the website shows no project cards until you add them in the admin route.

## Deploy on Vercel

1. Push the project to a GitHub repository. Do not push `.env.local`.
2. Vercel → Add New → Project → Import GitHub repo (Next.js preset).
3. In Vercel Storage / Marketplace, connect a Neon Postgres database. Copy its Postgres connection string into `DATABASE_URL` under Project Settings → Environment Variables (choose Production, Preview as needed).
4. In Neon SQL Editor, run the contents of `database.sql` to create the `projects` table.
5. Create a Vercel Blob store and connect it to your project. Vercel sets `BLOB_READ_WRITE_TOKEN` for the linked project; confirm it exists.
6. In Vercel Project Settings → Environment Variables set:
   - `ADMIN_EMAIL=admin.chandra2005@iitm.ac.in`
   - `ADMIN_PASSWORD=<a newly generated strong password>`
   - `SESSION_SECRET=<a long random string of at least 32 characters>`
7. Redeploy after changing environment variables.
8. Open `/admin`, sign in, and add projects with images and links. The public site immediately reads them from Neon.

## Notes and security

- The admin login is fixed to one email and one password, but credentials are **server-side environment variables**, never embedded into browser code or Git history. Your previously shared password should not be reused.
- A signed HTTP-only cookie protects all project mutation and upload APIs. This is deliberately simple; for a highly exposed site, add rate limiting and login abuse protection.
- Image files are uploaded to Vercel Blob; only the image URL is saved in Postgres. Report links are saved as URLs. Uploaded thumbnails are not auto-deleted if a project is deleted; clean unused Blob files in the dashboard as needed.
- Experience, education, skill groups, achievements and social links are currently in `lib/data.ts`; edit that file to change the content.
- Actual project demo, repository and report URLs were not supplied. They remain blank rather than being invented. Add them in `/admin`.
- Company logos and certificates are represented as text/icons until original images are provided.
- The resume's overlapping dates and degree wording are reproduced as supplied. Review these before publicly sharing.
