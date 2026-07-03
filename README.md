# Inkotek — Shyam Chemical & Polymers

Premium B2B printing & industrial inks website with working lead generation and a
simple admin login to download captured leads as an Excel file.

- **client/** — React (Vite) marketing site: Home, Products, Quality & R&D, Company, Contact + Admin.
- **server/** — Express API: lead capture, admin auth (JWT), Excel export (no database — leads stored in `server/data/leads.json`).

## Quick start

From `C:\inkotech`:

```bash
npm run install:all      # installs both client and server deps (one time)
```

Then run the two servers in **two terminals**:

```bash
npm run dev:server       # API on http://localhost:4000
npm run dev:client       # Site on http://localhost:5173
```

Open **http://localhost:5173**.

## Lead generation
- The Contact page (`/contact`) has the 2-step B2B Sample Builder form.
- Submissions POST to `/api/leads` and are saved to `server/data/leads.json`.

## Admin (download leads as Excel)
1. Go to **http://localhost:5173/admin**
2. Log in — default: **admin / inkotek2026**
3. View the leads dashboard and click **Download Excel**.

Change the admin credentials and JWT secret in **`server/.env`** before deploying.

## Production build (single server)
```bash
npm run build            # builds client into client/dist
npm start                # Express serves API + the built site on :4000
```

## Replacing placeholders
Every image slot is a labelled placeholder with exact dimensions (e.g. `1920×1080`).
Search the `client/src` files for `Placeholder` and swap in real `<img>`/video when assets are ready.
