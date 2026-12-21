# NR Properties & Developers — Website & Admin Portal

Built with **Next.js (App Router)**, **Tailwind CSS v4**, and **Supabase** (Postgres, Auth & Storage).

## Pages
- **Home (`/`)** — Hero poster slider, ongoing/completed projects grid with tabs, CTA strip, animated stats banner, testimonials slider.
- **About Us (`/about`)** — Company overview, Vision, Mission, Our Promise, Why Choose Us, testimonials.
- **Projects (`/projects`)** — Filterable & searchable properties directory (list & grid views) synced from Supabase.
- **Project Detail (`/projects/[slug]`)** — Full photo gallery with lightbox, key details, plot availability table, amenities, nearby schools/hospitals/connectivity, PDF brochure download, map, video embed, and Request Site Visit form.
- **Services (`/services`)** — Full real estate services showcase + 4-step buying process.
- **Contact Us (`/contact`)** — 50/50 split Google Map & office details + Quick Inquiry form + testimonials.
- **Admin Portal (`/admin`)** — Protected by Supabase Auth + `admin_users` allowlist:
  - **Hero Posters (`/admin/posters`)** — Upload, edit, reorder, show/hide, delete Home banner posters.
  - **Properties (`/admin/projects`)** — Add/edit/delete projects, upload cover image, gallery photos & PDF brochure, toggle Home Featured / Sold Out / Published (syncs to both Home and Projects pages).
  - **Enquiries (`/admin/enquiries`)** — Manage incoming leads from modal, project pages, and contact form with one-click Call & WhatsApp buttons.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase Setup

1. Create a Supabase project (or let the assistant create one in your organization).
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor to create tables, RLS policies, indexes, and Storage buckets (`posters`, `projects`, `brochures`).
3. Run [`supabase/seed.sql`](supabase/seed.sql) to preload the 3 hero posters, 6 NR Properties projects, and 27 project gallery photos.
4. Create your admin user in **Authentication → Users**, then add their UUID and email to `public.admin_users`:
   ```sql
   insert into public.admin_users (user_id, email)
   values ('<AUTH_USER_UUID>', 'admin@nrpropertiesanddevelopers.com');
   ```
5. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

## Note on Placeholder Assets
- The red-and-white logo (`public/images/nr-logo.png`), 3 hero banners (`public/images/hero-*.webp`), and Avatar City cover (`public/images/projects/avatar-city/cover.webp`) are generated placeholders and can be replaced anytime via `/admin`.
- Email (`info@nrpropertiesanddevelopers.com`), social links, stats numbers, and client testimonials can be edited in [`src/lib/site-config.ts`](src/lib/site-config.ts).

