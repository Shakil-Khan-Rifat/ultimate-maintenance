# Ultimate Maintenance & Cleaning — Website + Admin Panel

React (Vite) + Framer Motion website with a built-in admin dashboard.

- **Website:** `/` — hero, services, industries, process, why us, recent work, reviews, service areas, FAQ, quote form.
- **Admin panel:** `/admin` — leads (hot / warm / cold scoring, status pipeline, notes, call / text / email with templates, CSV export), testimonials (post / edit / hide), Our Work gallery (photo upload, featured, hide).

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:5173 (website) and http://localhost:5173/admin (dashboard).

With no `.env`, the site runs in **demo mode**: data is saved only in the current browser. The demo admin password is `ultimate2026`, or whatever you set in `VITE_ADMIN_PASSWORD`. Demo mode is for previewing only. Visitors' form submissions will **not** reach the dashboard until Supabase is connected.

## Current setup

Connected to the Supabase project **Ultimate Maintenance** (`ndvazlsryuicbqkuztuh`, US region). The schema is applied, public sign-ups are **disabled** (only users added in Supabase → Authentication → Users can sign in to `/admin`), and the admin user is ultimatemcs208@gmail.com. When deploying, add the two `VITE_SUPABASE_*` values from `.env` to the host's environment variables.

## Go live (free)

1. Create a free project at https://supabase.com.
2. Open **SQL Editor**, paste `supabase/schema.sql`, and run it. It creates the tables, security rules, and a public `media` bucket for work photos.
3. Go to **Authentication → Users → Add user** and create the team's login (email + password). That's the login for `/admin`.
4. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (from **Project Settings → API**).
5. Optional: get a free key at https://web3forms.com using the business email, then set `VITE_WEB3FORMS_KEY`. You'll get an email for every new lead.
6. Build and deploy (Netlify, Vercel, Cloudflare Pages, etc.):

```powershell
npm run build
```

Upload the `dist/` folder, or connect the repo and set the same environment variables in the host. Set the host's SPA fallback so `/admin` serves `index.html`. On Netlify that's a `_redirects` file with `/* /index.html 200`, which is already in `public/`. On Vercel, `vercel.json` is included.

## Deploying updates (Vercel — main site)

Live site: https://ultimate-maintenance.vercel.app (admin: `/admin`). The Vercel project `ultimate-maintenance` is connected to this GitHub repo and already has the Supabase environment variables. **Every push to `main` deploys automatically**; other branches get a preview URL. To deploy by hand instead:

```powershell
npx vercel deploy --prod
```

## Deploying updates (GitHub Pages — backup copy)

Live site: https://shakil-khan-rifat.github.io/ultimate-maintenance/ (admin: `/ultimate-maintenance/admin`).

After changing anything, run:

```powershell
npm run deploy
```

It builds with the Supabase values from `.env` and publishes `dist/` to the `gh-pages` branch. Commit and push your source changes to `main` as usual.

## Editing content

- Phone, email, service areas, form options: `src/lib/config.js`
- Lead scoring rules: `src/lib/leadScore.js`
- Page sections: `src/components/`
- The placeholder testimonials and work items are marked **Sample**. Replace them from the admin panel before launch.
- Photos were cropped from the supplied flyers by `scripts/prepare-images.mjs` (`node scripts/prepare-images.mjs`).
