# Anmol Kapil — Portfolio Website

Personal portfolio for **Anmol Kapil** (B.Tech CSE, 3rd Year — I.K. Gujral Punjab Technical University, Jalandhar).

## Features
- **Pages:** Home (`index.html`), About (`about.html`), Projects (`projects.html`), Resume (`resume.html`), Saved (`saved.html`), and Contact (`contact.html`).
- **Dark / Light Theme Toggle:** Persists user preference in `localStorage`.
- **Static-First Projects:** Project cards render directly in HTML and are enhanced progressively with category filters, search, case study modal, and `localStorage` bookmarks.
- **Downloadable Resume PDF:** One-click download at `/Anmol_Kapil_Resume.pdf` plus print stylesheet on `resume.html`.
- **Contact Backend API (`api/contact.js`):** Node.js serverless endpoint (`GET` & `POST /api/contact`) with validation, optional cloud DB persistence (**Firebase Firestore** or **Supabase**), optional email forwarding (**Formspree** or **Web3Forms**), and local JSON storage fallback.

## Connecting a Cloud Database & Email on Vercel
Add any of these Environment Variables in your Vercel Project Settings → Environment Variables:

- **Firebase Firestore:**
  - `FIREBASE_PROJECT_ID` — your Firebase project ID (collection: `contact_messages`)
  - `FIREBASE_API_KEY` — optional Web API key if required by rules
- **Supabase (PostgreSQL):**
  - `SUPABASE_URL` — your Supabase project URL
  - `SUPABASE_SERVICE_ROLE_KEY` — service role key (table: `contact_messages` with columns `id`, `name`, `email`, `subject`, `message`, `createdAt`)
- **Email Forwarding (optional):**
  - `FORMSPREE_ENDPOINT` — e.g. `https://formspree.io/f/xxxxxxx`
  - or `WEB3FORMS_ACCESS_KEY` — free key from web3forms.com
