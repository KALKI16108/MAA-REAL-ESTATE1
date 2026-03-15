# Maa Real Estate Consultant — Website

Premium, high-trust website for **Maa Real Estate Consultant** (Suresh Banka), Mumbai — luxury residential properties ₹2–5 Crore.

## Stack

- **Next.js 14** (App Router) — SEO, performance, scalability
- **Tailwind CSS** — luxury palette (white, gold, dark blue), glassmorphism
- **Framer Motion** — smooth scroll animations
- **TypeScript**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy on Vercel

**Option A — Deploy with GitHub (recommended)**

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in (GitHub).
3. Click **Add New…** → **Project** and **import** your repo.
4. Leave **Framework Preset** as Next.js and **Root Directory** as `.`. Click **Deploy**.
5. After deploy, open **Project → Settings → Environment Variables** and add:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-project.vercel.app` (or your custom domain).
6. Optional: add a **custom domain** under **Settings → Domains**.

**Option B — Deploy with Vercel CLI**

1. Install the CLI and log in:
   ```bash
   npm i -g vercel
   vercel login
   ```
2. From the project folder:
   ```bash
   vercel
   ```
   Follow the prompts (link to existing project or create new one). Use `vercel --prod` to deploy to production.
3. Add `NEXT_PUBLIC_SITE_URL` in the [Vercel dashboard](https://vercel.com/dashboard) under your project → **Settings → Environment Variables** (e.g. your Vercel URL or custom domain).

## Customise before go-live

1. **WhatsApp**  
   Replace `919876543210` in:
   - `src/components/WhatsAppButton.tsx`
   - `src/components/LeadCapture.tsx`
   - `src/components/Contact.tsx`  
   Use number with country code, no `+` or spaces (e.g. `919876543210`).

2. **Phone & Email**  
   Update `PHONE` and `EMAIL` in `src/components/Contact.tsx`.

3. **Google Maps**  
   Replace the iframe `src` in `src/components/Contact.tsx` with your office embed URL from Google Maps.

4. **Consultant photo**  
   Replace the About section image in `src/components/AboutConsultant.tsx` with Suresh Banka’s real photo (path or URL).

5. **Lead form → CRM**  
   In `LeadCapture.tsx`, replace the `handleSubmit` logic with your API (e.g. form service or backend) to store leads.

6. **Blog**  
   Add posts under `src/app/blog/` and link from the header/footer when ready.

## SEO

The site is SEO-optimised with:

- **Metadata** (`src/app/layout.tsx`): Title template, meta description, extended keywords, Open Graph, Twitter Card, canonical URL, `metadataBase` for absolute URLs.
- **Structured data**: JSON-LD for `RealEstateAgent`, `WebSite`, and `BreadcrumbList` in `src/components/JsonLd.tsx` (update phone/email/address there to match).
- **Robots**: `src/app/robots.ts` — allows all crawlers, points to sitemap.
- **Sitemap**: `src/app/sitemap.ts` — home and `/blog`; add more URLs when you add pages.
- **Semantic HTML**: Sections use `aria-labelledby` and heading IDs; one `<h1>` per page (Hero); main landmark with `id="main-content"`.
- **Blog**: `/blog` has its own title, description, canonical, and OG metadata.

**Before go-live:**

1. Set **`NEXT_PUBLIC_SITE_URL`** in your environment (e.g. `https://maarealestate.com`) so canonical URLs, sitemap, and OG links are correct.
2. Add **`public/og-image.jpg`** (1200×630 px) for social sharing; otherwise remove or change the `openGraph.images` entry in `layout.tsx`.
3. In **Google Search Console**, submit your sitemap: `https://yourdomain.com/sitemap.xml`.

## Future scalability

- Builder-specific landing pages: new routes under `src/app/builders/[slug]/`.
- NRI funnel: dedicated page and form.
- AI chatbot: integrate widget in layout.
- Virtual tours: embed or link in project cards.
